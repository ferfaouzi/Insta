'use strict';
/* Carnet de bons de travail : un agent ouvre, un autre clôture. Une seule fiche simple ; les six fiches détaillées restent facultatives. Règles dans core.js (ops.close, mayClose, BT). */
const BTDATE='27/12/2026',BTK=['decl','qual','','meth','open','close'];
const btCode=n=>(cfg().btCode||'MNT-FR')+(n?'-0'+n:'')+'/00';
const btTeam=t=>t?t==='Centrale'?'Équipe centrale':'Équipe '+t:'';
/* Trois copies du même BT, avec le même numéro : [couleur, à qui, teinte du PDF]. */
const BTC={r:['Copie rose','agent qui déclare',[255,214,226]],j:['Copie jaune','agent qui clôture',[255,240,150]],w:['Copie blanche','originale',null]};
const btCopy=f=>{const c=C.btClose(D,f);return f.declarantId===me.id?'r':c&&c.byId===me.id?'j':'w'};
const teamSeg=(k,v)=>seg(k,v,C.teams(D).map(t=>[t,t]),'v4');
const siteSeg=v=>seg('site',v,C.sites(D).map(t=>[t,t]),'v3');
/* Site, ligne et zone proposés quand la machine change. */
const place=(f,e)=>{if(e&&f.at4!==e.id){f.at4=e.id;f.site=C.siteOf(D,e)||f.site||'';f.line=e.line||f.line||''}};
const placeFields=f=>'<span class="lb">Site</span>'+siteSeg(f.site||'')+'<div class="g2">'+tin('Ligne'+opt,'line',f.line||'')+tin('Zone'+opt,'zone',f.zone||'')+'</div>'+tin('Réf. câble'+opt,'cable',f.cable||'');
/* Un ancien BT garde son site, même retiré de la liste. */
const siteL=v=>{const L=C.sites(D);return v&&L.indexOf(v)<0?L.concat(v):L};
const btOpened=f=>[f.declarant,btTeam(f.team)].filter(Boolean).join(' · ');
/* État d'une fiche : ok = signée, wait = attendue, no = refusée ou en attente, '' = non utilisée. */
function btState(f,n){const L=k=>C.btOf(D,f.id,k).length;
 if(n===1)return L('decl')?'ok':'';if(n===2)return L('qual')?'ok':'';if(n===4)return L('meth')?'ok':'';
 if(n===3){const I=C.ivOf(D,f.id);return I.length?I.every(i=>i.end)?'ok':'wait':''}
 if(n===5)return C.btHold(D,f)?'no':L('open')?'ok':'';
 return f.status==='done'?'ok':C.isOpen(f)?'wait':''}
const BTS={ok:['✓','remplie'],wait:['…','attendue'],no:['!','à traiter'],'':['–','non utilisée']};
/* État en toutes lettres. La couleur suit l'état, jamais la copie rose ou jaune. */
const btStat=f=>{const s=C.stateOf(D,f);return '<span class="st s-'+s+'">'+(s==='EN_ATTENTE'&&C.btHold(D,f)?'Reste ouvert, en attente':C.toCheck(f)?'À clôturer':C.STATE[s])+'</span>'};
const btCard=f=>{const H=C.isOpen(f)&&C.btHold(D,f),c=C.btClose(D,f);return '<button type="button" class="it" data-act="bt" data-id="'+h(f.id)+'"><span class="bd"><span class="t">BT '+h(f.no)+' · '+h(eqOf(f))+'</span><span>'+h(typeOf(f))+'</span>'+(f.site?'<span class="m">'+h([f.site,f.line&&'ligne '+f.line,f.zone&&'zone '+f.zone].filter(Boolean).join(' · '))+'</span>':'')+'<span class="m">Ouvert : '+h(btOpened(f))+', '+dt(f.downSince)+'</span>'+(c?'<span class="m">Clôturé : '+h(c.by+' · '+btTeam(c.team))+', '+dt(c.at)+'</span>':'')+(H?'<span class="m">'+h(H.why)+' · reprise le '+dd(H.on)+' · '+h(H.who)+'</span>':'')+'<span class="f">'+btStat(f)+(H&&H.on<today()?'<span class="st new">Reprise en retard</span>':'')+'</span></span></button>'};

/* ---- contenu d'une fiche : le même modèle sert à l'écran et au PDF ----
   {h titre} {r lignes [libellé, valeur ou cases]} {x texte} {t tableau} {p photos} {s visas} {n remarque} */
const ck=(L,on)=>({ck:L.map(x=>[x,Array.isArray(on)?on.indexOf(x)>=0:x===on])});
const visa=(t,b,no)=>({t,name:b&&b.by,matr:b&&(b.matr||''),at:b&&b.at,sig:b&&b.sig,no:no||''});
const old=(b,L)=>b!==L[L.length-1]?' · version remplacée':'';
function btSheet(f,n,w){
 const e=D.e[f.equipId]||{},L=k=>C.btOf(D,f.id,k),pages=[],id=[['BT N°',f.no],['Engin / Équipement',eqOf(f)],['Code',e.code||'']];
 /* la fiche simple : ce qu'a vu celui qui ouvre, ce qu'a fait celui qui clôture */
 if(!n){const c0=f.status==='done'?C.btClose(D,f):null,d=L('decl').pop(),A0=(f.availLog||[]).slice().sort((a,b)=>a.at-b.at),av=(A0[0]||{}).state,op=!!f.id&&C.isOpen(f),end=op&&w&&C.mayClose(me,f),on=end&&(w.avail||w.summary||w.csig||w.cause||w.parts.length),
   c=c0||(on?{by:me.name,matr:me.matr,team:w.team,endAt:w.end,avail:w.avail,report:shSum(f,w),part:w.parts.join(', '),cause:w.cause,raw:w.csig,at:w.csig?Date.now():0}:null),all=f.id?C.ivOf(D,f.id):[],mine=op&&w&&all.find(i=>!i.end&&i.tech===me.name&&w.start),I=all.filter(i=>i!==mine),P=[].concat.apply([],I.map(i=>i.parts||[])),
   ck3=(L,v,id)=>({ck:L.map(x=>[x[1],x[0]===v,x[0]]),id}),T=(t,id)=>ck3(C.teams(D).map(x=>[x,x]),t,id),
   /* un arrêt inconnu n'est jamais écrit « 0 min » */
   stop=()=>!f.id?'':!c0&&!(w&&w.end)?'Non renseigné':A0.length&&!A0.some(a=>a.state==='no')&&!f.minOverride?'Sans arrêt':c0?dur(c0.down):dur(C.downtime(Object.assign({},f,{endAt:w.end}))),row=i=>[dt(i.start),i.end?dt(i.end):'En cours',i.tech+(i.team?'\n'+btTeam(i.team):''),C.ivMin(i)?dur(C.ivMin(i)):'',[actTxt(i),/^Pièce changée/.test(i.obs||'')?i.obs:''].filter(Boolean).join('\n')];
  pages.push({b:[{r:[['BT N°',f.no],['Lieu',ck3(siteL(f.site).map(x=>[x,x]),f.site||(w&&w.site),'site')],['Machine',f.equipId||f.equipName?eqOf(f):'','mach'],['Code machine',e.code||'','code'],['Ligne',f.line,'line'],['Zone',f.zone,'zone'],['Article',f.article,'article'],['Réf. câble',f.cable,'cable']]},
  {h:'1. OUVERTURE DU BT'},{r:[['Ouvert par',f.declarant],['Équipe',T(f.team,'team')],['Date et heure de début',dt(f.downSince),'start'],['Machine',ck3([['no','Arrêtée'],['lim','En marche limitée'],['ok','En fonctionnement']],av,'av')],['Priorité',f.prio?f.prio+' = '+C.prioT(D,f.prio):'','prio'],['Panne',[C.typeT(f.type),f.desc].filter(Boolean).join('\n'),'desc']]},{p:f.photos,l:'Panne'},
  {h:'2. INTERVENTIONS'},{t:{head:['Début','Fin','Intervenant','Temps','Travaux réalisés'],w:[17,17,21,12,33],rows:I.map(row),min:2,me:op&&w?[[dt(w.start),'is'],[dt(w.end),'ie'],[me.name+(w.team?'\n'+btTeam(w.team):''),'it'],[w.start&&w.end>w.start?dur(Math.round((w.end-w.start)/6e4)):'',''],[shWork(w),'iw']]:null}},
  {h:'3. CLÔTURE DU BT'},{r:[['Clôturé par',c&&c.by],['Équipe',T(c&&c.team,'cteam')],['Date et heure de fin',c?dt(c.endAt):'','end'],['Temps d’arrêt',stop()],['Cause de la panne',c&&c.cause,'cause'],['Machine',ck3([['ok','Disponible'],['lim','Avec limitations']],c&&c.avail,'cav')],['Travaux réalisés',c&&c.report,'sum'],['Pièce changée (réf.)',c&&c.part,'part']].concat(P.length?[['Pièces utilisées',P.map(x=>x.qty+' × '+x.ref+' '+x.name).join('\n')]]:[])},
  {h:'VISA'},{s:[Object.assign(visa('Ouvert par',d||(f.id?{by:f.declarant,at:f.createdAt}:{by:me.name,matr:me.matr,at:0})),{raw:!f.id&&w?w.sig:'',id:'sig'}),Object.assign(visa('Clôturé par',c,op?'BT ouvert':f.status==='cancelled'?'BT annulé':''),{raw:c&&c.raw,id:'csig'})]},
  f.id&&!w?{n:'État du BT : '+C.STATE[C.stateOf(D,f)]+(f.cancel?', '+dt(f.cancel.at)+', par '+f.cancel.by+'. Motif : '+f.cancel.why+(f.cancel.note?', '+f.cancel.note:''):'')+'.'}:null,
  op?{n:'Le BT reste ouvert jusqu’à sa clôture par un autre agent.'}:f.status==='done'&&!c?{n:'Panne terminée le '+dt(f.closedAt)+', avant la mise en service du carnet : pas de signature.'}:null]})}
 if(n===1){const S=L('decl');(S.length?S.slice().reverse():[null]).forEach(b=>{const x=b||{},av=b?b.avail:((f.availLog||[])[0]||{}).state,pr=b?b.prio:f.prio;pages.push({sub:b?old(b,S):'',b:[
  {r:[['Nom du déclarant',b?b.by:f.declarant],['Matricule',x.matr]].concat(id,[['Atelier',b?x.workshop:e.workshop],['Ligne',b?x.line:e.line],['Poste',b?x.post:f.pos],['Référence produit / câble',x.product],['Lieu',f.plant],['Date et heure de la panne',dt(b?b.since:f.downSince)],['Machine',{ck:[['Arrêtée',av==='no'],['En marche limitée',av==='lim'],['En fonctionnement',av==='ok']]}],['Priorité',{ck:C.prioKeys(D).concat(pr==='D'&&C.prioKeys(D).length<4?['D']:[]).map(p=>[p+' '+C.prioT(D,p),p===pr])}],['Type de panne',b?x.type:C.typeT(f.type)]])},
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
 if(n===6){const S=L('close').reverse(),cur=C.btClose(D,f);(S.length?S:[null]).forEach(b=>{const x=b||{},now=b&&cur&&b.id===cur.id;pages.push({none:!b,sub:b&&!now?' · version remplacée':'',b:[
  {r:id.concat([['Équipe',x.team],['Heure de fin',b?dt(b.endAt):''],['Temps total d’arrêt',b?dur(b.down):''],['Temps d’intervention',b&&b.spent?dur(b.spent):''],['État de la machine',{ck:Object.keys(C.AVAIL).map(a=>[C.AVAIL[a],a===x.avail])}]])},
  {h:'COMPTE RENDU FINAL'},{x:x.report},{h:'VISA'},{s:[visa('Clôturé par',b,'BT ouvert')]}]})})}
 return pages.map(p=>Object.assign({n,title:n?C.BTN[n-1]:'Ouverture et clôture'},p,{b:p.b.filter(Boolean)}))}

/* ---- fiche à l'écran ---- */
const box=c=>'<span class="bx" aria-hidden="true">'+(c?'X':'')+'</span>';
const CKP={site:'sites',team:'teams',cteam:'teams'};
const cks=(v,on)=>v.ck.map(c=>{const t=box(c[1])+h(c[0]);return on?'<button type="button" class="ckk" role="radio" aria-checked="'+!!c[1]+'" data-act="cell" data-c="'+v.id+'" data-v="'+h(c[2])+'">'+t+'</button>':'<span class="ckk">'+t+(c[1]?'<span class="vh"> : oui</span>':'')+'</span>'}).join('')+(on&&CKP[v.id]&&mayPlus('lists')?'<button type="button" class="ckk ckp" data-act="cellplus" data-k="'+v.id+'">+ Ajouter</button>':'');
/* on : cases que la personne peut toucher ; bad : case à corriger. Sans « on », la feuille est seulement à lire. */
function paper(f,p,i,N,k,on,bad){on=on||{};
 const dot='<span class="dot"></span>',B=id=>id===bad?' bad':'',tap=(id,t,v)=>'<button type="button" class="cel" data-act="cell" data-c="'+id+'" aria-label="'+h(CELLN[id]+' : '+(v?String(v).replace(/\n/g,', '):'vide, toucher pour remplir'))+'">'+t+'</button>',
 cell=r=>{const v=r[1];if(v&&v.ck){const o=v.id&&on[v.id];return '<td'+(o?' class="tp'+B(v.id)+'" role="radiogroup" aria-label="'+h(CELLN[v.id])+'"':'')+'>'+cks(v,o)+'</td>'}const t=v?h(v):dot;return r[2]&&on[r[2]]?'<td class="tp'+B(r[2])+'">'+tap(r[2],t,v)+'</td>':'<td>'+t+'</td>'},
 grid=t=>{const me1=t.me&&on.is?t.me:null;return '<div class="scx"><table class="gr"><colgroup>'+t.w.map(x=>'<col style="width:'+x+'%">').join('')+'</colgroup><tr>'+t.head.map(x=>'<th scope="col">'+h(x)+'</th>').join('')+'</tr>'+t.rows.concat(Array.from({length:Math.max(0,t.min-t.rows.length-(me1?1:0))},()=>t.head.map(()=>''))).map(r=>'<tr>'+r.map(c=>'<td>'+(h(c)||'&nbsp;')+'</td>').join('')+'</tr>').join('')+(me1?'<tr class="me">'+me1.map(c=>c[1]?'<td class="tp'+B(c[1])+'">'+tap(c[1],h(c[0])||'<span class="ph">'+{is:'Début',ie:'Fin',it:'Équipe',iw:'Travaux'}[c[1]]+'</span>',c[0])+'</td>':'<td>'+(h(c[0])||'&nbsp;')+'</td>').join('')+'</tr>':'')+'</table></div>'+(me1&&view.v==='sheet'?'<p class="adv">'+btn('addiv','Ajouter une intervention','s t','plus')+'<small>Ajoute votre ligne au tableau. Le BT reste ouvert pour le poste suivant.</small></p>':'')};
 return '<article class="ppr'+(k?' cp-'+k:'')+'" aria-label="'+h(p.title)+'">'+(k?'<p class="cp"><b>'+BTC[k][0]+'</b> : '+BTC[k][1]+'</p>':'')+'<table class="hdr"><tr><td rowspan="2">'+h(cfg().company||brand())+'</td><td>Formulaire</td><td>'+h(btCode(p.n))+'</td></tr><tr><td><b>BON DE TRAVAIL</b><br><b>N° '+h(f.no)+'</b><br>'+h(p.title)+'</td><td>Date : '+BTDATE+'<br>Feuille : '+i+' sur '+N+'</td></tr></table>'+(p.sub?'<p class="sup">'+h(p.sub.replace(' · ',''))+'</p>':'')+
 p.b.map(b=>b.h?'<h3>'+h(b.h)+'</h3>':b.r?'<table class="rw">'+b.r.map(r=>'<tr><th scope="row">'+h(r[0])+'</th>'+cell(r)+'</tr>').join('')+'</table>':'x' in b?'<div class="tx">'+(b.x?h(b.x):dot+dot)+'</div>':b.t?grid(b.t):'p' in b?(b.p&&b.p.length?'<div class="tx"><b>Photos : '+h(b.l)+'</b>'+thumbs(b.p)+'</div>':''):b.s?'<div class="vs">'+b.s.map(v=>{const o=v.id&&on[v.id],t=(v.name?(v.raw?'<img src="'+h(v.raw)+'" alt="Votre signature">':v.sig?'<img data-ph="'+h(v.sig)+'" alt="Signature de '+h(v.name)+'">':'')+'<span>'+h(v.name)+(v.matr?' ('+h(v.matr)+')':'')+'</span><span>'+dt(v.at)+'</span>':'<span class="nos">'+h(v.no)+'</span>');return '<div'+(o?' class="tp'+B(v.id)+'"':'')+'><b>'+h(v.t)+'</b>'+(o?tap(v.id,(v.raw?'':'<span class="ph">Toucher pour signer</span>')+t,v.raw?'signé':''):t)+'</div>'}).join('')+'</div>':b.n?'<p class="nt">'+h(b.n)+'</p>':'').join('')+'</article>'}

/* ---- fiche en PDF, A4, en-tête et pagination sur chaque page ---- */
class Sheet extends Export.Pdf{
 constructor(){super({bare:true});this.pages=[];this.hd=null}
 page(){super.page();if(!this.hd)return;const h=this.hd,k=h.copy&&BTC[h.copy];this.c.set=this.set;if(k){if(k[2])this.rect(0,0,this.w,this.h,k[2]);this.txt(k[0].toUpperCase()+' : '+k[1],this.m,22,10,1)}const x=this.m,W=this.w-2*x,a=118,c=118,y=30,H=62;this.box(x,y,W,H,1.2,[70,70,150]);this.box(x+2,y+2,W-4,H-4,.5,[70,70,150]);this.ln(x+a,y,x+a,y+H);this.ln(x+W-c,y,x+W-c,y+H);this.ln(x+a,y+24,x+W,y+24);
  Export.wrap(h.co,a-14,10,1).slice(0,4).forEach((l,i)=>this.txt(l,x+8,y+20+i*12,10,1));const mid=(s,y1,z,b)=>this.txt(s,x+a+(W-a-c-Export.width(s,z,b))/2,y1,z,b);mid('Formulaire',y+17,11,1);mid('BON DE TRAVAIL N° '+h.no,y+41,13,1);mid(h.title,y+55,9.5,0);
  this.txt(h.code,x+W-c+8,y+16,9,1);this.txt('Date : '+BTDATE,x+W-c+8,y+38,8.5);this.c.at=[x+W-c+8,y+53];this.y=y+H+12}
 open(h){this.hd=h;this.set=h.copy;this.page()}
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
 async visas(S){const T=this.w-2*this.m,w=T/S.length,h=92;this.room(h);let x=this.m;for(let i=0;i<S.length;i++){const v=S[i],y=this.y;this.rect(x,y,w,14,[222,222,222]);this.box(x,y,w,14);this.box(x,y,w,h);this.txt(v.t,x+5,y+10.5,9,1,[22,42,110]);
   if(v.name){const g=v.sig&&(await phFor([v.sig]))[0];if(g){const k=Math.min((w-12)/g.w,38/g.h);this.img(g.url,g.w,g.h,x+6,y+17,g.w*k,g.h*k)}else this.txt(v.sig?'Image pas sur cet appareil':'',x+5,y+34,7.5,0,[110,110,110]);this.txt(Export.wrap(v.name+(v.matr?' ('+v.matr+')':''),w-8,8)[0],x+5,y+76,8,1);this.txt(dt(v.at),x+5,y+87,8)}
   else this.txt(v.no,x+5,y+48,8.5,0,[110,110,110]);x+=w}this.y+=h}
 async draw(p){for(let i=0;i<p.b.length;i++){const b=p.b[i];if(b.h)this.bar(b.h,b.h==='VISA'?130:34);else if(b.r)this.rows(b.r);else if('x' in b)this.text(b.x);else if(b.t)this.grid(b.t);else if('p' in b){if(b.p&&b.p.length){this.y+=8;this.photos(await phFor(b.p,b.l))}}else if(b.s)await this.visas(b.s);else if(b.n){this.y+=8;Export.wrap(b.n,this.w-2*this.m,8.5).forEach(l=>{this.room(12);this.txt(l,this.m,this.y+9,8.5,0,[80,80,80]);this.y+=12})}}}
 /* Chaque copie a sa propre pagination. */
 done(foot){this.pages.forEach(c=>{const L=this.pages.filter(q=>q.set===c.set);this.c=c;if(c.at)this.txt('Page : '+(L.indexOf(c)+1)+' sur '+L.length,c.at[0],c.at[1],8.5)});return this.out(foot)}
}
async function pdfBt(f,n,copy){const p=new Sheet();
 if(n===0){for(const k of copy?[copy]:['r','j','w'])for(const s of btSheet(f,0)){p.open({co:cfg().company||brand(),no:f.no,title:s.title,code:btCode(0),copy:k});await p.draw(s)}return out('BT_'+f.no+'_'+iso(f.downSince)+(copy?'_Copie_'+{r:'Rose',j:'Jaune',w:'Blanche'}[copy]:'')+'.pdf',PDF,p.done(FOOT()))}
 for(const k of n===undefined?[0,1,2,3,4,5,6]:[n])for(const s of btSheet(f,k)){if(n===undefined&&k&&(s.none||(k===1&&!C.btOf(D,f.id,'decl').length)))continue;p.open({co:cfg().company||brand(),no:f.no,title:(k?'Fiche '+k+' : ':'')+s.title+(s.sub||''),code:btCode(k)});await p.draw(s)}
 out('BT-'+f.no+(n===undefined?'-complet':'-fiche-'+n)+'.pdf',PDF,p.done(FOOT()))}

/* Temps calculés sur les événements enregistrés. */
const btTimes=f=>{const t=C.times(D,f),V=x=>x===null?'Non renseigné':dur(x),A=(f.availLog||[]).some(a=>a.state==='no');return '<details class="card mt"><summary>Temps</summary>'+kv([['Avant la prise en charge',V(t.take)],['Interventions ('+t.n+'), total',V(t.work)],['Arrêt de la machine',A||f.minOverride?dur(C.downtime(f)):f.status==='cancelled'?'Non renseigné':'Sans arrêt']])+'</details>'};
/* ---- écrans ---- */
const BTF={open:f=>C.isOpen(f)&&!C.btHold(D,f),hold:f=>C.isOpen(f)&&!!C.btHold(D,f),done:f=>!C.isOpen(f)};
const btTab=p=>p.cp==='j'?'done':p.tab||'open';
const btList=p=>{const q=C.norm(p.text),t=btTab(p);return C.live(D.f).filter(f=>BTF[t](f)&&(!p.cp||(p.cp==='r'?f.declarantId===me.id:(C.btClose(D,f)||{}).byId===me.id))&&(!p.site||f.site===p.site)&&(!p.team||f.team===p.team||(C.btClose(D,f)||{}).team===p.team)&&(!q||C.norm([f.no,f.equipName,f.shortName,f.plant,f.desc,f.declarant,btTeam(f.team),f.site,f.line,f.zone,f.cable,(C.btClose(D,f)||{}).by,(C.btClose(D,f)||{}).part,C.typeT(f.type),(D.e[f.equipId]||{}).code].join(' ')).indexOf(q)>=0)).sort((a,b)=>t==='hold'?(C.btHold(D,a).on<C.btHold(D,b).on?-1:1):b.downSince-a.downSince)};
/* Bouton de clôture, ou raison pour laquelle cette personne ne peut pas clôturer. */
const btEnd=f=>C.mayClose(me,f)?btn('clo','Clôturer le BT','g w big1','',{id:f.id})+'<div class="wrap mt">'+btn('fcl','Formulaire rapide','s t','',{id:f.id})+'</div>':C.isOpen(f)&&can('close')?'<p class="al i" style="margin:0">Vous avez ouvert ce BT. Un autre agent doit le clôturer.</p>'+(can('work')?btn('fcl','Noter mon intervention','w mt','edit',{id:f.id}):''):'';
/* Fiches facultatives. */
const btAccess=f=>{const b=[],id=k=>({id:f.id,k});if(!C.isOpen(f))return b;
 if(can('create')&&!C.btOf(D,f.id,'decl').length)b.push(btn('fbt','Signer la déclaration','','edit',id('decl')));
 if(can('work'))b.push(btn('iv','Ajouter une intervention','','edit',{fid:f.id}),C.btHold(D,f)?btn('fbt','Signer la reprise','','edit',id('back')):btn('fbt','Noter pourquoi il reste ouvert','','timer',id('open')));
 if(can('quality'))b.push(btn('fbt','Déclaration qualité','','warn',id('qual')));if(can('method'))b.push(btn('fbt','Suivi méthode','','edit',id('meth')));return b};
Object.assign(VIEWS,{
bts(p){
 const L=btList(p),t=btTab(p),s=(k,all,O)=>'<select data-p="'+k+'" aria-label="'+all+'"><option value="">'+all+'</option>'+O.map(o=>'<option value="'+o[0]+'"'+(p[k]===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select>';
 return (can('create')?btn('nav','Ouvrir un BT','p w big1','plus',{v:'sheet'}):'')+'<div class="wrap mt">'+[['open','Ouverts'],['hold','En attente'],['done','Clôturés']].map(x=>'<button type="button" class="chip" data-act="bttab" data-v="'+x[0]+'" aria-pressed="'+(t===x[0])+'">'+x[1]+'</button>').join('')+'</div><input class="mt" type="search" data-ps placeholder="N° de BT, machine, agent, équipe…" aria-label="Chercher un bon de travail" value="'+h(p.text||'')+'"><div class="g3 mt">'+s('cp','Blanches : tous les BT',[['r','Roses : ouverts par moi'],['j','Jaunes : clôturés par moi']])+s('site','Tous les sites',siteL('').map(x=>[x,x]))+s('team','Toutes les équipes',C.teams(D).map(x=>[x,btTeam(x)]))+'</div>'+
 (can('quality')?'<div class="mt">'+btn('fbt','Déclaration qualité','s t','warn',{k:'qual'})+'</div>':'')+'<p class="b7 mt">'+pl(L.length,'bon de travail','bons de travail')+'</p>'+
 (L.slice(0,shown).map(btCard).join('')||gone({open:'Aucun BT ouvert.',hold:'Aucun BT en attente d’une pièce, d’une aide ou d’une décision.',done:'Aucun BT clôturé.'}[t]))+(L.length>shown?btn('more','Afficher plus','w mt t'):'')},
bt(p){
 const f=D.f[p.id];if(!f||f._del)return gone('Ce bon de travail n’existe plus.');view.t='BT '+f.no;
 const n=+p.n||0,A=btAccess(f),H=C.isOpen(f)&&C.btHold(D,f),id={id:f.id},S=btSheet(f,n),k=n?'':p.k||btCopy(f);
 return '<div class="card"><h2>'+h(eqOf(f))+'</h2><p>'+h(typeOf(f))+'</p><div class="wrap mt" style="align-items:center">'+btStat(f)+lamp(C.curAvail(f))+'</div></div>'+
 (H?'<p class="al i mt"><b>Reste ouvert : '+h(H.why)+'</b><br>'+h(H.left)+'<br>Suivi par '+h(H.who)+', reprise prévue le '+dd(H.on)+'</p>':'')+
 (C.isOpen(f)?'<div class="mt">'+btEnd(f)+'</div>':'')+
 (f.ask&&C.isOpen(f)?'<div class="al mt"><b>Annulation demandée par '+h(f.ask.by)+'</b><br>'+h(f.ask.why)+(can('cancel')?'<div class="mt">'+btn('fst','Annuler ce BT','s d','',{id:f.id,st:'cancelled'})+'</div>':'')+'</div>':'')+(f.cancel&&f.status==='cancelled'?'<p class="al i mt"><b>'+C.STATE[C.stateOf(D,f)]+'</b>, '+dt(f.cancel.at)+', par '+h(f.cancel.by)+'<br>Motif : '+h(f.cancel.why+(f.cancel.note?', '+f.cancel.note:''))+'</p>':'')+btTimes(f)+
 '<div class="wrap mt">'+btn('btpdf',n?'PDF de cette fiche':'PDF des 3 copies','s t','pdf',{id:f.id,n})+(n?'':btn('btpdf','PDF de cette copie','s t','',{id:f.id,n,k}))+btn('fail','Ouvrir la panne','s t','',id)+(f.equipId&&D.e[f.equipId]?btn('equip','Machine et historique','s t','',{id:f.equipId}):'')+(can('users')&&D.u[f.declarantId]&&!D.u[f.declarantId]._del?btn('fuser','Compte du déclarant','s t','',{id:f.declarantId}):'')+(C.isOpen(f)&&can('cancel')?btn('fst','Annuler ce BT','s d','',{id:f.id,st:'cancelled'}):'')+(n?btn('btn6','Fiche simple','s t','',{n:0}):'')+'</div>'+
 (k?'<div class="seg v3 mt" role="radiogroup" aria-label="Copie">'+['r','j','w'].map(x=>'<button type="button" role="radio" class="cp-'+x+'" data-act="btcp" data-k="'+x+'" aria-checked="'+(k===x)+'">'+{r:'Rose',j:'Jaune',w:'Blanche'}[x]+'</button>').join('')+'</div>':'')+
 (n?S.map((x,i)=>paper(f,x,i+1,S.length,k)).join(''):shBar(C.isOpen(f)&&Object.keys(shCan(f)).length)+shPaper(f,C.isOpen(f)?shInit({id:f.id}):{},k))+
 '<details class="card mt"'+(n?' open':'')+'><summary>Fiches détaillées (facultatives)</summary><p class="mute sm">Elles ne bloquent pas la clôture.</p>'+(A.length?'<div class="g3 mt">'+A.join('')+'</div>':'')+
 '<div class="btt mt" role="group" aria-label="Fiches du bon de travail">'+C.BTN.map((t,i)=>{const s=btState(f,i+1);return '<button type="button" class="chip" data-act="btn6" data-n="'+(i+1)+'" aria-pressed="'+(n===i+1)+'"><b>'+(i+1)+' <i class="'+s+'">'+BTS[s][0]+'</i></b>'+t+'<span class="vh">, '+BTS[s][1]+'</span></button>'}).join('')+'</div><div class="mt">'+btn('btpdf','PDF complet','s t','pdf',id)+'</div></details>'+
 '<details class="card mt"><summary>Historique du BT</summary><div class="tl mt">'+(f.log||[]).slice().sort((a,b)=>b.at-a.at).map(l=>'<p><b>'+h(l.what)+'</b>'+(l.note?' : '+h(l.note):'')+'<small>'+dt(l.at)+' · '+h(l.by)+'</small></p>').join('')+'</div></details>'},
/* Clôture : un seul écran. */
fcl(p){
 const f=D.f[p.id];if(!f||f._del||!C.isOpen(f))return gone('Ce BT est déjà clôturé.'); const end=C.mayClose(me,f);view.t=end?'Clôturer':'Mon intervention';if(!end&&!can('work'))return can('close')?btEnd(f):no();const I=C.ivOf(D,f.id),mine=I.find(i=>!i.end&&i.tech===me.name);
 if(!form)form={actions:[],report:'',avail:'ok',team:C.teamOf(D,me),start:mine?mine.start:0,end:Date.now(),part:'',site:''};
 const x=form,use={};C.live(D.i).forEach(i=>(i.actions||[]).forEach(a=>{use[a.fr]=(use[a.fr]||0)+1}));const L=(cfg().actions||[]).slice().sort((a,b)=>(use[b.fr]||0)-(use[a.fr]||0)).slice(0,8);x.actions.forEach(a=>{if(!L.some(b=>b.fr===a.fr))L.push(a)});
 const st=(n,t)=>'<legend class="stp"><i class="on">'+n+'</i>'+t+'</legend>';
 return '<form data-sub="fcl"><div class="card"><h2>BT '+h(f.no)+' · '+h(eqOf(f))+'</h2><p>'+h(typeOf(f))+'</p><p class="mute sm">Ouvert par '+h(btOpened(f))+', '+dt(f.downSince)+'</p>'+(I.length?'<h3 class="mt">Déjà fait</h3>'+I.map(i=>'<p class="sm"><b>'+h(i.tech+(i.team?', '+btTeam(i.team).toLowerCase():''))+'</b> : '+dt(i.start)+', '+(i.end?'fin '+dt(i.end):'en cours')+(actTxt(i)?'<br>'+h(actTxt(i)):'')+'</p>').join(''):'')+'</div>'+
 '<fieldset class="card mt">'+st(1,'Qu’avez-vous fait ?')+'<div class="wrap">'+L.map(a=>'<button type="button" class="chip" data-act="qa" data-k="'+h(a.fr)+'" aria-pressed="'+x.actions.some(b=>b.fr===a.fr)+'">'+h(a.fr)+'</button>').join('')+'<button type="button" class="chip" data-act="pkac">Autre…</button></div>'+tar('Quelques mots'+opt,'report',x.report,2)+tin('Pièce changée : référence <span class="opt">(si une pièce est changée)</span>','part',x.part)+'</fieldset>'+
 '<fieldset class="card mt">'+st(2,'Votre intervention')+tin('Début'+(I.length&&!mine&&end?' <span class="opt">(si vous avez travaillé)</span>':''),'start',x.start?isoT(x.start):'','type="datetime-local"')+tin('Fin','end',isoT(x.end),'type="datetime-local"')+'</fieldset>'+
 (end?'<fieldset class="card mt">'+st(3,'La machine maintenant')+seg('avail',x.avail,[['ok','Elle marche'],['lim','Elle marche avec limites']],'v2')+(f.site?'':'<div class="fd"><span class="lb">Site</span>'+siteSeg(x.site)+'</div>')+'</fieldset>':'')+
 '<fieldset class="card mt">'+st(end?4:3,'Votre équipe')+teamSeg('team',x.team)+'</fieldset>'+
 (end?'<fieldset class="card mt">'+st(5,'Signature : '+h(me.name))+'<canvas class="sign" aria-label="Zone de signature"></canvas>'+btn('sigc','Effacer','s t mt')+'</fieldset>':'')+'<p class="mute sm mt">Travail pas fini ? Laissez le BT au poste suivant : il reste ouvert.</p>'+btn('relay','Laisser au poste suivant','w mt')+(end?'<div class="stick"><button class="b g w big1">Clôturer le BT</button></div>':'')+'</form>'},
fbt(p){
 const M=C.BT[p.k];if(!M||p.k==='close'||!can(M.perm))return no();const f=p.id&&D.f[p.id];if(p.id&&(!f||f._del||!C.isOpen(f)))return gone('Ce BT est clôturé ou n’existe plus.');view.t=M.t;
 if(!form){const e=f?D.e[f.equipId]||{}:{};form={matr:me.matr||''};(M.f||[]).forEach(d=>{if(d[0]!=='matr')form[d[0]]=d[2]==='m'||d[2]==='p'?[]:d[2]==='k'?false:''});if(f&&(p.k==='decl'||p.k==='qual')){form.line=e.line||'';form.post=f.pos||''}
  if(p.k==='decl'){form.workshop=e.workshop||'';form.desc=f.desc||C.typeT(f.type)}if(p.k==='open'){form.who=me.name;form.on=C.addDays(today(),1,'day');const r=C.live(D.r).find(r=>r.fid===f.id&&r.state==='open');if(r&&D.p[r.pid]){form.why='Pièce manquante';form.part=D.p[r.pid].ref+' '+D.p[r.pid].name}}if(!f){form.equipId='';form.prio='';form.avail=''}}
 const x=form,o=d=>d[3]?'':opt;
 return '<form data-sub="fbt"><div class="card"><p class="mute sm">'+h(btCode(M.n))+'</p>'+(f?'<h2>BT '+h(f.no)+' · '+h(eqOf(f))+'</h2><p>'+h(typeOf(f))+'</p>':'<h2>Nouveau BT qualité</h2><p>Le bon de travail est créé avec cette déclaration.</p>')+'</div>'+
 (f?'':pkb('Machine','pkeq',eqLabel(D.e[x.equipId]),'Choisir la machine')+'<fieldset class="fd"><legend>Priorité</legend>'+prioSeg(x.prio)+'</fieldset><fieldset class="fd"><legend>Machine arrêtée ou en marche ?</legend>'+avSeg('avail',x.avail,['ok','lim','no'])+'</fieldset>')+
 M.f.map(d=>d[2]==='a'?tar(d[1]+o(d),d[0],x[d[0]],3):d[2]==='c'||d[2]==='m'?'<fieldset class="fd"><legend>'+d[1]+(d[2]==='m'?' <span class="opt">(plusieurs choix possibles)</span>':o(d))+'</legend><div class="wrap">'+d[4].map(c=>'<button type="button" class="chip" data-act="btc" data-f="'+d[0]+'" data-v="'+h(c)+'"'+(d[2]==='m'?' data-m="1"':'')+' aria-pressed="'+(d[2]==='m'?x[d[0]].indexOf(c)>=0:x[d[0]]===c)+'">'+h(c)+'</button>').join('')+'</div></fieldset>':d[2]==='k'?'<label class="ck fd"><input type="checkbox" name="'+d[0]+'"'+(x[d[0]]?' checked':'')+'>'+d[1]+'</label>':d[2]==='w'?sel(d[1],d[0],x[d[0]],people(),'Choisir'):d[2]==='p'?photoField(d[1],d[0]):tin(d[1]+o(d),d[0],x[d[0]],d[2]==='d'?'type="date"':d[2]==='n'?'inputmode="decimal"':'')).join('')+
 '<div class="fd"><span class="lb">Signature : '+h(me.name)+'</span><canvas class="sign" aria-label="Zone de signature"></canvas>'+btn('sigc','Effacer','s t mt')+'<p class="mute sm mt">Une fiche signée ne peut plus être modifiée. Pour corriger, signez une nouvelle fiche : l’ancienne reste dans l’historique.</p></div><div class="stick"><button class="b p w">Signer et enregistrer</button></div></form>'}
});
Object.assign(TITLES,{bts:'Carnet de bons de travail',bt:'Bon de travail',fbt:'Fiche du BT',fcl:'Clôturer le BT'});Object.assign(TAB,{bt:'bts',fbt:'bts',fcl:'bts'});FORMS.push('fbt','fcl');BIG.unshift(['bts','Carnet BT','edit']);
/* Contrôle avant d'enregistrer l'image de la signature, puis écriture. */
async function btSign(op,args){const c=document.querySelector('canvas.sign');
 try{C.run(D,me,op,args('x'))}catch(e){toast(e instanceof C.Err?e.message:'Erreur inattendue : '+e.message,true);return null}
 if(!c||!c.used){toast('Signez dans le cadre avant d’enregistrer',true);return null}
 try{return args(await Store.photoAdd(flat(c)))}catch(e){toast(e.message,true);return null}}
const btDone=(id,n)=>{form=null;const b=hist[hist.length-1];if(b&&b.v==='bt'&&b.p.id===id)hist.pop();view={v:'bt',p:{id,n}};render();m().scrollTop=0};
const BTUI={on:{
 btcp(d){view.p.k=d.k;redraw()},bttab(d){view.p.tab=d.v;if(view.p.cp==='j'&&d.v!=='done')view.p.cp='';shown=40;redraw()},bt(d){go('bt',{id:d.id,n:d.n})},btn6(d){view.p.n=+d.n;redraw()},btpdf(d){return pdfBt(D.f[d.id],d.n===undefined?undefined:+d.n,d.k)},fcl(d){go('fcl',{id:d.id})},
async relay(){grab();const id=view.p.id;if(await act('relay',[id,Object.assign({},form)],'Intervention enregistrée, le BT reste ouvert'))btDone(id,0)},
 fbt(d){go('fbt',{id:d.id,k:d.k})},
 btc(d){keep();if(d.m){const L=form[d.f],i=L.indexOf(d.v);i<0?L.push(d.v):L.splice(i,1)}else form[d.f]=form[d.f]===d.v?'':d.v;redraw()}
},sub:{
async fbt(){grab();const p=view.p,x=Object.assign({},form,{dev:Store.code}),op=p.id?'bt':'btQual',a=await btSign(op,s=>{const y=Object.assign({},x,{sig:s});return p.id?[p.id,p.k,y]:[y]});if(!a)return;
 const r=await act(op,a,'Fiche signée et enregistrée');if(r)btDone(p.id||r.id,C.BT[p.k].n)},
async fcl(){if(!C.mayClose(me,D.f[view.p.id]))return BTUI.on.relay();grab();const id=view.p.id,x=Object.assign({},form),a=await btSign('close',s=>[id,Object.assign({},x,{sig:s})]);if(a&&await act('close',a,'BT clôturé'))btDone(id,0)}}};
