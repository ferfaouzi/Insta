'use strict';
/* Nouveautés 2.2 : signalement rapide, accueil par rôle, recherche, brouillon, coûts masqués, appareil partagé, sessions, page installable. */
const {pw,ok,open,login,act,nav,toast,end}=require('./ui-lib.js'),{start}=require('./server-lib.js'),fs=require('fs'),os=require('os'),http=require('http'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..'),as=path.join(root,'app/src/main/assets');
const sy=async p=>{await p.evaluate(async()=>{for(let i=0;i<100&&Store.state.busy;i++)await new Promise(r=>setTimeout(r,30));await Store.sync()});return p.evaluate(()=>Store.state.err)};
/* La page telle que Cloudflare la sert : même programme, fichiers lus ici au lieu de GitHub. */
async function pages(api){let commit='a'.repeat(40);const mk=async stop=>{const f=path.join(os.tmpdir(),'pw-'+process.pid+Math.random().toString(36).slice(2)+'.mjs');fs.writeFileSync(f,fs.readFileSync(path.join(root,'tools/page-worker.js'),'utf8').replace(/__COMMIT__/g,commit).replace(/__API__/g,api).replace(/__STOP__/g,stop||'').replace(/__FN__/g,'').replace("FN !== '/functions/v1'",'false'));const w=(await import('file://'+f)).default;fs.unlinkSync(f);return w};
 let w=await mk();const real=globalThis.fetch;globalThis.fetch=(u,o)=>{const m=/^https:\/\/raw\.githubusercontent\.com\/ferfaouzi\/insta\/[0-9a-f]{40}\/(.*)$/.exec(String(u&&u.url||u));if(!m)return real(u,o);const f=path.join(root,m[1]);return Promise.resolve(fs.existsSync(f)?new Response(fs.readFileSync(f)):new Response('',{status:404}))};
 const srv=http.createServer(async(q,s)=>{const r=await w.fetch(new Request('http://127.0.0.1'+q.url,{method:q.method}));s.writeHead(r.status,Object.fromEntries(r.headers));s.end(Buffer.from(await r.arrayBuffer()))});await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 return {url:'http://127.0.0.1:'+srv.address().port,async deploy(stop){commit='b'.repeat(40);w=await mk(stop)},stop(){srv.closeAllConnections();srv.close();globalThis.fetch=real}}}
(async()=>{const web=fs.mkdtempSync(path.join(os.tmpdir(),'web-'));fs.cpSync(as,web,{recursive:true});const s=await start({web});execFileSync('sh',[path.join(root,'tools/online.sh'),web,s.url]);
 const b=await pw.chromium.launch(),P=[],phone=async()=>{const p=await open(b,{url:'file://'+web+'/index.html',size:{width:360,height:740}});P.push(p);return p};
 const a=await phone();await login(a,'admin','Depart2027');await sy(a);
 await a.evaluate(async()=>{const p=C.live(D.p).find(x=>x.ref==='REF-001');await act('settings',[{laborRate:20}]);await act('part',[Object.assign({},p,{price:7.5})]);await act('move',[p.id,'count',50,'']);for(const r of ['chef','tech','meth','mag'])await act('user',[{name:'Agent '+r,login:r+'.un',role:r,active:true},'Provis2027'])});ok(await sy(a)==='','comptes et prix prêts');
 const T={};for(const r of ['chef','tech','mag']){T[r]=await phone();await login(T[r],r+'.un','Provis2027','Perso2027'+r);await sy(T[r])}

 /* signalement rapide : trois touches après l'ouverture */
 const c=T.chef;await c.evaluate(async()=>{const E=eqItems();for(const i of [3,4]){const r=await act('declare',[{equipId:E[i].id,quick:true,prio:'A',avail:'no',dev:Store.code}]);await act('undoTimer',[r.id])}});await nav(c,'home');
 ok(await c.evaluate(()=>!!document.querySelector('.tile.r')&&/Mes demandes/.test(document.querySelector('main').textContent)&&!/Disponibilité, 30 jours/.test(document.querySelector('main').textContent)),'accueil du chef : signaler et mes demandes, pas de tableau de bord');
 await c.click('nav .plus');await c.locator('[data-act=dm]').first().click();await c.locator('[data-act=dt]').first().click();await c.click('main form .stick button');ok(await toast(c,/envoyée/),'panne signalée : machine, symptôme, envoyer');
 const f=await c.evaluate(()=>D.f[view.p.id]);ok(f.prio==='A'&&f.type&&f.availLog[0].state==='no'&&f.declarant==='Agent chef'&&f.status==='new','numéro, heure, priorité, déclarant remplis seuls');
 await nav(c,'decl');await c.evaluate(i=>ON.dm({id:i}),f.equipId);ok(await c.locator('main .al',{hasText:'Déjà signalée'}).count()===1,'avertit si la machine est déjà signalée');await c.evaluate(()=>{form=null;ON.nav({v:'home'})});await c.waitForTimeout(100);
 await nav(c,'decl');await c.click('main form .stick button');ok(await toast(c,/Choisissez la machine/),'sans machine : refusé avec un message clair');await c.evaluate(()=>ON.dm({id:eqItems()[9].id}));await c.click('main form .stick button');ok(await toast(c,/Touchez ce que vous voyez/),'sans symptôme ni texte : refusé');
 await act(c,'seg','[data-val=ok]');ok(/ C/.test(await c.textContent('main form p.mt b').then(x=>' '+x)),'machine qui tourne : priorité C proposée');await c.check('[name=safe]');ok(await c.textContent('main form p.mt b')==='A','danger pour les personnes : priorité A');

 /* brouillon : la page est fermée au milieu */
 await c.fill('#i_desc','bruit anormal côté moteur');await c.waitForTimeout(900);await c.reload();await c.waitForFunction(()=>window._ready);await act(c,'resume');ok(await c.inputValue('#i_desc')==='bruit anormal côté moteur'&&await c.isChecked('[name=safe]'),'saisie retrouvée après fermeture');
 await c.click('main form .stick button');ok(await toast(c,/envoyée/),'et envoyée');await nav(c,'home');ok(!await c.locator('[data-act=resume]').count(),'le brouillon disparaît ensuite');await c.reload();await c.waitForFunction(()=>window._ready);ok(!await c.locator('[data-act=resume]').count(),'et ne revient pas');
 await a.evaluate(()=>ON.nav({v:'fuser'}));await a.fill('#i_pass','Motdepasse99');await a.waitForTimeout(800);ok(!/Motdepasse99/.test(await a.evaluate(()=>Store.meta('draft'))||''),'jamais de brouillon pour les comptes et mots de passe');await a.evaluate(()=>{form=null;ON.nav({v:'home'})});
 await sy(c);

 /* maintenancier : à prendre, coûts invisibles, coûts corrects sur le serveur */
 const t=T.tech;await sy(t);await nav(t,'home');ok(/À prendre/.test(await t.textContent('main')),'accueil du maintenancier : pannes à prendre');
 ok(await t.evaluate(()=>C.live(D.p).every(p=>p.price===undefined)&&cfg().laborRate===undefined),'prix et taux horaire jamais envoyés au maintenancier');
 await t.evaluate(async id=>{await act('take',[id]);const n=Date.now();await act('intervention',[id,{tech:me.name,start:n-36e5,end:n,cause:'x',actions:[],parts:[{pid:C.live(D.p).find(x=>x.ref==='REF-001').id,qty:2}]}])},f.id);ok(await sy(t)===''&&await t.evaluate(()=>Store.pending().denied)===0,'intervention envoyée');
 await t.evaluate(id=>go('fail',{id}),f.id);ok(!/Coût|TND/.test(await t.textContent('main')),'aucun coût sur la fiche du maintenancier');
 await sy(a);ok(await a.evaluate(id=>Math.round(C.cost(D,D.f[id]).total*100)/100,f.id)===35,'l’administrateur voit 35,00 : 1 h à 20 + 2 pièces à 7,50');
 await t.evaluate(async id=>{const i=C.ivOf(D,id)[0];await act('intervention',[id,Object.assign(C.clone(i),{obs:'corrigé'})])},f.id);await sy(t);await sy(a);ok(await a.evaluate(id=>C.cost(D,D.f[id]).total,f.id)===35,'une correction du maintenancier ne change pas le coût');

 /* téléphone partagé : un technicien méthode se connecte après le maintenancier */
 await t.evaluate(()=>logout());await t.waitForTimeout(300);await login(t,'meth.un','Provis2027','Perso2027meth');await sy(t);ok(await t.evaluate(()=>C.live(D.p).find(x=>x.ref==='REF-001').price)===7.5&&await t.evaluate(id=>C.cost(D,D.f[id]).total,f.id)===35,'il reçoit les prix masqués au précédent');
 await t.evaluate(()=>act('part',[Object.assign({},C.live(D.p).find(x=>x.ref==='REF-001'),{notes:'vu'})]));await sy(t);ok(JSON.parse((await s.sql`select data::text as d from pannes.docs where kind='p' and data->>'notes'='vu'`)[0].d).price===7.5,'sa modification garde le prix');

 /* session : la déconnexion ferme aussi celle du serveur ; connexion sans réseau puis reprise */
 const tk=await t.evaluate(()=>Store.token());await t.evaluate(()=>logout());await t.waitForTimeout(400);ok((await fetch(s.url+'/api/pull?since=0',{headers:{Authorization:'Bearer '+tk}})).status===401,'après déconnexion, l’ancien jeton ne marche plus');
 await t.context().setOffline(true);await login(t,'meth.un','Perso2027meth');ok(await t.evaluate(()=>!!me),'connexion sans réseau');await t.evaluate(()=>act('auditOnly',['Essai','','']));await t.context().setOffline(false);ok(await sy(t)===''&&await t.evaluate(()=>Store.pending().n)===0,'le réseau revient : tout part sans se reconnecter');ok(!/Perso2027/.test(await t.evaluate(async()=>JSON.stringify([await Store.meta('session'),await Store.meta('tokens')]))),'mot de passe jamais écrit sur l’appareil');

 await t.evaluate(()=>logout());await t.fill('#i_login','meth.un');await t.fill('#i_pass','Perso2027meth');await t.evaluate(()=>{window.zz=setInterval(checkSession,1)});await t.click('form button');await t.waitForSelector('nav');await t.waitForTimeout(400);await t.evaluate(()=>clearInterval(zz));ok(await t.evaluate(()=>!!me),'un contrôle de session pendant la connexion ne la fait pas échouer');

 /* magasinier et recherche */
 await sy(T.mag);await nav(T.mag,'home');ok(/Pièces demandées/.test(await T.mag.textContent('main')),'accueil du magasinier : pièces demandées');
 await a.evaluate(()=>{const e=C.live(D.e)[7];return act('equip',[Object.assign({},e,{serial:'SN-4477-X'})])});await act(a,'nav','[data-v=find]');await a.fill('[data-ps]','4477');await a.waitForTimeout(400);ok(await a.locator('main .it').count()===1,'recherche par numéro de série');await a.fill('[data-ps]',f.no);await a.waitForTimeout(400);ok(/Pannes/.test(await a.textContent('main')),'recherche par numéro de panne');await a.fill('[data-ps]','<img src=x onerror=alert(1)>');await a.waitForTimeout(400);ok(!await a.locator('main img').count(),'une balise tapée reste du texte');

 /* page publiée : sécurité, installation, hors ligne, mise à jour */
 const g=await pages(s.url.replace(/$/,'')),r=await fetch(g.url+'/'),csp=r.headers.get('content-security-policy');ok(/script-src 'self';/.test(csp)&&/frame-ancestors 'none'/.test(csp)&&r.headers.get('strict-transport-security'),'en-têtes de sécurité présents');ok((await fetch(g.url+'/../CHANGELOG.md')).status===404&&(await fetch(g.url+'/tools/online.sh')).status===404,'aucun autre fichier du dépôt n’est servi');
 const x=await b.newContext({viewport:{width:360,height:740}}),p=await x.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|ERR_/.test(m.text()))p.errs.push(m.text())});await p.goto(g.url);await p.waitForFunction(()=>window._ready);
 ok(await p.evaluate(async()=>{const r=await navigator.serviceWorker.ready;return !!r.active})&&await p.evaluate(async()=>(await fetch('manifest.webmanifest')).ok),'application installable');await p.reload();await p.waitForFunction(()=>window._ready);ok(await p.evaluate(()=>!!navigator.serviceWorker.controller),'fichiers gardés sur l’appareil');
 g.stop();await p.reload();await p.waitForFunction(()=>window._ready);ok(await p.locator('#i_login').count()===1,'la page s’ouvre sans réseau');P.push(p);
 const g2=await pages(s.url),y=await b.newContext(),q=await y.newPage();q.errs=[];await q.goto(g2.url);await q.waitForFunction(()=>window._ready);await q.evaluate(()=>navigator.serviceWorker.ready);await q.reload();await q.waitForFunction(()=>window._ready);await g2.deploy();await q.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});await q.waitForFunction(()=>!!newSW,{timeout:8000});ok(true,'nouvelle version détectée');
 const old=(await q.evaluate(()=>caches.keys())).length;await Promise.all([q.waitForNavigation(),q.evaluate(()=>ON.update())]);await q.waitForFunction(()=>window._ready);await q.waitForTimeout(300);ok(old===2&&(await q.evaluate(()=>caches.keys())).join()==='pannes-'+'b'.repeat(12),'mise à jour appliquée, ancienne version effacée');
 await g2.deploy('retrait');await q.evaluate(async()=>{window.old=1;await (await navigator.serviceWorker.getRegistration()).update()});let gone=false;for(let n=0;n<40&&!gone;n++){await q.waitForTimeout(250);gone=await q.evaluate(async()=>!window.old&&window._ready&&!(await caches.keys()).length&&!navigator.serviceWorker.controller).catch(()=>false)}ok(gone&&await q.locator('#i_login').count()===1,'retour arrière : fichiers gardés effacés, page rechargée');g2.stop();

 ok(!s.errors.length,'aucune erreur du serveur '+s.errors);end(P);await b.close();await s.stop();fs.rmSync(web,{recursive:true})})().catch(e=>{console.error(e);process.exit(1)});
