'use strict';
/* Espace agent : la feuille du bon de travail, et rien d'autre. Tout compte qui n'est pas administrateur arrive ici.
   Déclarant : feuille rose vide. Intervenant : feuilles jaunes à traiter. Les droits sont dans core.js et vérifiés par le serveur. */
const SIMNO='Prévisualisation : rien n’est enregistré';
function agentOn(){return !!me&&me.role!=='admin'}
const AGV=['sheet','bt','todo','mes','moi','pw'];
const works=()=>can('work')||can('close');
/* Écran d'arrivée selon les droits réels de la personne. */
const agHome=()=>can('work')?{v:'todo',p:{}}:can('create')?{v:'sheet',p:{}}:can('close')?{v:'todo',p:{}}:{v:'mes',p:{}};
const agGuard=()=>{if(AGV.indexOf(view.v)>=0&&!(view.v==='sheet'&&!view.p.id&&!can('create'))&&!(view.v==='todo'&&!works()))return;const id=view.p&&view.p.id&&D.f[view.p.id]&&['fail','fcl'].indexOf(view.v)>=0?view.p.id:'';form=null;view=id?{v:'bt',p:{id}}:agHome()};
/* BT à traiter : les miens d'abord, puis la priorité, puis le plus ancien. */
const todoList=()=>C.live(D.f).filter(f=>C.isOpen(f)&&!f.sample&&C.sees(me,f)&&(can('work')||C.mayClose(me,f))).sort((a,b)=>(b.agent===me.name)-(a.agent===me.name)||(a.prio<b.prio?-1:a.prio>b.prio?1:0)||a.downSince-b.downSince);
const mineOf=f=>f.declarantId===me.id||f.agent===me.name||C.ivOf(D,f.id).some(i=>i.tech===me.name)||(C.btClose(D,f)||{}).byId===me.id;
const agCopy=f=>f.declarantId===me.id?'r':'j';
const agConn=()=>{const s=Store.state,P=Store.pending();return !Store.server?['','Cet appareil seul']:s.err?['e','Hors ligne']:P.n?['w',P.n+' à envoyer']:Store.direct.on?['','En direct']:['','Connecté']};
const agBar=()=>{const n=works()?todoList().length:0,b=(v,t,i,on,x)=>'<button type="button" data-act="'+(v==='rafr'?'rafr':'nav')+'" data-v="'+v+'" aria-current="'+!!on+'"'+(x||'')+'>'+ic(i)+'<span>'+t+'</span></button>';
 return (can('create')?b('sheet','Nouveau BT','plus',view.v==='sheet'&&!view.p.id):'')+b('mes','Mes BT','list',view.v==='mes')+(works()?b('todo','À traiter'+(n?' ('+n+')':''),'edit',view.v==='todo'||(view.v==='sheet'&&!!view.p.id)):'')+b('rafr','Actualiser','sync')+b('moi','Profil','users',view.v==='moi'||view.v==='pw')};
function agRender(){
 agGuard();const y=m()?m().scrollTop:0,app=$('app');view.t='';const body=C.cached(D,()=>VIEWS[view.v](view.p)),c=agConn();app.className='in ag';
 app.innerHTML=(me.sim?'<div class="simb"><span>Prévisualisation : <b>'+h(C.ROLES[me.role])+'</b></span>'+btn('simoff','Quitter','s')+'</div>':'')+
  '<header>'+(view.v==='pw'||view.v==='bt'||(view.v==='sheet'&&view.p.id)?'<button type="button" data-act="back" aria-label="Retour">'+ic('back')+'</button>':'')+'<h1>'+h(view.t||TITLES[view.v])+'</h1><span class="sy '+c[0]+'" role="status"><i></i>'+h(c[1])+'</span></header><main class="'+(view.v==='sheet'?'form':'')+'">'+body+'</main><nav aria-label="Commandes">'+agBar()+'</nav>';
 m().scrollTop=y;after();tick();if(!form)dropDraft()}
/* Pendant une saisie, seuls l'état de connexion et le compteur sont mis à jour. */
function agRefresh(){const n=document.querySelector('#app.ag nav'),s=document.querySelector('#app.ag header .sy'),c=agConn();if(n)n.innerHTML=agBar();if(s){s.className='sy '+c[0];s.innerHTML='<i></i>'+h(c[1])}}
const agState=f=>{const t=C.times(D,f);return '<div class="ags">'+btStat(f)+plate(f.prio)+'<span>'+(f.status==='cancelled'&&f.cancel?'Le '+dt(f.cancel.at)+', par '+h(f.cancel.by)+'. Motif : '+h(f.cancel.why+(f.cancel.note?', '+f.cancel.note:'')):f.agent&&C.isOpen(f)?'Par '+h(f.agent)+(f.recv?', le '+dt(f.recv.at):''):f.left&&C.isOpen(f)?'Laissé par '+h(f.left.by)+', le '+dt(f.left.at):f.status==='done'?'Le '+dt(f.closedAt)+(t.work!==null?', '+dur(t.work)+' d’intervention':''):'Ouvert le '+dt(f.createdAt)+' par '+h(f.declarant))+'</span></div>'};
const unsent=f=>Store.server&&(Store.M['f:'+f.id]||{}).rev===0&&!!(Store.M['f:'+f.id]||{}).dirty;
const agNo=f=>unsent(f)?'<p class="al i">Numéro provisoire '+h(f.no)+'. Le serveur donne le numéro définitif dès que le réseau revient.</p>':'';
const agPdf=(f,k)=>can('pdf')?btn('btpdf','Télécharger le BT','s t','pdf',{id:f.id,n:0,k}):'';
/* Commandes au-dessus de la feuille en cours de saisie. */
const agTop=f=>f?agState(f)+(can('work')&&C.isOpen(f)&&!f.agent?'<div class="mt">'+btn('prendre','Prendre en charge','p w','',{id:f.id})+'</div>':''):'';
/* Commandes sous la feuille jaune. */
function agWork(f){const w=can('work'),end=C.mayClose(me,f),other=w&&f.agent&&f.agent!==me.name;if(!w&&!end)return '<p class="al i mt">Un autre agent doit clôturer ce BT.</p>';
 return (other?'<p class="al i mt">Pris en charge par '+h(f.agent)+'. Vous pouvez ajouter votre intervention.</p>':'')+'<div class="g2 mt">'+(w?btn('enreg','Enregistrer','p','save'):'')+btn('reste','Reste ouvert','','timer')+'</div>'+(end?'<div class="stick"><button class="b g w big1">Clôturer</button></div>':'<p class="al i mt">Vous avez ouvert ce BT : un autre agent doit le clôturer.</p>')+'<div class="wrap mt">'+agPdf(f,'j')+'</div>'}
const agList=(L,t)=>L.slice(0,shown).map(f=>'<button type="button" class="it cl-'+agCopy(f)+'" data-act="bt" data-id="'+h(f.id)+'">'+plate(f.prio)+'<span class="bd"><span class="t">BT '+h(f.no)+'</span><span class="dl">'+h(eqOf(f))+'</span><span class="dl">'+h(typeOf(f))+'</span><span class="m">'+h([f.site,f.line&&'ligne '+f.line,f.zone].filter(Boolean).join(' · '))+'</span><span class="m">'+dt(f.downSince)+' · '+h(f.declarant)+'</span><span class="f">'+btStat(f)+'</span></span></button>').join('')+(L.length>shown?btn('more','Afficher plus','w mt t'):'')||gone(t);
/* Actions possibles sur son propre BT. */
function agOwn(f){if(f.declarantId!==me.id||!C.isOpen(f)||!can('annul'))return '';const free=C.ownFree(me,f)&&!C.ivOf(D,f.id).length;
 return free?btn('annul','Annuler mon BT','s d','',{id:f.id}):f.ask?'<p class="al i mt">Annulation demandée le '+dt(f.ask.at)+'. Un responsable doit répondre.</p>':'<p class="al i mt">'+C.TAKEN+'</p>'+btn('askannul','Demander l’annulation','s t','',{id:f.id})}

Object.assign(VIEWS,{
/* Les feuilles jaunes à traiter, une par une. */
todo(p){
 const L=todoList();view.t='BT à traiter';if(!L.length)return '<article class="ppr cp-j vide"><p class="cp"><b>Copie jaune</b> : agent qui clôture</p><h3>AUCUN BT À TRAITER</h3><p class="tx">Un nouveau BT apparaîtra ici dès qu’il sera déclaré.</p></article>'+NOTIF.offer();
 let i=L.findIndex(f=>f.id===p.id);if(i<0){i=0;p.id=L[0].id}const f=L[i],b=(d,t,l,off)=>'<button type="button" class="b s" data-act="tour" data-d="'+d+'" aria-label="'+l+'"'+(off?' disabled':'')+'>'+t+'</button>';
 const bar='<div class="pgr">'+b(-1,'‹','BT précédent',i===0)+'<button type="button" class="b s t" data-act="todol" aria-expanded="'+!!p.l+'">BT '+h(f.no)+' : '+(i+1)+' sur '+L.length+'</button>'+b(1,'›','BT suivant',i===L.length-1)+'</div>';
 if(p.l)return bar+'<div class="mt">'+L.map((x,n)=>'<button type="button" class="it cl-j" data-act="tour" data-i="'+n+'">'+plate(x.prio)+'<span class="bd"><span class="t">BT '+h(x.no)+' · '+h(eqOf(x))+'</span><span>'+h(typeOf(x))+'</span><span class="m">'+h([x.site,x.line&&'ligne '+x.line,x.zone].filter(Boolean).join(' · '))+'</span><span class="f">'+btStat(x)+'</span></span></button>').join('')+'</div>';
 return bar+agState(f)+(can('work')&&!f.agent?'<div class="mt">'+btn('prendre','Prendre en charge','p w big1','',{id:f.id})+'</div>':'')+shBar(1)+shPaper(f,shInit({id:f.id}),'j')+'<div class="wrap mt">'+btn('clo','Remplir ce BT','p','edit',{id:f.id})+agPdf(f,'j')+'</div>'+NOTIF.offer()},
mes(p){
 const t=p.t||'on',L=C.live(D.f).filter(f=>!f.sample&&mineOf(f)&&C.isOpen(f)===(t==='on')).sort((a,b)=>b.downSince-a.downSince);
 return '<div class="wrap">'+[['on','En cours'],['off','Terminés']].map(x=>'<button type="button" class="chip" data-act="mest" data-k="'+x[0]+'" aria-pressed="'+(t===x[0])+'">'+x[1]+'</button>').join('')+'</div><div class="mt">'+agList(L,t==='on'?'Vous n’avez aucun BT en cours.':'Vous n’avez aucun BT terminé.')+'</div>'},
moi(){
 return '<section class="card" style="margin-top:0"><h2>'+h(me.name)+'</h2>'+kv([['Fonction',C.ROLES[me.role]],['Matricule',me.matr],['Gmail',me.email],['Service',me.service],['Poste',me.post],['Équipe',me.team?btTeam(me.team):''],['Site',me.site],['Zone',me.zone],['Ligne',me.line]])+'<div class="g2 mt">'+(me.gmail||me.gsub?'':btn('nav','Changer mon mot de passe','','',{v:'pw'}))+btn('logout','Se déconnecter','d','out')+'</div></section>'+
 '<section class="card"><h2>Affichage</h2>'+seg('theme',theme,[['auto','Auto'],['light','Clair'],['dark','Sombre']],'h')+'</section>'+(me.sim?'':NOTIF.card())+'<p class="mute sm mt">'+h(brand())+', version '+VERSION+(Store.state.last?'. Dernière synchronisation : '+dt(Store.state.last):'')+'</p>'}
});
/* La page d'un BT : simple pour l'agent, complète pour l'administrateur. */
{const full=VIEWS.bt;VIEWS.bt=p=>{if(!agentOn())return full(p);const f=D.f[p.id];if(!f||f._del||!C.sees(me,f))return gone('Ce bon de travail n’est pas disponible.');view.t='BT '+f.no;const k=agCopy(f),I=shCan(f),go1=C.isOpen(f)&&k==='j'&&(can('work')||C.mayClose(me,f));
 return agNo(f)+agState(f)+(go1&&can('work')&&!f.agent?'<div class="mt">'+btn('prendre','Prendre en charge','p w','',{id:f.id})+'</div>':'')+shBar(C.isOpen(f)&&Object.keys(I).length)+shPaper(f,C.isOpen(f)?shInit({id:f.id}):{},k)+'<div class="wrap mt">'+(go1?btn('clo','Remplir ce BT','p','edit',{id:f.id}):'')+agPdf(f,k)+'</div>'+agOwn(f)+btTimes(f)+'<details class="card mt"><summary>Suivi du BT</summary><div class="tl mt">'+(f.log||[]).slice().sort((a,b)=>b.at-a.at).map(l=>'<p><b>'+h(l.what)+'</b>'+(l.note?' : '+h(l.note):'')+'<small>'+dt(l.at)+' · '+h(l.by)+'</small></p>').join('')+'</div></details>'}}
Object.assign(TITLES,{todo:'BT à traiter',mes:'Mes BT',moi:'Profil'});

/* Attend la réponse du serveur : le numéro devient définitif, ou un refus est expliqué. Sans réseau, la saisie reste gardée. */
async function settle(id){if(!Store.server||!me)return true;const t0=Date.now(),mk='f:'+id,st=()=>{const x=Store.M[mk];return x?x.dirty:0},wait=()=>Object.keys(Store.M).some(k=>Store.M[k].dirty===1);
 while(wait()&&Date.now()-t0<9000){await Store.sync();if(Store.state.err)break;if(wait())await new Promise(r=>setTimeout(r,250))}
 if(!me)return false;const bad=await denied();if(!form)redraw();return !bad&&st()!==1}
/* Un refus du serveur : l'appareil reprend la version du serveur et dit pourquoi. */
async function denied(){const K=Object.keys(Store.M).filter(k=>Store.M[k].dirty===2);if(!K.length||!agentOn())return '';const k=K.find(x=>x[0]==='f')||K[0],w=Store.M[k].why||'Droits insuffisants';await Store.dropDenied();if(view.p&&view.p.id&&D.f[view.p.id]&&D.f[view.p.id]._del){form=null;view=agHome()}toast('Refusé par le serveur : '+w,true);return w}
/* Le BT ouvert à l'écran a changé d'état sur un autre appareil. */
function agMoved(){if(view.v!=='sheet'||!view.p.id)return false;const f=D.f[view.p.id];if(f&&!f._del&&C.isOpen(f))return false;form=null;view=f&&!f._del?{v:'bt',p:{id:f.id}}:agHome();closeDlg0();render();toast('Ce BT vient d’être '+(f&&f.status==='done'?'clôturé':'annulé')+' par un autre agent',true);return true}
const closeDlg0=()=>{if(!$('dlg').hidden)closeDlg()};
const agOpen=id=>{form=null;view={v:'sheet',p:{id}};form=shInit(view.p);render();shShow('is')};
const AGENT={on:{
 async rafr(){if(form)grab();if(me.sim)return toast(SIMNO);if(!Store.server)return redraw();await Store.sync();if(Store.state.err)toast(Store.state.err,true);else{toast('À jour');if(!form)redraw();else agRefresh()}},
 mest(d){view.p.t=d.k;shown=40;redraw()},todol(){view.p.l=view.p.l?0:1;redraw()},
 tour(d){const L=todoList(),i=d.i!==undefined?+d.i:L.findIndex(f=>f.id===view.p.id)+ +d.d;if(L[i])view.p={id:L[i].id};redraw();m().scrollTop=0},
 async prendre(d){if(form)grab();if(!await act('take',[d.id],'BT pris en charge'))return;const w=view;if(await settle(d.id)&&view===w){const f=D.f[d.id];if(f&&f.agent&&f.agent!==me.name)toast('Ce BT est déjà pris en charge par '+f.agent,true)}if(view===w)redraw()},
 async annul(d){const f=D.f[d.id];if(!f)return;const r=await askWhy(f);if(!r)return;if(await act('annul',[d.id,r],'BT annulé')){if(await settle(d.id)){view={v:'mes',p:{t:'off'}};form=null;render()}}},
 async askannul(d){const w=await ask('Demander l’annulation ?','Envoyer la demande',{input:'Motif',sub:C.TAKEN});if(w&&await act('askCancel',[d.id,w],'Demande envoyée')){await settle(d.id);redraw()}},
 /* Garde la ligne d'intervention en cours, sans la terminer. */
 async enreg(){grab();const f=shF(),x=form;if(!f)return;if(!x.start)return shBad(['is','Indiquez le début de l’intervention']);if(x.end)return ON.addiv();const o=C.ivOf(D,f.id).find(i=>!i.end&&i.tech===me.name);
  if(await act('intervention',[f.id,Object.assign({},o||{},{id:o&&o.id,tech:me.name,start:Math.max(x.start,f.downSince),end:0,team:x.team,actions:x.actions,action:x.report,cause:x.cause})],'Enregistré')){x.full=true;x.dirty=false;await settle(f.id);if(form===x)redraw()}},
 async reste(){grab();const f=shF(),x=form;if(!f)return;const typed=x.start||shWork(x);if(typed){const b=!x.start?['is','Indiquez le début de l’intervention']:!shWork(x)?['iw','Indiquez les travaux réalisés']:!x.team?['it','Choisissez votre équipe']:null;if(b)return shBad(b)}else if(!C.ivOf(D,f.id).length&&!f.agent)return shBad(['is','Indiquez le début de l’intervention']);else if(!can('work'))return shBad(['is','Indiquez le début de l’intervention']);
  const r=can('work')?await pick({title:'Pourquoi le BT reste-t-il ouvert ?',items:[{id:'progress',t:'Suite par un autre agent'},{id:'parts',t:'En attente de pièces'},{id:'supplier',t:'En attente de fournisseur'},{id:'adjust',t:'Réglage long'}]}):'progress';if(!r||form!==x)return;
  if(typed?await act('relay',[f.id,shArg(x,{part:x.parts.join(', ')})],'Le BT reste ouvert'):await act('leave',[f.id],'Le BT reste ouvert')){const s=D.f[f.id].status;if(r!=='progress'&&s!==r&&(C.TRANS[s]||[]).indexOf(r)>=0)await act('status',[f.id,r,''],'Le BT reste ouvert, '+(r==='adjust'?'réglage long':C.low(C.STATUS[r])));form=null;dropDraft();view=agHome();if(view.v==='sheet')view={v:'bt',p:{id:f.id}};render();m().scrollTop=0;await settle(f.id)}},
 /* L'administrateur regarde l'application comme un agent. Les droits du serveur ne changent pas et rien n'est écrit. */
 async simrole(){const r=await pick({title:'Voir l’application comme',items:Object.keys(C.ROLES).filter(k=>k!=='admin'&&C.OLD_ROLES.indexOf(k)<0).map(k=>({id:k,t:C.ROLES[k]}))});if(!r)return;const u=Object.assign({},me,{role:r,sim:true});delete u.px;const q=(cfg().roles||{})[r];if(q)u.rp=q;me=u;form=null;hist=[];view=agHome();render()},
 simoff(){me=D.u[me.id];form=null;hist=[];view={v:'users',p:{}};closeDlg0();render()}
}};
const askWhy=f=>{let why='';const r=dlgRun(dlgHd('Annulation du bon de travail')+'<p><b>BT '+h(f.no)+'</b> · '+h(eqOf(f))+'</p><p class="mt">La machine a-t-elle repris son fonctionnement normal sans intervention ?</p><p class="lb mt">Motif obligatoire</p><div class="wrap">'+C.WHY.map(w=>'<button type="button" class="chip" data-w="'+h(w)+'" aria-pressed="false">'+h(w)+'</button>').join('')+'</div><label class="f mt" for="wn">Précision</label><textarea id="wn" rows="2" maxlength="500"></textarea><div class="row"><button type="button" class="b" data-x>Retour</button><button type="button" class="b d" data-ok>Confirmer l’annulation</button></div>',(b,end)=>{if('w' in b.dataset){why=b.dataset.w;document.querySelectorAll('#dlg [data-w]').forEach(q=>q.setAttribute('aria-pressed',q.dataset.w===why))}else if('ok' in b.dataset){const note=$('wn').value.trim();if(!why)return toast('Choisissez le motif',true);if(why==='Autre motif'&&!note)return toast('Précisez le motif',true);end({why,note})}});return r};

/* ---- connexion Google : la page de Google rend un jeton, vérifié ensuite par le serveur. Aucun mot de passe ni secret ici. ---- */
const GOOGLE={ok:false,
 /* Le bouton n'existe que si le serveur est configuré, et jamais dans l'APK : Google refuse cette connexion dans une fenêtre d'application. */
 async check(){if(!Store.server||N||GOOGLE.ok||!/^https?:$/.test(location.protocol))return;try{const r=await Store.http('/api/health',{timeout:8000});if(r.google){GOOGLE.ok=true;if(!me)render()}}catch(e){}},
 async go(){const r=await Store.http('/api/google',{timeout:15000});if(!r.client)throw new C.Err(r.error||'Connexion Google indisponible');const st=C.hex?C.uid()+C.uid():C.uid();await Store.setMeta('gstate',st);location.href='https://accounts.google.com/o/oauth2/v2/auth?'+[['client_id',r.client],['redirect_uri',location.origin+'/'],['response_type','id_token'],['scope','openid email profile'],['nonce',r.nonce],['state',st],['prompt','select_account']].map(x=>x[0]+'='+encodeURIComponent(x[1])).join('&')},
 /* Retour de Google : rend le compte ouvert, ou null. */
 async back(){const q={};location.hash.slice(1).split('&').forEach(x=>{const i=x.indexOf('=');if(i>0)q[x.slice(0,i)]=decodeURIComponent(x.slice(i+1))});if(!q.id_token&&!(q.error&&q.state))return null;history.replaceState(null,'',location.pathname);const st=await Store.meta('gstate');await Store.setMeta('gstate','');
  if(q.error){logErr='Connexion Google annulée.';return null}if(!st||q.state!==st){logErr='Connexion Google refusée. Réessayez.';return null}
  const r=await Store.googleLogin(q.id_token);if(r.user)return r.user;logErr=r.refused||'Le serveur ne répond pas. Réessayez.';return null}};
AGENT.on.gmail=async(d,b)=>{b.disabled=true;try{await GOOGLE.go()}catch(e){b.disabled=false;toast(e instanceof C.Err?e.message:'Le serveur ne répond pas. Réessayez.',true)}};
