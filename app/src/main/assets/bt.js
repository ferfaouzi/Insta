'use strict';
/* Carnet de bons de travail : six fiches reliées à la panne, signées, consultables et imprimables. Les règles et les champs sont dans core.js (BT, btConds). */
const BTDATE='26/12/2026',BTK=['decl','qual','','meth','open','close'];
const btCode=n=>(cfg().btCode||'MNT-FR')+'-0'+n+'/00';
const BTBTN={close:'Signer la clôture technique',vprod:'Valider pour la production',vqual:'Valider pour la qualité',vmeth:'Valider pour la méthode',end:'Clôturer le BT'};
/* État d'une fiche : ok = signée, wait = attendue, no = refusée ou en attente, '' = non utilisée. */
function btState(f,n){const L=k=>C.btOf(D,f.id,k).length;
 if(n===1)return L('decl')?'ok':C.isOpen(f)?'wait':'';if(n===2)return L('qual')?'ok':'';if(n===4)return L('meth')?'ok':'';
 if(n===3){const I=C.ivOf(D,f.id);return I.length&&I.every(i=>i.end)?'ok':C.isOpen(f)?'wait':''}
 if(n===5)return C.btHold(D,f)?'no':L('open')?'ok':'';
 if(f.status==='done')return 'ok';return C.isOpen(f)?(C.btConds(D,f).some(c=>c.no)?'no':'wait'):''}
const BTS={ok:['✓','remplie'],wait:['…','attendue'],no:['!','à traiter'],'':['–','non utilisée']};
const btDots=f=>'<span class="btd">'+C.BTN.map((t,i)=>{const s=btState(f,i+1);return '<i class="'+s+'" title="'+h((i+1)+'. '+t+' : '+BTS[s][1])+'">'+(i+1)+'</i>'}).join('')+'</span>';
const btStat=f=>f.status==='done'?'<span class="st done">Clôturé</span>':f.status==='cancelled'?'<span class="st cancelled">Annulé</span>':C.btHold(D,f)?'<span class="st parts">Reste ouvert</span>':C.btClose(D,f)?'<span class="st check">À valider</span>':'<span class="st progress">Ouvert</span>';
const btCard=f=>{const H=C.btHold(D,f),td=C.btTodo(D,me,f);return '<button type="button" class="it" data-act="bt" data-id="'+h(f.id)+'"><span class="bd"><span class="t">BT '+h(f.no)+' · '+h(eqOf(f))+'</span><span>'+h(typeOf(f))+'</span>'+(H&&C.isOpen(f)?'<span class="m">'+h(H.why)+' · reprise le '+dd(H.on)+' · '+h(H.who)+'</span>':'<span class="m">'+dt(f.downSince)+(f.plant?' · '+h(f.plant):'')+'</span>')+'<span class="f">'+btDots(f)+btStat(f)+(H&&C.isOpen(f)&&H.on<today()?'<span class="st new">Reprise en retard</span>':'')+(td.length?'<span class="st check">'+BTBTN[td[0]]+'</span>':'')+'</span></span></button>'};
const btWait=()=>C.cached(D,()=>C.live(D.f).filter(f=>C.isOpen(f)&&C.btTodo(D,me,f).length));

/* ---- contenu d'une fiche : le même modèle sert à l'écran et au PDF ----
   {h titre} {r lignes [libellé, valeur ou cases]} {x texte} {t tableau} {p photos} {s visas} {n remarque} */
const ck=(L,on)=>({ck:L.map(x=>[x,Array.isArray(on)?on.indexOf(x)>=0:x===on])});
const visa=(t,b,no)=>({t,name:b&&b.by,matr:b&&(b.matr||''),at:b&&b.at,sig:b&&b.sig,no:no||'',ok:b&&b.ok,note:b&&b.k&&b.k[0]==='v'?b.note:''});
const old=(b,L)=>b!==L[L.length-1]?' · version remplacée':'';
function btSheet(f,n){
 const e=D.e[f.equipId]||{},L=k=>C.btOf(D,f.id,k),pages=[],id=[['BT N°',f.no],['Engin / Équipement',eqOf(f)],['Code',e.code||'']];
 if(n===1){const S=L('decl');(S.length?S.slice().reverse():[null]).forEach(b=>{const x=b||{},av=b?b.avail:((f.availLog||[])[0]||{}).state,pr=b?b.prio:f.prio;pages.push({sub:b?old(b,S):'',b:[
  {r:[['Nom du déclarant',b?b.by:f.declarant],['Matricule',x.matr]].concat(id,[['Atelier',b?x.workshop:e.workshop],['Ligne',b?x.line:e.line],['Poste',b?x.post:f.pos],['Référence produit / câble',x.product],['Lieu',f.plant],['Date et heure de la panne',dt(b?b.since:f.downSince)],['Machine',{ck:[['Arrêtée',av==='no'],['En marche limitée',av==='lim'],['En fonctionnement',av==='ok']]}],['Priorité',{ck:Object.keys(C.PRIO).map(p=>[p+' '+C.PRIO[p],p===pr])}],['Type de panne',b?x.type:f.type?f.type.fr:'']])},
  {h:'DESCRIPTION DE LA PANNE'},{x:b?x.desc:f.desc},{p:b?x.photos:f.photos,l:'Panne'},{h:'VISA'},{s:[visa('Déclarant',b,'À signer')]}]})})}
 if(n===2){const S=L('qual').reverse();(S.length?S:[null]).forEach(b=>{const x=b||{};pages.push({none:!b,b:[
  {r:[['Nom du contrôleur',x.by],['Matricule',x.matr]].concat(id,[['Ligne',x.line],['Poste',x.post],['Référence produit',x.product],['Date et heure',dt(x.at)],['Type de défaut',x.defect],['Quantité concernée',x.qty?num(x.qty,2):''],['Risque qualité',ck(C.BT.qual.f.find(d=>d[0]==='risk')[4],x.risk)],['Action immédiate',ck(C.BT.qual.f.find(d=>d[0]==='now')[4],x.now||[])]])},
  {h:'DESCRIPTION DU DÉFAUT'},{x:x.desc},{h:'PRÉCISION SUR L’ACTION IMMÉDIATE'},{x:x.nowtxt},{p:x.photos,l:'Défaut'},{h:'VISA'},{s:[visa('Contrôleur qualité',b)]}]})})}
 if(n===3){const I=C.ivOf(D,f.id),rc=f.recv||{},P=[].concat.apply([],I.map(i=>i.parts||[])),B=[
  {r:id.concat([['Lieu',f.plant],['BT reçu par',rc.by||f.agent],['Matricule',rc.matr],['Heure de prise en charge',dt(rc.at||(I[0]&&I[0].start))],['Intervenant',{ck:[['Interne',I.some(i=>!i.supplier)],['Externe',I.some(i=>i.supplier)]]}],['Fournisseur',Array.from(new Set(I.map(i=>i.supplier).filter(Boolean))).join(', ')],['Arrêt',{ck:[['Oui',C.downtime(f)>0||C.curAvail(f)==='no'],['Non',!(C.downtime(f)>0||C.curAvail(f)==='no')]]}],['Temps d’intervention',I.length?dur(I.reduce((s,i)=>s+C.ivMin(i),0)):'']])},
  {h:'TRAVAUX RÉALISÉS'},{t:{head:['Début','Fin','Intervenant','Temps','Travaux réalisés'],w:[17,17,18,11,37],rows:I.map(i=>[dt(i.start),i.end?dt(i.end):'En cours',i.tech,dur(C.ivMin(i)),actTxt(i)]),min:4}},
  {h:'DIAGNOSTIC'},{x:I.map(i=>i.diagnosis).filter(Boolean).join('\n')},{h:'CAUSE IDENTIFIÉE'},{x:I.map(i=>i.cause).filter(Boolean).join('\n')},
  {h:'MATIÈRES ET PIÈCES DE RECHANGE CONSOMMÉES'},{t:{head:['Référence','Désignation','Quantité'],w:[30,52,18],rows:P.map(x=>[x.ref,x.name,String(x.qty)]),min:3}},
  {h:'OBSERVATIONS DE L’INTERVENANT'},{x:I.map(i=>i.obs).filter(Boolean).join('\n')},{p:[].concat.apply([],I.map(i=>i.before||[])),l:'Avant'},{p:[].concat.apply([],I.map(i=>i.after||[])),l:'Après'},{h:'VISA'},{s:(I.filter(i=>i.signature).length?I.filter(i=>i.signature).slice(-3):[null]).map(i=>visa('Technicien intervenant',i&&{by:i.signedBy||i.tech,at:i.signedAt,sig:i.signature},I.length?'Non signé':''))}];pages.push({none:!I.length,b:B})}
 if(n===4){const S=L('meth').reverse();(S.length?S:[null]).forEach(b=>{const x=b||{};pages.push({none:!b,b:[{r:[['Responsable méthode',x.by],['Matricule',x.matr]].concat(id,[['Date et heure',dt(x.at)]])}].concat([['analysis','ANALYSE TECHNIQUE'],['root','CAUSE RACINE'],['fix','ACTION CORRECTIVE'],['improve','MODIFICATION OU AMÉLIORATION PROPOSÉE'],['trials','ESSAIS ET RÉSULTATS']].reduce((a,q)=>a.concat([{h:q[1]},{x:x[q[0]]}]),[]),[{h:'DÉCISION TECHNIQUE'},{r:[['Décision',ck(C.BT.meth.f.find(d=>d[0]==='decision')[4],x.decision)],['Commentaire',x.note]]},{h:'VISA'},{s:[visa('Responsable méthode',b)]}])})})}
 if(n===5){const S=L('open').reverse(),R=L('back');(S.length?S:[null]).forEach(b=>{const x=b||{},r=b&&R.find(q=>q.oid===b.id);pages.push({none:!b,b:[{r:id.concat([['Date et heure',dt(x.at)],['Motif de non-clôture',ck(C.BT.open.f[0][4],x.why)],['Pièce manquante',x.part],['Assistance nécessaire',x.help],['Responsable du suivi',x.who],['Date prévue de reprise',x.on?dd(x.on):'']])},{h:'ACTION RESTANTE'},{x:x.left},{h:'PROCHAINE INTERVENTION'},{x:x.next},{h:'REPRISE DU BT'},{x:r?r.note:''},{h:'VISA'},{s:[visa('Rédacteur',b),visa('Reprise',r,b?'BT toujours ouvert':'')]}]})})}
 if(n===6){const S=L('close').reverse(),cur=C.btClose(D,f),X=C.btConds(D,f);(S.length?S:[null]).forEach(b=>{const x=b||{},now=b&&cur&&b.id===cur.id,no=b?now?'À signer':'Non signé':'',v=k=>b?L(k).filter(q=>q.cid===b.id).pop():null,q=x.needQ||L('qual').length>0,m=x.needM||L('meth').length>0,av=b?b.avail:f.endAt?C.curAvail(f):'';pages.push({none:!b,sub:b&&!now?' · version remplacée':'',b:[
  {r:id.concat([['Heure de fin',dt(b?b.endAt:f.endAt)],['Temps total d’arrêt',b?dur(b.down):f.endAt?dur(C.downtime(f)):''],['Temps d’intervention',b?dur(b.spent):''],['État de la machine',{ck:Object.keys(C.AVAIL).map(a=>[C.AVAIL[a],a===av])}],['Validations demandées',{ck:[['Production',!!b],['Qualité',!!b&&!!q],['Méthode',!!b&&!!m]]}]])},
  {h:'COMPTE RENDU FINAL'},{x:x.report},{h:'RÉSULTAT DES ESSAIS'},{x:x.trials},{h:'CONDITIONS DE CLÔTURE'},!b||now?{r:X.map(c=>[c.t,{ck:[['Oui',c.ok],['Non',!c.ok]]}])}:{x:'Clôture remplacée : les travaux ont repris après cette signature.'},
  {h:'VISA'},{s:[visa('Maintenancier',b),visa('Chef d’équipe',v('vprod'),no),visa('Qualité',v('vqual'),b&&!q?'Non demandé':no),visa('Méthode',v('vmeth'),b&&!m?'Non demandé':no)]},
  b&&!now?null:now&&f.status==='done'?{n:'BT clôturé le '+dt(f.closedAt)+(f.validation?' par '+f.validation.by:'')}:{n:f.status==='done'&&!b?'Panne terminée le '+dt(f.closedAt)+', avant la mise en service du carnet : pas de signature.':'La clôture technique ne vaut pas validation de production. Le BT reste ouvert tant qu’une condition manque.'}]})})}
 return pages.map(p=>Object.assign({n,title:C.BTN[n-1],b2:p.b.filter(Boolean)},p,{b:p.b.filter(Boolean)}))}

/* ---- fiche à l'écran ---- */
const box=c=>'<span class="bx" aria-hidden="true">'+(c?'X':'')+'</span>';
const cks=v=>v.ck.map(c=>'<span class="ckk">'+box(c[1])+h(c[0])+(c[1]?'<span class="vh"> : oui</span>':'')+'</span>').join('');
function paper(f,p,i,N){
 const cell=v=>v&&v.ck?cks(v):v?h(v):'<span class="dot"></span>';
 return '<article class="ppr" aria-label="'+h(p.title)+'"><table class="hdr"><tr><td rowspan="2">'+h(cfg().company||brand())+'</td><td>Formulaire</td><td>'+h(btCode(p.n))+'</td></tr><tr><td><b>BON DE TRAVAIL</b><br>'+h(p.title)+'</td><td>Date : '+BTDATE+'<br>Feuille : '+i+' sur '+N+'</td></tr></table>'+(p.sub?'<p class="sup">'+h(p.sub.replace(' · ',''))+'</p>':'')+
 p.b.map(b=>b.h?'<h3>'+h(b.h)+'</h3>':b.r?'<table class="rw">'+b.r.map(r=>'<tr><th scope="row">'+h(r[0])+'</th><td>'+cell(r[1])+'</td></tr>').join('')+'</table>':'x' in b?'<div class="tx">'+(b.x?h(b.x):'<span class="dot"></span><span class="dot"></span>')+'</div>':b.t?'<div class="scx"><table class="gr"><tr>'+b.t.head.map(x=>'<th scope="col">'+h(x)+'</th>').join('')+'</tr>'+b.t.rows.concat(Array.from({length:Math.max(0,b.t.min-b.t.rows.length)},()=>b.t.head.map(()=>''))).map(r=>'<tr>'+r.map(c=>'<td>'+(h(c)||'&nbsp;')+'</td>').join('')+'</tr>').join('')+'</table></div>':'p' in b?(b.p&&b.p.length?'<div class="tx"><b>Photos : '+h(b.l)+'</b>'+thumbs(b.p)+'</div>':''):b.s?'<div class="vs">'+b.s.map(v=>'<div><b>'+h(v.t)+'</b>'+(v.name?(v.sig?'<img data-ph="'+h(v.sig)+'" alt="Signature de '+h(v.name)+'">':'')+(v.ok===false?'<em>REFUSÉ</em>':v.ok?'<strong>VALIDÉ</strong>':'')+'<span>'+h(v.name)+(v.matr?' ('+h(v.matr)+')':'')+'</span><span>'+dt(v.at)+'</span>'+(v.note?'<span>'+h(v.note)+'</span>':''):'<span class="nos">'+h(v.no)+'</span>')+'</div>').join('')+'</div>':b.n?'<p class="nt">'+h(b.n)+'</p>':'').join('')+'</article>'}

/* ---- fiche en PDF, A4, en-tête et pagination sur chaque page ---- */
class Sheet extends Export.Pdf{
 constructor(){super({bare:true});this.pages=[];this.hd=null}
 page(){super.page();if(!this.hd)return;const h=this.hd,x=this.m,W=this.w-2*x,a=118,c=118,y=30,H=62;this.box(x,y,W,H,1.2,[70,70,150]);this.box(x+2,y+2,W-4,H-4,.5,[70,70,150]);this.ln(x+a,y,x+a,y+H);this.ln(x+W-c,y,x+W-c,y+H);this.ln(x+a,y+24,x+W,y+24);
  Export.wrap(h.co,a-14,10,1).slice(0,4).forEach((l,i)=>this.txt(l,x+8,y+20+i*12,10,1));const mid=(s,y1,z,b)=>this.txt(s,x+a+(W-a-c-Export.width(s,z,b))/2,y1,z,b);mid('Formulaire',y+17,11,1);mid('BON DE TRAVAIL N° '+h.no,y+41,13,1);mid(h.title,y+55,9.5,0);
  this.txt(h.code,x+W-c+8,y+16,9,1);this.txt('Date : '+BTDATE,x+W-c+8,y+38,8.5);this.c.at=[x+W-c+8,y+53];this.y=y+H+12}
 open(h){this.hd=h;this.page()}
 ln(a,b,c,d){this.c.push('.3 .3 .55 RG .8 w '+a.toFixed(1)+' '+(this.h-b).toFixed(1)+' m '+c.toFixed(1)+' '+(this.h-d).toFixed(1)+' l S')}
 box(x,y,w,h,t,c){this.c.push((c||[40,40,40]).map(v=>(v/255).toFixed(2)).join(' ')+' RG '+(t||.7)+' w '+x.toFixed(1)+' '+(this.h-y-h).toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1)+' re S')}
 dots(x,y,w){this.c.push('q .45 G .6 w [1 2] 0 d '+x.toFixed(1)+' '+(this.h-y).toFixed(1)+' m '+(x+w).toFixed(1)+' '+(this.h-y).toFixed(1)+' l S Q')}
 bar(s,keep){this.room(16+(keep||34));const W=this.w-2*this.m;this.y+=5;this.rect(this.m,this.y,W,15,[200,200,200]);this.box(this.m,this.y,W,15);this.txt(s,this.m+(W-Export.width(s,9.5,1))/2,this.y+11,9.5,1,[22,42,110]);this.y+=15}
 rows(R){const x=this.m,W=this.w-2*x,a=150;R.forEach(r=>{const v=r[1];let L=[],h,z;
  if(v&&v.ck){L=[[]];let w=0;v.ck.forEach(c=>{const k=18+Export.width(c[0],9);if(w&&w+k>W-a-12){L.push([]);w=0}L[L.length-1].push([w,c]);w+=k+12})}else L=v?Export.wrap(v,W-a-14,9):[];z=Export.wrap(r[0],a-8,9,1);h=Math.max(1,L.length,z.length)*13+3;this.room(h);
  this.box(x,this.y,a,h);this.box(x+a,this.y,W-a,h);z.forEach((l,i)=>this.txt(l,x+5,this.y+11.5+i*13,9,1));
  L.forEach((l,i)=>{const y=this.y+11.5+i*13;if(!v.ck)return this.txt(l,x+a+6,y,9);l.forEach(q=>{const X=x+a+6+q[0];this.box(X,y-8,9,9);if(q[1][1])this.txt('X',X+1.6,y-.8,8.5,1);this.txt(q[1][0],X+13,y,9)})});if(!L.length)this.dots(x+a+6,this.y+11.5,W-a-14);this.y+=h})}
 text(s){const x=this.m,W=this.w-2*x,L=s?Export.wrap(s,W-14,9):['',''];L.push(null);L.forEach((l,i)=>{const h=l===null?4:13;if(this.y+h>this.h-40){this.ln(x,this.y,x+W,this.y);this.page();this.ln(x,this.y,x+W,this.y)}this.ln(x,this.y,x,this.y+h);this.ln(x+W,this.y,x+W,this.y+h);if(l)this.txt(l,x+7,this.y+11,9);else if(l==='' &&!s)this.dots(x+7,this.y+11,W-14);this.y+=h});this.ln(x,this.y,x+W,this.y)}
 grid(t){const T=this.w-2*this.m,s=t.w.reduce((a,b)=>a+b,0),w=t.w.map(v=>v/s*T),row=(r,hd)=>{const c=r.map((v,i)=>Export.wrap(v,w[i]-8,8.5,hd).slice(0,50)),h=Math.max.apply(null,c.map(a=>a.length))*11+4;if(this.y+h>this.h-40){this.page();if(!hd)row(t.head,1)}let x=this.m;if(hd)this.rect(x,this.y,T,h,[222,222,222]);c.forEach((a,i)=>{this.box(x,this.y,w[i],h);a.forEach((l,n)=>this.txt(l,x+4,this.y+10+n*11,8.5,hd,hd?[22,42,110]:null));x+=w[i]});this.y+=h};row(t.head,1);t.rows.concat(Array.from({length:Math.max(0,t.min-t.rows.length)},()=>t.head.map(()=>''))).forEach(r=>row(r))}
 async visas(S){const T=this.w-2*this.m,w=T/S.length,notes=S.map(v=>v.note?Export.wrap(v.note,w-10,7.5).slice(0,8):[]),h=92+Math.max.apply(null,notes.map(a=>a.length))*9;this.room(h);let x=this.m;for(let i=0;i<S.length;i++){const v=S[i],y=this.y;this.rect(x,y,w,14,[222,222,222]);this.box(x,y,w,14);this.box(x,y,w,h);this.txt(v.t,x+5,y+10.5,9,1,[22,42,110]);
   if(v.name){const g=v.sig&&(await phFor([v.sig]))[0];if(g){const k=Math.min((w-12)/g.w,38/g.h);this.img(g.url,g.w,g.h,x+6,y+17,g.w*k,g.h*k)}else this.txt(v.sig?'Image pas sur cet appareil':'',x+5,y+34,7.5,0,[110,110,110]);if(v.ok!==undefined)this.txt(v.ok?'VALIDÉ':'REFUSÉ',x+5,y+65,8.5,1,v.ok?[20,100,60]:[180,30,20]);this.txt(Export.wrap(v.name+(v.matr?' ('+v.matr+')':''),w-8,8)[0],x+5,y+76,8,1);this.txt(dt(v.at),x+5,y+87,8);notes[i].forEach((l,n)=>this.txt(l,x+5,y+96+n*9,7.5))}
   else this.txt(v.no,x+5,y+48,8.5,0,[110,110,110]);x+=w}this.y+=h}
 async draw(p){for(let i=0;i<p.b.length;i++){const b=p.b[i];if(b.h)this.bar(b.h,b.h==='VISA'?130:34);else if(b.r)this.rows(b.r);else if('x' in b)this.text(b.x);else if(b.t)this.grid(b.t);else if('p' in b){if(b.p&&b.p.length){this.y+=8;this.photos(await phFor(b.p,b.l))}}else if(b.s)await this.visas(b.s);else if(b.n){this.y+=8;Export.wrap(b.n,this.w-2*this.m,8.5).forEach(l=>{this.room(12);this.txt(l,this.m,this.y+9,8.5,0,[80,80,80]);this.y+=12})}}}
 done(foot){this.pages.forEach((c,i)=>{this.c=c;if(c.at)this.txt('Page : '+(i+1)+' sur '+this.pages.length,c.at[0],c.at[1],8.5)});return this.out(foot)}
}
async function pdfBt(f,n){const p=new Sheet();for(const k of n?[n]:[1,2,3,4,5,6])for(const s of btSheet(f,k)){if(s.none&&!n&&k!==3&&k!==6)continue;p.open({co:cfg().company||brand(),no:f.no,title:'Fiche '+k+' : '+s.title+(s.sub||''),code:btCode(k)});await p.draw(s)}
 out('BT-'+f.no+(n?'-fiche-'+n:'')+'.pdf',PDF,p.done(FOOT()))}

/* ---- écrans ---- */
const BTF={open:f=>C.isOpen(f)&&!C.btHold(D,f),sign:f=>C.btTodo(D,me,f).length>0,hold:f=>C.isOpen(f)&&!!C.btHold(D,f),done:f=>!C.isOpen(f)};
const btList=p=>{const q=C.norm(p.text),t=p.tab||'open';return C.live(D.f).filter(f=>BTF[t](f)&&(!q||C.norm([f.no,f.equipName,f.shortName,f.plant,f.desc,f.type&&f.type.fr,(D.e[f.equipId]||{}).code].join(' ')).indexOf(q)>=0)).sort((a,b)=>t==='hold'?(C.btHold(D,a).on<C.btHold(D,b).on?-1:1):b.downSince-a.downSince)};
const btAccess=f=>{const o=C.isOpen(f),b=[];if(!o)return b;const id=k=>({id:f.id,k}),H=C.btHold(D,f),cl=C.btClose(D,f),W=C.btConds(D,f);
 const td=C.btTodo(D,me,f);td.forEach(k=>b.push(k==='end'?btn('valid',BTBTN.end,'g','',{id:f.id}):btn('fbt',BTBTN[k],'p','edit',id(k))));
 if(can('create')&&!C.btOf(D,f.id,'decl').length)b.push(btn('fbt','Signer la déclaration',td.length?'':'p','edit',id('decl')));
 if(can('work')&&!f.recv&&!f.agent)b.push(btn('take','Prendre en charge','p','',{id:f.id}));
 if(can('work')&&!cl)b.push(btn('iv','Ajouter une intervention','','edit',{fid:f.id}));
 if(can('test')&&!f.endAt&&C.ivOf(D,f.id).length&&W[0].ok)b.push(btn('test','Essai de fonctionnement','p','',{id:f.id}));
 if(can('work'))b.push(H?btn('fbt','Signer la reprise','p','edit',id('back')):btn('fbt','Laisser le BT ouvert','','timer',id('open')));
 if(can('quality'))b.push(btn('fbt','Déclaration qualité','','warn',id('qual')));if(can('method'))b.push(btn('fbt','Suivi méthode','','edit',id('meth')));
 if(f.endAt&&can('validate'))b.push(btn('reject','Reprendre les travaux','d','',{id:f.id}));return b};
Object.assign(VIEWS,{
bts(p){
 const L=btList(p),n=btWait().length,t=p.tab||'open';
 return '<div class="wrap">'+[['open','Ouverts'],['sign','À signer'+(n?' ('+n+')':'')],['hold','Restés ouverts'],['done','Clôturés']].map(x=>'<button type="button" class="chip" data-act="bttab" data-v="'+x[0]+'" aria-pressed="'+(t===x[0])+'">'+x[1]+'</button>').join('')+'</div><input class="mt" type="search" data-ps placeholder="N° de BT, machine, code…" aria-label="Chercher un bon de travail" value="'+h(p.text||'')+'">'+
 (can('create')||can('quality')?'<div class="wrap mt">'+(can('quality')?btn('fbt','Déclaration qualité','p','plus',{k:'qual'}):'')+(can('btprod')?btn('btnew','Nouveau BT','p','plus'):'')+'</div>':'')+'<p class="b7 mt">'+pl(L.length,'bon de travail','bons de travail')+'</p>'+
 (L.slice(0,shown).map(btCard).join('')||gone({open:'Aucun BT ouvert.',sign:'Aucune signature ne vous est demandée.',hold:'Aucun BT resté ouvert avec un motif.',done:'Aucun BT clôturé.'}[t]))+(L.length>shown?btn('more','Afficher plus','w mt t'):'')},
bt(p){
 const f=D.f[p.id];if(!f||f._del)return gone('Ce bon de travail n’existe plus.');view.t='BT '+f.no;
 const n=+p.n||1,S=btSheet(f,n),W=C.btConds(D,f),R=W.filter(c=>c.no),A=btAccess(f),H=C.btHold(D,f),id={id:f.id};
 return '<div class="card"><h2>'+h(eqOf(f))+'</h2><p>'+h(typeOf(f))+'</p><div class="wrap mt" style="align-items:center">'+btStat(f)+lamp(C.curAvail(f))+'</div></div>'+
 R.map(c=>'<p class="al U mt"><b>'+c.t+' : refusée</b><br>'+h(c.no.by)+', '+dt(c.no.at)+' : '+h(c.no.note)+'</p>').join('')+
 (H&&C.isOpen(f)?'<p class="al i mt"><b>Reste ouvert : '+h(H.why)+'</b><br>'+h(H.left)+'<br>Suivi par '+h(H.who)+', reprise prévue le '+dd(H.on)+'</p>':'')+
 (A.length?'<div class="g3 mt">'+A.join('')+'</div>':'')+
 (C.isOpen(f)?'<details class="card mt"'+(p.cond?' open':'')+'><summary>Conditions de clôture : '+W.filter(c=>c.ok).length+' sur '+W.length+'</summary>'+W.map(c=>'<div class="li"><div>'+c.t+'</div><span class="st '+(c.ok?'done':c.no?'new':'parts')+'">'+(c.ok?'Oui':c.no?'Refusé':'À faire')+'</span></div>').join('')+'</details>':'')+
 '<div class="btt mt" role="group" aria-label="Fiches du bon de travail">'+C.BTN.map((t,i)=>{const s=btState(f,i+1);return '<button type="button" class="chip" data-act="btn6" data-n="'+(i+1)+'" aria-pressed="'+(n===i+1)+'"><b>'+(i+1)+' <i class="'+s+'">'+BTS[s][0]+'</i></b>'+t+'<span class="vh">, '+BTS[s][1]+'</span></button>'}).join('')+'</div>'+
 '<div class="wrap mt">'+btn('btpdf','PDF de cette fiche','s t','pdf',{id:f.id,n})+btn('btpdf','PDF du BT complet','s p','pdf',id)+btn('fail','Ouvrir la panne','s t','',id)+'</div>'+
 S.map((x,i)=>paper(f,x,i+1,S.length)).join('')+
 '<section class="card mt"><h2>Historique du BT</h2><div class="tl">'+(f.log||[]).slice().sort((a,b)=>b.at-a.at).map(l=>'<p><b>'+h(l.what)+'</b>'+(l.note?' : '+h(l.note):'')+'<small>'+dt(l.at)+' · '+h(l.by)+'</small></p>').join('')+'</div></section>'},
fbt(p){
 const M=C.BT[p.k];if(!M||!can(M.perm))return no();const f=p.id&&D.f[p.id];if(p.id&&(!f||f._del||!C.isOpen(f)))return gone('Ce BT est clôturé ou n’existe plus.');view.t=M.t;
 if(!form){const e=f?D.e[f.equipId]||{}:{};form={matr:me.matr||''};(M.f||[]).forEach(d=>{if(d[0]!=='matr')form[d[0]]=d[2]==='m'||d[2]==='p'?[]:d[2]==='k'?false:''});if(f&&(p.k==='decl'||p.k==='qual')){form.line=e.line||'';form.post=f.pos||''}
  if(p.k==='decl'){form.workshop=e.workshop||'';form.desc=f.desc||(f.type?f.type.fr:'')}if(p.k==='open'){form.who=me.name;form.on=C.addDays(today(),1,'day');const r=C.live(D.r).find(r=>r.fid===f.id&&r.state==='open');if(r&&D.p[r.pid]){form.why='Pièce manquante';form.part=D.p[r.pid].ref+' '+D.p[r.pid].name}}
  if(p.k==='close'){const I=C.ivOf(D,f.id);form.report=I.map(actTxt).filter(Boolean).join('\n');form.trials=f.test&&f.test.note||''}if(!f){form.equipId='';form.prio='';form.avail=''}form.vok=''}
 const x=form,o=d=>d[3]?'':opt,v=p.k[0]==='v',cl=v&&C.btClose(D,f);
 return '<form data-sub="fbt"><div class="card"><p class="mute sm">'+h(btCode(M.n))+'</p>'+(f?'<h2>BT '+h(f.no)+' · '+h(eqOf(f))+'</h2><p>'+h(typeOf(f))+'</p>':'<h2>Nouveau BT qualité</h2><p>Le bon de travail est créé avec cette déclaration.</p>')+'</div>'+
 (f?'':pkb('Machine','pkeq',eqLabel(D.e[x.equipId]),'Choisir la machine')+'<fieldset class="fd"><legend>Priorité</legend>'+prioSeg(x.prio)+'</fieldset><fieldset class="fd"><legend>Machine arrêtée ou en marche ?</legend>'+avSeg('avail',x.avail,['ok','lim','no'])+'</fieldset>')+
 (cl?'<div class="card mt">'+kv([['Compte rendu',cl.report],['Essais',cl.trials],['Signé par',cl.by+', '+dt(cl.at)],['Arrêt',dur(cl.down)],['État',C.AVAIL[cl.avail]]])+'</div>':'')+
 (v?'<fieldset class="fd"><legend>Votre décision</legend>'+seg('vok',x.vok,[['1','Je valide'],['0','Je refuse']])+'</fieldset>'+tar(x.vok==='0'?'Motif du refus':'Observations'+opt,'note',x.note||''):
 M.f.map(d=>d[2]==='a'?tar(d[1]+o(d),d[0],x[d[0]],3):d[2]==='c'||d[2]==='m'?'<fieldset class="fd"><legend>'+d[1]+(d[2]==='m'?' <span class="opt">(plusieurs choix possibles)</span>':o(d))+'</legend><div class="wrap">'+d[4].map(c=>'<button type="button" class="chip" data-act="btc" data-f="'+d[0]+'" data-v="'+h(c)+'"'+(d[2]==='m'?' data-m="1"':'')+' aria-pressed="'+(d[2]==='m'?x[d[0]].indexOf(c)>=0:x[d[0]]===c)+'">'+h(c)+'</button>').join('')+'</div></fieldset>':d[2]==='k'?'<label class="ck fd"><input type="checkbox" name="'+d[0]+'"'+(x[d[0]]?' checked':'')+'>'+d[1]+'</label>':d[2]==='w'?sel(d[1],d[0],x[d[0]],people(),'Choisir'):d[2]==='p'?photoField(d[1],d[0]):tin(d[1]+o(d),d[0],x[d[0]],d[2]==='d'?'type="date"':d[2]==='n'?'inputmode="decimal"':'')).join(''))+
 '<div class="fd"><span class="lb">Signature : '+h(me.name)+'</span><canvas class="sign" aria-label="Zone de signature"></canvas>'+btn('sigc','Effacer','s t mt')+'<p class="mute sm mt">Une fiche signée ne peut plus être modifiée. Pour corriger, signez une nouvelle fiche : l’ancienne reste dans l’historique.</p></div><div class="stick"><button class="b p w">Signer et enregistrer</button></div></form>'}
});
Object.assign(TITLES,{bts:'Carnet de bons de travail',bt:'Bon de travail',fbt:'Fiche du BT'});Object.assign(TAB,{bt:'bts',fbt:'bts'});FORMS.push('fbt');BIG.unshift(['bts','Carnet BT','edit']);
const BTUI={on:{
 bttab(d){view.p.tab=d.v;shown=40;redraw()},bt(d){go('bt',{id:d.id,n:d.n})},btn6(d){view.p.n=+d.n;redraw()},btpdf(d){return pdfBt(D.f[d.id],+d.n||0)},btnew(){go('ffail',{bt:1})},
 fbt(d){go('fbt',{id:d.id,k:d.k})},
 btc(d){keep();if(d.m){const L=form[d.f],i=L.indexOf(d.v);i<0?L.push(d.v):L.splice(i,1)}else form[d.f]=form[d.f]===d.v?'':d.v;redraw()}
},sub:{async fbt(){
 grab();const p=view.p,x=Object.assign({},form,{ok:form.vok==='1',dev:Store.code}),c=document.querySelector('canvas.sign');if(p.k[0]==='v'&&!form.vok)return toast('Choisissez « Je valide » ou « Je refuse »',true);
 const op=p.id?'bt':'btQual',args=s=>{const y=Object.assign({},x,{sig:s});return p.id?[p.id,p.k,y]:[y]};
 /* Contrôle avant d'enregistrer l'image de la signature. */
 try{C.run(D,me,op,args('x'))}catch(e){return toast(e instanceof C.Err?e.message:'Erreur inattendue : '+e.message,true)}
 if(!c||!c.used)return toast('Signez dans le cadre avant d’enregistrer',true);
 let s;try{s=await Store.photoAdd(flat(c))}catch(e){return toast(e.message,true)}
 const r=await act(op,args(s),'Fiche signée et enregistrée');if(!r)return;form=null;const id=p.id||r.id,b=hist[hist.length-1];if(b&&b.v==='bt'&&b.p.id===id)hist.pop();view={v:'bt',p:{id,n:C.BT[p.k].n}};render();m().scrollTop=0}}};
