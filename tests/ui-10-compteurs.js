'use strict';
/* 2.6 : compteurs des machines et préventif au compteur, avec le vrai serveur, trois rôles et un appareil hors ligne. */
const {full,pw,ok,open,login,act,nav,toast,end}=require('./ui-lib.js'),{start}=require('./server-lib.js'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..'),as=path.join(root,'app/src/main/assets'),txt=p=>p.textContent('main');
const sy=async p=>{await p.evaluate(async()=>{for(let i=0;i<100&&Store.state.busy;i++)await new Promise(r=>setTimeout(r,30));await Store.sync()});return p.evaluate(()=>Store.state.err+'|'+Store.pending().n+'|'+Store.pending().denied)};
(async()=>{const web=fs.mkdtempSync(path.join(os.tmpdir(),'web10-'));fs.cpSync(as,web,{recursive:true});const s=await start({web}),online=()=>execFileSync('sh',[path.join(root,'tools/online.sh'),web,s.url]);online();
 const b=await pw.chromium.launch(),P=[],phone=async w=>{const p=await open(b,{url:'file://'+web+'/index.html',size:{width:w||320,height:740}});await full(p);P.push(p);return p},wide=p=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 const a=await phone(360);await login(a,'admin','Depart2027');await sy(a);await a.evaluate(async()=>{for(const r of ['tech','chef'])await act('user',[{name:'Agent '+r,login:r+'.un',role:r,active:true},'Provis2027'])});
 const read=async(p,v,o)=>{await act(p,'mread');await p.fill('#i_v',v);if(o&&o.at)await p.fill('#i_at',o.at);if(o&&o.reset)await p.check('#dlg [name=reset]');await p.click('#dlg .p')};
 const past=n=>a.evaluate(n=>isoT(Date.now()-n*C.DAY),n);

 /* machine */
 const E=await a.evaluate(()=>eqItems()[2].id);await a.evaluate(id=>go('fequip',{id}),E);await a.selectOption('#i_meterUnit','h');await a.click('main form .stick button');await toast(a,/Équipement enregistré/);await a.evaluate(id=>go('equip',{id}),E);ok(/Jamais relevé/.test(await txt(a)),'compteur ajouté à la machine');
 await read(a,'1000',{at:await past(20)});ok(await toast(a,/Relevé enregistré/),'premier relevé, il y a 20 jours');await read(a,'1200');await a.waitForSelector('#mrf',{state:'detached'});ok(/1 200 h/.test(await txt(a))&&/environ 10 h par jour/.test(await txt(a)),'moyenne de 10 h par jour');
 await read(a,'900');ok(await toast(a,/Plus petit/),'relevé plus petit refusé, et expliqué');ok(await a.locator('#mrf').count()===1,'la saisie reste ouverte pour corriger');await a.click('#dlg [data-act=dlgx]');

 /* plan */
 await a.evaluate(id=>go('fplan',{equipId:id}),E);await a.fill('#i_name','Vidange');await act(a,'pmet');ok(await wide(a)<=0&&await a.inputValue('#i_every')==='12','durée de sécurité proposée : 12 mois');await a.fill('#i_ck_t','Vidanger');await a.click('main form .stick button');ok(await toast(a,/intervalle/),'intervalle vide refusé');
 await a.fill('#i_meter','500');await a.fill('#i_mLast','750');await a.click('main form .stick button');ok(await toast(a,/Plan enregistré/),'plan enregistré');ok(await a.evaluate(()=>C.live(D.g)[0].checks.length)===1,'contrôle ajouté une seule fois malgré le refus');ok(await sy(a)==='|0|0','accepté par le serveur');
 await nav(a,'prev');ok(/reste 50 h/.test(await txt(a))&&/Dans les 7 jours/.test(await txt(a))&&/Vers le/.test(await txt(a)),'50 h restantes, prévu dans 5 jours');await act(a,'ptab','[data-v=cal]');ok(await a.evaluate(()=>{const x=C.plans(D)[0];return x.fc&&daysTo(x.on)===5}),'estimation à 5 jours');

 const t=await phone(),c=await phone();for(const [p,r] of [[t,'tech'],[c,'chef']]){await login(p,r+'.un','Provis2027','Perso2027'+r);await sy(p)}
 await nav(t,'home');ok(/reste 50 h/.test(await txt(t))&&await wide(t)<=0,'maintenancier : sur l’accueil, rien ne déborde');
 /* le chef relève sans réseau, la limite est atteinte */
 await nav(c,'prev');await act(c,'ptab','[data-v=cpt]');ok(/1 200 h/.test(await txt(c))&&await wide(c)<=0,'chef d’équipe : liste des compteurs');
 await c.evaluate(()=>{const f=C.live(D.h).sort((a,b)=>b.at-a.at)[0];D.h[f.id].at-=5*C.DAY});await c.context().setOffline(true);await read(c,'1260');ok(await toast(c,/Relevé enregistré/),'relevé sans réseau');await c.context().setOffline(false);ok(await sy(c)==='|0|0','envoyé au retour du réseau');
 await sy(t);await nav(t,'prev');ok(/dépassé de 10 h/.test(await txt(t))&&/Aujourd’hui/.test(await txt(t)),'la limite atteinte met l’entretien à faire aujourd’hui');
 await act(t,'plan');ok(/Limite atteinte le/.test(await txt(t))&&await wide(t)<=0,'fiche du plan claire');await act(t,'dorun');await act(t,'rk','[data-v=ok]');await t.fill('#i_meter','1261');await t.click('main form .stick button');ok(await toast(t,/Préventif enregistré/),'entretien fait avec le compteur');ok(/1 261 h/.test(await txt(t)),'compteur gardé dans l’historique');ok(await sy(t)==='|0|0','accepté par le serveur');
 await sy(a);const R=await a.evaluate(()=>{const x=C.plans(D)[0],r=C.live(D.t)[0];return {l:x.m.left,on:r.day<=r.due,h:C.live(D.h).length}});ok(R.l===500&&R.on&&R.h===4,'le calcul repart pour 500 h '+JSON.stringify(R));
 await a.evaluate(id=>go('equip',{id}),E);await read(a,'3',{reset:true});await a.waitForSelector('#mrf',{state:'detached'});ok(await a.evaluate(()=>C.plans(D)[0].m.left)===500&&/nouveau compteur/.test(await txt(a)),'compteur remplacé : le plan continue');ok(await sy(a)==='|0|0','remplacement accepté par le serveur');
 const [d]=await Promise.all([a.waitForEvent('download'),a.evaluate(()=>xlsPrev())]);const X=path.join(web,'p.xlsx');await d.saveAs(X);const o=execFileSync('python3',['-W','ignore','-c','import openpyxl,sys\ns=openpyxl.load_workbook(sys.argv[1]).worksheets[0]\nprint([c.value for c in s[1]]);print([c.value for c in s[2]])',X]).toString();ok(/Au compteur/.test(o)&&/500 h/.test(o),'export Excel');

 /* un appareil resté en 2.5 */
 const old=process.env.OLD||'3154a9fcb22587e4f87b9a510b1fd44ca9835166';for(const f of fs.readdirSync(web))fs.rmSync(path.join(web,f),{recursive:true});execFileSync('sh',['-c','git archive "$1" app/src/main/assets | tar -x -C "$2" --strip-components=4','x',old,web],{cwd:root});online();
 const v=await phone(360);await login(v,'tech.un','Perso2027tech');ok(await v.evaluate(()=>VERSION)==='2.5.0'&&await sy(v)==='|0|0'&&await v.evaluate(()=>!D.h&&C.plans(D).length===1),'2.5 : synchronisation normale, le plan reste suivi par date');await nav(v,'prev');
 fs.cpSync(as,web,{recursive:true});online();await v.reload();await v.waitForFunction(()=>window._ready);if(await v.locator('#i_login').count())await login(v,'tech.un','Perso2027tech');await sy(v);ok(await v.evaluate(()=>VERSION==='2.14.0'&&C.live(D.h).length===5&&C.plans(D)[0].m.left===500),'après la mise à jour, relevés et calcul au complet');
 ok(!s.errors.length,'aucune erreur du serveur '+s.errors);end(P);await b.close();await s.stop();fs.rmSync(web,{recursive:true})})().catch(e=>{console.error(e);process.exit(1)});
