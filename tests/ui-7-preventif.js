'use strict';
/* Maintenance préventive avec le vrai serveur : plan, calendrier, exécution hors ligne, défaut, panne, droits, export, passage de la 2.2 à la 2.3. */
const {full,pw,ok,open,login,act,nav,pick,toast,sign,end}=require('./ui-lib.js'),{start}=require('./server-lib.js'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..'),as=path.join(root,'app/src/main/assets'),V22='11f0064ab6f934e73b0df8284b288a8b8bd799e7';
const sy=async p=>{await p.evaluate(async()=>{for(let i=0;i<100&&Store.state.busy;i++)await new Promise(r=>setTimeout(r,30));await Store.sync()});return p.evaluate(()=>Store.state.err)};
const txt=p=>p.textContent('main');
(async()=>{const web=fs.mkdtempSync(path.join(os.tmpdir(),'web7-'));fs.cpSync(as,web,{recursive:true});const s=await start({web}),online=()=>execFileSync('sh',[path.join(root,'tools/online.sh'),web,s.url]);online();
 const b=await pw.chromium.launch(),P=[],phone=async w=>{const p=await open(b,{url:'file://'+web+'/index.html',size:{width:w||360,height:740}});await full(p);P.push(p);return p};
 const a=await phone();await login(a,'admin','Depart2027');await sy(a);
 await a.evaluate(async()=>{const p=C.live(D.p).find(x=>x.ref==='REF-001');await act('settings',[{laborRate:20}]);await act('part',[Object.assign({},p,{price:7.5})]);await act('move',[p.id,'count',50,'']);for(const r of ['chef','tech','meth'])await act('user',[{name:'Agent '+r,login:r+'.un',role:r,active:true},'Provis2027'])});ok(await sy(a)==='','comptes et prix envoyés');
 const T={};for(const r of ['chef','tech','meth']){T[r]=await phone(r==='tech'?320:360);await login(T[r],r+'.un','Provis2027','Perso2027'+r);await sy(T[r])}const {chef:c,tech:t,meth:g}=T;

 /* création par le technicien méthode, à la main */
 await nav(g,'prev');ok(/Aucun plan préventif/.test(await txt(g)),'liste vide expliquée, sans exemple inventé');await act(g,'nav','[data-v=fplan]');await g.click('main form .stick button');ok(await toast(g,/Indiquez ce qu/),'plan vide refusé');
 await act(g,'pkeq');await g.locator('#dlg .ls button').nth(2).click();await g.fill('#i_name','Entretien hebdomadaire');await act(g,'pq','[data-u=week]');await g.fill('#i_ck_t','Niveau d’huile bon\nCarter fermé');await act(g,'ckadd');await g.fill('#i_ck_t','Pression d’air');await g.click('summary');await g.fill('#i_ck_u','bar');await g.fill('#i_ck_a','5,5');await g.fill('#i_ck_b','7');await act(g,'ckadd');
 ok(/1\. Niveau d’huile bon[\s\S]*2\. Carter fermé[\s\S]*3\. Pression d’air[\s\S]*entre 5,5 et 7 bar/.test(await txt(g)),'trois contrôles dont une mesure');await g.check('[name=stop]');const day3=await g.evaluate(()=>C.addDays(today(),-3,'day'));await g.fill('#i_start',day3);
 await act(g,'padd');await pick(g,'REF-001');await g.click('main form .stick button');ok(await toast(g,/Plan enregistré/),'plan enregistré');ok(/En retard de 3 jours/.test(await txt(g)),'il apparaît en retard de 3 jours');await sy(g);
 const id=await g.evaluate(()=>C.live(D.g)[0].id);

 /* calendrier */
 await act(g,'ptab','[data-v=cal]');const n0=await g.evaluate(()=>C.occurrences(D,C.live(D.g)[0],today().slice(0,7)+'-01',C.addDays(C.addDays(today().slice(0,7)+'-01',1,'month'),-1,'day')).length);const m0=await g.locator('.cal button i:not(.ok)').count();ok(m0===n0,'calendrier : une marque par échéance du mois ('+m0+')');
 await act(g,'pm','[data-n="1"]');ok(await g.locator('.cal button i').count()>=4,'mois suivant : quatre échéances au moins');await g.locator('.cal button:has(i)').first().click();ok(await g.locator('main section .it').count()===1,'toucher un jour montre le contrôle prévu');

 /* maintenancier sur un petit écran, hors ligne */
 await sy(t);await nav(t,'home');ok(/Préventif, 7 jours/.test(await txt(t)),'accueil du maintenancier : préventif à faire');ok(await t.locator('nav [data-v=prev]:visible').count()===1,'« Préventif » dans sa barre du bas');
 await t.context().setOffline(true);await t.locator('main [data-act=plan]').first().click();ok(!await t.locator('[data-act=fplan],[data-act=pmove],[data-act=pskip],[data-act=pdelg]').count(),'il ne voit pas les boutons de gestion du plan');await act(t,'dorun');
 await t.click('main form .stick button');ok(await toast(t,/arrêtée et consignée/),'consignation exigée');await t.check('[name=locked]');await t.click('main form .stick button');ok(await toast(t,/Contrôle sans réponse/),'contrôle oublié : refusé');
 await t.locator('[data-act=rk][data-v=ok]').nth(0).click();await t.locator('[data-act=rk][data-v=ok]').nth(1).click();await t.locator('main input[name^=v_]').fill('4,8');await t.click('main form .stick button');ok(await toast(t,/Décrivez le défaut/),'mesure hors limite : explication exigée');
 ok(await t.locator('[aria-checked=true][data-act=rk]').count()===2&&await t.locator('main input[name^=v_]').inputValue()==='4,8','la saisie reste après un refus');
 await t.fill('#i_obs','Pression trop basse, fuite au raccord');await t.waitForTimeout(900);await t.reload();await t.waitForFunction(()=>window._ready);await act(t,'resume');ok(await t.inputValue('#i_obs')==='Pression trop basse, fuite au raccord'&&await t.isChecked('[name=locked]'),'page fermée au milieu : saisie retrouvée');
 ok(await t.evaluate(()=>document.documentElement.scrollWidth)<=320,'rien ne déborde à 320 points');await t.click('main form .stick button');ok(await toast(t,/1 défaut/),'enregistré hors ligne avec un défaut');ok(/4,8 bar/.test(await txt(t))&&!/Coût/.test(await txt(t)),'mesure affichée, coût caché');
 const due=await t.evaluate(id=>C.planDue(D,D.g[id]),id),want=await t.evaluate(d=>C.addDays(d,7,'day'),day3);ok(due===want,'prochaine date : une semaine après la date prévue');
 await t.context().setOffline(false);ok(await sy(t)===''&&await t.evaluate(()=>Store.pending().n+Store.pending().denied)===0,'le réseau revient : tout part, rien n’est refusé');

 /* le même contrôle fait en même temps sur deux appareils : une seule échéance consommée */
 const early=await g.evaluate(id=>C.planDue(D,D.g[id]),id);ok(early===day3,'l’autre appareil ne sait pas encore');await g.evaluate(async id=>{const p=D.g[id],r={};p.checks.forEach(c=>{r[c.id]=c.num?{v:6}:{r:'ok'}});await act('planRun',[id,{tech:'Agent meth',start:Date.now()-6e5,end:Date.now(),locked:true,res:r}])},id);await sy(g);await sy(t);ok(await g.evaluate(id=>C.planDue(D,D.g[id]),id)===want&&await t.evaluate(id=>C.planDue(D,D.g[id]),id)===want,'fait deux fois hors ligne : même prochaine date partout');

 /* défaut → panne par le chef d'équipe */
 await sy(c);await nav(c,'prev');ok(/Défauts à traiter/.test(await txt(c)),'le chef voit le défaut');await act(c,'run');await act(c,'rdecl');ok(/Pression trop basse/.test(await c.textContent('.ppr [data-c=desc]')),'panne préremplie sur la feuille');await c.click('.ppr [data-c=site][data-v="Site 1"]');await c.click('.ppr [data-c=team][data-v=A]');await c.click('.ppr [data-c=sig]');await sign(c);await c.click('#dlg [data-ok]');await c.click('main form .stick button');ok(await toast(c,/BT ouvert/),'panne créée depuis le défaut');await sy(c);await sy(g);ok(await g.evaluate(()=>C.defects(D).length)===0,'le défaut est suivi, il quitte la liste');
 await nav(g,'prev');await act(g,'ptab','[data-v=done]');await g.locator('main .it',{hasText:'1 défaut'}).click();ok(await g.locator('[data-act=fail]').count()===1,'lien vers la panne');

 /* coûts, stock, indicateurs */
 await sy(a);ok(await a.evaluate(()=>{const x=C.live(D.t).find(x=>x.nok);return x.rate===20&&x.parts[0].price===7.5}),'coûts calculés par le serveur');ok(await a.evaluate(()=>C.stock(D,C.live(D.p).find(x=>x.ref==='REF-001').id).qty)===49,'pièce sortie du stock une fois');
 await nav(a,'stats');ok(/Préventif réalisé à temps/.test(await txt(a)),'indicateur du préventif dans les statistiques');
 await a.evaluate(()=>go('run',{id:C.live(D.t).find(x=>x.nok).id}));let [d]=await Promise.all([a.waitForEvent('download'),act(a,'rpdf')]);const f=path.join(web,'r.pdf');await d.saveAs(f);const pt=execFileSync('pdftotext',['-layout',f,'-']).toString();ok(/Pression/.test(pt)&&/4,8 bar/.test(pt)&&/DÉFAUT/.test(pt),'rapport PDF avec mesure et résultat');
 await nav(a,'prev');await act(a,'ptab','[data-v=plans]');[d]=await Promise.all([a.waitForEvent('download'),act(a,'pxl')]);const x=path.join(web,'p.xlsx');await d.saveAs(x);ok(/Entretien hebdomadaire/.test(execFileSync('python3',['-c','import openpyxl,sys;w=openpyxl.load_workbook(sys.argv[1]);print([[c for c in r] for s in w for r in s.iter_rows(values_only=True)])',x]).toString()),'export Excel lisible');

 /* reporter, passer, suspendre, copier, supprimer */
 await sy(g);await g.evaluate(id=>go('plan',{id}),id);await act(g,'pmove');const nd=await g.evaluate(d=>C.addDays(d,2,'day'),want);await g.fill('#dlg [name=d]',nd);await g.fill('#dlg [name=w]','Production urgente');await g.click('#dlg .p');ok(await toast(g,/Date changée/)&&await g.evaluate(id=>C.planDue(D,D.g[id]),id)===nd&&/Production urgente/.test(await txt(g)),'reporté avec son motif');
 await act(g,'pskip');await g.fill('#dq','Machine démontée');await g.click('#dlg [data-d=y]');ok(await toast(g,/Passé/)&&await g.evaluate(id=>C.planDue(D,D.g[id]),id)===await g.evaluate(d=>C.addDays(d,7,'day'),nd),'passé : date suivante calculée');
 await act(g,'pcopy');await g.locator('#dlg .ls button').nth(0).click();await g.locator('#dlg .ls button').nth(1).click();await g.locator('#dlg .p:visible').last().click();ok(await toast(g,/2 plans copiés/),'copié vers deux machines');
 await act(g,'pon');ok(await toast(g,/suspendu/)&&/Suspendu/.test(await txt(g)),'suspendu');await act(g,'pon');await toast(g,/repris/);await sy(g);ok(await g.evaluate(()=>Store.pending().denied)===0,'toutes ces actions sont acceptées par le serveur');
 await act(g,'pdelg');await g.click('#dlg [data-d=y]');ok(await toast(g,/supprimé/),'plan supprimé');await sy(g);await sy(t);ok(await t.evaluate(()=>C.live(D.g).length===2&&C.live(D.t).length===3),'l’historique reste partout');
 ok(await c.evaluate(()=>{view={v:'fplan',p:{}};form=null;render();return !document.querySelector('main form')}),'écran de création fermé au chef d’équipe');

 /* un appareil resté en 2.2 : rien ne casse, puis tout apparaît après la mise à jour */
 for(const f of fs.readdirSync(web))fs.rmSync(path.join(web,f),{recursive:true});execFileSync('sh',['-c','git archive "$1" app/src/main/assets | tar -x -C "$2" --strip-components=4','x',V22,web],{cwd:root});online();
 const o=await phone();ok(await o.evaluate(()=>VERSION)==='2.2.0','appareil en 2.2.0');await login(o,'tech.un','Perso2027tech');ok(await sy(o)===''&&await o.evaluate(()=>!D.g&&C.live(D.f).length>0),'2.2 : synchronisation normale, fiches inconnues ignorées');
 fs.cpSync(as,web,{recursive:true});online();await o.reload();await o.waitForFunction(()=>window._ready);ok(await o.evaluate(()=>VERSION)==='2.18.0','mise à jour vers la version actuelle');if(await o.locator('#i_login').count())await login(o,'tech.un','Perso2027tech');await sy(o);ok(await o.evaluate(()=>C.live(D.g).length===2&&C.live(D.t).length===3),'les plans déjà créés arrivent après la mise à jour');

 ok(!s.errors.length,'aucune erreur du serveur '+s.errors);end(P);await b.close();await s.stop();fs.rmSync(web,{recursive:true})})().catch(e=>{console.error(e);process.exit(1)});
