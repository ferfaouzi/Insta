'use strict';
/* Import des machines et des pièces depuis Excel ou CSV, et étiquettes QR. La lecture du fichier se fait sur l'appareil ; les règles sont dans core.js. */
const BIGF=()=>new Error('Fichier trop grand');
/* Décompression (RFC 1951) : les anciens téléphones n'ont pas DecompressionStream. */
function inflate(src,max){
 let o=new Uint8Array(Math.max(1024,Math.min(max,src.length*6))),n=0,p=0,bit=0,cnt=0;
 const need=k=>{if(n+k>max)throw BIGF();if(n+k>o.length){const t=new Uint8Array(Math.min(max,Math.max(n+k,o.length*2)));t.set(o);o=t}};
 const bits=k=>{while(cnt<k){if(p>=src.length)throw new Error('Fichier abîmé');bit|=src[p++]<<cnt;cnt+=8}const v=bit&(1<<k)-1;bit>>>=k;cnt-=k;return v};
 const tree=L=>{const c=new Uint16Array(16),f=new Uint16Array(16),s=[];L.forEach(l=>c[l]++);c[0]=0;for(let i=1;i<16;i++)f[i]=f[i-1]+c[i-1];L.forEach((l,i)=>{if(l)s[f[l]++]=i});return {c,s}};
 const sym=t=>{let code=0,first=0,idx=0;for(let l=1;l<16;l++){code|=bits(1);const c=t.c[l];if(code-first<c)return t.s[idx+code-first];idx+=c;first=first+c<<1;code<<=1}throw new Error('Fichier abîmé')};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 let last;do{last=bits(1);const type=bits(2);
  if(type===0){bit=cnt=0;const len=src[p]|src[p+1]<<8;p+=4;if(p+len>src.length)throw new Error('Fichier abîmé');need(len);o.set(src.subarray(p,p+len),n);n+=len;p+=len;continue}
  if(type===3)throw new Error('Fichier abîmé');let lt,dt;
  if(type===1){const a=[];for(let i=0;i<288;i++)a.push(i<144?8:i<256?9:i<280?7:8);lt=tree(a);dt=tree(new Array(30).fill(5))}
  else{const hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,a=new Array(19).fill(0);[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15].slice(0,hc).forEach(i=>{a[i]=bits(3)});const ct=tree(a),L=[];while(L.length<hl+hd){const s=sym(ct);if(s<16)L.push(s);else{const v=s===16?L[L.length-1]:0;let r=s===16?3+bits(2):s===17?3+bits(3):11+bits(7);while(r--)L.push(v)}}lt=tree(L.slice(0,hl));dt=tree(L.slice(hl,hl+hd))}
  for(;;){const s=sym(lt);if(s<256){need(1);o[n++]=s}else if(s===256)break;else{const len=LB[s-257]+bits(LX[s-257]),d=sym(dt),dist=DB[d]+bits(DX[d]);if(!(len>0)||!(dist<=n))throw new Error('Fichier abîmé');need(len);for(let i=0;i<len;i++,n++)o[n]=o[n-dist]}}
 }while(!last);return o.subarray(0,n)}
function unzip(b){const v=new DataView(b.buffer,b.byteOffset,b.byteLength),out={};let e=b.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('Ce fichier n’est pas un classeur Excel');
 let n=v.getUint16(e+10,true),p=v.getUint32(e+16,true);while(n--){const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),off=v.getUint32(p+42,true),name=new TextDecoder().decode(b.subarray(p+46,p+46+nl)),s=off+30+v.getUint16(off+26,true)+v.getUint16(off+28,true);
  out[name]=()=>{const d=b.subarray(s,s+cs);if(m!==0&&m!==8)throw new Error('Ce fichier n’est pas un classeur Excel');return new TextDecoder().decode(m?inflate(d,6e7):d)};p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return out}
/* Classeur → [{name, rows:[[texte]]}] */
function readXlsx(b){const Z=unzip(b),xml=f=>{if(!Z[f])return null;const d=new DOMParser().parseFromString(Z[f](),'application/xml');if(d.getElementsByTagName('parsererror').length)throw new Error('Fichier abîmé');return d},all=(d,t)=>Array.from(d.getElementsByTagNameNS('*',t));
 const wb=xml('xl/workbook.xml'),rel=xml('xl/_rels/workbook.xml.rels');if(!wb||!rel)throw new Error('Ce fichier n’est pas un classeur Excel');const R={};all(rel,'Relationship').forEach(r=>{R[r.getAttribute('Id')]=r.getAttribute('Target')});
 const txt=el=>all(el,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join(''),ss=xml('xl/sharedStrings.xml'),SS=ss?all(ss,'si').map(txt):[];
 return all(wb,'sheet').map(s=>{const id=s.getAttribute('r:id')||s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id'),t=R[id]||'',d=xml(t[0]==='/'?t.slice(1):'xl/'+t),rows=[];if(!d)return {name:s.getAttribute('name'),rows};
  all(d,'row').slice(0,6000).forEach((r,i)=>{const o=[];Array.from(r.children).filter(c=>c.localName==='c').forEach((c,j)=>{const ref=(c.getAttribute('r')||'').replace(/\d+/,'');let k=0;if(ref)for(const ch of ref)k=k*26+ch.charCodeAt(0)-64;else k=j+1;if(k>200)return;const ty=c.getAttribute('t'),ve=all(c,'v')[0],x=ve?ve.textContent:'';o[k-1]=ty==='s'?SS[+x]||'':ty==='inlineStr'?txt(c):ty==='e'?'':ty==='b'?(x==='1'?'Oui':'Non'):!ty||ty==='n'?(x===''?'':String(Number(x))):x});for(let k=0;k<o.length;k++)o[k]=String(o[k]==null?'':o[k]).trim();rows[(+r.getAttribute('r')||i+1)-1]=o});
  for(let i=0;i<rows.length;i++)rows[i]=rows[i]||[];return {name:s.getAttribute('name'),rows}}).filter(s=>s.rows.some(r=>r.some(Boolean)))}
function readCsv(b){let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){t=new TextDecoder('windows-1252').decode(b)}t=t.replace(/^\ufeff/,'');if(/\u0000/.test(t))throw new Error('Choisissez un fichier Excel (.xlsx) ou CSV');
 const l1=t.split('\n')[0],sep=[';','\t',','].map(s=>[l1.split(s).length,s]).sort((a,b)=>b[0]-a[0])[0][1],rows=[];let r=[],c='',q=false;
 for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"'&&!c)q=true;else if(x===sep){r.push(c.trim());c=''}else if(x==='\n'){r.push(c.trim());rows.push(r);r=[];c=''}else if(x!=='\r')c+=x}
 if(c||r.length){r.push(c.trim());rows.push(r)}return [{name:'CSV',rows}]}

/* Colonnes reconnues, telles qu'on les trouve dans l'export de l'application et dans les listes d'usine. */
const COLS=[['code','Code',['code','code machine','code equipement','n machine','numero machine','numero','no','id','machine id','asset','asset id','repere','matricule','inventaire','n inventaire','numero inventaire']],['name','Nom',['nom','machine','equipement','designation','nom machine','nom equipement','libelle','name','description']],['shortName','Nom court',['nom court','abreviation','short name','surnom']],['family','Famille',['famille','type','categorie','family','type de machine','groupe']],['cost','Centre de coûts',['centre de couts','centre de cout','cc','cost center']],['plant','Usine',['usine','site','plant','batiment']],['workshop','Atelier',['atelier','zone','secteur','workshop','departement']],['line','Ligne',['ligne','line','ligne de production']],['location','Emplacement',['emplacement','position','location','lieu']],['ref','Référence',['reference','ref']],['brand','Marque',['marque','fabricant','constructeur','brand','manufacturer']],['model','Modèle',['modele','model','type machine']],['serial','Numéro de série',['numero de serie','n de serie','no de serie','n serie','serial','serial number','sn','numero serie']],['notes','Remarques',['remarques','remarque','notes','commentaire','commentaires','observations']]];
const PCOLS=[['ref','Référence',['reference','ref','teilenummer','code','code article','article','numero article','n article','no article','part number','part no','sku']],['name','Désignation',['designation','nom','libelle','description','teilebezeichnung','bezeichnung','name','article designation']],['qty','Quantité',['quantite','qte','stock','en stock','quantite en stock','stock actuel','qty','quantity','bestand','menge']],['min','Minimum',['minimum','stock minimum','stock mini','mini','min','seuil','mindestbestand']],['price','Prix unitaire',['prix unitaire','prix','pu','cout','cout unitaire','price','unit price','preis']],['store','Magasin',['magasin','emplacement','emplacement magasin','rayon','casier','lagerort','store','location']],['supplier','Fournisseur',['fournisseur','supplier','lieferant','fabricant','marque']],['pos','Position',['position','pos','repere']],['notes','Remarques',['remarques','remarque','notes','commentaire','commentaires','observations']]];
/* Les deux listes qu'on peut importer : e = machines, p = pièces. */
const IMPK={e:{cols:COLS,check:(r,o)=>C.importCheck(D,r,o),op:'equipImport',perm:'equip',back:'equips',one:'machine',must:['code','name'],title:'Importer des machines',need:'une ligne par machine, les titres des colonnes en haut. Le code et le nom sont obligatoires.',file:'modele-machines.xlsx',sheet:'Machines'},p:{cols:PCOLS,check:(r,o)=>C.partCheck(D,r,o),op:'partImport',perm:'part',back:'parts',one:'pièce',must:['ref','name'],title:'Importer des pièces',need:'une ligne par pièce, les titres des colonnes en haut. La référence et la désignation sont obligatoires.',file:'modele-pieces.xlsx',sheet:'Pièces'}};
const impK=()=>IMPK[(form&&form.kind)||view.p.k]||IMPK.e;
const hkey=s=>C.norm(s).replace(/[^a-z0-9]+/g,' ').trim();
function guess(rows){let best={head:0,map:{},n:0};rows.slice(0,15).forEach((r,i)=>{const map={};let n=0;impK().cols.forEach(c=>{const k=r.findIndex((x,j)=>x&&c[2].indexOf(hkey(x))>=0&&Object.keys(map).every(m=>map[m]!==j));if(k>=0){map[c[0]]=k;n++}});if(n>best.n)best={head:i,map,n}});return best}
const impRows=f=>f.sheets[f.sheet].rows.map((r,i)=>({r,i})).slice(f.head+1).filter(x=>x.r.some(Boolean)).map(x=>{const o={line:x.i+1};impK().cols.forEach(c=>{const k=f.map[c[0]];o[c[0]]=k>=0?(x.r[k]||''):''});return o});
let impWait=false;
async function readTable(bytes){
 try{if(bytes.length>12e6)throw BIGF();const S=bytes[0]===80&&bytes[1]===75?readXlsx(bytes):bytes[0]===0xD0&&bytes[1]===0xCF?(()=>{throw new Error('Ancien format .xls : dans Excel, enregistrez le fichier en .xlsx')})():readCsv(bytes);if(!S.length)throw new Error('Ce fichier est vide');
  const k=impK()===IMPK.p?'p':'e';form={kind:k,sheets:S,sheet:0,update:false,gen:false,stock:false};useSheet(0);view={v:'imp',p:{k}};render();m().scrollTop=0}
 catch(e){toast(/^(Fichier|Ce fichier|Ancien|Choisissez)/.test(e.message)?e.message:'Ce fichier ne peut pas être lu',true)}}
const useSheet=i=>{const g=guess(form.sheets[i].rows);form.sheet=i;form.head=g.head;form.map=g.map};
const buf=x=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(new Uint8Array(r.result));r.onerror=ko;r.readAsArrayBuffer(x)});
const IST={new:['done','Nouvelle'],upd:['progress','À compléter'],same:['','Déjà là'],err:['new','Refusée']};

/* ---- étiquettes QR ---- */
const LABELS={s:['24 petites (70 × 37 mm)',3,8,70,37],m:['8 moyennes (105 × 74 mm)',2,4,105,74.25]};
/* Notre lecteur bute sur de rares dessins pourtant valides (EQ-027 par exemple). Chaque code est donc relu à plusieurs tailles ; en cas d'échec, un autre niveau de correction donne un autre dessin. */
function qrRects(text){
 const make=l=>ZXing.QRCodeEncoder.encode(text,ZXing.QRCodeDecoderErrorCorrectionLevel[l],new Map([[ZXing.EncodeHintType.CHARACTER_SET,'UTF-8']])).getMatrix();
 const fails=m=>{const n=m.getWidth();return [4,6,7.53,8,10.3,12].filter(k=>{const w=Math.round((n+8)*k),g=new Uint8ClampedArray(w*w).fill(255);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const a=Math.floor(x/k)-4,b=Math.floor(y/k)-4;if(a>=0&&b>=0&&a<n&&b<n&&m.get(a,b)===1)g[y*w+x]=0}
  try{return new ZXing.QRCodeReader().decode(new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.RGBLuminanceSource(g,w,w)))).getText()!==text}catch(e){return true}}).length};
 let m=null,best=99;for(const l of ['M','Q','H','L']){const x=make(l),f=fails(x);if(f<best){best=f;m=x}if(!f)break}
 const n=m.getWidth(),R=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m.get(x,y)===1){let w=1;while(x+w<n&&m.get(x+w,y)===1)w++;R.push([x,y,w]);x+=w}return {n,R}}
function pdfLabels(ids,size,skip){
 const L=LABELS[size],mm=72/25.4,W=L[3]*mm,H=L[4]*mm,per=L[1]*L[2],p=new Export.Pdf({bare:true}),small=size==='s',E=ids.map(i=>D.e[i]).filter(e=>e&&!e._del),grey=[190,196,202];let k=skip%per;
 E.forEach((e,i)=>{if(k===per){p.page();k=0}const x=(k%L[1])*W,y=Math.floor(k/L[1])*H;k++;p.rect(x,y,W,.3,grey);p.rect(x,y+H,W,.3,grey);p.rect(x,y,.3,H,grey);p.rect(x+W,y,.3,H,grey);
  const q=qrRects(e.code),u=Math.min(H/(q.n+8),50*mm/q.n),S=q.n*u,qx=x+4*u,qy=y+(H-S)/2;p.qr(qx,qy,u,q.R);   // marge blanche de 4 carrés, exigée par la norme
  const tx=qx+S+4*u,tw=x+W-tx-2*mm,z=small?9.5:15,put=(t,z,b,max)=>{Export.wrap(t,tw,z,b).slice(0,max).forEach(l=>{ty+=z*1.2;p.txt(l,tx,ty,z,b,b?[0,0,0]:[70,80,90])})};let ty=qy-z*.2;put(e.name,z,1,3);if(e.shortName)put(e.shortName,z-1.5,0,2);ty+=small?2:5;put(e.code,z+(small?.5:3),1,2);
  p.txt(Export.wrap(cfg().company||brand(),tw,small?6.5:7,0)[0],tx,qy+S,small?6.5:7,0,[70,80,90])});
 out('etiquettes-qr-'+iso(Date.now())+'.pdf',PDF,p.out(''))}
async function askLabels(ids){
 if(!ids.length)return toast('Aucune machine à imprimer',true);let v='s';if(ids.length===1)v='m';
 const r=await new Promise(ok=>{openDlg('<form id="lbf"><h2>'+pl(ids.length,'étiquette')+' QR</h2><p class="mute mt">Feuille A4. Imprimez à 100 %, sans « ajuster à la page ».</p><div class="fd"><select name="z" aria-label="Taille">'+Object.keys(LABELS).map(k=>'<option value="'+k+'"'+(k===v?' selected':'')+'>'+LABELS[k][0]+'</option>').join('')+'</select></div>'+tin('Places déjà utilisées sur la feuille','n','0','type="number" min="0" max="23" inputmode="numeric"')+'<div class="row">'+btn('dlgx','Retour')+'<button class="b p">Créer le PDF</button></div></form>','',()=>ok(null));$('lbf').onsubmit=e=>{e.preventDefault();const x=[e.target.z.value,Math.max(0,Math.floor(+e.target.n.value||0))];dlgBack=null;closeDlg();ok(x)}});
 if(r)pdfLabels(ids,r[0],r[1])}

VIEWS.imp=()=>{
 const Q=impK(),f=form&&form.sheets?form:null;if(!can(Q.perm))return no();
 if(!f)return '<section class="card"><h2>'+Q.title+'</h2><p>Préparez une liste Excel (.xlsx) ou CSV : '+Q.need+'</p><p class="mute sm mt">Rien n’est enregistré avant votre accord : vous voyez d’abord le résultat.</p><div class="g3 mt">'+btn('impfile','Choisir le fichier','p','xls')+btn('impmod','Télécharger un modèle','','xls')+'</div></section>';
 const S=f.sheets[f.sheet],head=S.rows[f.head]||[],A=Q.check(impRows(f),f),n=k=>A.filter(x=>x.st===k).length,go=n('new')+n('upd'),opts=(v)=>'<option value="-1">Pas dans le fichier</option>'+head.map((t,i)=>t?'<option value="'+i+'"'+(v===i?' selected':'')+'>'+h(t)+'</option>':'').join('');
 const show=f.only?A.filter(x=>x.st===f.only):A;
 return (f.sheets.length>1?field('Feuille du classeur','<select id="i_sh" data-imp="sheet">'+f.sheets.map((s,i)=>'<option value="'+i+'"'+(i===f.sheet?' selected':'')+'>'+h(s.name)+'</option>').join('')+'</select>','i_sh'):'')+
 '<details class="card mt"'+(Q.must.every(k=>f.map[k]>=0)?'':' open')+'><summary>Colonnes reconnues : '+Q.cols.filter(c=>f.map[c[0]]>=0).length+' sur '+Q.cols.length+'</summary><div class="g2">'+Q.cols.map(c=>field(c[1],'<select id="i_m_'+c[0]+'" data-imp="'+c[0]+'">'+opts(f.map[c[0]]>=0?f.map[c[0]]:-1)+'</select>','i_m_'+c[0])).join('')+'</div></details>'+
 '<label class="ck fd"><input type="checkbox" data-imp="update"'+(f.update?' checked':'')+'>Compléter aussi les '+Q.one+'s qui existent déjà (même '+(Q===IMPK.p?'référence':'code')+'). Une case vide n’efface rien.</label>'+(Q===IMPK.e?'<label class="ck"><input type="checkbox" data-imp="gen"'+(f.gen?' checked':'')+'>Créer un code pour les lignes sans code</label>':f.map.qty>=0?can('move')?'<label class="ck"><input type="checkbox" data-imp="stock"'+(f.stock?' checked':'')+'>Prendre les quantités du fichier comme inventaire d’aujourd’hui</label>':'<p class="mute sm mt">Votre rôle n’enregistre pas les quantités : le magasinier fera l’inventaire.</p>':'')+
 '<section class="kp">'+['new','upd','same','err'].map(k=>'<button type="button" class="k'+(k==='err'&&n(k)?' r':'')+'" data-act="imponly" data-v="'+k+'" aria-pressed="'+(f.only===k)+'"><b>'+n(k)+'</b><span>'+{new:'Nouvelles',upd:'À compléter',same:'Déjà là, inchangées',err:'Refusées'}[k]+'</span></button>').join('')+'</section>'+
 (n('err')?'<p class="al mt">Les lignes refusées ne seront pas ajoutées. Corrigez-les dans le fichier, puis recommencez : les autres ne seront pas doublées.</p>':'')+
 '<section>'+(show.slice(0,shown).map(x=>'<div class="it"><span class="bd"><span class="t">'+h(x.row.name||'Sans nom')+'</span><span class="m">Ligne '+x.row.line+' · '+h([x.code||'sans '+(Q===IMPK.p?'référence':'code'),x.row.plant,x.row.workshop,x.row.store,x.row.supplier].filter(Boolean).join(' · '))+'</span>'+(x.msg?'<span>'+h(x.msg)+'</span>':'')+'<span class="f"><span class="st '+IST[x.st][0]+'">'+IST[x.st][1]+'</span></span></span></div>').join('')||gone('Aucune ligne.'))+(show.length>shown?btn('more','Afficher plus','w mt t'):'')+'</section>'+
 '<div class="stick">'+btn('impgo',go?'Enregistrer '+pl(go,Q.one):'Rien à enregistrer','p w')+btn('impfile','Choisir un autre fichier','w mt t')+'</div>'};
Object.assign(TITLES,{imp:'Importer'});TAB.imp='equips';FORMS.push('imp');
const IMPORT={on:{
 impfile(){if(N){impWait=true;N.openFile()}else file('.xlsx,.csv,.txt',async x=>readTable(await buf(x)))},
 impmod(){const Q=impK();out(Q.file,XLS,Export.xlsx([{name:Q.sheet,w:[18,34,18,18,18,18,18,16,18,16,18,18,20,40],head:Q.cols.map(c=>c[1]),rows:[]}]))},
 imponly(d){form.only=form.only===d.v?'':d.v;shown=40;redraw()},
 async impgo(){const f=form,Q=impK(),rows=impRows(f),n=Q.check(rows,f).filter(x=>x.st==='new'||x.st==='upd').length;if(!n)return toast('Rien à enregistrer',true);if(!await ask('Enregistrer '+pl(n,Q.one)+' ?','Enregistrer'))return;const r=await act(Q.op,[rows,Q===IMPK.p?{update:f.update,stock:f.stock}:{update:f.update,gen:f.gen}]);if(r){form=null;hist=[];view={v:Q.back,p:{}};render();m().scrollTop=0;toast(pl(r.added,Q.one+' ajoutée',Q.one+'s ajoutées')+', '+pl(r.updated,'complétée'))}},
 elabels(){const p=view.p;askLabels(equipList(p).map(e=>e.id))},elabel(d){askLabels([d.id])}
}};
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.imp;if(!k||!form||!form.sheets)return;if(k==='sheet')useSheet(+e.target.value);else if(k==='update'||k==='gen'||k==='stock')form[k]=e.target.checked;else form.map[k]=+e.target.value;form.dirty=true;redraw()});
