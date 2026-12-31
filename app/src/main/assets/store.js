/* Stockage local (SQLite sur Android, IndexedDB sur PC) et synchronisation avec le serveur, si l'usine en a un. */
(function(){
'use strict';
const C=Core,N=window.Native||null;
if(N&&N.sha256&&C.sha256('abc').slice(0,8)!=='ba7816bf'){ // moteur JavaScript défaillant : Java fait le calcul
 C.fast.sha256=s=>N.sha256(s);C.fast.pbkdf2=(p,salt,n)=>N.pbkdf2(p,salt,n)}
const D=C.empty(),M={};             // D : fiches ; M : état de synchronisation de chaque fiche
const mk=(k,id)=>k+':'+id;
let idb=null;
const rq=r=>new Promise((ok,ko)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const b64=s=>s.slice(s.indexOf(',')+1);

const android={
 async open(){},
 async load(){let last=0,out=[];for(;;){const t=N.page(last);if(!t)throw new Error('read');const p=JSON.parse(t);out=out.concat(p.rows);if(!p.rows.length)return out;last=p.last}},
 async commit(rows,wipe){return N.commit(JSON.stringify(rows),!!wipe)},
 async meta(k){return N.meta(k)||''}, async setMeta(k,v){return N.setMeta(k,v)},
 async photoPut(id,url,dirty){return N.photoPut(id,b64(url),dirty)},
 async photoGet(id){const t=N.photoGet(id);return t?(id.slice(0,2)==='dc'?'data:application/pdf;base64,':'data:image/jpeg;base64,')+t:''},
 async photoList(dirty){return JSON.parse(N.photoList(dirty))}
};
const browser={
 async open(){idb=await new Promise((ok,ko)=>{const r=indexedDB.open('insta',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('docs');d.createObjectStore('meta');d.createObjectStore('photos',{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)})},
 async load(){return rq(idb.transaction('docs').objectStore('docs').getAll())},
 commit(rows,wipe){return new Promise(ok=>{const t=idb.transaction('docs','readwrite'),s=t.objectStore('docs');if(wipe)s.clear();rows.forEach(r=>s.put(r,mk(r[0],r[1])));t.oncomplete=()=>ok(true);t.onerror=t.onabort=()=>ok(false)})},
 async meta(k){return (await rq(idb.transaction('meta').objectStore('meta').get(k)))||''},
 async setMeta(k,v){await rq(idb.transaction('meta','readwrite').objectStore('meta').put(v,k));return true},
 async photoPut(id,url,dirty){await rq(idb.transaction('photos','readwrite').objectStore('photos').put({id,url,dirty:dirty?1:0,at:Date.now()}));return true},
 async photoGet(id){const p=await rq(idb.transaction('photos').objectStore('photos').get(id));return p?p.url:''},
 async photoList(dirty){return (await rq(idb.transaction('photos').objectStore('photos').getAll())).filter(p=>!dirty||p.dirty).map(p=>p.id)}
};
const A=N?android:browser;
/* Une écriture à la fois : deux clics rapides ne peuvent pas se croiser. */
let chain=Promise.resolve();const queue=fn=>{const p=chain.then(fn);chain=p.catch(()=>{});return p};

const row=(k,id,doc,m)=>[k,id,JSON.stringify(doc),m.rev,m.base?JSON.stringify(m.base):null,m.dirty,m.by||null];
async function write(list,wipe){const ok=await A.commit(list.map(x=>row(x.k,x.id,x.doc,x.m)),wipe);if(!ok)return false;if(wipe)C.KINDS.forEach(k=>{Object.keys(D[k]).forEach(i=>{delete D[k][i];delete M[mk(k,i)]})});list.forEach(x=>{D[x.k][x.id]=x.doc;M[mk(x.k,x.id)]=x.m});return true}
/* Modification locale : la mémoire n'est changée qu'après l'écriture réussie sur le disque. */
const local=(puts,by)=>puts.map(p=>{const k=p[0],doc=p[1],id=doc.id,m=M[mk(k,id)]||{rev:0,dirty:0,base:null};return {k,id,doc,m:{rev:m.rev,dirty:1,by:by||'',base:m.dirty?m.base:(D[k][id]||null)}}});
const S={D,M,photoCache:{},server:'',code:'',tokens:{},state:{last:0,err:'',busy:false},onChange(){},onAlert(){},onGone(){},
 async init(){await A.open();const rows=await A.load();rows.forEach(r=>{if(!D[r[0]])return;D[r[0]][r[1]]=JSON.parse(r[2]);M[mk(r[0],r[1])]={rev:r[3],base:r[4]?JSON.parse(r[4]):null,dirty:r[5],by:r[6]}});
  S.server=await A.meta('server');S.code=await A.meta('code');try{S.tokens=JSON.parse(await A.meta('tokens')||'{}')}catch(e){S.tokens={}}S.state.last=+(await A.meta('lastSync'))||0;return rows.length},
 seed(){return queue(()=>write(Seed.docs().map(x=>({k:x[0],id:x[1].id,doc:x[1],m:{rev:0,dirty:0,base:null,by:''}}))))},
 run(user,name,args){return queue(async()=>{const r=C.run(D,user,name,args);if(r.puts.length&&!await write(local(r.puts,user.id)))throw new C.Err('Non enregistré ! Libérez de l’espace sur l’appareil');S.kick();return r.result})},
 putLocal(puts,by){return queue(()=>write(local(puts,by)))},
 replaceAll(docs){return queue(()=>write(docs.filter(x=>D[x[0]]&&x[1]&&x[1].id).map(x=>({k:x[0],id:x[1].id,doc:x[1],m:{rev:0,dirty:0,base:null,by:''}})),true))},
 meta:k=>A.meta(k), setMeta:(k,v)=>A.setMeta(k,String(v)),
 async photoAdd(url){const id='ph'+C.uid();if(!await A.photoPut(id,url,true))throw new C.Err('Photo non enregistrée ! Libérez de l’espace sur l’appareil');S.photoCache[id]=url;S.kick();return id},
 /* Un PDF joint à un document : gardé comme une photo, jamais en mémoire. */
 async fileAdd(url){const id='dc'+C.uid();if(!await A.photoPut(id,url,true))throw new C.Err('Fichier non enregistré ! Libérez de l’espace sur l’appareil');S.kick();return id},
 photoRaw:(id,url,dirty)=>A.photoPut(id,url,dirty), photoIds:d=>A.photoList(!!d),
 async photo(id){if(S.photoCache[id])return S.photoCache[id];let u=await A.photoGet(id);if(!u&&S.server){const t=S.token();if(t)try{const r=await http('/api/photo/'+id,{token:t,raw:true,timeout:id.slice(0,2)==='dc'?120000:undefined});if(r.ok){u=await r.text();await A.photoPut(id,u,false)}}catch(e){}}if(u&&id.slice(0,2)!=='dc'){const K=Object.keys(S.photoCache);if(K.length>40)delete S.photoCache[K[0]];S.photoCache[id]=u}return u},
 user:null, token(){return S.user&&S.tokens[S.user.id]||''},
 pending(){let n=0,d=0;for(const k in M){if(M[k].dirty===1)n++;else if(M[k].dirty===2)d++}return {n,denied:d}},
 kick(){if(!S.server)return;clearTimeout(S._t);S._t=setTimeout(()=>S.sync(),1200)}
};
async function http(path,o){o=o||{};const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),o.timeout||20000);try{const r=await fetch((o.url||S.server)+path+(window.CONFIG&&CONFIG.region?(path.indexOf('?')<0?'?':'&')+'forceFunctionRegion='+CONFIG.region:''),{method:o.body?'POST':'GET',headers:Object.assign({},o.body?{'Content-Type':'application/json'}:{},o.token?{Authorization:'Bearer '+o.token}:{}),body:o.body?JSON.stringify(o.body):undefined,signal:ctl.signal});if(o.raw)return r;const j=await r.json().catch(()=>({}));j._status=r.status;if(r.status===403&&j.gone)S.gone=true;return j}finally{clearTimeout(t)}}
S.http=http;
async function deviceId(){let d=await A.meta('device');if(!d){d='d'+C.uid();await A.setMeta('device',d)}return d}
/* Connexion au serveur. Rend {user} si acceptée, {refused} si le mot de passe est faux, {offline} si le serveur ne répond pas. */
S.remoteLogin=async(url,login,pass)=>{let r;try{r=await http('/api/login',{url,body:{login,pass,device:await deviceId()},timeout:6000})}catch(e){return {offline:true}}return opened(r)};
async function opened(r){
 if(r._status===401||r._status===403||r._status===429)return {refused:r.error||'Identifiant ou mot de passe incorrect'};if(!r.token)return {offline:true};
 await queue(async()=>{const m=M['u:'+r.user.id];if(!m||!m.dirty||!S.server)await write([{k:'u',id:r.user.id,doc:r.user,m:{rev:r.rev,dirty:0,base:null}}])});S.tokens[r.user.id]=r.token;await A.setMeta('tokens',JSON.stringify(S.tokens));S.code=r.code;await A.setMeta('code',r.code);return {user:D.u[r.user.id]}}
S.link=async(url,login,pass)=>{url=url.trim().replace(/\/+$/,'');if(!/^https?:\/\/[^\s/]+/.test(url))throw new C.Err('Adresse du serveur incorrecte, exemple : http://192.168.1.20:8080');
 let h;try{h=await http('/api/health',{url,timeout:6000})}catch(e){throw new C.Err('Le serveur ne répond pas à cette adresse')}if(h.app!=='insta')throw new C.Err('Cette adresse n’est pas un serveur Pannes');
 const r=await S.remoteLogin(url,login,pass);if(r.offline)throw new C.Err('Le serveur ne répond pas à cette adresse');if(r.refused)throw new C.Err(r.refused);
 if(S.pending().n&&r.user.role!=='admin')throw new C.Err('Cet appareil contient déjà des données : reliez-le avec un compte administrateur du serveur');
 await queue(()=>write(Object.keys(M).filter(k=>M[k].dirty).map(k=>{const i=k.indexOf(':'),kk=k.slice(0,i),id=k.slice(i+1);return {k:kk,id,doc:D[kk][id],m:Object.assign({},M[k],{by:r.user.id,dirty:kk==='u'&&id===r.user.id?0:1})}})));
 /* Les pannes d'exemple de la version 2.0 n'existent pas sur le serveur. */
 await queue(()=>write(Object.keys(D.f).filter(id=>D.f[id].sample&&!M['f:'+id].dirty&&!M['f:'+id].rev).map(id=>({k:'f',id,doc:{id,_del:true},m:{rev:0,dirty:0,base:null}}))));
 S.server=url;await A.setMeta('server',url);await A.setMeta('cursor','0');return r.user};
/* Déconnexion : le serveur oublie la session, sauf s'il reste des fiches de cette personne à envoyer. */
S.logout=async id=>{const t=S.tokens[id];if(!t||!S.server||Object.keys(M).some(k=>M[k].dirty===1&&M[k].by===id))return false;if((await A.photoList(true)).length)return false;delete S.tokens[id];await A.setMeta('tokens',JSON.stringify(S.tokens));try{await http('/api/logout',{token:t,body:{},timeout:6000})}catch(e){return false}return true};
S.unlink=async()=>{S.server='';S.code='';S.tokens={};await A.setMeta('server','');await A.setMeta('code','');await A.setMeta('tokens','{}')};

const mergeIn=(k,id,theirs,rev)=>{const cur=D[k][id],m=M[mk(k,id)];if(!m||!m.dirty)return [{k,id,doc:theirs,m:{rev,dirty:0,base:null}}];
 const g=C.merge(m.base,cur,theirs),dirty=JSON.stringify(g.doc)!==JSON.stringify(theirs)?1:0,out=[{k,id,doc:g.doc,m:{rev,dirty,by:m.by,base:dirty?theirs:null}}];
 if(k==='u'&&cur.pw&&!theirs.pw)out[0].doc.pw=cur.pw;
 /* Disponibilité : la plus récente. Aide et passation : le serveur décide, sans conflit à trancher. */
 if(k==='v'){const o=cur.at>theirs.at;return [{k,id,doc:o?cur:theirs,m:{rev,dirty:o?1:0,by:m.by,base:o?theirs:null}}]}
 const cf='udowzjx'.indexOf(k)>=0?[]:g.conflicts.filter(c=>['log','nextNo'].concat(k==='k'?['ver','upd','val','st']:[]).indexOf(c.k)<0);if(cf.length){const c={id:C.uid(),at:Date.now(),kind:k,ref:id,label:(k==='y'?'Non-conformité '+theirs.no:k==='k'?'Document '+theirs.title:theirs.no?'Panne '+theirs.no:theirs.ref||theirs.name||(k==='q'?'Production du '+theirs.day:'Réglages')),who:m.by&&D.u[m.by]?D.u[m.by].name:'',fields:cf};out.push({k:'c',id:c.id,doc:c,m:{rev:0,dirty:1,by:m.by,base:null}})}return out};
let again=false;
/* Connexion faite sans réseau : la session du serveur est ouverte dès qu'il répond. Le mot de passe reste en mémoire, jamais sur le disque. */
S.later=null;
S.sync=async()=>{if(!S.server||!S.user)return;if(S.state.busy){again=true;return}S.state.busy=true;S.state.err='';S.gone=false;let changed=false;const alerts=[];
 try{
  if(!S.token()&&S.later&&S.later.id===S.user.id){const r=await S.remoteLogin(S.server,S.later.login,S.later.pass);if(r.offline)throw new Error('offline');S.later=null;if(r.refused)throw new C.Err('Le serveur refuse la connexion : '+r.refused+'. Déconnectez-vous puis reconnectez-vous')}
  for(let turn=0;turn<30;turn++){
   const by={};Object.keys(M).forEach(k=>{if(M[k].dirty===1){const t=S.tokens[M[k].by]?M[k].by:'';if(t)(by[t]=by[t]||[]).push(k)}});const who=Object.keys(by)[0];if(!who)break;
   const keys=by[who].sort((a,b)=>'uspehgtnbfirmcaqvdowjzykx'.indexOf(a[0])-'uspehgtnbfirmcaqvdowjzykx'.indexOf(b[0])).slice(0,150),sent=keys.map(k=>{const i=k.indexOf(':');return {k:k.slice(0,i),id:k.slice(i+1),rev:M[k].rev,doc:D[k.slice(0,i)][k.slice(i+1)]}});
   /* Le mot de passe d'une autre personne n'est envoyé que s'il vient d'être remis à zéro ici : la copie locale peut être ancienne. */
   const slim=s=>{const b=M[mk(s.k,s.id)].base;if(s.k!=='u'||s.id===who||!b||JSON.stringify(b.pw)!==JSON.stringify(s.doc.pw))return s;const d=Object.assign({},s.doc);delete d.pw;return Object.assign({},s,{doc:d})};
   const snap=sent.map(s=>JSON.stringify(s.doc)),r=await http('/api/push',{token:S.tokens[who],body:{docs:sent.map(slim),v:30}});
   if(r._status===401){delete S.tokens[who];await A.setMeta('tokens',JSON.stringify(S.tokens));if(S.user&&who===S.user.id)throw new C.Err('Session du serveur expirée : déconnectez-vous puis reconnectez-vous');continue}
   if(r._status===403&&r.gone){delete S.tokens[who];await A.setMeta('tokens',JSON.stringify(S.tokens));if(who===S.user.id)throw new C.Err('Ce compte a été désactivé');S.gone=false;continue}
   if(!r.res)throw new C.Err(r.error||'Réponse du serveur incorrecte');
   await queue(async()=>{const w=[];r.res.forEach((x,i)=>{const s=sent[i],m=M[mk(s.k,s.id)];if(x.rev&&!x.conflict){const same=JSON.stringify(D[s.k][s.id])===snap[i],doc=x.doc||s.doc;w.push(same?{k:s.k,id:s.id,doc,m:{rev:x.rev,dirty:0,base:null}}:{k:s.k,id:s.id,doc:x.doc?C.merge(s.doc,D[s.k][s.id],x.doc).doc:D[s.k][s.id],m:{rev:x.rev,dirty:1,by:m.by,base:doc}})}
     else if(x.conflict)w.push(...mergeIn(s.k,s.id,x.doc,x.rev));else w.push({k:s.k,id:s.id,doc:D[s.k][s.id],m:Object.assign({},m,{dirty:2,why:x.denied})})});if(!await write(w))throw new C.Err('Non enregistré ! Libérez de l’espace sur l’appareil')});changed=true}
  const tk=S.token();if(!tk)throw new C.Err('Connectez-vous avec le serveur joignable pour synchroniser');
  let cur=+(await A.meta('cursor'))||0;const first=!cur;
  /* Appareil partagé, nouveau rôle, ou nouvelle version qui connaît plus de sortes de fiches (v23 : préventif, v25 : causes, v26 : compteurs, v28 : fiches du BT) : ce qui était masqué pour la personne précédente est relu une fois. */
  const acc=()=>['audit','cost','all','prod','relais','nc','ncd','docv','msg'].filter(p=>C.can(S.user,p)).concat(S.user.only&&S.user.site?'s-'+S.user.site:'tous','v23','v25','v26','v28','v32','v33','v35','sv-'+C.low(S.user.service).replace(/,/g,' '),'u-'+S.user.id).join(),had=(await A.meta('access')),now=acc(),refill=!!cur&&now.split(',').some(p=>p&&had.split(',').indexOf(p)<0);if(refill)cur=0;
  for(;;){const r=await http('/api/pull?since='+cur,{token:tk});if(r._status===401){delete S.tokens[S.user.id];await A.setMeta('tokens',JSON.stringify(S.tokens));throw new C.Err('Session du serveur expirée : déconnectez-vous puis reconnectez-vous')}if(!r.docs)throw new C.Err(r.error||'Réponse du serveur incorrecte');
   await queue(async()=>{const w=[];r.docs.forEach(x=>{if(!D[x.k])return;const m=M[mk(x.k,x.id)];if(m&&(m.rev>x.rev||(m.rev===x.rev&&!(refill&&(x.k==='p'||x.k==='i'||x.k==='s'||x.k==='t'||x.k==='k')))))return;if(x.k==='f'&&!first&&!D.f[x.id]&&x.doc.prio==='A'&&x.doc.status==='new')alerts.push(x.doc);if(x.k==='u'&&!x.doc.pw&&D.u[x.id]&&D.u[x.id].pw&&(!m||!m.dirty)){if(!x.doc._del)x.doc.pw=D.u[x.id].pw}w.push(...mergeIn(x.k,x.id,x.doc,x.rev))});if(w.length){changed=true;if(!await write(w))throw new C.Err('Non enregistré ! Libérez de l’espace sur l’appareil')}cur=r.next;if(!refill||!r.more)await A.setMeta('cursor',String(cur))});if(!r.more)break}
  if(now!==had)await A.setMeta('access',now);
  const meNow=D.u[S.user.id];if(meNow&&!meNow._del&&meNow!==S.user){S.user=meNow;if(acc()!==now)again=true}
  for(const id of await A.photoList(true)){const u=await A.photoGet(id);if(!u)continue;const r=await http('/api/photo/'+id,{token:tk,body:{data:u},timeout:id.slice(0,2)==='dc'?240000:60000});if(r.ok)await A.photoPut(id,u,false)}
  S.state.last=Date.now();await A.setMeta('lastSync',String(S.state.last));direct();
 }catch(e){S.state.err=e instanceof C.Err?e.message:'Serveur injoignable. Tout reste enregistré sur cet appareil.'}
 S.state.busy=false;if(S.gone){delete S.tokens[S.user.id];await A.setMeta('tokens',JSON.stringify(S.tokens));S.onGone();return}if(changed||alerts.length)S.onChange();else S.onChange('state');if(alerts.length)S.onAlert(alerts);if(again){again=false;S.kick()}};
/* Fiches refusées par le serveur (droits) : reprendre la version du serveur. */
S.dropDenied=()=>queue(async()=>{const w=[];Object.keys(M).filter(k=>M[k].dirty===2).forEach(k=>{const i=k.indexOf(':'),kk=k.slice(0,i),id=k.slice(i+1),m=M[k];w.push({k:kk,id,doc:m.rev&&m.base?m.base:{id,_del:true},m:{rev:m.rev,dirty:0,base:null}})});await write(w)});
/* Direct : le serveur signale par WebSocket qu'il y a du nouveau ; l'appareil relit alors avec sa propre session. Sans WebSocket, la lecture régulière continue. */
S.direct={on:false};let ws=null,beat=0,tries=0,retry=0,want=0;
const later=()=>{clearInterval(beat);ws=null;if(S.direct.on){S.direct.on=false;S.onChange('state')}clearTimeout(retry);if(S.user&&S.server)retry=setTimeout(direct,Math.min(6e4,2000*Math.pow(2,tries++)))};
async function direct(){if(ws||!S.server||!S.user||typeof WebSocket==='undefined')return;ws=true;let r;try{r=await http('/api/live',{token:S.token()})}catch(e){return later()}if(!r.url){ws=null;return}if(!S.user){ws=null;return}
 let w;try{w=ws=new WebSocket(r.url)}catch(e){return later()}const say=(topic,event,payload)=>w.send(JSON.stringify({topic,event,payload,ref:String(++want),join_ref:'1'})),T='realtime:'+r.topic;
 w.onopen=()=>{say(T,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},private:false}});beat=setInterval(()=>{if(w.readyState===1)say('phoenix','heartbeat',{})},25e3)};
 w.onmessage=e=>{let x;try{x=JSON.parse(e.data)}catch(q){return}if(x.topic!==T)return;if(x.event==='phx_reply'&&x.payload&&x.payload.status==='ok'&&!S.direct.on){S.direct.on=true;tries=0;S.onChange('state')}else if(x.event==='broadcast'){clearTimeout(S._d);S._d=setTimeout(()=>S.sync(),150+Math.random()*500)}else if(x.event==='phx_error'||x.event==='phx_close')w.close()};
 w.onclose=()=>{if(ws===w)later()};w.onerror=()=>{try{w.close()}catch(e){}}}
S.undirect=()=>{clearTimeout(retry);const w=ws;ws=null;clearInterval(beat);S.direct.on=false;if(w&&w.close)w.close()};
window.Store=S;
})();
