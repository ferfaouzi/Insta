'use strict';
/* 2.4 : import Excel et CSV des machines, étiquettes QR relues après impression, temps de réparation à l'écran. */
const {pw,ok,open,login,act,nav,toast,end}=require('./ui-lib.js'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const txt=p=>p.textContent('main');
(async()=>{const T=fs.mkdtempSync(path.join(os.tmpdir(),'imp-')),b=await pw.chromium.launch(),p=await open(b,{size:{width:320,height:700}});await login(p);
 const py=(c,...a)=>execFileSync('python3',['-W','ignore','-c',c,...a]).toString();
 /* classeur fabriqué par un autre programme : titre au-dessus, colonnes dans le désordre, deux feuilles, nombres, accents */
 const X=path.join(T,'machines.xlsx');py(`import openpyxl,sys
w=openpyxl.Workbook();s=w.active;s.title='Parc'
s.append(['Liste des machines 2027']);s.append([]);s.append(['Désignation','N° machine','Site','Fabricant','N° de série','Zone'])
s.append(['Tour à commande numérique',1001,'Site Nord','Marque é & <b>',12345678901234,'Usinage']);s.append(['Four','F-02','Site Nord',None,'00042','Fusion']);s.append(['Sans code',None,None,None,None,None]);s.append(['Doublon','F-02',None,None,None,None]);s.append(['Déjà là','EQ-001','Autre site',None,None,None])
for i in range(300): s.append(['Pompe %d'%i,'P-%04d'%i,'Site Sud','Marque','S%d'%i,'Fluides'])
t=w.create_sheet('Autre');t.append(['Code','Nom']);t.append(['Z-1','Zed'])
w.save(sys.argv[1])`,X);
 const load=async f=>{const [c]=await Promise.all([p.waitForEvent('filechooser'),p.locator('[data-act=impfile]:visible').last().click()]);await c.setFiles(f)};
 await nav(p,'equips');await act(p,'nav','[data-v=imp]');let [d]=await Promise.all([p.waitForEvent('download'),act(p,'impmod')]);const M=path.join(T,'modele.xlsx');await d.saveAs(M);ok(/Code.*Nom.*Numéro de série/.test(py('import openpyxl,sys;print([c.value for c in openpyxl.load_workbook(sys.argv[1]).active[1]])',M)),'modèle Excel téléchargé');
 const n0=await p.evaluate(()=>C.live(D.e).length);await load(X);await p.waitForSelector('[data-act=impgo]');const K=()=>p.evaluate(()=>Array.from(document.querySelectorAll('[data-act=imponly] b')).map(x=>+x.textContent).join());
 ok(await K()==='302,0,1,2','aperçu : 302 nouvelles, 1 déjà là, 2 refusées ('+await K()+')');ok(await p.evaluate(()=>C.live(D.e).length)===n0,'rien n’est enregistré avant l’accord');ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=320,'rien ne déborde à 320 points');
 await act(p,'imponly','[data-v=err]');ok(/Code manquant/.test(await txt(p))&&/Même code deux fois/.test(await txt(p)),'chaque refus donne sa raison et sa ligne');
 await p.check('[data-imp=update]');ok(await K()==='302,1,0,2','compléter les machines existantes : une');await p.uncheck('[data-imp=update]');await p.check('[data-imp=gen]');ok(await K()==='303,0,1,1','créer les codes manquants');
 await act(p,'impgo');await p.click('#dlg [data-d=y]');ok(await toast(p,/303 machines ajoutées/),'import enregistré');const g=await p.evaluate(()=>{const e=C.live(D.e).find(x=>x.code==='1001');return {n:C.live(D.e).length,e,z:C.live(D.e).find(x=>x.code==='F-02').serial,u:cfg().plants.includes('Site Sud'),b:!!document.querySelector('main b b')}});
 ok(g.n===n0+303&&g.e.name==='Tour à commande numérique'&&g.e.plant==='Site Nord'&&g.e.brand==='Marque é & <b>'&&g.e.serial==='12345678901234'&&g.e.workshop==='Usinage'&&g.z==='00042'&&g.u&&!g.b,'valeurs exactes : nombres, zéros en tête, accents');
 await nav(p,'imp');await load(X);await p.waitForSelector('[data-act=impgo]');ok((await K()).startsWith('0,0,303,'),'même fichier une deuxième fois : aucun doublon ('+await K()+')');
 await p.selectOption('[data-imp=sheet]','1');ok(await K()==='1,0,0,0','deuxième feuille du classeur');
 /* CSV d'Excel français */
 const V=path.join(T,'m.csv');fs.writeFileSync(V,Buffer.from('Code;Nom;Remarques\r\nCSV-1;Déchiqueteuse;"a;b ""c"""\r\n','latin1'));await load(V);await p.waitForFunction(()=>form.sheets[0].name==='CSV');ok(await p.evaluate(()=>{const r=C.importCheck(D,impRows(form),form)[0].row;return r.name==='Déchiqueteuse'&&r.notes==='a;b "c"'}),'CSV avec accents, point-virgule et guillemets');
 const Z=path.join(T,'x.xls');fs.writeFileSync(Z,Buffer.from([0xD0,0xCF,0x11,0xE0,1,1,1,1]));await load(Z);ok(await toast(p,/enregistrez le fichier en .xlsx/),'ancien format .xls : message clair');const Y=path.join(T,'bad.xlsx');fs.writeFileSync(Y,fs.readFileSync(X).subarray(0,3000));await load(Y);ok(await toast(p,/pas un classeur|abîmé|pas être lu/),'fichier abîmé refusé');
 /* export de l'application, modifié puis réimporté */
 await p.evaluate(()=>{form=null});await nav(p,'equips');[d]=await Promise.all([p.waitForEvent('download'),act(p,'exls')]);const E=path.join(T,'e.xlsx');await d.saveAs(E);await nav(p,'imp');await load(E);await p.waitForSelector('[data-act=impgo]');await p.check('[data-imp=update]');ok(await K()===`0,0,${n0+303},0`,'export de l’application relu sans aucune différence');

 /* étiquettes : le PDF est transformé en image, puis relu par le lecteur QR de l'application */
 await p.evaluate(()=>{form=null});const one=async(f,k,dpi)=>{execFileSync('pdftoppm',['-r',dpi,'-png',f,path.join(T,k+dpi)]);const G=fs.readdirSync(T).filter(x=>x.startsWith(k+dpi+'-')&&x.endsWith('.png')).sort(),all=[];for(const x of G)all.push(await p.evaluate(async([u,cols,rows])=>{const i=new Image();i.src=u;await i.decode();const o=[],w=i.width/cols,q=i.height/rows;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const c=document.createElement('canvas');c.width=w;c.height=q;const g=c.getContext('2d');g.drawImage(i,x*w,y*q,w,q,0,0,w,q);reader=reader||new ZXing.QRCodeReader();const im=g.getImageData(0,0,c.width,c.height);o.push(readQR(im,true)||readQR(im,false))}return o},['data:image/png;base64,'+fs.readFileSync(path.join(T,x)).toString('base64'),...(k==='s'?[3,8]:[2,4])]));return all};
 /* le téléphone essaie sans arrêt pendant qu'on s'approche : trois distances */
 const read=async(f,k)=>{const L=[];for(const q of ['150','110','200'])L.push(await one(f,k,q));return L[0].map((g,i)=>g.map((x,j)=>x||L[1][i][j]||L[2][i][j]))};
 await nav(p,'equips');await p.fill('[data-ps]','EQ-0');await p.waitForTimeout(400);const want=await p.evaluate(()=>equipList(view.p).map(e=>e.code));await act(p,'elabels');await p.fill('#dlg [name=n]','3');[d]=await Promise.all([p.waitForEvent('download'),p.click('#dlg .p')]);const S=path.join(T,'s.pdf');await d.saveAs(S);
 const R=await read(S,'s'),flat=[].concat(...R);ok(flat.slice(0,3).every(x=>x===null),'les 3 places déjà utilisées restent vides');const got=flat.filter(Boolean);ok(want.length>90&&JSON.stringify(got)===JSON.stringify(want),'petites étiquettes ('+want.filter(x=>got.indexOf(x)<0).join()+' non lues) : '+got.length+' sur '+want.length+' relues, dans l’ordre, '+R.length+' feuilles');
 ok(/A4/.test(execFileSync('pdfinfo',[S]).toString()),'format A4');
 await p.evaluate(()=>act('equip',[{name:'Très longue désignation de machine pour vérifier le retour à la ligne',shortName:'Ligne 7 côté nord',code:'ÉTÜ-7/a b',family:'Autre'}]));await p.evaluate(()=>go('equip',{id:C.live(D.e).find(e=>e.code==='ÉTÜ-7/a b').id}));await act(p,'elabel');[d]=await Promise.all([p.waitForEvent('download'),p.click('#dlg .p')]);const L=path.join(T,'m.pdf');await d.saveAs(L);const r1=(await read(L,'m'))[0];ok(r1[0]==='ÉTÜ-7/a b'&&!r1[1],'une grande étiquette, code avec accents');ok(await p.evaluate(c=>machineOf(c).code===c,r1[0]),'le scan ouvre la bonne machine');
 if(process.env.KEEP)for(const f of ['s150-1.png','m150-1.png'])fs.copyFileSync(path.join(T,f),path.join(process.env.KEEP,f));

 /* temps de réparation */
 await p.evaluate(async()=>{const e=eqItems()[0],n=Date.now(),f=await act('declare',[{equipId:e.id,type:cfg().faults[0],prio:'A',avail:'no',declarant:'x',downSince:n-4*36e5}]);await act('intervention',[f.id,{tech:me.name,start:n-36e5,end:n,actions:[],parts:[]}]);await act('test',[f.id,true,'','ok']);SQ.equipId=e.id});await nav(p,'stats');const s=await txt(p);ok(/1 h[^A-Za-z]*MTTR, réparation moyenne/.test(s)&&/Arrêt moyen par panne/.test(s)&&/3 h[^A-Za-z]*Attente moyenne/.test(s),'statistiques : 1 h de réparation, 3 h d’attente');
 end([p]);await b.close();fs.rmSync(T,{recursive:true})})().catch(e=>{console.error(e);process.exit(1)});
