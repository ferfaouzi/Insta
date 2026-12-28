/* Serveur de l'application : connexion, envoi, lecture, photos. Les droits viennent de core.js, le même fichier que le téléphone.
   Aucune dépendance à Supabase ici : index.ts branche la base et le stockage, les tests branchent un PostgreSQL local. */
import {newKey,unb64,deliver} from './webpush.js';
import {verifyGoogle,newNonce,goodNonce} from './google.js';
const DAY=864e5,ITER=60000;
const te=s=>new TextEncoder().encode(s);
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const unhex=s=>new Uint8Array((s.match(/../g)||[]).map(x=>parseInt(x,16)));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',te(s)));
const equal=(a,b)=>{let d=a.length^b.length;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i%b.length);return d===0};
async function pbkdf2(pass,salt){const k=await crypto.subtle.importKey('raw',te(pass),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unhex(salt),iterations:ITER,hash:'SHA-256'},k,256))}
const letters=n=>{let s='';while(n>0){s=String.fromCharCode(65+(n-1)%26)+s;n=Math.floor((n-1)/26)}return s};
class Bad extends Error{constructor(code,msg){super(msg);this.code=code}}

export function makeApi({sql,Core,Seed,adminPass,photos,schema='pannes',log=console.error,later=p=>p,site='https://github.com/ferfaouzi/Insta',pushHost=null,google='',googleGet,live=null}){
 if(!/^[a-z_]{3,30}$/.test(schema))throw new Error('schema');
 const T={};['docs','tokens','devices','fails','journal','abonnements','cles','compteurs'].forEach(t=>{T[t]=sql(schema+'.'+t)});   // « pannes » en production, « pannes_test » pour l'aperçu
 const read=async(q,k,id)=>{const r=(await q`select rev,data::text as data from ${T.docs} where kind=${k} and id=${id}`)[0];return r?{rev:Number(r.rev),doc:JSON.parse(r.data)}:null};
 const write=(q,k,id,rev,doc,uid)=>q`insert into ${T.docs}(kind,id,rev,data,author,updated) values(${k},${id},${rev},${JSON.stringify(doc)}::text::json,${uid},now()) on conflict(kind,id) do update set rev=excluded.rev,data=excluded.data,author=excluded.author,updated=excluded.updated`;
 const users=async q=>(await q`select id,rev,data::text as data from ${T.docs} where kind='u'`).map(r=>({id:r.id,rev:Number(r.rev),doc:JSON.parse(r.data)}));
 const maxRev=async q=>Number((await q`select coalesce(max(rev),0) as m from ${T.docs}`)[0].m);
 const lock=q=>q`select pg_advisory_xact_lock(20270)`;   // une seule écriture à la fois : les numéros de version restent dans l'ordre

 /* Première mise en route : machines, pièces, listes et compte administrateur. Le mot de passe provisoire vient d'un secret, jamais du code. */
 let ready=null;
 const setup=()=>ready=ready||(async()=>{
  if(await maxRev(sql))return;if(!adminPass||Core.pwRule(adminPass,'admin'))throw new Bad(503,'Serveur pas encore configuré : le secret ADMIN_PASS manque ou est trop simple (8 caractères, lettres et chiffres)');
  const salt=hex(crypto.getRandomValues(new Uint8Array(16))),pw={salt,iter:ITER,hash:await pbkdf2(adminPass,salt)};
  await sql.begin(async q=>{await lock(q);if(await maxRev(q))return;let rev=0;for(const [k,d] of Seed.docs()){if(k==='f')continue;const doc=k==='u'?{...d,pw,mustChange:true}:k==='e'?{...d,avail:'ok',availLog:[]}:d;await write(q,k,d.id,++rev,doc,'')}});
 })().catch(e=>{ready=null;throw e});

 async function login(b,ip){
  const name=Core.low(b.login).slice(0,60),pass=String(b.pass||'').slice(0,200),keys=[['ip|'+ip+'|'+name,10,'5 minutes'],['nom|'+name,60,'30 minutes']];
  for(const [k,max,t] of keys){const f=(await sql`select n from ${T.fails} where k=${k} and t>now()-${t}::text::interval`)[0];if(f&&f.n>=max)return [429,{error:'Trop d’essais. Réessayez dans '+t+'.'}]}
  const row=(await users(sql)).find(r=>!r.doc._del&&Core.low(r.doc.login)===name),pw=row&&Core.goodPw(row.doc.pw)?row.doc.pw:null;
  const calc=await pbkdf2(pass,pw?pw.salt:'00'.repeat(16));   // même durée si le compte n'existe pas
  if(!pw||!equal(calc,pw.hash)||typeof b.device!=='string'||!/^\w{4,60}$/.test(b.device)){
   for(const [k,,t] of keys)await sql`insert into ${T.fails} values(${k},1,now()) on conflict(k) do update set n=case when ${T.fails}.t>now()-${t}::text::interval then ${T.fails}.n+1 else 1 end,t=now()`;
   return [401,{error:'Identifiant ou mot de passe incorrect'}]}
  if(row.doc.active===false)return [403,{error:'Ce compte est désactivé'}];
  return open(row,b.device,keys)}
 /* Ouvre une session de 90 jours pour ce compte sur cet appareil. Seule l'empreinte du jeton est gardée. */
 async function open(row,device,keys){
  const token=hex(crypto.getRandomValues(new Uint8Array(32))),h=await sha(token);
  const n=await sql.begin(async q=>{await lock(q);for(const [k] of keys)await q`delete from ${T.fails} where k=${k}`;await q`delete from ${T.fails} where t<now()-interval '1 day'`;await q`delete from ${T.tokens} where expires<now()`;
   await q`insert into ${T.tokens} values(${h},${row.id},${device},now()+interval '90 days')`;
   await q`insert into ${T.devices}(id,n) select ${device},coalesce(max(n),0)+1 from ${T.devices} on conflict(id) do nothing`;return (await q`select n from ${T.devices} where id=${device}`)[0].n});
  return [200,{token,user:row.doc,rev:row.rev,code:letters(n)}]}

 /* Connexion Google : compte trouvé par son identifiant Google, sinon par l'adresse que l'administrateur a autorisée. */
 const secret=async()=>{await sql`insert into ${T.cles} values('nonce',${hex(crypto.getRandomValues(new Uint8Array(32)))}) on conflict(k) do nothing`;return (await sql`select v from ${T.cles} where k='nonce'`)[0].v};
 async function gmail(b){
  if(!google)throw new Bad(503,'La connexion Google n’est pas encore configurée');if(!b)return [200,{client:google,nonce:await newNonce(await secret())}];
  if(typeof b.device!=='string'||!/^\w{4,60}$/.test(b.device))throw new Bad(400,'Demande incorrecte');
  const g=await verifyGoogle(b.token,google,googleGet);if(!g||!await goodNonce(await secret(),g.nonce))return [401,{error:'Connexion Google refusée. Réessayez.'}];
  if(!(await sql`insert into ${T.fails} values(${'google|'+g.nonce},1,now()) on conflict(k) do nothing returning k`).length)return [401,{error:'Connexion Google déjà utilisée. Réessayez.'}];
  const L=(await users(sql)).filter(r=>!r.doc._del);let row=L.find(r=>r.doc.gsub===g.sub)||L.find(r=>!r.doc.gsub&&r.doc.email&&Core.low(r.doc.email)===g.email);
  if(!row)return [403,{error:'Votre compte n’est pas encore autorisé. Veuillez contacter l’administrateur.',unknown:true}];if(row.doc.active===false)return [403,{error:'Ce compte est désactivé'}];
  /* premier passage : l'identifiant Google, qui ne change jamais, est gardé ; le mot de passe provisoire n'est plus à changer */
  if(!row.doc.gsub||row.doc.mustChange)row=await sql.begin(async q=>{await lock(q);const o=await read(q,'u',row.id),doc={...o.doc,gsub:g.sub,mustChange:false},rev=await maxRev(q)+1;await write(q,'u',row.id,rev,doc,row.id);await q`insert into ${T.journal}(uid,device,kind,id,rev,champs) values(${row.id},${b.device},'u',${row.id},${rev},'compte Google relié')`;return {id:row.id,rev,doc}});
  return open(row,b.device,[])}

 async function auth(req){const t=(req.headers.get('authorization')||'').replace(/^Bearer /,'');if(!/^[0-9a-f]{64}$/.test(t))throw new Bad(401,'Connexion requise');
  const h=await sha(t),r=(await sql`select t.uid,t.device,d.data::text as data from ${T.tokens} t left join ${T.docs} d on d.kind='u' and d.id=t.uid where t.hash=${h} and t.expires>now()`)[0];
  if(!r)throw new Bad(401,'Connexion requise');const u=r.data&&JSON.parse(r.data);if(!u||u._del||u.active===false)throw Object.assign(new Bad(403,'Ce compte est désactivé'),{gone:true});return {user:u,hash:h,device:r.device}}

 /* ---- notifications ----
    Un abonnement ne sert que si la personne a encore une session ouverte sur cet appareil : déconnexion, mot de passe changé ou compte coupé l'arrêtent. */
 const HOST=/^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)$/;
 const goodEnd=e=>{try{const u=new URL(e);return e.length<1000&&((u.protocol==='https:'&&!u.port&&!u.username&&HOST.test(u.hostname))||(!!pushHost&&u.host===pushHost))}catch(x){return false}};
 let vap=null;const vapid=()=>vap=vap||(async()=>{await sql`insert into ${T.cles} values('vapid',${await newKey()}) on conflict(k) do nothing`;return JSON.parse((await sql`select v from ${T.cles} where k='vapid'`)[0].v)})().catch(e=>{vap=null;throw e});
 async function notif(a,b){
  if(!b)return [200,{key:(await vapid()).pub}];
  const e=String(b.endpoint||'');if(b.off){await sql`delete from ${T.abonnements} where endpoint=${e} and (uid=${a.user.id} or device=${a.device})`;return [200,{ok:true}]}
  if(b.test){const s=(await sql`select * from ${T.abonnements} where endpoint=${e} and uid=${a.user.id}`)[0];if(!s)throw new Bad(404,'Activez d’abord les notifications sur cet appareil');const c=await deliver(await vapid(),s,{title:'Notifications activées',body:'Cet appareil recevra les messages de '+a.user.name+'.',tag:'essai',open:null,urgent:true,ttl:300},site).catch(x=>{log(x);return 0});if(c<200||c>299)throw new Bad(502,'Le service de notification a refusé l’envoi ('+c+'). Désactivez puis réactivez');return [200,{ok:true}]}
  let ok=goodEnd(e)&&(b.mode==='all'||b.mode==='me');try{ok=ok&&unb64(b.p256dh).length===65&&unb64(b.auth).length===16}catch(x){ok=false}if(!ok)throw new Bad(400,'Abonnement incorrect');
  await sql`insert into ${T.abonnements}(endpoint,uid,device,p256dh,auth,mode,at) values(${e},${a.user.id},${a.device},${b.p256dh},${b.auth},${b.mode},now()) on conflict(endpoint) do update set uid=excluded.uid,device=excluded.device,p256dh=excluded.p256dh,auth=excluded.auth,mode=excluded.mode,at=now()`;
  await sql`delete from ${T.abonnements} where uid=${a.user.id} and endpoint not in (select endpoint from ${T.abonnements} where uid=${a.user.id} order by at desc limit 10)`;return [200,{ok:true}]}
 async function notify(who,list){
  const subs=await sql`select distinct s.* from ${T.abonnements} s join ${T.tokens} t on t.uid=s.uid and t.device=s.device and t.expires>now() where s.uid<>${who}`;if(!subs.length)return;
  const us=(await users(sql)).map(r=>r.doc).filter(u=>!u._del&&u.active!==false&&!u.mustChange),key=await vapid(),jobs=[];
  list.slice(0,20).forEach(x=>Core.notices(x.k,x.old,x.doc,us,who).forEach(n=>subs.forEach(s=>{if(s.uid===n.uid&&(n.me||s.mode==='all'))jobs.push([s,n.msg])})));
  for(let i=0;i<Math.min(jobs.length,200);i+=10)await Promise.all(jobs.slice(i,i+10).map(async([s,m])=>{try{const c=await deliver(key,s,m,site);if(c===404||c===410)await sql`delete from ${T.abonnements} where endpoint=${s.endpoint}`;else if(c<200||c>299)log(new Error('notification '+c))}catch(e){log(e)}}))}

 async function push(a,b){const news=[],r=await store(a,b,news);
  /* Une panne de notification ne doit jamais gêner l'enregistrement : la réponse part avant. */
  if(live&&r[1].res.some(x=>x.rev&&!x.conflict))later(live.send().catch(log));
  if(news.length)later(notify(a.user.id,news).catch(e=>{if(e&&e.code!=='42P01')log(e)}));return r}
 /* Numéro définitif, donné ici, une écriture à la fois. Celui du téléphone est gardé s'il est libre ; sinon le suivant du compteur. Un index unique de la base interdit tout doublon. */
 async function number(q,d,main,codeOf){
  const row=(await q`select n from ${T.compteurs} where k='bt'`)[0],last=Math.max(row?Number(row.n):Number((await q`select coalesce(max(substring(data->>'no' from '^\\d{1,9}')::bigint),0) as m from ${T.docs} where kind='f'`)[0].m),(+main.nextNo||1)-1);
  const n=Core.numOf(d.no),ok=/^\d{1,9}(-[A-Z]{1,4})?$/.test(String(d.no))&&n>0&&n<=last+500&&(n>last||!(await q`select 1 from ${T.docs} where kind='f' and data->>'no' ~ ${'^'+n+'(-|$)'} limit 1`).length);
  const m=ok?n:last+1,no=ok?d.no:m+'-'+await codeOf();await q`insert into ${T.compteurs}(k,n) values('bt',${Math.max(m,last)}) on conflict(k) do update set n=greatest(${T.compteurs}.n,excluded.n)`;return no}
 /* Raison d'un refus, en clair. */
 const why=(me,k,o,d,end)=>k==='f'&&o?o.status==='cancelled'?'Ce BT a été annulé':o.status==='done'?'Ce BT est déjà clôturé':d.status==='cancelled'&&(o.agent||o.recv)?Core.TAKEN:d.agent&&o.agent&&d.agent!==o.agent?'Ce BT est déjà pris en charge par '+o.agent:end?'Clôture refusée : un autre agent que celui qui a ouvert le BT doit signer':'Droits insuffisants':'Droits insuffisants';
 /* Fiche d'un collègue : ni mot de passe, ni adresse Gmail, ni réglages de droits. */
 const pub=(me,k,d)=>{if(k!=='u'||d.id===me.id)return d;const o={...d};delete o.pw;if(!Core.can(me,'users')){delete o.email;delete o.gsub;delete o.px}return o};
 async function store(a,b,news){
  if(!Array.isArray(b.docs)||b.docs.length>200)throw new Bad(400,'Demande incorrecte');
  return sql.begin(async q=>{await lock(q);const res=[];
   /* Toutes les fiches concernées sont lues en une fois, et écrites en une fois : un import de 100 machines ne fait plus 300 allers-retours. */
   const seen=new Map(),ask=b.docs.filter(x=>x&&typeof x.k==='string'&&typeof x.id==='string').map(x=>({k:x.k,i:x.id}));
   b.docs.forEach(x=>{if(x&&(x.k==='i'||x.k==='t')&&x.doc&&Array.isArray(x.doc.parts))x.doc.parts.slice(0,100).forEach(p=>{if(p&&typeof p.pid==='string')ask.push({k:'p',i:p.pid})})});
   if(ask.length)(await q`select d.kind,d.id,d.rev,d.data::text as data from ${T.docs} d join (select distinct * from json_to_recordset(${JSON.stringify(ask)}::text::json) as z(k text,i text)) w on d.kind=w.k and d.id=w.i`).forEach(r=>seen.set(r.kind+':'+r.id,{rev:Number(r.rev),doc:JSON.parse(r.data)}));
   let wait=new Map(),trace=[];
   const flush=async()=>{if(wait.size){const L=[...wait.values()];wait=new Map();await q`insert into ${T.docs}(kind,id,rev,data,author,updated) select w.k,w.i,w.r,w.d::json,${me.id},now() from json_to_recordset(${JSON.stringify(L)}::text::json) as w(k text,i text,r bigint,d text) on conflict(kind,id) do update set rev=excluded.rev,data=excluded.data,author=excluded.author,updated=excluded.updated`}
    if(trace.length){const L=trace;trace=[];await q`insert into ${T.journal}(uid,device,kind,id,rev,champs) select ${me.id},${a.device},w.k,w.i,w.r,w.c from json_to_recordset(${JSON.stringify(L)}::text::json) as w(k text,i text,r bigint,c text) order by w.r`}};let rev=await maxRev(q);const main=await read(q,'s','main'),D={s:{main:main?main.doc:{}}};
   let me=(await read(q,'u',a.user.id)).doc;
   const codeOf=async()=>letters((await q`select n from ${T.devices} where id=${a.device}`)[0].n);
   for(const x of b.docs){
    if(!x||Core.KINDS.indexOf(x.k)<0||!x.doc||typeof x.id!=='string'||x.doc.id!==x.id){res.push({denied:'Fiche incorrecte'});continue}
    const old=seen.get(x.k+':'+x.id)||null;let d=x.doc;
    /* Le mot de passe d'une autre personne ne change que par une remise à zéro (à changer à la première connexion). Sinon c'est une vieille copie gardée sur l'appareil de l'administrateur : on garde celui du serveur. */
    if(x.k==='u'&&old&&!d._del&&(!d.pw||x.id!==me.id&&Core.can(me,'users')&&!d.mustChange&&Core.goodPw(old.doc.pw)))d={...d,pw:old.doc.pw};
    d=Core.keepCosts(me,x.k,old&&old.doc,d,D.s.main,id=>(seen.get('p:'+id)||{}).doc,b.v>=22);
    if(old&&JSON.stringify(old.doc)===JSON.stringify(d)){res.push({rev:old.rev});continue}
    /* Même création envoyée deux fois (réponse perdue, double appui) : un seul BT, avec le numéro déjà donné. */
    if(old&&!x.rev&&x.k==='f'&&old.doc.declarantId===me.id&&old.doc.createdAt===d.createdAt&&JSON.stringify({...old.doc,no:'',log:0})===JSON.stringify({...d,no:'',log:0})){res.push({rev:old.rev,doc:Core.hideCosts(me,x.k,old.doc)});continue}
    if(old&&old.rev!==x.rev){let o={...old.doc};o=pub(me,x.k,o);o=Core.hideCosts(me,x.k,o);if(x.k==='a'){res.push({denied:'Droits insuffisants'});continue}res.push({conflict:true,rev:old.rev,doc:o});continue}
    /* Clôture d'un BT : les signatures enregistrées sont relues dans la base, jamais crues sur parole. */
    const end=x.k==='f'&&old&&old.doc.status!=='done'&&d.status==='done';
    if(end){await flush();D.b={};(await q`select data::text as data from ${T.docs} where kind='b' and data->>'fid'=${x.id}`).forEach(r=>{const b=JSON.parse(r.data);D.b[b.id]=b})}
    if(!Core.mayWrite(me,x.k,old&&old.doc,d,D)){res.push({denied:why(me,x.k,old&&old.doc,d,end)});continue}
    if(!old&&x.k==='b')d={...d,srvAt:Date.now()};   // heure du serveur, à côté de celle du téléphone
    if(x.k==='u'){await flush();const L=await users(q);
     if(old&&old.doc.role==='admin'&&!old.doc._del&&old.doc.active!==false&&(d._del||d.role!=='admin'||d.active===false)&&!L.some(r=>r.id!==x.id&&!r.doc._del&&r.doc.role==='admin'&&r.doc.active!==false)){res.push({denied:'Il faut garder au moins un administrateur'});continue}
     if(!d._del){if(!Core.goodPw(d.pw)||!Core.ROLES[d.role]||!/^[a-z0-9._-]{3,30}$/.test(Core.low(d.login))||L.some(r=>r.id!==x.id&&!r.doc._del&&(Core.low(r.doc.login)===Core.low(d.login)||(d.email&&Core.low(r.doc.email)===Core.low(d.email))))){res.push({denied:'Identifiant ou adresse Gmail déjà utilisé'});continue}
      if(old&&JSON.stringify(old.doc.pw)!==JSON.stringify(d.pw))await q`delete from ${T.tokens} where uid=${x.id} and hash<>${a.hash}`}}
    let ren=x.k==='b'&&!old?d:null;
    if(x.k==='f'&&!old&&!d._del){await flush();const no=await number(q,d,D.s.main,codeOf);
     if(no!==d.no){const was=d.no;d=ren={...d,no,log:(d.log||[]).concat([{id:Core.uid(),at:Date.now(),by:'Serveur',what:'Numéro attribué',note:no+' (provisoire : '+was+')'}])};
      for(const r of await q`select id,data::text as data from ${T.docs} where kind='b' and data->>'fid'=${x.id}`){const b=JSON.parse(r.data);if(b.no===was){b.no=no;await write(q,'b',r.id,++rev,b,me.id);seen.set('b:'+r.id,{rev,doc:b})}}}}
    ++rev;seen.set(x.k+':'+x.id,{rev,doc:d});wait.set(x.k+':'+x.id,{k:x.k,i:x.id,r:rev,d:JSON.stringify(d)});
    const ch=old?Object.keys({...old.doc,...d}).filter(k=>JSON.stringify(old.doc[k])!==JSON.stringify(d[k])).join(','):'création';
    if((x.k==='f'||x.k==='n'||x.k==='r'||x.k==='b')&&!d._del)news.push({k:x.k,old:old&&old.doc,doc:d});
    if(x.k!=='a')trace.push({k:x.k,i:x.id,r:rev,c:d._del?'suppression':ch});
    if(x.k==='s')D.s.main=d;if(x.k==='u'&&x.id===me.id)me=d;res.push(ren?{rev,doc:Core.hideCosts(me,x.k,ren)}:{rev})}
   await flush();return [200,{res}]})}

 async function pull(a,since){const rows=await sql`select kind,id,rev,data::text as data from ${T.docs} where rev>${since} order by rev limit 400`,audit=Core.can(a.user,'audit');let see=()=>true;
  /* Personne limitée à ses BT ou à son site : les autres BT, leurs interventions et leurs signatures ne partent pas du serveur. */
  if(a.user.role!=='admin'&&(!Core.can(a.user,'all')||(a.user.only&&a.user.site))){const F={};rows.forEach(r=>{if(r.kind==='f')F[r.id]=JSON.parse(r.data)});const need=[...new Set(rows.filter(r=>r.kind==='i'||r.kind==='b').map(r=>(r.fid=JSON.parse(r.data).fid)).filter(x=>x&&!F[x]))];
   if(need.length)(await sql`select id,data::text as data from ${T.docs} where kind='f' and id in ${sql(need)}`).forEach(r=>{F[r.id]=JSON.parse(r.data)});see=r=>r.kind==='f'?Core.sees(a.user,F[r.id]):r.kind==='i'||r.kind==='b'?!F[r.fid]||Core.sees(a.user,F[r.fid]):true}
  return [200,{docs:rows.filter(r=>(r.kind!=='a'||audit)&&see(r)).map(r=>{const d=pub(a.user,r.kind,JSON.parse(r.data));return {k:r.kind,id:r.id,rev:Number(r.rev),doc:Core.hideCosts(a.user,r.kind,d)}}),next:rows.length?Number(rows[rows.length-1].rev):since,more:rows.length===400}]}

 const body=async(req,max)=>{if(+(req.headers.get('content-length')||0)>max)throw new Bad(413,'Envoi trop gros');const t=await req.text();if(t.length>max)throw new Bad(413,'Envoi trop gros');try{const o=JSON.parse(t||'{}');if(o&&typeof o==='object')return o}catch(e){}throw new Bad(400,'Demande incorrecte')};
 const HEAD={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Allow-Methods':'GET, POST','Access-Control-Max-Age':'7200','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'};
 const send=(c,o)=>new Response(JSON.stringify(o),{status:c,headers:{...HEAD,'Content-Type':'application/json; charset=utf-8'}});
 return async function handle(req){
  try{
   if(req.method==='OPTIONS')return new Response(null,{status:204,headers:HEAD});
   const u=new URL(req.url),p=u.pathname.replace(/^\/functions\/v1/,''),post=req.method==='POST';
   if(p==='/api/health'){await setup();return send(200,{app:'insta',v:3,google:!!google})}
   if(p==='/api/login'&&post){await setup();const ip=(req.headers.get('x-forwarded-for')||'?').split(',')[0].trim().slice(0,60);return send(...await login(await body(req,1e5),ip))}
   if(p==='/api/google'){await setup();return send(...await gmail(post?await body(req,2e4):null))}
   const a=await auth(req);
   if(p==='/api/logout'&&post){await sql`delete from ${T.tokens} where hash=${a.hash}`;await sql`delete from ${T.abonnements} where uid=${a.user.id} and device=${a.device}`.catch(()=>{});return send(200,{ok:true})}
   if(p==='/api/push'&&post)return send(...await push(a,await body(req,8e6)));
   if(a.user.mustChange)throw new Bad(403,'Changez d’abord votre mot de passe');
   if(p==='/api/notif')return send(...await notif(a,post?await body(req,1e4):null));
   if(p==='/api/pull')return send(...await pull(a,Math.max(0,parseInt(u.searchParams.get('since'),10)||0)));
   if(p==='/api/live')return send(200,live?await live.info():{});
   const m=/^\/api\/photo\/([A-Za-z0-9_-]{1,80})$/.exec(p);
   if(m&&post){if(!Core.can(a.user,'create')&&!Core.can(a.user,'work')&&!Core.can(a.user,'part')&&!Core.can(a.user,'close'))throw new Bad(403,'Droits insuffisants');const d=(await body(req,4e6)).data;if(!/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(d||''))throw new Bad(400,'Photo incorrecte');await photos.put(m[1],d);return send(200,{ok:true})}
   if(m){const d=await photos.get(m[1]);if(!d)throw new Bad(404,'Photo absente');return new Response(d,{headers:{...HEAD,'Content-Type':'text/plain'}})}
   throw new Bad(404,'Adresse inconnue');
  }catch(e){if(e instanceof Bad)return send(e.code,{error:e.message,...(e.gone?{gone:true}:{})});log(e);return send(500,{error:'Erreur du serveur'})}}}
