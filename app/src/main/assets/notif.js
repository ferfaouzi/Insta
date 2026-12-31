'use strict';
/* Notifications de cet appareil. L'accord est donné par personne et par appareil ; la déconnexion les arrête, la connexion suivante les remet. */
const NOTIF=(()=>{
 const can=()=>!N&&!!Store.server&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&window.isSecureContext;
 let sub=null,mode='',asked='1',busy=false,bye=Promise.resolve();
 const pref=()=>'notif:'+(me?me.id:''),show=()=>{if(me&&!form&&['settings','home','moi','todo'].indexOf(view.v)>=0&&$('dlg').hidden&&!(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)))redraw()};
 const tok=()=>Store.tokens[me.id],api=b=>Store.http('/api/notif',{token:tok(),body:b}).then(r=>{if(r._status!==200)throw new C.Err(r.error||'Réponse du serveur incorrecte');return r});
 const u8=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),b64=b=>btoa(String.fromCharCode.apply(null,new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const ready=()=>Promise.race([navigator.serviceWorker.ready,new Promise((x,no)=>setTimeout(()=>no(new C.Err('L’application n’est pas encore prête : rechargez la page')),8000))]);
 async function link(v){await bye;const who=me,key=(await api(null)).key,reg=await ready();let s=await reg.pushManager.getSubscription();if(s&&s.options&&s.options.applicationServerKey&&b64(s.options.applicationServerKey)!==key){await s.unsubscribe();s=null}
  if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(key)});if(me!==who){await s.unsubscribe();return}
  await api({endpoint:s.endpoint,p256dh:b64(s.getKey('p256dh')),auth:b64(s.getKey('auth')),mode:v});sub=s;mode=v;await Store.setMeta(pref(),v)}
 const why=e=>e instanceof C.Err?e.message:e&&e.name==='NotAllowedError'?'Notifications bloquées par le navigateur':'Activation impossible sur cet appareil';
 /* Une synchronisation déjà en cours rend la main tout de suite : on attend sa fin, sinon la fiche annoncée n'est pas encore là. */
 const idle=async()=>{for(let i=0;i<80&&Store.state.busy;i++)await new Promise(r=>setTimeout(r,100))};
 const open=o=>{if(!me||!Array.isArray(o)||['fail','rca','part','bt','dem','passv','moi','ncv','docv','talk'].indexOf(o[0])<0)return;if(form&&form.dirty){toast('Terminez d’abord votre saisie, puis ouvrez la fiche',true);return}const go1=()=>{if(me&&!(form&&form.dirty))go(o[0],{id:String(o[1])})};if(!$('dlg').hidden)closeDlg();idle().then(()=>Store.sync()).then(go1,go1)};
 if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.open)open(e.data.open)});
 return {
  async start(){sub=null;mode='';asked='1';const w=me;if(!can()||me.mustChange)return;try{const v=await Store.meta(pref());asked=await Store.meta('notifask:'+w.id)||'';if(me!==w)return;if(v&&Notification.permission==='granted'){try{await link(v)}catch(e){console.warn('notifications',e.message);const r=await navigator.serviceWorker.getRegistration(),s=r&&await r.pushManager.getSubscription();if(s&&me===w){sub=s;mode=v}}}}catch(e){console.warn('notifications',e.message)}
   show();const m=/^#(fail|rca|part|bt|dem|passv|moi|ncv|docv|talk)=([\w-]{1,80})$/.exec(location.hash);if(m&&me===w){history.replaceState(null,'',location.pathname);open([m[1],m[2]])}},
  stop(){const s=sub;sub=null;mode='';if(can())bye=(s?Promise.resolve(s):navigator.serviceWorker.getRegistration().then(r=>r&&r.pushManager.getSubscription())).then(x=>x&&x.unsubscribe()).catch(()=>{})},
  offer(){return can()&&!mode&&!asked&&Notification.permission==='default'&&(C.can(me,'work')||C.can(me,'move'))?'<div class="al i"><b>Être prévenu sur ce téléphone ?</b><br>Pannes urgentes et travail qui vous est confié, même quand l’application est fermée.<div class="wrap mt">'+btn('non','Activer','s p','',{v:'me'})+btn('nolater','Non merci','s t')+'</div></div>':''},
  card(){if(!Store.server)return '';const T='<section class="card"><h2>Notifications sur cet appareil</h2>';
   if(!can())return T+'<p class="mute">Pas disponibles ici. Ouvrez la page Web de l’application avec Chrome, ou sur iPhone ajoutez-la d’abord à l’écran d’accueil.</p></section>';
   if(Notification.permission==='denied')return T+'<p>Elles sont bloquées. Dans Chrome, touchez l’icône à gauche de l’adresse, puis « Autorisations », et autorisez les notifications.</p></section>';
   return T+(mode?'<div class="wrap">'+[['me','L’important'],['all','Toutes les pannes']].map(x=>'<button type="button" class="chip" data-act="nmode" data-v="'+x[0]+'" aria-pressed="'+(mode===x[0])+'">'+x[1]+'</button>').join('')+'</div>'+'<p class="mute sm mt">« L’important » : pannes urgentes et ce qui vous est confié.</p><div class="wrap mt">'+btn('ntest','Envoyer un essai','s p')+btn('noff','Désactiver','s t')+'</div>':'<p>Recevez les pannes même quand l’application est fermée. Elles s’arrêtent quand vous vous déconnectez.</p>'+btn('non','Activer','p mt','',{v:'me'}))+'</section>'},
  on:{
   async non(d){if(busy)return;busy=true;try{const p=await Notification.requestPermission();if(p!=='granted'){asked='1';toast(p==='denied'?'Notifications bloquées par le navigateur':'Notifications non activées',true);return show()}await link(d.v);toast('Notifications activées')}catch(e){console.warn(e);toast(why(e),true)}finally{busy=false}show()},
   async nolater(){asked='1';await Store.setMeta('notifask:'+me.id,'1');redraw()},
   async noff(){const s=sub;await Store.setMeta(pref(),'');await Store.setMeta('notifask:'+me.id,'1');asked='1';sub=null;mode='';try{if(s){await api({off:true,endpoint:s.endpoint});await s.unsubscribe()}}catch(e){if(s)s.unsubscribe().catch(()=>{})}toast('Notifications désactivées');redraw()},
   async ntest(){try{await api({test:true,endpoint:sub.endpoint});toast('Essai envoyé')}catch(e){toast(why(e),true)}},
   async nmode(d){try{await link(d.v)}catch(e){toast(why(e),true)}redraw()}}}})();
