/* Règles métier communes à l'application et au serveur (aucune dépendance, aucun accès à l'écran). */
(function(root,f){if(typeof module==='object'&&module.exports)module.exports=f();else root.Core=f()})(typeof self!=='undefined'?self:this,function(){
'use strict';
const DAY=864e5,MIN=6e4;
const KINDS=['f','i','e','p','m','r','u','s','a','c','g','t','n','h','b','q','v','d','o','w','y','z','j','k','x'];
/* Règles d'accès demandées par l'atelier : seul l'administrateur gère les comptes ; chaque agent peut ouvrir un BT, et un autre agent,
   maintenancier ou non, le clôture (droits « create » et « close »). Interventions et réparations : maintenance, méthode, ingénieur, chef de service. */
const ROLES={admin:'Administrateur',chef:'Chef d’équipe',ligne:'Chef de ligne',tech:'Maintenancier',meth:'Technicien méthode',ing:'Ingénieur',resp:'Chef de service',qual:'Contrôleur qualité',mag:'Magasinier',oper:'Opérateur (consultation)',prod:'Production (consultation)'};
const OLD_ROLES=['oper','prod'];     // comptes de la version 2.0 : ils restent lisibles, mais on n'en crée plus
const PERMS={
 admin:['*'],
 chef:['create','close','aide','annul','pdf','all','stats'],
 ligne:['create','close','aide','annul','pdf','all','stats'],
 qual:['create','close','aide','annul','pdf','all','stats','quality','nc','ncd'],
 tech:['create','close','aide','annul','pdf','all','work','test','validate','avail','reserve','stats','ai'],
 meth:['create','close','aide','annul','pdf','all','cost','plan','rca','method','assign','work','test','validate','cancel','avail','reserve','stats','export','ai'],
 ing:['create','close','aide','annul','pdf','all','cost','plan','rca','method','assign','work','test','validate','cancel','avail','reserve','stats','export','ai'],
 resp:['create','close','aide','annul','pdf','all','cost','plan','rca','method','assign','work','test','validate','cancel','avail','move','reserve','stats','export','ai','audit'],
 mag:['create','close','aide','annul','pdf','all','cost','move','reserve','export'],
 oper:['pdf','all'],
 prod:['pdf','all','stats','export']};
/* Données de référence, comptes et réglages : l'administrateur seul. Aucun réglage de rôle ni de personne ne peut les donner. */
const ADMIN_ONLY=['equip','part','lists','users','settings','backup'];
/* Droits du bon de travail que l'administrateur règle par rôle et par personne. */
const RIGHTS=[['create','Déclarer une panne (ouvrir un BT)'],['annul','Annuler son propre BT, si personne n’a commencé'],['work','Prendre en charge et intervenir'],['close','Clôturer un BT ouvert par un autre agent'],['edit','Corriger la déclaration d’un autre agent'],['cancel','Annuler le BT d’un autre agent'],['validate','Rouvrir un BT clôturé ou annulé'],['all','Voir les BT des autres agents'],['pdf','Télécharger le PDF d’un BT'],['aide','Demander de l’aide et indiquer sa disponibilité'],['prod','Déclarer la production de son équipe'],['relais','Rédiger et recevoir la passation d’équipe'],['nc','Déclarer une non-conformité et enregistrer un contrôle'],['ncd','Décider d’un lot, suivre et clôturer une non-conformité'],['doc','Proposer un document ou une solution'],['docv','Valider, corriger et archiver les documents'],['msg','Échanger avec les autres services']];
const PERM_LABELS={nc:'Déclarer une non-conformité',ncd:'Décider d’un lot',doc:'Proposer un document',docv:'Valider un document',msg:'Échanger avec les autres services',aide:'Demander de l’aide',prod:'Déclarer la production',relais:'Rédiger et recevoir la passation',create:'Ouvrir un BT (signaler une panne)',close:'Clôturer un BT ouvert par un autre agent',annul:'Annuler son propre BT',pdf:'Télécharger le PDF d’un BT',all:'Voir les BT des autres agents',edit:'Modifier une panne',assign:'Attribuer à un technicien',work:'Saisir une intervention',test:'Tester le fonctionnement',validate:'Reprendre, rouvrir ou archiver un BT',cancel:'Annuler une panne',avail:'Changer la disponibilité',equip:'Gérer les équipements',part:'Gérer les pièces',move:'Entrées et sorties de stock',reserve:'Réserver une pièce',plan:'Gérer la maintenance préventive',rca:'Analyser les causes',quality:'Remplir les fiches qualité',method:'Remplir les fiches méthode',stats:'Voir les statistiques',cost:'Voir les coûts et les prix',export:'Exporter PDF et Excel',ai:'Utiliser l’assistant',audit:'Voir le journal',backup:'Sauvegarder les données',lists:'Modifier les listes',users:'Gérer les utilisateurs',settings:'Régler l’application'};
const STATUS={new:'Nouvelle',progress:'En cours',parts:'En attente de pièces',supplier:'En attente de fournisseur',adjust:'Réglage long',done:'Terminée',cancelled:'Annulée'};
const PRIO={A:'Urgent',B:'Court terme',C:'Normal / jour',D:'Amélioration'};
const AVAIL={ok:'Disponible',lim:'Disponible avec limitations',no:'Non disponible'};
const CATS={elec:'Électrique',mec:'Mécanique',unk:'Inconnu',safe:'Sécurité / Environnement',hyd:'Huile / Hydraulique',mix:'Mécanique + électrique'};
const STEPS=['Déclaration','Attribution','Diagnostic','Intervention','Demande de pièces','Réparation','Test de fonctionnement','Validation','Clôture'];
const TRANS={new:['progress','parts','supplier','adjust','cancelled'],progress:['parts','supplier','adjust','cancelled'],parts:['progress','supplier','adjust','cancelled'],supplier:['progress','parts','adjust','cancelled'],adjust:['progress','parts','supplier','cancelled'],done:['progress'],cancelled:['new']};
/* Carnet de bons de travail (BT). Un BT = une panne : un agent l'ouvre, un autre le clôture (ops.close). Les fiches ci-dessous sont facultatives, sauf « close ». Les fiches signées (sorte « b ») ne sont jamais modifiées ni supprimées : une correction est une nouvelle fiche.
   Champs : [clé, libellé, genre, obligatoire, choix]. Genres : t ligne, a texte long, n nombre, d date, c un choix, m plusieurs choix, w personne, k case, p photos. */
const BT={
 decl:{n:1,t:'Déclaration signée',perm:'create',sign:'Déclarant',log:'Fiche de déclaration signée',f:[['matr','Matricule','t',1],['workshop','Atelier','t'],['line','Ligne','t'],['post','Poste','t'],['product','Référence produit / câble','t'],['desc','Description de la panne','a',1]]},
 qual:{n:2,t:'Déclaration qualité',perm:'quality',sign:'Contrôleur qualité',log:'Fiche qualité signée',f:[['matr','Matricule du contrôleur','t',1],['line','Ligne','t'],['post','Poste','t'],['product','Référence produit','t',1],['defect','Type de défaut','t',1],['qty','Quantité concernée','n',1],['desc','Description','a',1],['risk','Risque qualité','c',1,['Sécurité ou réglementaire','Majeur','Mineur','À évaluer']],['now','Action immédiate','m',1,['Arrêt de la production','Isolement des pièces','Tri à 100 %','Contrôle renforcé','Reprise des pièces','Information du client']],['nowtxt','Précision sur l’action immédiate','a'],['photos','Photos du défaut','p']]},
 meth:{n:4,t:'Suivi méthode',perm:'method',sign:'Responsable méthode',log:'Fiche méthode signée',f:[['matr','Matricule','t'],['analysis','Analyse technique','a',1],['root','Cause racine','a',1],['fix','Action corrective','a',1],['improve','Modification ou amélioration proposée','a'],['trials','Essais et résultats','a'],['decision','Décision technique','c',1,['Remise en production','Remise en production sous surveillance','Modification à réaliser avant reprise','Machine à maintenir arrêtée']],['note','Commentaire','a']]},
 open:{n:5,t:'BT laissé ouvert',perm:'work',sign:'Rédacteur',log:'BT laissé ouvert',f:[['why','Motif de non-clôture','c',1,['Pièce manquante','Assistance externe','Réglage ou essai long','Production non disponible','Décision méthode ou qualité','Autre']],['part','Pièce manquante','t'],['help','Assistance nécessaire','t'],['left','Action restante','a',1],['who','Responsable du suivi','w',1],['on','Date prévue de reprise','d',1],['next','Prochaine intervention','a',1]]},
 back:{n:5,t:'Reprise du BT',perm:'work',sign:'Repris par',log:'Reprise du BT',f:[['note','Ce qui est réglé','a',1]]},
 close:{n:6,t:'Clôture du BT',perm:'close',sign:'Clôturé par',log:'BT clôturé'}};
const TEAMS=['A','B','C','Centrale'],SITES=['Site 1','Site 2','Site 3'],LISTS=['off','up','teams','articles','causes','posts','services','sites','prios','prioRule','faults','actions','hints','groups','people','plants','families','lines','zones','cables','skills','defects'],PCOL={A:'r',B:'o',C:'b',D:'g'},PLACE=['site','line','zone','cable','article'];
const BTN=['Déclaration','Déclaration qualité','Intervention maintenance','Suivi méthode','Reste ouvert','Clôture'];
const BTST={'Pièce manquante':'parts','Assistance externe':'supplier','Réglage ou essai long':'adjust'};
/* Un droit : réglage de la personne (px), puis réglage du rôle copié sur sa fiche (rp), puis droits d'origine du rôle. */
const can=(u,p)=>{if(!u||u.active===false||u.mustChange||!PERMS[u.role])return false;if(PERMS[u.role][0]==='*')return true;if(ADMIN_ONLY.indexOf(p)>=0)return false;const x=u.px&&u.px[p],y=u.rp&&u.rp[p];return typeof x==='boolean'?x:typeof y==='boolean'?y:PERMS[u.role].indexOf(p)>=0};
/* BT que la personne peut voir : tous, ou seulement les siens ; et seulement ses sites si l'administrateur l'a limitée. */
const sees=(u,f)=>!!u&&!!f&&(u.role==='admin'||((can(u,'all')||f.declarantId===u.id||(!!f.agent&&f.agent===u.name))&&(!u.only||!u.site||!f.site||f.site===u.site||f.declarantId===u.id)));
const clone=o=>o===undefined?undefined:JSON.parse(JSON.stringify(o));
const S=x=>String(x==null?'':x).trim();
const low=x=>S(x).toLowerCase();
const norm=x=>low(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’´`']/g,' ');
const live=o=>Object.keys(o||{}).map(k=>o[k]).filter(d=>d&&!d._del);
const empty=()=>{const D={};KINDS.forEach(k=>D[k]={});return D};
class Err extends Error{}
const fail=m=>{throw new Err(m)};

/* ---- mots de passe : PBKDF2-HMAC-SHA256 en JavaScript pur, car crypto.subtle manque sur un PC en http ---- */
const K=new Int32Array(64),H0=new Int32Array(8);(()=>{let n=2,i=0;const fr=x=>((x-Math.floor(x))*4294967296)|0;while(i<64){let p=true;for(let d=2;d*d<=n;d++)if(n%d===0){p=false;break}if(p){if(i<8)H0[i]=fr(Math.sqrt(n));K[i++]=fr(Math.cbrt(n))}n++}})();
const W=new Int32Array(64);
function comp(h,w){for(let i=0;i<16;i++)W[i]=w[i];
 for(let i=16;i<64;i++){const a=W[i-15],b=W[i-2];W[i]=(W[i-16]+((a>>>7|a<<25)^(a>>>18|a<<14)^a>>>3)+W[i-7]+((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10))|0}
 let a=h[0],b=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],j=h[7];
 for(let i=0;i<64;i++){const t=(j+((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))+(e&f^~e&g)+K[i]+W[i])|0,u=(((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&b^a&c^b&c))|0;j=g;g=f;f=e;e=(d+t)|0;d=c;c=b;b=a;a=(t+u)|0}
 h[0]=h[0]+a|0;h[1]=h[1]+b|0;h[2]=h[2]+c|0;h[3]=h[3]+d|0;h[4]=h[4]+e|0;h[5]=h[5]+f|0;h[6]=h[6]+g|0;h[7]=h[7]+j|0}
function utf8(s){const o=[];for(const ch of String(s)){let c=ch.codePointAt(0);if(c<128)o.push(c);else if(c<2048)o.push(192|c>>6,128|c&63);else if(c<65536)o.push(224|c>>12,128|c>>6&63,128|c&63);else o.push(240|c>>18,128|c>>12&63,128|c>>6&63,128|c&63)}return o}
function hashFrom(st,bytes,prior){const h=Int32Array.from(st),len=bytes.length,b=bytes.slice();b.push(128);while(b.length%64!==56)b.push(0);const bits=(len+prior)*8;b.push(0,0,0,Math.floor(bits/4294967296)&255,bits>>>24&255,bits>>>16&255,bits>>>8&255,bits&255);
 const w=new Int32Array(16);for(let o=0;o<b.length;o+=64){for(let i=0;i<16;i++)w[i]=b[o+i*4]<<24|b[o+i*4+1]<<16|b[o+i*4+2]<<8|b[o+i*4+3];comp(h,w)}return h}
const toBytes=h=>{const o=[];for(let i=0;i<8;i++)o.push(h[i]>>>24&255,h[i]>>>16&255,h[i]>>>8&255,h[i]&255);return o};
const hex=b=>b.map(x=>(x<16?'0':'')+x.toString(16)).join('');
const unhex=s=>(s.match(/../g)||[]).map(x=>parseInt(x,16));
/* Calcul de secours fourni par Android si celui-ci se trompe (voir store.js). */
const fast={};
const sha256=s=>fast.sha256&&typeof s==='string'?fast.sha256(s):hex(toBytes(hashFrom(H0,typeof s==='string'?utf8(s):s,0)));
function pbkdf2(pass,saltHex,iter){if(fast.pbkdf2){const r=fast.pbkdf2(String(pass),saltHex,iter);if(/^[0-9a-f]{64}$/.test(r))return r}let k=utf8(pass);if(k.length>64)k=toBytes(hashFrom(H0,k,0));while(k.length<64)k.push(0);
 const mk=x=>{const w=new Int32Array(16);for(let i=0;i<16;i++)w[i]=(k[i*4]^x)<<24|(k[i*4+1]^x)<<16|(k[i*4+2]^x)<<8|(k[i*4+3]^x);const h=Int32Array.from(H0);comp(h,w);return h};
 const I=mk(0x36),O=mk(0x5c);let u=hashFrom(O,toBytes(hashFrom(I,unhex(saltHex).concat([0,0,0,1]),64)),64);const r=Int32Array.from(u),w=new Int32Array(16),h=new Int32Array(8);w[8]=0x80000000|0;w[15]=768;
 for(let n=1;n<iter;n++){for(let i=0;i<8;i++)w[i]=u[i];h.set(I);comp(h,w);for(let i=0;i<8;i++)w[i]=h[i];h.set(O);comp(h,w);for(let i=0;i<8;i++){u[i]=h[i];r[i]^=h[i]}}
 return hex(toBytes(r))}
function rnd(n){const a=new Uint8Array(n);(typeof crypto!=='undefined'?crypto:globalThis.crypto).getRandomValues(a);return Array.from(a)}
const uid=()=>Date.now().toString(36)+hex(rnd(6));
const makePw=p=>{const salt=hex(rnd(16)),iter=60000;return {salt,iter,hash:pbkdf2(p,salt,iter)}};
const checkPw=(p,pw)=>{if(!pw||!pw.hash)return false;const h=pbkdf2(p,pw.salt,pw.iter);let d=h.length^pw.hash.length;for(let i=0;i<h.length;i++)d|=h.charCodeAt(i)^pw.hash.charCodeAt(i);return d===0};
function pwRule(p,login){p=String(p||'');if(p.length<8)return 'Au moins 8 caractères';if(!/[a-zA-Z\u0600-\u06ff]/.test(p)||!/\d/.test(p))return 'Mettez au moins une lettre et un chiffre';if(p==='Insta2027!'||(login&&low(p)===low(login)))return 'Choisissez un mot de passe différent';return ''}

/* ---- lecture ---- */
const numOf=no=>parseInt(String(no),10)||0;
const isOpen=f=>f.status!=='done'&&f.status!=='cancelled';
const toCheck=f=>isOpen(f)&&!!f.endAt;
/* État du BT écrit en toutes lettres, déduit des événements enregistrés. */
const STATE={BROUILLON:'Brouillon',OUVERT:'Ouvert',EN_ATTENTE:'En attente',PRIS_EN_CHARGE:'Pris en charge',INTERVENTION_EN_COURS:'Intervention en cours',RESTE_OUVERT:'Reste ouvert',CLOTURE:'Clôturé',ANNULE_PAR_DECLARANT:'Annulé par le déclarant',ANNULE_PAR_ADMIN:'Annulé par un responsable',ARCHIVE:'Archivé'};
function stateOf(D,f){if(!f||!f.id)return 'BROUILLON';if(f.status==='cancelled')return f.cancel&&f.cancel.to==='ANNULE_PAR_DECLARANT'||f.quick&&!f.cancel?'ANNULE_PAR_DECLARANT':'ANNULE_PAR_ADMIN';if(f.archivedAt)return 'ARCHIVE';if(f.status==='done')return 'CLOTURE';
 if(ivOf(D,f.id).some(i=>!i.end))return 'INTERVENTION_EN_COURS';if(btHold(D,f)||['parts','supplier','adjust'].indexOf(f.status)>=0)return 'EN_ATTENTE';if(f.left)return 'RESTE_OUVERT';return f.agent||f.recv||f.status!=='new'?'PRIS_EN_CHARGE':'OUVERT'}
/* Temps calculés seulement avec des heures enregistrées ; null = inconnu. */
function times(D,f){const I=ivOf(D,f.id),t=f.recv&&f.recv.at;return {take:t?Math.max(0,(t-f.createdAt)/MIN):null,work:I.length&&I.some(i=>i.end)?I.reduce((s,i)=>s+(i.end?ivMin(i):0),0):null,n:I.length}}
const cfg=D=>D.s.main||{};
function downSegs(f,now){const end=f.endAt||(f.status==='cancelled'?f.closedAt:0)||now;
 if(typeof f.minOverride==='number')return f.minOverride>0?[[f.downSince,f.downSince+f.minOverride*MIN]]:[];
 const L=(f.availLog||[]).slice().sort((a,b)=>a.at-b.at),o=[];L.forEach((x,i)=>{if(x.state!=='no')return;const a=x.at,b=Math.min(end,i+1<L.length?L[i+1].at:end);if(b>a)o.push([a,b])});return o}
const downtime=(f,now,from,to)=>downSegs(f,now||Date.now()).reduce((s,x)=>s+Math.max(0,Math.min(x[1],to||Infinity)-Math.max(x[0],from||0)),0)/MIN;
const curAvail=f=>{const L=f.availLog||[];return L.length?L.reduce((a,b)=>b.at>=a.at?b:a).state:''};
/* Index gardés pendant un seul calcul synchrone : évite de relire toutes les fiches pour chaque panne. */
let IX=null;
function cached(D,fn){if(IX&&IX.D===D)return fn();const old=IX;IX={D};try{return fn()}finally{IX=old}}
const indexBy=(L,key)=>{const m=new Map();L.forEach(x=>{const k=key(x),a=m.get(k);if(a)a.push(x);else m.set(k,[x])});return m};
const ivOf=(D,fid)=>{let L;if(IX&&IX.D===D){IX.iv=IX.iv||indexBy(live(D.i),i=>i.fid);L=(IX.iv.get(fid)||[]).slice()}else L=live(D.i).filter(i=>i.fid===fid);return L.sort((a,b)=>a.start-b.start)};
const ivMin=i=>typeof i.minutes==='number'&&i.minutes>=0?i.minutes:i.end?Math.max(0,Math.round((i.end-i.start)/MIN)):0;
/* Fiches signées d'un BT, de la plus ancienne à la plus récente. */
const btOf=(D,fid,k)=>{let L;if(IX&&IX.D===D){IX.bt=IX.bt||indexBy(live(D.b),b=>b.fid);L=IX.bt.get(fid)||[]}else L=live(D.b).filter(b=>b.fid===fid);return L.filter(b=>!k||b.k===k).sort((a,b)=>a.at-b.at)};
const lastOf=L=>L[L.length-1]||null;
/* Motif qui garde le BT ouvert, tant que personne n'a signé la reprise. */
const btHold=(D,f)=>{const o=lastOf(btOf(D,f.id,'open'));return o&&!btOf(D,f.id,'back').some(b=>b.oid===o.id)?o:null};
/* Signature de la clôture en cours : une réouverture en demande une nouvelle. */
const btClose=(D,f)=>f.test&&f.test.ok&&f.endAt?lastOf(btOf(D,f.id,'close').filter(b=>b.testAt===f.test.at)):null;
/* Un BT se clôture par un autre agent que celui qui l'a ouvert. */
const mayClose=(u,f)=>!!f&&!f._del&&isOpen(f)&&can(u,'close')&&f.declarantId!==u.id;
/* Équipe proposée : la dernière que cette personne a choisie. */
function teamOf(D,u){let t='',at=0;live(D.f).forEach(f=>{if(f.declarantId===u.id&&f.team&&f.createdAt>at){at=f.createdAt;t=f.team}});live(D.b).forEach(b=>{if(b.byId===u.id&&b.team&&b.at>at){at=b.at;t=b.team}});return t}
/* Site proposé : celui de la dernière panne de cette machine, sinon celui de sa fiche (« usine 02 » = Site 2). */
function siteOf(D,e){if(!e)return '';if(e.site)return e.site;let s='',at=0;live(D.f).forEach(f=>{if(f.equipId===e.id&&f.site&&f.createdAt>at){at=f.createdAt;s=f.site}});const m=/^\D*0?([123])(?:\s|$)/.exec(S(e.plant));return s||(m&&sites(D).indexOf('Site '+m[1])>=0?'Site '+m[1]:'')}
/* Sites et priorités : réglés par l'administrateur, sinon ceux du départ. Les codes A à D ne changent pas, D seulement si elle est activée. */
const listAll=(D,k)=>{const L=cfg(D)[k];return L&&L.length?L:k==='sites'?SITES:k==='teams'?TEAMS:k==='defects'?DEFECTS:L||[]},nameOf=v=>v&&v.fr||v,isOff=(D,k,v)=>((cfg(D).off||{})[k]||[]).indexOf(nameOf(v))>=0;
/* Une valeur désactivée n'est plus proposée ; les anciens BT la gardent. */
const list=(D,k)=>listAll(D,k).filter(v=>!isOff(D,k,v)),sites=D=>list(D,'sites'),teams=D=>list(D,'teams'),upOf=(D,k,v)=>((cfg(D).up||{})[k]||{})[v]||'',prioSet=(D,k)=>(cfg(D).prios||{})[k]||{},prioT=(D,k)=>prioSet(D,k).t||PRIO[k]||'',prioC=(D,k)=>prioSet(D,k).c||PCOL[k]||'b',prioKeys=D=>['A','B','C'].concat(prioSet(D,'D').on?['D']:[]),prioFor=(D,av)=>{const k=(cfg(D).prioRule||{})[av]||{no:'A',lim:'B',ok:'C'}[av]||'';return k==='D'&&!prioSet(D,'D').on?'C':k};
/* Type de panne avec ses sous-catégories : « Panne électrique > Capteur > Absence de détection ». */
const typeT=t=>t?[t.fr].concat(t.sub||[]).join(' > '):'';
const stock=(D,pid)=>{let L;if(IX&&IX.D===D){IX.st=IX.st||indexBy(live(D.m),m=>m.pid);L=IX.st.get(pid)||[]}else L=live(D.m).filter(m=>m.pid===pid);return {qty:L.reduce((s,m)=>s+m.qty,0),known:L.length>0}};
const reserved=(D,pid)=>live(D.r).filter(r=>r.pid===pid&&r.state==='open').reduce((s,r)=>s+r.qty,0);
const isLow=(D,p)=>p.min>0&&stock(D,p.id).qty-reserved(D,p.id)<p.min;
function cost(D,f){let labor=0,parts=0,ext=0;ivOf(D,f.id).forEach(i=>{labor+=ivMin(i)/60*(+i.rate||0);ext+=+i.extCost||0;(i.parts||[]).forEach(p=>{parts+=p.qty*(+p.price||0)})});return {labor,parts,ext,total:labor+parts+ext}}
function steps(D,f){const I=ivOf(D,f.id),R=live(D.r).filter(r=>r.fid===f.id),st=x=>x?'done':'todo';
 const parts=R.length||I.some(i=>(i.parts||[]).length),s=['done',st(f.agent),st(I.some(i=>i.diagnosis||i.cause)),st(I.length),parts?(R.some(r=>r.state==='open')?'todo':'done'):'skip',st(I.some(i=>i.end&&(i.action||(i.actions||[]).length))),st(f.test&&f.test.ok),f.noValidation?'skip':st(f.validation&&f.validation.ok),st(f.status==='done')];
 if(f.status==='done')return s.map(x=>x==='todo'?'skip':x);
 const c=s.indexOf('todo');if(c>=0&&f.status!=='cancelled')s[c]='current';return s}
function repeats(D,f){if(!f.type||!(f.equipId||f.equipName))return 0;const d=(cfg(D).repeatDays||30)*DAY;let L;if(IX&&IX.D===D){IX.ty=IX.ty||{i:indexBy(live(D.f).filter(x=>x.type),x=>x.equipId+'|'+x.type.fr),n:indexBy(live(D.f).filter(x=>x.type),x=>x.equipName+'|'+x.type.fr)};L=(f.equipId?IX.ty.i:IX.ty.n).get((f.equipId||f.equipName)+'|'+f.type.fr)||[]}else L=live(D.f);return L.filter(x=>x.status!=='cancelled'&&x.type&&x.type.fr===f.type.fr&&(f.equipId?x.equipId===f.equipId:x.equipName===f.equipName)&&x.downSince<=f.downSince&&x.downSince>f.downSince-d).length}
function filter(D,q,now){q=q||{};const s=norm(q.text);return live(D.f).filter(f=>{
 if(q.archive==='only'?!f.archivedAt:q.archive!=='all'&&f.archivedAt)return false;
 if(q.from&&f.downSince<q.from)return false; if(q.to&&f.downSince>q.to)return false;
 if(q.site&&f.site!==q.site)return false; if(q.plant&&f.plant!==q.plant)return false; if(q.equipId&&f.equipId!==q.equipId)return false;
 if(q.prio&&f.prio!==q.prio)return false;
 if(q.status){if(q.status==='open'?!isOpen(f):q.status==='check'?!toCheck(f):f.status!==q.status)return false}
 if(q.tech&&f.agent!==q.tech&&!ivOf(D,f.id).some(i=>i.tech===q.tech))return false;
 if(q.type&&!(f.type&&f.type.fr===q.type))return false; if(q.cat&&(f.cats||[]).indexOf(q.cat)<0)return false;
 if(q.avail&&curAvail(f)!==q.avail)return false; if(q.sample===false&&f.sample)return false;
 if(s&&norm([f.no,f.equipName,f.shortName,f.cost,f.plant,typeT(f.type),f.desc,f.declarant,f.agent,f.responsible,f.team&&'équipe '+f.team,f.site,f.line,f.zone,f.cable].join(' ')).indexOf(s)<0)return false;
 return true}).sort((a,b)=>b.downSince-a.downSince||numOf(b.no)-numOf(a.no))}
function group(L,key,val){const m=new Map();L.forEach(x=>{const k=key(x);if(k==null||k==='')return;const v=m.get(k)||{k,n:0,min:0};v.n++;v.min+=val?val(x):0;m.set(k,v)});return Array.from(m.values())}
/* Temps de réparation d'une panne : temps couvert par les interventions, sans compter deux fois deux techniciens présents ensemble.
   Une clôture rapide donne seulement les minutes d'arrêt : sa réparation est inconnue (null), elle n'entre pas dans le MTTR. */
function repair(D,f){const L=ivOf(D,f.id).filter(i=>!(f.quick&&i.start===f.downSince)).map(i=>[i.start,typeof i.minutes==='number'&&i.minutes>=0?(i.end?Math.min(i.end,i.start+i.minutes*MIN):i.start+i.minutes*MIN):i.end||i.start]).filter(x=>x[1]>x[0]).sort((a,b)=>a[0]-b[0]);if(!L.length)return null;
 let min=0,end=0;L.forEach(x=>{const a=Math.max(x[0],end);if(x[1]>a)min+=x[1]-a;end=Math.max(end,x[1])});return {min:min/MIN,wait:Math.max(0,L[0][0]-f.downSince)/MIN}}
/* MTBF = (temps calendaire × nb de machines − arrêts) × heures d'ouverture/24 ÷ nb de pannes. MTTR = réparation moyenne, MDT = arrêt moyen, attente = arrêt avant la première intervention. */
function stats(D,q,now){now=now||Date.now();const from=q.from||now-30*DAY,to=Math.min(q.to||now,now);
 const base=Object.assign({},q,{from:0,to:0,archive:'all'});
 const all=filter(D,base).filter(f=>f.status!=='cancelled'),inAll=new Set(all),L=all.filter(f=>f.downSince>=from&&f.downSince<=to);
 const dt=f=>downtime(f,now,from,to),over=all.filter(f=>dt(f)>0);
 const eq=live(D.e).filter(e=>(!q.equipId||e.id===q.equipId)&&(!q.plant||e.plant===q.plant)&&(!q.site||siteOf(D,e)===q.site));
 const nEq=Math.max(eq.length,q.equipId?1:0),span=Math.max(1,(to-from)/MIN),down=over.reduce((s,f)=>s+dt(f),0),cal=nEq*span;
 const openR=Math.min(24,Math.max(1,cfg(D).openHours||24))/24;
 const fin=L.filter(f=>f.endAt&&downtime(f,now)>0),RP=L.filter(f=>f.endAt).map(f=>repair(D,f)).filter(Boolean),avg=k=>RP.length?RP.reduce((s,r)=>s+r[k],0)/RP.length:null;
 const I=live(D.i).filter(i=>i.start>=from&&i.start<=to&&(!q.tech||i.tech===q.tech)&&D.f[i.fid]&&!D.f[i.fid]._del&&inAll.has(D.f[i.fid]));
 const label=f=>f.shortName&&norm(f.shortName)!==norm(f.equipName)?f.equipName+' · '+f.shortName:f.equipName;
 const both=[...new Set(L.concat(over))],mk=(key)=>group(both,key,dt).map(g=>{g.n=L.filter(f=>key(f)===g.k).length;return g}).sort((a,b)=>b.min-a.min||b.n-a.n);
 const techs=group(I,i=>i.tech,ivMin).map(g=>{const mine=I.filter(i=>i.tech===g.k),fs=[...new Set(mine.map(i=>i.fid))].map(id=>D.f[id]);return {k:g.k,n:g.n,min:g.min,fails:fs.length,closed:fs.filter(f=>f.status==='done').length,avg:g.n?g.min/g.n:0,rework:fs.filter(f=>(f.log||[]).some(l=>l.code==='testko'||l.code==='reject')).length}}).sort((a,b)=>b.n-a.n);
 const use={};I.forEach(i=>(i.parts||[]).forEach(p=>{const u=use[p.pid]||(use[p.pid]={pid:p.pid,k:D.p[p.pid]?D.p[p.pid].ref+' · '+D.p[p.pid].name:p.ref||p.pid,n:0,cost:0});u.n+=p.qty;u.cost+=p.qty*(+p.price||0)}));
 const c={labor:0,parts:0,ext:0,total:0};let ivTot=0;I.forEach(i=>{ivTot+=ivMin(i);const l=ivMin(i)/60*(+i.rate||0),p=(i.parts||[]).reduce((s,x)=>s+x.qty*(+x.price||0),0),e=+i.extCost||0;c.labor+=l;c.parts+=p;c.ext+=e;c.total+=l+p+e});
 const rep={};L.forEach(f=>{const n=repeats(D,f);if(n>=(cfg(D).repeatN||3)){const k=(f.equipId||f.equipName)+'|'+f.type.fr;if(!rep[k]||rep[k].n<n)rep[k]={k:label(f)+' / '+f.type.fr,n,min:0,equipId:f.equipId,type:f.type}}});
 const nb=Math.min(31,Math.max(1,Math.ceil((to-from)/DAY))),w=(to-from)/nb,trend=[];for(let i=0;i<nb;i++){const a=from+i*w,b=a+w;const X=L.filter(f=>f.downSince>=a&&(f.downSince<b||(i===nb-1&&f.downSince<=b)));trend.push({a,b,n:X.length,min:over.reduce((s,f)=>s+downtime(f,now,a,b),0)})}
 return {from,to,list:L,n:L.length,open:L.filter(isOpen).length,down,nEq,mtbf:L.length?Math.max(0,cal-down)*openR/L.length:null,mttr:avg('min'),nRep:RP.length,wait:avg('wait'),mdt:fin.length?fin.reduce((s,f)=>s+downtime(f,now),0)/fin.length:null,avail:cal?Math.max(0,1-down/cal):null,
  byEquip:mk(label),byPlant:mk(f=>f.plant||'—'),byType:mk(f=>f.type?f.type.fr:'—'),byPrio:Object.keys(PRIO).filter(p=>p!=='D'||prioKeys(D).length>3||L.some(f=>f.prio==='D')).map(p=>({k:p,n:L.filter(f=>f.prio===p).length})),byStatus:Object.keys(STATUS).map(s=>({k:s,n:L.filter(f=>f.status===s).length})),techs,parts:Object.keys(use).map(k=>use[k]).sort((a,b)=>b.n-a.n),cost:c,nIv:I.length,min:ivTot,rep:Object.keys(rep).map(k=>rep[k]).sort((a,b)=>b.n-a.n),trend}}

/* ---- maintenance préventive ----
   g = plan (une gamme sur une machine), t = exécution. L'échéance n'est jamais enregistrée : elle se calcule à partir du plan et des exécutions,
   donc deux téléphones hors ligne ne peuvent pas se contredire. Les jours sont des textes AAAA-MM-JJ, à l'heure de l'atelier. */
const UNITS={day:['jour','jours'],week:['semaine','semaines'],month:['mois','mois']};
const p2=n=>(n<10?'0':'')+n;
const dayOf=t=>{const d=new Date(t);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const isDay=s=>{if(typeof s!=='string'||!/^20\d\d-\d\d-\d\d$/.test(s))return false;const a=s.split('-').map(Number),d=new Date(Date.UTC(a[0],a[1]-1,a[2]));return d.getUTCMonth()===a[1]-1&&d.getUTCDate()===a[2]};
const utc=s=>{const a=s.split('-').map(Number);return Date.UTC(a[0],a[1]-1,a[2])};
/* Ajoute n jours, semaines ou mois. Le 31 devient le dernier jour des mois plus courts. */
function addDays(s,n,u){const a=s.split('-').map(Number);let t;if(u==='month'){const k=a[0]*12+a[1]-1+n,y=Math.floor(k/12),m=k%12;t=Date.UTC(y,m,Math.min(a[2],new Date(Date.UTC(y,m+1,0)).getUTCDate()))}else t=Date.UTC(a[0],a[1]-1,a[2]+n*(u==='week'?7:1));return new Date(t).toISOString().slice(0,10)}
const runsOf=(D,gid)=>{let L;if(IX&&IX.D===D){IX.t=IX.t||indexBy(live(D.t),t=>t.gid);L=(IX.t.get(gid)||[]).slice()}else L=live(D.t).filter(t=>t.gid===gid);return L.sort((a,b)=>b.at-a.at)};
/* Première date du calendrier fixe strictement après « ref ». */
function nextFixed(g,ref){const per=g.every*(g.unit==='month'?31:g.unit==='week'?7:1);let n=Math.max(1,Math.floor((utc(ref)-utc(g.start))/DAY/per)),d;do{d=addDays(g.start,n*g.every,g.unit);n++}while(d<=ref);return d}
function dateDue(D,g){const L=runsOf(D,g.id).filter(t=>t.at>=(g.setAt||0));if(!L.length)return g.start;
 const day=L.reduce((a,t)=>t.day>a?t.day:a,''),due=L.reduce((a,t)=>t.due>a?t.due:a,'');if(g.mode==='done')return addDays(day,g.every,g.unit);const ref=day>due?day:due;return ref<g.start?g.start:nextFixed(g,ref)}
/* ---- compteurs (h = un relevé : equipId, v, at) ----
   Un relevé ne se modifie pas. « tot » cumule d'un compteur à l'autre quand l'appareil est remplacé (reset).
   Un relevé plus petit que le précédent, saisi hors ligne sur un autre appareil, est ignoré dans le cumul. */
function meterOf(D,eid){let H;if(IX&&IX.D===D){IX.m=IX.m||{};if(IX.m[eid])return IX.m[eid];IX.h=IX.h||indexBy(live(D.h),h=>h.equipId);H=(IX.h.get(eid)||[]).slice()}else H=live(D.h).filter(h=>h.equipId===eid);
 H.sort((a,b)=>a.at-b.at||(a.id<b.id?-1:1));const L=[];let prev=null,tot=0;H.forEach(h=>{if(!prev)tot=h.v;else if(!h.reset){if(h.v<prev.v)return;tot+=h.v-prev.v}prev=h;L.push({id:h.id,v:h.v,at:h.at,by:h.by,byId:h.byId,reset:!!h.reset,tot})});
 const last=L[L.length-1]||null,old=last&&L.find(x=>x.at>=last.at-90*DAY),days=last?(last.at-old.at)/DAY:0,o={L,last,tot:last?last.tot:0,rate:days>=1?(last.tot-old.tot)/days:null};if(IX&&IX.D===D)IX.m[eid]=o;return o}
const totAt=(M,t)=>{let r=null;M.L.forEach(x=>{if(x.at<=t)r=x.tot});return r};
/* Partie « compteur » d'un plan. day = jour du relevé qui a atteint la limite ; est = jour estimé d'après les 90 derniers jours. */
function planMeter(D,g){const e=D.e[g.equipId];if(!g.meter||!e||!e.meterUnit)return null;const M=meterOf(D,e.id),o={unit:e.meterUnit,every:g.meter};if(!M.last)return Object.assign(o,{none:true});
 const run=runsOf(D,g.id)[0],ra=run?run.at:0,first=M.L[0].tot;let base;if(g.mBase!=null&&(g.mAt||0)>ra)base=g.mBase;else{base=totAt(M,run?run.end||run.at:g.mAt||0);if(base===null)base=first}
 const target=base+g.meter,hit=M.L.find(x=>x.tot>=target),left=target-M.tot;Object.assign(o,{base,target,used:M.tot-base,left,last:M.last,day:'',est:''});
 if(hit){if((g.mHold||0)>ra)o.held=true;else o.day=dayOf(hit.at)}else if(M.rate>0){const n=Math.max(1,Math.round(left/M.rate));if(n<=3650)o.est=addDays(dayOf(M.last.at),n,'day')}return o}
/* Le premier atteint gagne : la date ou le compteur. Une estimation n'est jamais une échéance. */
function planDue(D,g){const d=dateDue(D,g),m=planMeter(D,g);return m&&m.day&&m.day<d?m.day:d}
/* Échéances prévues entre deux jours, pour le calendrier. La première peut être en retard. */
function occurrences(D,g,from,to){const o=[];if(g.meter){const d=planDue(D,g);return d>=from&&d<=to?[d]:o}let d=planDue(D,g),k=0;while(d<=to&&k<1000){if(d>=from)o.push(d);k++;d=g.mode==='done'?addDays(planDue(D,g),k*g.every,g.unit):nextFixed(g,d<g.start?g.start:d)}return o}
/* Plans actifs dont la machine existe encore, du plus pressé au moins pressé. */
const plans=(D,q)=>{q=q||{};return live(D.g).filter(g=>{const e=D.e[g.equipId];return e&&!e._del&&(q.all||g.active!==false)&&(!q.equipId||g.equipId===q.equipId)&&(!q.plant||e.plant===q.plant)&&(!q.tech||!g.tech||g.tech===q.tech)&&(!q.site||siteOf(D,e)===q.site)}).map(g=>{const due=planDue(D,g),m=planMeter(D,g),fc=!!m&&!!m.est&&m.est<due;return {g,e:D.e[g.equipId],due,m,fc,on:fc?m.est:due}}).sort((a,b)=>a.on<b.on?-1:a.on>b.on?1:norm(a.g.name).localeCompare(norm(b.g.name)))};
/* Défauts trouvés pendant un préventif, tant que personne n'a créé de panne ni noté la suite donnée. */
const defects=D=>{const done=new Set(live(D.f).map(f=>f.tid).filter(Boolean));return live(D.t).filter(t=>t.nok>0&&!t.handled&&!done.has(t.id)).sort((a,b)=>b.at-a.at)};
/* Réalisé à temps = fait au plus tard le jour prévu. Le total compte aussi ce qui a été passé, sauté ou reste en retard. */
function prevStats(D,q,now){now=now||Date.now();const today=dayOf(now),from=dayOf(q.from||now-30*DAY),to0=dayOf(Math.min(q.to||now,now)),R=live(D.t).filter(t=>(!q.equipId||t.equipId===q.equipId)&&(!q.plant||t.plant===q.plant)&&(!q.tech||t.tech===q.tech)&&(!q.site||(!!D.e[t.equipId]&&siteOf(D,D.e[t.equipId])===q.site)));
 const L=R.filter(t=>t.due>=from&&t.due<=to0),done=L.filter(t=>!t.skip),late=plans(D,q).filter(x=>x.due>=from&&x.due<=to0&&x.due<today).length,missed=L.reduce((s,t)=>s+(t.missed||0),0),onTime=done.filter(t=>t.day<=t.due).length,total=L.length+missed+late;
 const W=R.filter(t=>!t.skip&&t.day>=from&&t.day<=to0),min=W.reduce((s,t)=>s+ivMin(t),0),cost=W.reduce((s,t)=>s+ivMin(t)/60*(+t.rate||0)+(t.parts||[]).reduce((a,p)=>a+p.qty*(+p.price||0),0),0);
 return {total,done:done.length,onTime,skipped:L.length-done.length,missed,late,rate:total?onTime/total:null,min,cost,n:W.length,nok:W.filter(t=>t.nok>0).length}}

/* ---- analyse des causes (n) ----
   acts = [{id,t,who,due,done}]. L'état et l'efficacité se calculent : rien n'est à tenir à jour à la main. */
const CAUSES={mac:'Machine',met:'Méthode',mat:'Matière',hom:'Personnel et formation',mil:'Environnement',mes:'Mesure et réglage'};
const mayAct=(u,a)=>can(u,'rca')||(can(u,'work')&&a.who===u.name);
const rcaState=(n,now)=>{if(n.closed)return n.closed.ok?'done':'back';const L=n.acts.filter(a=>!a.done);return n.acts.length&&!L.length?'check':L.some(a=>a.due<dayOf(now||Date.now()))?'late':'open'};
const rcaFails=(D,n)=>live(D.f).filter(f=>f.status!=='cancelled'&&(f.id===n.fid||(f.equipId===n.equipId&&(!n.type||(f.type&&f.type.fr===n.type))))).sort((a,b)=>b.downSince-a.downSince);
/* Mêmes durées avant la première action faite et après la dernière, 90 jours au plus. Rien avant un jour entier. */
function rcaEffect(D,n,now){now=now||Date.now();const A=n.acts.map(a=>a.done&&a.done.at);if(!A.length||A.some(x=>!x))return null;const from=Math.min.apply(null,A),to=Math.max.apply(null,A),days=Math.min(90,Math.floor((now-to)/DAY));if(days<1)return null;const L=rcaFails(D,n);
 return {days,before:L.filter(f=>f.downSince<from&&f.downSince>=from-days*DAY).length,after:L.filter(f=>f.downSince>to&&f.downSince<=to+days*DAY).length}}

/* ---- import des pièces ---- */
const PIMP=['pos','ref','name','store','supplier','notes'],PNAME={pos:'position',name:'désignation',store:'magasin',supplier:'fournisseur',notes:'remarques',min:'minimum',price:'prix',qty:'stock'};
/* « 1 234,50 € », « 1,234.50 » ou « 12.5 » → nombre ; vide → null ; illisible → NaN */
function amount(v){let s=S(v).replace(/[\s\u00a0\u202f']/g,'').replace(/(€|eur|tnd|dt|usd|\$|£)$/i,'').replace(/^(€|\$|£)/,'');if(!s)return null;const c=s.lastIndexOf(','),d=s.lastIndexOf('.');if(c>=0&&d>=0)s=c>d?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');else s=s.replace(',','.');return /^-?\d+(\.\d+)?$/.test(s)?Number(s):NaN}
function partCheck(D,rows,o){o=o||{};const by={},seen={};live(D.p).forEach(p=>{by[low(p.ref)]=p});
 return rows.map(r=>{const code=S(r.ref),bad=msg=>({row:r,code,st:'err',msg});if(!code)return bad('Référence manquante');if(seen[low(code)])return bad('Même référence deux fois dans le fichier');seen[low(code)]=1;if(PIMP.some(k=>S(r[k]).length>(k==='notes'?2000:200)))return bad('Texte trop long');
  const min=amount(r.min),price=amount(r.price),qty=/^à compter$/i.test(S(r.qty))?null:amount(r.qty);if(min!==null&&!(min>=0&&min===Math.floor(min)))return bad('Stock minimum incorrect : '+S(r.min));if(price!==null&&!(price>=0))return bad('Prix incorrect : '+S(r.price));if(o.stock&&qty!==null&&!(qty>=0&&qty===Math.floor(qty)))return bad('Quantité incorrecte : '+S(r.qty));
  const p=by[low(code)],N={min,price},s=p?stock(D,p.id):{qty:0,known:false},cnt=o.stock&&qty!==null&&(!s.known||s.qty!==qty)?qty:null;
  if(!p)return S(r.name)?{row:r,code,st:'new',N,cnt,have:0,msg:cnt!==null?'Stock : '+cnt:''}:bad('Désignation manquante');
  const ch=PIMP.filter(k=>k!=='ref'&&S(r[k])&&S(r[k])!==S(p[k])).concat(['min','price'].filter(k=>N[k]!==null&&N[k]!==(+p[k]||0)&&!(k==='price'&&p.price===undefined))),txt=k=>PNAME[k]+' : '+(S(p[k])||'vide')+' → '+(k in N?N[k]:S(r[k]));
  if((o.update&&ch.length)||cnt!==null)return {row:r,code,st:'upd',id:p.id,ch:o.update?ch:[],N,cnt,have:s.qty,msg:(o.update?ch.map(txt):[]).concat(cnt!==null?['stock : '+(s.known?s.qty:'à compter')+' → '+cnt]:[]).join(', ')};
  return {row:r,code,st:'same',msg:ch.length?'Différences non reprises : '+ch.map(k=>PNAME[k]).join(', '):''}})}

/* ---- import des machines ---- */
const IMP=['code','name','shortName','family','cost','plant','workshop','line','location','ref','brand','model','serial','notes'];
/* Étiquette d'une autre machine portant ce texte : le scan ouvrirait la mauvaise fiche. */
const qrOwner=(D,code,id)=>live(D.e).find(e=>e.id!==id&&(e.qr||[]).some(q=>low(q)===low(code)));
/* Dit ce que deviendra chaque ligne, sans rien écrire : new, upd (ch = champs changés), same ou err (msg = raison). */
function importCheck(D,rows,o){o=o||{};const E=live(D.e),by={},qr={},nm={},seen={};E.forEach(e=>{by[low(e.code)]=e;nm[norm(e.name)+'|'+norm(e.shortName)]=e;(e.qr||[]).forEach(q=>{qr[low(q)]=e})});rows.forEach(r=>{const c=low(S(r.code));if(c)seen[c]=seen[c]||0});let n=E.length+1;
 const gen=()=>{let c;do{c='EQ-'+String(n++).padStart(3,'0')}while(by[low(c)]||qr[low(c)]||low(c) in seen);return c};
 return rows.map(r=>{let code=S(r.code),e=by[low(code)];const bad=msg=>({row:r,code,st:'err',msg});if(!code){if(!o.gen)return bad('Code manquant');if(!S(r.name))return bad('Nom manquant');e=nm[norm(r.name)+'|'+norm(r.shortName)];code=e?e.code:gen()}
  if(IMP.some(k=>S(r[k]).length>(k==='notes'?2000:200)))return bad('Texte trop long');if(seen[low(code)])return bad('Même code deux fois dans le fichier');seen[low(code)]=1;
  if(e){const ch=IMP.filter(k=>k!=='code'&&S(r[k])&&S(r[k])!==S(e[k]));return ch.length?(o.update?{row:r,code,st:'upd',id:e.id,ch,msg:ch.map(k=>IMPN[k]+' : '+(S(e[k])||'vide')+' → '+S(r[k])).join(', ')}:{row:r,code,st:'same',msg:'Différences non reprises : '+ch.map(k=>IMPN[k]).join(', ')}):{row:r,code,st:'same'}}
  if(!S(r.name))return bad('Nom manquant');if(qr[low(code)])return bad('Ce code est déjà sur une étiquette de '+qr[low(code)].name);return {row:r,code,st:'new'}})}
const IMPN={name:'nom',shortName:'nom court',family:'famille',cost:'centre de coûts',plant:'usine',workshop:'atelier',line:'ligne',location:'emplacement',ref:'référence',brand:'marque',model:'modèle',serial:'numéro de série',notes:'remarques'};

/* ---- écriture : chaque opération renvoie la liste des fiches à enregistrer d'un seul coup ---- */
/* Le déclarant peut corriger sa déclaration tant que personne ne l'a prise en charge. */
const ownFree=(u,f)=>!!f&&!f._del&&can(u,'annul')&&f.declarantId===u.id&&f.status==='new'&&!f.agent&&!f.recv;
const ownNew=(u,f)=>!!f&&!f._del&&can(u,'create')&&f.declarantId===u.id&&f.status==='new'&&!f.agent;
function ctx(D,user,now){const T={D,user,now:now||Date.now(),puts:new Map()};
 T.get=(k,id)=>T.puts.has(k+id)?T.puts.get(k+id)[1]:D[k][id];
 T.edit=(k,id)=>{const o=T.get(k,id);if(!o||o._del)fail('Cette fiche n’existe plus');if(T.puts.has(k+id))return o;const c=clone(o);T.puts.set(k+id,[k,c]);return c};
 T.add=(k,o)=>{if(!o.id)o.id=uid();T.puts.set(k+o.id,[k,o]);return o};
 T.need=p=>{if(!can(user,p))fail('Votre rôle ne permet pas cette opération')};
 T.audit=(what,target,detail)=>T.add('a',{id:uid(),at:T.now,userId:user.id,by:user.name,what,target:target||'',detail:detail||''});
 T.log=(f,what,note,code)=>f.log.push({id:uid(),at:T.now,by:user.name,what,note:note||'',code});
 T.out=()=>Array.from(T.puts.values());return T}
const need=(v,m)=>{if(!S(v))fail(m)};
function nextNo(D,dev){let n=Math.max(1,cfg(D).nextNo||1)-1;for(const k in D.f)n=Math.max(n,D.f[k]&&D.f[k].no?numOf(D.f[k].no):0);return String(n+1)+(dev?'-'+dev:'')}
function equipState(T,equipId,state,why,force){if(T.past)return;const e=T.get('e',equipId);if(!e||e._del)return;let s=state;
 if(!force){const rank={ok:0,lim:1,no:2};live(T.D.f).map(f=>T.get('f',f.id)).concat(T.out().filter(x=>x[0]==='f'&&!T.D.f[x[1].id]).map(x=>x[1])).forEach(f=>{if(f.equipId===equipId&&isOpen(f)&&!f.endAt&&!f._del){const a=curAvail(f)||'ok';if(rank[a]>rank[s])s=a}})}
 if(e.avail===s)return;const c=T.edit('e',equipId);c.availLog=(c.availLog||[]).concat([{id:uid(),at:T.now,by:T.user.name,from:c.avail,state:s,why}]);c.avail=s;T.audit('Disponibilité',c.name+(c.shortName?' · '+c.shortName:''),AVAIL[s])}
const setF=(f,state,at)=>{if(curAvail(f)!==state)f.availLog=(f.availLog||[]).concat([{id:uid(),at,state}])};
/* Réception du BT : première prise en charge, gardée ensuite. */
/* Période de travail d'un agent : début et fin saisis à la minute. Une fin absente vaut maintenant. */
function period(T,f,x){let s=+x.start||0,e=x.end===undefined?T.now:+x.end||0;if(!e)fail('Indiquez la date et l’heure de fin');if(Math.max(s,e)>T.now+MIN)fail('Cette heure n’est pas encore passée');e=Math.min(e,T.now);
 if(e+MIN<=f.downSince||(s&&s+MIN<=f.downSince))fail('L’intervention est avant le début de la panne');e=Math.max(e,f.downSince);if(s){s=Math.max(s,f.downSince);if(e<s){if(e+MIN<=s)fail('La fin est avant le début');e=s}}return {s,e}}
/* La période devient une intervention ; celle que l'agent avait laissée en cours est terminée au lieu d'être doublée. */
function work(T,f,x,p,own){const me=T.user,part=S(x.part).slice(0,200),obs=part?'Pièce changée : '+part:'';
 if(own&&x.full){const i=T.edit('i',own.id);i.start=p.s||i.start;i.end=Math.max(i.start,p.e);i.team=x.team;i.actions=x.actions||[];i.action=S(x.report).slice(0,2000);i.obs=[i.obs,obs].filter(Boolean).join('\n');i.cause=S(x.cause).slice(0,500);return i}
 if(own){const i=T.edit('i',own.id);i.start=p.s||i.start;i.end=Math.max(i.start,p.e);i.team=x.team;const k=new Set((i.actions||[]).map(a=>a.fr));i.actions=(i.actions||[]).concat((x.actions||[]).filter(a=>!k.has(a.fr)));i.action=[i.action,S(x.report)].filter(Boolean).join('\n').slice(0,2000);i.obs=[i.obs,obs].filter(Boolean).join('\n');if(S(x.cause))i.cause=S(x.cause).slice(0,500);return i}
 return T.add('i',{id:uid(),fid:f.id,createdAt:T.now,by:me.name,rate:+cfg(T.D).laborRate||0,tech:me.name,team:x.team,start:p.s||p.e,end:p.e,diagnosis:'',cause:S(x.cause).slice(0,500),action:S(x.report).slice(0,2000),obs,supplier:'',actions:x.actions||[],before:[],after:[],extCost:0,parts:[]})}
const NAMED=['sites','zones','lines','cables','articles','teams','causes','posts','services','faults','actions','hints','groups','people','plants','families','skills','defects'];
const ownOpen=(T,I)=>can(T.user,'work')?I.find(i=>!i.end&&i.tech===T.user.name):undefined;
const said=x=>{const r=[(x.actions||[]).map(a=>a.fr).join(', '),S(x.report)].filter(Boolean).join('. ').slice(0,2000);need(r,'Indiquez ce qui a été fait');return r};
const WHY=['Redémarrage spontané','Panne disparue','Erreur de déclaration','Mauvaise machine','Double déclaration de panne','Autre motif'],TAKEN='Ce BT est déjà pris en charge. L’annulation nécessite une autorisation.';
const received=(T,f)=>{if(!f.recv)f.recv={at:T.now,by:T.user.name,matr:S(T.user.matr)}};
const ops={
 declare(T,x){T.need('create');if(!PRIO[x.prio])fail('Choisissez la priorité');if(!AVAIL[x.avail])fail('Indiquez la disponibilité de la machine');
  const e=x.equipId?T.get('e',x.equipId):null;const own=e?'':S(x.equipName).slice(0,120);if(e?e._del:!own||x.quick||x.equipId)fail('Choisissez l’équipement');if(x.site&&sites(T.D).indexOf(x.site)<0)fail('Choisissez le site');
  if(!x.quick){need(x.declarant,'Indiquez le déclarant');if(!x.type&&!S(x.desc))fail('Choisissez le type de panne ou décrivez-la')}
  if(x.team&&teams(T.D).indexOf(x.team)<0)fail('Choisissez votre équipe');const since=x.downSince||T.now;if(since>T.now+MIN)fail('Cette heure n’est pas encore passée');
  const f=T.add('f',{id:x.id||uid(),no:nextNo(T.D,x.dev),createdAt:T.now,downSince:since,declarant:S(x.declarant)||T.user.name,declarantId:T.user.id,team:x.team||'',site:x.site||'',line:S(x.line).slice(0,80),zone:S(x.zone).slice(0,80),cable:S(x.cable).slice(0,80),article:S(x.article).slice(0,80),equipId:e?e.id:'',equipName:e?e.name:own,shortName:e&&e.shortName||'',cost:S(x.cost)||e&&e.cost||'',plant:S(x.plant)||e&&e.plant||'',pos:S(x.pos),type:x.type||null,cats:x.cats&&x.cats.length?x.cats:['unk'],desc:S(x.desc),prio:x.prio,availLog:[{id:uid(),at:since,state:x.avail}],status:'new',agent:'',responsible:S(x.responsible),target:S(x.target),meter:S(x.meter),photos:x.photos||[],comments:S(x.comment)?[{id:uid(),at:T.now,by:T.user.name,text:S(x.comment)}]:[],log:[],ai:[],quick:!!x.quick});if(x.tid)f.tid=x.tid;
  T.log(f,'Déclaration');if(x.agent){T.need('assign');f.agent=S(x.agent);T.log(f,'Attribution',f.agent)}if(e)equipState(T,e.id,x.avail,'Panne '+f.no);T.audit('Panne déclarée',f.no,f.equipName);
  /* signé sur la feuille : la déclaration signée est gardée telle quelle */
  if(x.sig){const me=T.user;T.add('b',{id:uid(),fid:f.id,k:'decl',at:T.now,by:me.name,byId:me.id,role:me.role,sig:x.sig,no:f.no,eq:eqName(f),plant:f.plant,matr:S(me.matr),workshop:'',line:f.line,post:f.pos,product:f.cable,desc:f.desc||typeT(f.type),prio:f.prio,avail:x.avail,since,name:f.declarant,type:typeT(f.type),photos:f.photos.slice()});T.log(f,BT.decl.log)}
  return f},
 update(T,id,p){if(!ownNew(T.user,T.get('f',id)))T.need('edit');const f=T.edit('f',id);if(!isOpen(f)&&!can(T.user,'validate'))fail('Cette panne est clôturée');const ch=[];
  if(p.equipId&&p.equipId!==f.equipId){const e=T.get('e',p.equipId);if(!e||e._del)fail('Choisissez l’équipement');const old=f.equipId;f.equipId=e.id;f.equipName=e.name;f.shortName=e.shortName||'';ch.push('équipement');if(isOpen(f)&&!f.endAt){if(old)equipState(T,old,'ok','Panne '+f.no);equipState(T,e.id,curAvail(f)||'ok','Panne '+f.no)}}
  PLACE.concat(['cost','plant','pos','desc','declarant','responsible','target','meter','supplier','prevention','group','noteRole']).forEach(k=>{if(k in p&&S(p[k])!==S(f[k])){f[k]=S(p[k]);ch.push(k)}});
  if(p.prio&&p.prio!==f.prio){if(!PRIO[p.prio])fail('Choisissez la priorité');ch.push('priorité '+f.prio+' → '+p.prio);f.prio=p.prio}
  if(p.site&&p.site!==T.get('f',id).site&&sites(T.D).indexOf(p.site)<0)fail('Choisissez le site');
  if('team' in p&&S(p.team)!==S(f.team)){if(p.team&&teams(T.D).indexOf(p.team)<0)fail('Choisissez votre équipe');f.team=S(p.team);ch.push('équipe')}
  if('type' in p&&JSON.stringify(p.type)!==JSON.stringify(f.type)){f.type=p.type;ch.push('type')}
  if(p.cats&&p.cats.join()!==(f.cats||[]).join()){f.cats=p.cats;ch.push('catégorie')} if(p.hints&&p.hints.join('|')!==(f.hints||[]).join('|')){f.hints=p.hints;ch.push('résolution')}
  if(p.photos&&p.photos.join()!==(f.photos||[]).join()){f.photos=p.photos;ch.push('photos')}
  if(p.downSince&&p.downSince!==f.downSince){if(p.downSince>T.now+MIN)fail('Cette heure n’est pas encore passée');if(f.endAt&&p.downSince>f.endAt)fail('La fin est avant le début');const d=p.downSince;(f.availLog||[]).forEach(a=>{if(a.at===f.downSince||a.at<d)a.at=d});f.downSince=d;ch.push('début')}
  if('minOverride' in p&&p.minOverride!==f.minOverride){if(p.minOverride===null)delete f.minOverride;else{if(!isFinite(p.minOverride)||p.minOverride<0||p.minOverride>5e6)fail('Indiquez les minutes d’arrêt');f.minOverride=Math.round(p.minOverride)}ch.push('temps d’arrêt')}
  if(!ch.length){T.puts.delete('f'+id);return f}T.log(f,'Modification',ch.join(', '));T.audit('Panne modifiée',f.no,ch.join(', '));return f},
 assign(T,id,agent,target,resp){T.need('assign');need(agent,'Choisissez le technicien');const f=T.edit('f',id);if(!isOpen(f))fail('Cette panne est clôturée');f.agent=S(agent);if(target!==undefined)f.target=S(target);if(resp!==undefined)f.responsible=S(resp);T.log(f,'Attribution',f.agent);T.audit('Panne attribuée',f.no,f.agent);return f},
 take(T,id){T.need('work');const f=T.edit('f',id);if(!isOpen(f))fail('Cette panne est clôturée');if(f.agent&&f.agent!==T.user.name&&!can(T.user,'assign'))fail('Ce BT est déjà pris en charge par '+f.agent);f.agent=T.user.name;delete f.left;received(T,f);T.log(f,'Prise en charge',f.agent);T.audit('BT pris en charge',f.no,f.agent);return f},
 /* Laisse le BT ouvert pour un autre intervenant, sans rien ajouter. */
 leave(T,id){T.need('work');const f=T.edit('f',id);if(!isOpen(f))fail('Ce BT est clôturé ou annulé');if(f.agent&&f.agent!==T.user.name&&!can(T.user,'assign'))fail('Ce BT est déjà pris en charge par '+f.agent);if(ivOf(T.D,id).some(i=>!i.end&&i.tech===T.user.name))fail('Votre intervention n’est pas terminée : indiquez sa fin');f.agent='';f.left={at:T.now,by:T.user.name,team:S(T.user.team)};T.log(f,'Reste ouvert',T.user.name);T.audit('BT laissé ouvert',f.no,T.user.name);return f},
 /* Le déclarant annule son propre BT, seulement si personne n'a commencé. Le BT et son numéro restent dans l'historique. */
 annul(T,id,x){T.need('annul');const f0=T.get('f',id);x=x||{};if(!f0||f0._del)fail('Cette fiche n’existe plus');if(f0.declarantId!==T.user.id)fail('Seul l’agent qui a ouvert ce BT peut l’annuler');if(!isOpen(f0))fail('Ce BT est clôturé ou annulé');if(!ownFree(T.user,f0)||ivOf(T.D,id).length)fail(TAKEN);if(WHY.indexOf(x.why)<0)fail('Choisissez le motif');if(x.why==='Autre motif')need(x.note,'Précisez le motif');
  const f=T.edit('f',id),note=x.why+(S(x.note)?' : '+S(x.note).slice(0,500):'');f.cancel={by:T.user.name,byId:T.user.id,at:T.now,why:x.why,note:S(x.note).slice(0,500),from:'OUVERT',to:'ANNULE_PAR_DECLARANT'};f.status='cancelled';f.closedAt=T.now;delete f.ask;if(curAvail(f)!=='ok')setF(f,'ok',T.now);if(f.equipId)equipState(T,f.equipId,'ok','Panne '+f.no+' annulée');T.log(f,'BT annulé par le déclarant',note);T.audit('BT annulé par le déclarant',f.no,note);return f},
 /* Déjà pris en charge : le déclarant demande, un responsable décide. */
 askCancel(T,id,why){const f0=T.get('f',id);if(!f0||f0._del||!isOpen(f0))fail('Ce BT est clôturé ou annulé');if(f0.declarantId!==T.user.id)fail('Seul l’agent qui a ouvert ce BT peut l’annuler');need(why,'Indiquez le motif');const f=T.edit('f',id);f.ask={by:T.user.name,at:T.now,why:S(why).slice(0,500)};T.log(f,'Annulation demandée',f.ask.why);T.audit('Annulation demandée',f.no,f.ask.why);return f},
 status(T,id,st,note){T.need(st==='cancelled'?'cancel':'work');const f=T.edit('f',id);if((TRANS[f.status]||[]).indexOf(st)<0)fail('Changement d’état impossible');if((f.status==='done'||f.status==='cancelled')&&!can(T.user,'validate'))fail('Votre rôle ne permet pas cette opération');
  if(st==='cancelled')need(note,'Indiquez le motif');const old=f.status,was=stateOf(T.D,f);f.status=st;if(st==='cancelled'){f.cancel={by:T.user.name,byId:T.user.id,at:T.now,why:S(note).slice(0,500),note:'',from:was,to:'ANNULE_PAR_ADMIN'};delete f.ask}else delete f.cancel;
  if(old==='done'||old==='cancelled'){delete f.closedAt;delete f.endAt;delete f.test;delete f.validation;delete f.archivedAt;}
  if(st==='cancelled'){if(curAvail(f)==='no'&&!f.endAt)setF(f,'ok',T.now);f.closedAt=T.now;live(T.D.r).filter(r=>r.fid===id&&r.state==='open').forEach(r=>{T.edit('r',r.id).state='cancelled'});if(f.equipId)equipState(T,f.equipId,'ok','Panne '+f.no+' annulée')}
  T.log(f,STATUS[old]+' → '+STATUS[st],note);T.audit('État de la panne',f.no,STATUS[st]+(S(note)?' : '+S(note):''));return f},
 comment(T,id,text){need(text,'Écrivez d’abord le commentaire');const f=T.edit('f',id);f.comments=(f.comments||[]).concat([{id:uid(),at:T.now,by:T.user.name,text:S(text).slice(0,2000)}]);return f},
 availF(T,id,st){T.need('avail');if(!AVAIL[st])fail('Indiquez la disponibilité de la machine');const f=T.edit('f',id);if(!isOpen(f)||f.endAt)fail('Cette panne est clôturée');setF(f,st,T.now);T.log(f,'Disponibilité',AVAIL[st]);if(f.equipId)equipState(T,f.equipId,st,'Panne '+f.no);return f},
 avail(T,eid,st,why){T.need('avail');if(!AVAIL[st])fail('Indiquez la disponibilité de la machine');need(why,'Indiquez le motif');equipState(T,eid,st,S(why),true)},
 intervention(T,fid,x){T.need('work');const f=T.edit('f',fid);if(!isOpen(f))fail('Cette panne est clôturée');received(T,f);need(x.tech,'Choisissez le technicien');if(!x.start)fail('Indiquez le début');if(x.start>T.now+MIN)fail('Cette heure n’est pas encore passée');if(x.end&&x.end<x.start)fail('La fin est avant le début');if(x.end&&x.end>T.now+MIN)fail('Cette heure n’est pas encore passée');
  const old=x.id&&T.get('i',x.id),i=old?T.edit('i',x.id):T.add('i',{id:x.id||uid(),fid,createdAt:T.now,by:T.user.name,rate:+cfg(T.D).laborRate||0});
  ['tech','diagnosis','cause','action','obs','supplier'].forEach(k=>{i[k]=S(x[k])});i.start=x.start;i.end=x.end||0;if(x.team)i.team=S(x.team).slice(0,80);i.actions=x.actions||[];i.before=x.before||[];i.after=x.after||[];i.extCost=Math.max(0,+x.extCost||0);
  if(x.minutes===''||x.minutes==null)delete i.minutes;else{if(!isFinite(+x.minutes)||+x.minutes<0)fail('Temps passé incorrect');i.minutes=Math.round(+x.minutes)}
  if(x.signature!==undefined){if(x.signature!==i.signature){i.signature=x.signature;i.signedAt=x.signature?T.now:0;i.signedBy=x.signature?T.user.name:''}}
  const want={},had={};(x.parts||[]).forEach(p=>{const q=+p.qty;if(!(q>0)||q!==Math.floor(q))fail('Quantité incorrecte');want[p.pid]=(want[p.pid]||0)+q});((old&&old.parts)||[]).forEach(p=>{had[p.pid]=(had[p.pid]||0)+p.qty});
  i.parts=Object.keys(want).map(pid=>{const p=T.get('p',pid),o=((old&&old.parts)||[]).find(q=>q.pid===pid);if((!p||p._del)&&!o)fail('Cette pièce n’existe plus');return {pid,ref:p?p.ref:o.ref,name:p?p.name:o.name,qty:want[pid],price:o?o.price:+p.price||0}});
  Object.keys(Object.assign({},want,had)).forEach(pid=>{const d=(want[pid]||0)-(had[pid]||0);if(!d)return;T.add('m',{id:uid(),pid,at:T.now,by:T.user.name,qty:-d,type:d>0?'use':'back',why:'Panne '+f.no,fid,iid:i.id});
   if(d>0){let left=d;live(T.D.r).filter(r=>r.fid===fid&&r.pid===pid&&r.state==='open').forEach(r=>{if(left<=0)return;const e=T.edit('r',r.id);if(left>=r.qty){e.state='used';left-=r.qty}else{e.qty-=left;left=0}})}});
  if(f.status==='new'||(f.status!=='progress'&&!x.keep)){f.status='progress'}if(!f.agent)f.agent=i.tech;delete f.left;if(!old)T.log(f,'Intervention',i.tech);T.audit(old?'Intervention modifiée':'Intervention ajoutée',f.no,i.tech);return i},
 test(T,fid,ok,note,av){T.need('test');const f=T.edit('f',fid);if(!isOpen(f))fail('Cette panne est clôturée');if(!ivOf(T.D,fid).length&&!T.out().some(x=>x[0]==='i'))fail('Ajoutez d’abord une intervention');if(!ok)need(note,'Expliquez ce qui ne marche pas');
  if(ok&&T.D.i&&live(T.D.i).some(i=>i.fid===fid&&!i.end&&!T.puts.has('i'+i.id)))fail('Une intervention n’est pas terminée : indiquez sa fin');
  f.test={ok:!!ok,by:T.user.name,at:T.now,note:S(note)};delete f.validation;
  if(ok){const a=av||'ok';if(a!=='ok'&&a!=='lim')fail('Indiquez la disponibilité de la machine');if(!f.endAt){f.endAt=T.now}setF(f,a,f.endAt);f.status='progress';if(f.equipId)equipState(T,f.equipId,a,'Panne '+f.no);T.log(f,'Test réussi',note)}
  else{if(f.endAt){delete f.endAt;setF(f,'no',T.now);if(f.equipId)equipState(T,f.equipId,'no','Panne '+f.no)}f.status='progress';T.log(f,'Test échoué',note,'testko')}
  T.audit(ok?'Test réussi':'Test échoué',f.no,note);return f},
 /* Relais entre deux postes : l'agent note sa période de travail, le BT reste ouvert pour le poste suivant. */
 relay(T,fid,x){const f=T.get('f',fid),me=T.user,w=can(me,'work');if(!f||f._del||!isOpen(f))fail('Ce BT est clôturé ou annulé');if(!w&&!mayClose(me,f))fail('Votre rôle ne permet pas cette opération');const report=said(x);if(!+x.start)fail('Indiquez le début de l’intervention');if(teams(T.D).indexOf(x.team)<0)fail('Choisissez votre équipe');
  const i=work(T,f,x,period(T,f,x),ownOpen(T,ivOf(T.D,fid)));if(w){const e=T.edit('f',fid);received(T,e);if(x.stay){if(!e.agent)e.agent=me.name;delete e.left}else{e.agent='';e.left={at:T.now,by:me.name,team:x.team}}if(e.status==='new')e.status='progress';T.log(e,'Relais au poste suivant','équipe '+x.team+' : '+report)}T.audit('Relais au poste suivant',f.no,report);return i},
 /* Clôture directe, en une fois, par un autre agent que celui qui a ouvert. x : actions, report, start et end (son intervention ; la fin termine l'arrêt), avail, part (référence changée), team, sig, site s'il manque. */
 close(T,fid,x){T.need('close');const f=T.edit('f',fid),me=T.user,w=can(me,'work');if(!isOpen(f))fail('Ce BT est clôturé ou annulé');if(!mayClose(me,f))fail('Vous avez ouvert ce BT : un autre agent doit le clôturer');
  const report=S(x.summary).slice(0,2000)||said(x);if(x.avail!=='ok'&&x.avail!=='lim')fail('Indiquez l’état de la machine');if(!f.site){if(sites(T.D).indexOf(x.site)<0)fail('Choisissez le site');f.site=x.site}if(teams(T.D).indexOf(x.team)<0)fail('Choisissez votre équipe');need(x.sig,'Signez pour clôturer');const I=ivOf(T.D,fid),part=S(x.part).slice(0,200);
  if(x.start!==undefined&&!+x.start&&!I.length)fail('Indiquez le début de l’intervention');
  const P=period(T,f,x),own=ownOpen(T,I);if(!f.endAt){if(I.some(i=>i!==own&&i.start>=P.e+MIN))fail('La fin est avant une intervention déjà saisie');f.endAt=P.e;(f.availLog||[]).forEach(a=>{if(a.at>f.endAt)a.at=f.endAt})}
  I.filter(i=>!i.end&&i!==own).forEach(i=>{T.edit('i',i.id).end=Math.max(i.start,f.endAt)});
  /* Sans début saisi ni autre intervention, la ligne créée n'a pas de durée : le temps de réparation reste inconnu et n'entre pas dans le MTTR. */
  if(own||P.s||!I.length){const i=work(T,f,I.length||S(x.report)||(x.actions||[]).length?x:Object.assign({},x,{report}),P,own);if(!own)I.push(i)}
  if(w){received(T,f);if(!f.agent)f.agent=me.name}delete f.left;delete f.ask;
  setF(f,x.avail,f.endAt);f.test={ok:true,by:me.name,at:T.now,note:''};f.validation={ok:true,by:me.name,at:T.now,note:''};f.status='done';f.closedAt=T.now;
  live(T.D.r).filter(r=>r.fid===fid&&r.state==='open').forEach(r=>{T.edit('r',r.id).state='cancelled'});if(f.equipId)equipState(T,f.equipId,x.avail,'Panne '+f.no);
  const b=T.add('b',{id:uid(),fid,k:'close',at:T.now,by:me.name,byId:me.id,role:me.role,sig:x.sig,no:f.no,eq:eqName(f),plant:f.plant||'',matr:S(me.matr),team:x.team,report,part,cause:S(x.cause).slice(0,500),start:P.s,testAt:T.now,avail:x.avail,endAt:f.endAt,down:Math.round(downtime(f,T.now)),spent:I.reduce((s,i)=>s+ivMin(T.get('i',i.id)),0)});
  T.log(f,BT.close.log,'équipe '+x.team+' : '+report);T.audit(BT.close.log,f.no,report);return b},
 /* Réparation refusée : les travaux reprennent. */
 reject(T,fid,note){T.need('validate');const f=T.edit('f',fid);if(!toCheck(f))fail('Changement d’état impossible');need(note,'Indiquez le motif');f.validation={ok:false,by:T.user.name,at:T.now,note:S(note)};delete f.test;delete f.endAt;setF(f,'no',T.now);if(f.equipId)equipState(T,f.equipId,'no','Panne '+f.no);T.log(f,'Travaux repris',note,'reject');T.audit('Travaux repris',f.no,note);return f},
 /* Saisie rapide : panne + actions + minutes en un seul écran. Le BT reste ouvert jusqu'à la clôture par un autre agent. */
 finish(T,fid,x){T.need('work');if(!x.type)fail('Choisissez d’abord la panne');const n=Number(x.minutes);if(x.minutes===''||!isFinite(n)||n<0||n>5e6)fail('Indiquez les minutes d’arrêt');const f=T.edit('f',fid);if(!isOpen(f)||f.endAt)fail('Cette panne est clôturée');
  f.type=x.type;if(x.cats&&x.cats.length)f.cats=x.cats;const end=Math.min(T.now,Math.max(f.downSince,f.downSince+n*MIN)),real=Math.round(downtime(f,T.now));
  ops.intervention(T,fid,{tech:x.tech||T.user.name,start:f.downSince,end:Math.max(f.downSince,end),minutes:Math.round(n),actions:x.actions||[],action:'',diagnosis:'',cause:S(x.cause),obs:S(x.note),parts:x.parts||[],before:[],after:x.after||[]});
  if(Math.round(n)!==real)f.minOverride=Math.round(n);ops.test(T,fid,true,'',x.avail||'ok');return f},
 past(T,x){T.need('users');T.past=true;const f=ops.declare(T,{equipId:x.equipId,declarant:T.user.name,type:x.type,prio:x.prio||'B',avail:'no',downSince:x.downSince,dev:x.dev,quick:true});const n=Number(x.minutes);if(isFinite(n)&&f.downSince+n*MIN>T.now+MIN)fail('L’arrêt se termine dans le futur : vérifiez le début et les minutes');ops.finish(T,f.id,x);const e=T.puts.get('f'+f.id)[1];if(isFinite(n)){e.endAt=Math.min(T.now,e.downSince+Math.round(n)*MIN);e.availLog.forEach(a=>{if(a.at>e.endAt)a.at=e.endAt})}return e},
 undoTimer(T,fid){const f=T.get('f',fid);if(!f||!f.quick||f.status!=='new'||ivOf(T.D,fid).length)fail('Changement d’état impossible');if(f.declarantId!==T.user.id)T.need('cancel');const c=T.edit('f',fid);c.status='cancelled';c.closedAt=T.now;c.minOverride=0;T.log(c,'Chrono annulé');if(c.equipId)equipState(T,c.equipId,'ok','Panne '+c.no+' annulée');T.audit('Chrono annulé',c.no);return c},
 archive(T,fid,on){T.need('validate');const f=T.edit('f',fid);if(isOpen(f))fail('Terminez d’abord la panne');if(on)f.archivedAt=T.now;else delete f.archivedAt;T.log(f,on?'Archivage':'Retour d’archive');return f},
 /* Un BT ne se supprime jamais : on l'annule avec un motif. Seuls les exemples inventés de la version 2.0 peuvent partir. */
 delFailure(T,fid){T.need('users');const f=T.get('f',fid);if(!f)fail('Cette fiche n’existe plus');if(!f.sample||ivOf(T.D,fid).length||btOf(T.D,fid).length)fail('Un bon de travail ne se supprime pas : annulez-le avec un motif');T.add('f',{id:fid,no:f.no,_del:true});if(f.equipId&&isOpen(f))equipState(T,f.equipId,'ok','Panne '+f.no+' supprimée');T.audit('Panne supprimée',f.no,f.equipName)},
 /* Signe une fiche du BT. x = champs de la fiche, sig = signature dessinée. */
 bt(T,fid,k,x){const M=BT[k];if(!M||k==='close')fail('Fiche inconnue');T.need(M.perm);const f=T.edit('f',fid);if(!isOpen(f))fail('Ce BT est clôturé ou annulé');need(x.sig,'Signez la fiche');
  const b={id:uid(),fid,k,at:T.now,by:T.user.name,byId:T.user.id,role:T.user.role,sig:x.sig,no:f.no,eq:eqName(f),plant:f.plant||''};
  (M.f||[]).forEach(d=>{const v=x[d[0]];let w;
   if(d[2]==='m')w=(Array.isArray(v)?v:[]).filter(y=>d[4].indexOf(y)>=0);else if(d[2]==='p')w=(Array.isArray(v)?v:[]).slice(0,12);else if(d[2]==='k')w=!!v;else w=S(v).slice(0,2000);
   if(d[3]&&!(Array.isArray(w)?w.length:w))fail(d[1]+' : à remplir');if(d[2]==='c'&&w&&d[4].indexOf(w)<0)fail(d[1]+' : à remplir');if(d[2]==='d'&&w&&!isDay(w))fail(d[1]+' : date incorrecte');if(d[2]==='n'&&w!==''){w=Number(w.replace(',','.'));if(!(w>0))fail(d[1]+' : nombre incorrect')}b[d[0]]=w});
  if(k==='decl')Object.assign(b,{prio:f.prio,avail:curAvail(f),since:f.downSince,name:f.declarant,type:typeT(f.type),photos:(f.photos||[]).slice()});
  if(k==='open'){if(b.why==='Pièce manquante')need(b.part,'Indiquez la pièce manquante');if(b.why==='Assistance externe')need(b.help,'Indiquez l’assistance nécessaire');if(!f.endAt)f.status=BTST[b.why]||'progress'}
  if(k==='back'){const o=btHold(T.D,f);if(!o)fail('Ce BT n’a pas de motif de non-clôture en attente');b.oid=o.id;if(!f.endAt)f.status='progress'}
  let w=k==='open'?b.why+' : '+b.left:k==='back'?b.note:'';
  if(!b.matr)b.matr=S(T.user.matr);T.add('b',b);T.log(f,M.log,w);T.audit(M.log,f.no,w);return b},
 /* Déclaration qualité sans panne déjà ouverte : le BT est créé en même temps. */
 btQual(T,x){T.need('quality');const f=ops.declare(T,{equipId:x.equipId,declarant:T.user.name,prio:x.prio,avail:x.avail,desc:'Défaut qualité : '+S(x.defect)+(S(x.desc)?'. '+S(x.desc):''),photos:[],dev:x.dev});ops.bt(T,f.id,'qual',x);return f},
 dropSamples(T){T.need('settings');live(T.D.f).filter(f=>f.sample&&!ivOf(T.D,f.id).length).forEach(f=>ops.delFailure(T,f.id))},
 equip(T,x){T.need('equip');need(x.name,'Indiquez le nom de l’équipement');need(x.code,'Indiquez le code');if(live(T.D.e).some(e=>e.id!==x.id&&low(e.code)===low(x.code)))fail('Ce code existe déjà');{const o=qrOwner(T.D,x.code,x.id);if(o)fail('Ce code est déjà sur une étiquette de '+o.name)}
  const old=x.id&&T.get('e',x.id),was=old&&!old._del?old.code:'',e=old?T.edit('e',x.id):T.add('e',{id:uid(),avail:'ok',availLog:[],qr:[]});['code','name','shortName','cost','family','plant','workshop','line','location','ref','brand','model','serial','notes','photo'].forEach(k=>{e[k]=S(x[k])});if('site' in x){if(x.site&&x.site!==e.site&&sites(T.D).indexOf(x.site)<0)fail('Choisissez le site');e.site=S(x.site)}if('meterUnit' in x){const u=S(x.meterUnit).slice(0,20);if(u!==S(e.meterUnit)){if(live(T.D.g).some(g=>g.equipId===e.id&&g.meter))fail('Un plan préventif suit ce compteur : modifiez d’abord le plan');if(u)e.meterUnit=u;else delete e.meterUnit}}if(was&&low(was)!==low(e.code)&&!(e.qr||[]).some(q=>low(q)===low(was)))e.qr=(e.qr||[]).concat([was]);
  if(old&&(old.name!==e.name||old.shortName!==e.shortName))live(T.D.f).filter(f=>f.equipId===e.id).forEach(f=>{const c=T.edit('f',f.id);c.equipName=e.name;c.shortName=e.shortName});
  T.audit(old?'Équipement modifié':'Équipement ajouté',e.code,e.name);return e},
 delEquip(T,id){T.need('equip');const e=T.get('e',id);if(!e||e._del)fail('Cette fiche n’existe plus');if(live(T.D.f).some(f=>f.equipId===id&&isOpen(f)))fail('Une panne est encore ouverte sur cet équipement');live(T.D.g).filter(g=>g.equipId===id).forEach(g=>T.add('g',{id:g.id,name:g.name,_del:true}));T.add('e',{id,code:e.code,name:e.name,_del:true});T.audit('Équipement supprimé',e.code,e.name)},
 equipImport(T,rows,o){T.need('equip');o=o||{};if(!Array.isArray(rows)||rows.length>5000)fail('5 000 lignes au plus');const A=importCheck(T.D,rows,o),F=IMP.filter(k=>k!=='code'),s=cfg(T.D),add={plants:[],families:[]};let added=0,updated=0;
  A.forEach(x=>{if(x.st==='new'){const e=T.add('e',{id:uid(),avail:'ok',availLog:[],qr:[],code:x.code,photo:''});F.forEach(k=>{e[k]=S(x.row[k])});if(!e.family)e.family='Autre';added++}else if(x.st==='upd'){const e=T.edit('e',x.id);x.ch.forEach(k=>{e[k]=S(x.row[k])});updated++}else return;[['plant','plants'],['family','families']].forEach(p=>{const v=S(x.row[p[0]]);if(v&&(s[p[1]]||[]).indexOf(v)<0&&add[p[1]].indexOf(v)<0)add[p[1]].push(v)})});
  if(!added&&!updated)fail('Aucune machine à enregistrer');if(can(T.user,'lists')){const p={};Object.keys(add).forEach(k=>{if(add[k].length)p[k]=(s[k]||[]).concat(add[k])});if(Object.keys(p).length)ops.settings(T,p)}
  T.audit('Machines importées','',added+' ajoutées, '+updated+' complétées');return {added,updated}},
 link(T,id,code){T.need('work');code=S(code);live(T.D.e).filter(e=>(e.qr||[]).indexOf(code)>=0&&e.id!==id).forEach(e=>{const c=T.edit('e',e.id);c.qr=c.qr.filter(q=>q!==code)});const e=T.edit('e',id);if((e.qr=e.qr||[]).indexOf(code)<0)e.qr.push(code);T.audit('Code QR associé',e.code,code);return e},
 unlink(T,id,code){T.need('work');const e=T.edit('e',id);e.qr=(e.qr||[]).filter(q=>q!==code);T.audit('Code QR retiré',e.code,code);return e},
 part(T,x){T.need('part');need(x.ref,'Indiquez la référence');need(x.name,'Indiquez la désignation');if(live(T.D.p).some(p=>p.id!==x.id&&low(p.ref)===low(x.ref)))fail('Cette référence existe déjà');const min=Number(x.min||0),price=Number(String(x.price||0).replace(',','.')),blind=x.id&&T.D.p[x.id]&&T.D.p[x.id].price===undefined&&!S(x.price);if(!(min>=0)||min!==Math.floor(min))fail('Stock minimum incorrect');if(!(price>=0))fail('Prix incorrect');
  const old=x.id&&T.get('p',x.id),p=old?T.edit('p',x.id):T.add('p',{id:uid()});['pos','ref','name','store','supplier','notes','photo'].forEach(k=>{p[k]=S(x[k])});p.min=min;if(!blind)p.price=price;p.compat=x.compat||[];T.audit(old?'Pièce modifiée':'Pièce ajoutée',p.ref,p.name);return p},
 partImport(T,rows,o){T.need('part');o=o||{};if(o.stock)T.need('move');if(!Array.isArray(rows)||rows.length>5000)fail('5 000 lignes au plus');let added=0,updated=0;
  cached(T.D,()=>partCheck(T.D,rows,o)).forEach(x=>{if(x.st!=='new'&&x.st!=='upd')return;let p;if(x.st==='new'){p=T.add('p',{id:uid(),photo:'',compat:[]});PIMP.forEach(k=>{p[k]=S(x.row[k])});p.min=x.N.min||0;p.price=x.N.price||0;added++}else{p=x.ch.length?T.edit('p',x.id):T.D.p[x.id];x.ch.forEach(k=>{p[k]=k in x.N?x.N[k]:S(x.row[k])});updated++}
   if(x.cnt!==null)T.add('m',{id:uid(),pid:p.id,at:T.now,by:T.user.name,qty:x.cnt-x.have,type:'count',why:'Import'})});
  if(!added&&!updated)fail('Aucune pièce à enregistrer');T.audit('Pièces importées','',added+' ajoutées, '+updated+' complétées');return {added,updated}},
 /* analyse des causes */
 rca(T,x){T.need('rca');need(x.title,'Indiquez le titre');const e=x.equipId?T.get('e',x.equipId):null;if(!e||e._del)fail('Choisissez l’équipement');if(x.cat&&!CAUSES[x.cat])fail('Famille de cause incorrecte');
  const old=x.id&&T.get('n',x.id),was={};if(old)old.acts.forEach(a=>{was[a.id]=a});const acts=(x.acts||[]).map(a=>{need(a.t,'Une action n’a pas de texte');need(a.who,'Choisissez le responsable de l’action');if(!isDay(a.due))fail('Indiquez la date de l’action');return {id:a.id||uid(),t:S(a.t).slice(0,500),who:S(a.who),due:a.due,done:was[a.id]?was[a.id].done:null}});if(acts.length>50)fail('50 actions au plus');
  const n=old?T.edit('n',x.id):T.add('n',{id:uid(),createdAt:T.now,by:T.user.name,byId:T.user.id,fid:S(x.fid)}),whys=(x.whys||[]).map(w=>S(w&&w.t!==undefined?w.t:w)).filter(Boolean).slice(0,5).map((t,i)=>({id:'w'+(i+1),t:t.slice(0,500)}));
  Object.assign(n,{title:S(x.title).slice(0,200),equipId:e.id,equipName:e.name,shortName:e.shortName||'',plant:e.plant||'',type:S(x.type),problem:S(x.problem).slice(0,2000),whys,root:S(x.root).slice(0,2000),cat:x.cat||'',acts});delete n.closed;T.audit(old?'Analyse de cause modifiée':'Analyse de cause ouverte',n.title,e.name);return n},
 rcaAct(T,id,aid,note){const o=T.get('n',id),a0=o&&!o._del&&o.acts.find(a=>a.id===aid);if(!a0)fail('Cette fiche n’existe plus');if(!mayAct(T.user,a0))fail('Votre rôle ne permet pas cette opération');if(a0.done)fail('Cette action est déjà faite');const n=T.edit('n',id);n.acts.find(a=>a.id===aid).done={by:T.user.name,at:T.now,note:S(note).slice(0,500)};T.audit('Action corrective faite',a0.t,n.title);return n},
 rcaClose(T,id,ok,note){T.need('rca');need(note,'Indiquez ce que vous avez constaté');const n=T.edit('n',id);if(!n.root)fail('Écrivez d’abord la cause racine');if(!n.acts.length||n.acts.some(a=>!a.done))fail('Terminez d’abord toutes les actions');n.closed={ok:!!ok,by:T.user.name,at:T.now,note:S(note)};T.audit(ok?'Analyse terminée, efficace':'Analyse à reprendre',n.title,note);return n},
 delRca(T,id){T.need('rca');const n=T.get('n',id);if(!n||n._del)fail('Cette fiche n’existe plus');T.add('n',{id,title:n.title,_del:true});T.audit('Analyse de cause supprimée',n.title)},
 delPart(T,id){T.need('part');const p=T.get('p',id);if(!p||p._del)fail('Cette fiche n’existe plus');if(live(T.D.r).some(r=>r.pid===id&&r.state==='open'))fail('Cette pièce est réservée');T.add('p',{id,ref:p.ref,name:p.name,_del:true});T.audit('Pièce supprimée',p.ref,p.name)},
 move(T,pid,type,qty,why){T.need('move');const p=T.get('p',pid);if(!p||p._del)fail('Cette fiche n’existe plus');const q=Number(qty),s=stock(T.D,pid);if(qty===''||qty==null||!isFinite(q)||q!==Math.floor(q)||q<0||(type!=='count'&&q===0))fail('Quantité incorrecte');let d=type==='in'?q:type==='out'?-q:q-s.qty;if(type==='out'){need(why,'Indiquez le motif');if(q>s.qty)fail('Stock insuffisant')}T.add('m',{id:uid(),pid,at:T.now,by:T.user.name,qty:d,type,why:S(why)});T.audit({in:'Entrée en stock',out:'Sortie de stock',count:'Inventaire'}[type],p.ref,(d>0?'+':'')+d)},
 reserve(T,pid,qty,fid,wait){T.need('reserve');const p=T.get('p',pid),q=Number(qty);if(!p||p._del)fail('Choisissez la pièce');if(!(q>0)||q!==Math.floor(q))fail('Quantité incorrecte');const r=T.add('r',{id:uid(),pid,qty:q,fid:fid||'',at:T.now,by:T.user.name,state:'open'});if(fid){const f=T.edit('f',fid);if(!isOpen(f))fail('Cette panne est clôturée');T.log(f,'Demande de pièces',p.ref+' × '+q);if(wait)f.status='parts'}T.audit('Pièce réservée',p.ref,'× '+q);return r},
 release(T,rid){T.need('reserve');const r=T.edit('r',rid);r.state='cancelled';const p=T.get('p',r.pid);T.audit('Réservation annulée',p?p.ref:'','× '+r.qty)},
 suggestion(T,fid,s,ok){T.need('ai');const f=T.edit('f',fid);f.ai=(f.ai||[]).filter(a=>a.key!==s.key).concat([{id:s.key,key:s.key,kind:s.kind,text:s.text,ok:!!ok,by:T.user.name,at:T.now}]);T.audit(ok?'Suggestion retenue':'Suggestion écartée',f.no,s.text);return f},
 user(T,x,pass){T.need('users');need(x.name,'Indiquez le nom');need(x.login,'Indiquez l’identifiant');if(!ROLES[x.role])fail('Choisissez le rôle');if(!/^[a-z0-9._-]{3,30}$/.test(low(x.login)))fail('Identifiant : 3 à 30 lettres sans accent, chiffres, point ou tiret');if(live(T.D.u).some(u=>u.id!==x.id&&low(u.login)===low(x.login)))fail('Cet identifiant existe déjà');
  const old=x.id&&T.get('u',x.id);if(!old&&!pass)fail('Donnez un mot de passe provisoire');if(pass&&pwRule(pass,x.login))fail(pwRule(pass,x.login));
  if(old&&old.role==='admin'&&(x.role!=='admin'||x.active===false)&&live(T.D.u).filter(u=>u.role==='admin'&&u.active!==false&&u.id!==x.id).length===0)fail('Il faut garder au moins un administrateur');
  const u=old?T.edit('u',x.id):T.add('u',{id:uid()});u.name=S(x.name);u.login=low(x.login);u.role=x.role;if(x.matr!==undefined)u.matr=S(x.matr).slice(0,30);u.active=x.active!==false;{const r=(cfg(T.D).roles||{})[x.role];if(r&&x.role!=='admin')u.rp=clone(r);else delete u.rp}
  ['service','post','team','site','zone','line'].forEach(k=>{if(k in x)u[k]=S(x[k]).slice(0,80)});if('only' in x)u.only=!!x.only;if('skills' in x)u.skills=(x.skills||[]).map(S).filter(Boolean).slice(0,40);
  if('px' in x){const o={};RIGHTS.forEach(q=>{if(x.px&&typeof x.px[q[0]]==='boolean')o[q[0]]=x.px[q[0]]});if(Object.keys(o).length&&u.role!=='admin')u.px=o;else delete u.px}
  if(pass){u.pw=makePw(pass);u.mustChange=true}T.audit(old?'Utilisateur modifié':'Utilisateur ajouté',u.login,ROLES[u.role]);return u},
 /* Droits d'un rôle : enregistrés dans les réglages et recopiés sur chaque compte de ce rôle. */
 roleRights(T,role,map){T.need('users');if(!ROLES[role]||role==='admin')fail('Rôle incorrect');const o={};RIGHTS.forEach(q=>{if(map&&typeof map[q[0]]==='boolean')o[q[0]]=map[q[0]]});const s=T.edit('s','main');s.roles=Object.assign({},s.roles);s.roles[role]=o;live(T.D.u).filter(u=>u.role===role).forEach(u=>{T.edit('u',u.id).rp=clone(o)});T.audit('Droits du rôle modifiés',ROLES[role],RIGHTS.filter(q=>o[q[0]]===true).map(q=>q[1]).join(', '));return s},
 delUser(T,id){T.need('users');const u=T.get('u',id);if(!u||u._del)fail('Cette fiche n’existe plus');if(id===T.user.id)fail('Vous ne pouvez pas supprimer votre propre compte');T.add('u',{id,name:u.name,login:u.login,_del:true});T.audit('Utilisateur supprimé',u.login,ROLES[u.role]||'')},
 password(T,old,nw){const u=T.edit('u',T.user.id);if(old!==null&&!checkPw(old,u.pw))fail('Mot de passe actuel incorrect');const r=pwRule(nw,u.login);if(r)fail(r);if(checkPw(nw,u.pw))fail('Choisissez un mot de passe différent');u.pw=makePw(nw);u.mustChange=false;T.audit('Mot de passe changé',u.login);return u},
 settings(T,p){const lists=LISTS;Object.keys(p).forEach(k=>{if(lists.indexOf(k)<0)T.need('settings');else T.need('lists')});if(p.hours)Object.keys(p.hours).forEach(k=>{const v=p.hours[k];if('MSNJ'.indexOf(k)<0||!Array.isArray(v)||v.length!==2||!v.every(isHm)||v[0]===v[1])fail('Horaire incorrect')});if('sites' in p){const L=p.sites;if(!Array.isArray(L)||!L.length)fail('Gardez au moins un site');if(L.some(v=>typeof v!=='string'||!S(v)||v.length>80))fail('Nom de site incorrect')}
  if(p.prios)Object.keys(p.prios).forEach(k=>{const q=p.prios[k];if(!PRIO[k]||!S(q.t)||S(q.t).length>40||'robgn'.indexOf(q.c)<0)fail('Priorité incorrecte')});if(p.prioRule&&['no','lim','ok'].some(k=>!PRIO[p.prioRule[k]]))fail('Priorité incorrecte');
  const s=T.edit('s','main');Object.assign(s,clone(p));T.audit('Réglages',Object.keys(p).join(', '));return s},
 /* Modifie une valeur de liste : nom (to), désactivation (off), rattachement (up). Les machines et les comptes suivent le nouveau nom, jamais les anciens BT. */
 relist(T,k,from,x){T.need('lists');if(NAMED.indexOf(k)<0)fail('Liste inconnue');const s=T.edit('s','main'),L=clone(listAll(T.D,k)),i=L.findIndex(v=>nameOf(v)===from);if(i<0)fail('Cette valeur n’existe plus');let name=from;
  if('to' in x&&S(x.to)!==from){name=S(x.to).slice(0,80);need(name,'Écrivez d’abord le nom');if(L.some((v,j)=>j!==i&&low(nameOf(v))===low(name)))fail('Déjà dans la liste');if(L[i]&&L[i].fr)L[i].fr=name;else L[i]=name;s[k]=L;
   ['off'].forEach(q=>{if(s.off&&s.off[k])s.off[k]=s.off[k].map(v=>v===from?name:v)});const U=s.up||{};if(U[k]&&U[k][from]){U[k][name]=U[k][from];delete U[k][from]}const kid={sites:'zones',zones:'lines'}[k];if(kid&&U[kid])Object.keys(U[kid]).forEach(v=>{if(U[kid][v]===from)U[kid][v]=name});
   const ek={sites:'site',zones:'location',lines:'line',families:'family',plants:'plant'}[k];if(ek)live(T.D.e).filter(e=>S(e[ek])===from).forEach(e=>{T.edit('e',e.id)[ek]=name});const uk={sites:'site',zones:'zone',lines:'line',teams:'team',posts:'post',services:'service'}[k];if(k==='services'){const nu=v=>v===from?name:v;live(T.D.x).filter(d=>d.from===from||d.to.indexOf(from)>=0).forEach(d=>{const c=T.edit('x',d.id);c.from=nu(c.from);c.to=c.to.map(nu)});live(T.D.k).filter(d=>d.service===from||d.svc.indexOf(from)>=0).forEach(d=>{const c=T.edit('k',d.id);c.service=nu(c.service);c.svc=c.svc.map(nu);logIt(T,c,'Service renommé',from+' → '+name)})}if(k==='skills')live(T.D.u).filter(u=>(u.skills||[]).indexOf(from)>=0).forEach(u=>{const c=T.edit('u',u.id);c.skills=c.skills.map(v=>v===from?name:v)});if(uk)live(T.D.u).filter(u=>u[uk]===from).forEach(u=>{T.edit('u',u.id)[uk]=name})}
  if('de' in x&&L[i]&&typeof L[i]==='object'){L[i].de=S(x.de).slice(0,120);s[k]=L}
  if('off' in x){const o=s.off=Object.assign({},s.off),a=(o[k]||[]).filter(v=>v!==name);if(x.off){a.push(name);if((k==='sites'||k==='teams')&&L.every(v=>a.indexOf(nameOf(v))>=0))fail('Gardez au moins une valeur active')}o[k]=a}
  if('up' in x){if(!{zones:1,lines:1}[k])fail('Liste inconnue');const u=s.up=Object.assign({},s.up);u[k]=Object.assign({},u[k]);if(S(x.up))u[k][name]=S(x.up);else delete u[k][name]}
  T.audit('Liste modifiée',k+' : '+from,[name!==from&&'nouveau nom '+name,'off' in x&&(x.off?'désactivé':'réactivé'),'up' in x&&'rattaché à '+(S(x.up)||'rien')].filter(Boolean).join(', '));return s},
 resolve(T,cid,takeMine){T.need('validate');const c=T.edit('c',cid);if(takeMine){const o=T.get(c.kind,c.ref);if(o&&!o._del){const d=T.edit(c.kind,c.ref);c.fields.forEach(x=>{d[x.k]=clone(x.mine)});if(c.kind==='y'||c.kind==='k')logIt(T,d,'Conflit traité','valeur de l’appareil gardée')}}c.solved=T.now;c.by=T.user.name;T.audit('Conflit traité',c.label,takeMine?'valeur du téléphone':'valeur du serveur')},
 /* maintenance préventive */
 plan(T,x){T.need('plan');need(x.name,'Indiquez ce qu’il faut faire');const e=x.equipId?T.get('e',x.equipId):null;if(!e||e._del)fail('Choisissez l’équipement');
  const every=Number(x.every),est=Number(x.est||0);if(!(every>=1&&every<=999)||every!==Math.floor(every)||!UNITS[x.unit])fail('Périodicité incorrecte');if(!isDay(x.start))fail('Indiquez la prochaine date');if(!(est>=0&&est<=1e5))fail('Durée prévue incorrecte');
  const checks=(x.checks||[]).map(c=>{const n=v=>S(v)===''?null:Number(String(v).replace(',','.')),min=n(c.min),max=n(c.max);need(c.t,'Un contrôle n’a pas de texte');if((min!==null&&!isFinite(min))||(max!==null&&!isFinite(max)))fail('Limite incorrecte : '+S(c.t));if(min!==null&&max!==null&&min>max)fail('Le minimum dépasse le maximum : '+S(c.t));const o={id:c.id||uid(),t:S(c.t).slice(0,300)};if(S(c.unit)||min!==null||max!==null||c.num){o.num=true;o.unit=S(c.unit).slice(0,20);o.min=min;o.max=max}return o});
  if(!checks.length)fail('Ajoutez au moins un contrôle');if(checks.length>80)fail('80 contrôles au plus');
  const parts=(x.parts||[]).map(p=>{const q=+p.qty;if(!(q>0)||q!==Math.floor(q))fail('Quantité incorrecte');return {pid:p.pid,qty:q}});
  const meter=amount(x.meter);if(meter!==null&&!(meter>0&&meter<=1e9))fail('Intervalle du compteur incorrect');if(meter!==null&&!e.meterUnit)fail('Cette machine n’a pas de compteur');
  const old=x.id&&T.get('g',x.id),due=old&&!old._del?dateDue(T.D,old):'',mode=x.mode==='done'||meter!==null?'done':'fixed',g=old?T.edit('g',x.id):T.add('g',{id:uid(),createdAt:T.now,by:T.user.name,active:true,moves:[]});
  if(!old||x.start!==due||every!==old.every||x.unit!==old.unit||mode!==old.mode){if(old&&x.start!==due)g.moves=(g.moves||[]).concat([{id:uid(),at:T.now,by:T.user.name,from:due,to:x.start,why:'Plan modifié'}]);g.start=x.start;g.setAt=T.now}
  if(meter===null)['meter','mBase','mAt','mHold'].forEach(k=>{delete g[k]});else{const M=meterOf(T.D,e.id),had=old&&old.meter&&old.equipId===e.id&&planMeter(T.D,old),n=amount(x.mLast);g.meter=meter;if(!old||!old.meter||old.equipId!==e.id){g.mBase=null;g.mAt=T.now;delete g.mHold}
   if(n!==null){if(!M.last)fail('Relevez d’abord le compteur de cette machine');if(!(n>=0&&n<=M.last.v))fail('Le dernier entretien ne peut pas dépasser le compteur : '+M.last.v);const b=M.tot-(M.last.v-n);if(!had||had.base!==b){g.mBase=b;g.mAt=T.now}}}
  Object.assign(g,{name:S(x.name).slice(0,200),equipId:e.id,every,unit:x.unit,mode,est,tech:S(x.tech),stop:!!x.stop,notes:S(x.notes).slice(0,2000),checks,parts});T.audit(old?'Plan préventif modifié':'Plan préventif ajouté',g.name,e.name);return g},
 planCopy(T,id,ids){T.need('plan');const g=T.get('g',id);if(!g||g._del)fail('Cette fiche n’existe plus');const due=dateDue(T.D,g),unit=(T.get('e',g.equipId)||{}).meterUnit;ids.forEach(eid=>{const e=T.get('e',eid);if(!e||e._del||eid===g.equipId)return;if(g.meter&&e.meterUnit!==unit)fail('Pas de compteur en '+unit+' : '+e.name+(e.shortName?', '+e.shortName:''));const c=clone(g);delete c.mHold;if(g.meter){c.mBase=null;c.mAt=T.now}Object.assign(c,{id:uid(),equipId:eid,start:due,setAt:T.now,createdAt:T.now,by:T.user.name,active:true,moves:[]});T.add('g',c)});T.audit('Plan préventif copié',g.name,'× '+ids.length);return ids.length},
 planOn(T,id,on){T.need('plan');const g=T.edit('g',id);g.active=!!on;T.audit(on?'Plan préventif repris':'Plan préventif suspendu',g.name);return g},
 planMove(T,id,day,why){T.need('plan');if(!isDay(day))fail('Indiquez la prochaine date');need(why,'Indiquez le motif');const g=T.edit('g',id),due=planDue(T.D,g);if(day===due)fail('C’est déjà la date prévue');g.moves=(g.moves||[]).concat([{id:uid(),at:T.now,by:T.user.name,from:due,to:day,why:S(why)}]);g.start=day;g.setAt=T.now;if(g.meter)g.mHold=T.now;T.audit('Préventif reporté',g.name,due+' → '+day+' : '+S(why));return g},
 delPlan(T,id){T.need('plan');const g=T.get('g',id);if(!g||g._del)fail('Cette fiche n’existe plus');T.add('g',{id,name:g.name,_del:true});T.audit('Plan préventif supprimé',g.name)},
 planRun(T,id,x){T.need(x.skip?'plan':'work');const g=T.get('g',id),e=g&&T.get('e',g.equipId);if(!g||g._del||!e||e._del)fail('Cette fiche n’existe plus');if(g.active===false)fail('Ce plan est suspendu');let due=planDue(T.D,g);if(x.due&&x.due!==dateDue(T.D,g))fail('Ce préventif a déjà été fait ou reporté');if(g.meter){const d=dayOf(x.skip?T.now:x.end||T.now);if(d<due)due=d} /* limite du compteur pas encore constatée : fait à temps ce jour-là */
 
  const t={id:x.id||uid(),gid:g.id,name:g.name,equipId:e.id,equipName:e.name,shortName:e.shortName||'',plant:e.plant||'',due,at:T.now,by:T.user.name,byId:T.user.id};
  if(x.skip){need(x.obs,'Indiquez le motif');Object.assign(t,{skip:true,obs:S(x.obs),day:dayOf(T.now),missed:0,nok:0,tech:''})}
  else{need(x.tech,'Choisissez le technicien');if(!x.start)fail('Indiquez le début');if(!x.end)fail('Indiquez la fin');if(x.start>T.now+MIN||x.end>T.now+MIN)fail('Cette heure n’est pas encore passée');if(x.end<x.start)fail('La fin est avant le début');
   if(g.stop&&!x.locked)fail('Confirmez d’abord que la machine est arrêtée et consignée');
   const R=x.res||{},res=g.checks.map(c=>{const r=R[c.id]||{},o={t:c.t};if(r.r==='na')return Object.assign(o,{r:'na'});if(c.num){const v=S(r.v)===''?NaN:Number(String(r.v).replace(',','.'));if(!isFinite(v))fail('Mesure manquante : '+c.t);Object.assign(o,{v,unit:c.unit||'',min:c.min,max:c.max,r:(c.min!=null&&v<c.min)||(c.max!=null&&v>c.max)?'nok':'ok'})}else{if(r.r!=='ok'&&r.r!=='nok')fail('Contrôle sans réponse : '+c.t);o.r=r.r}return o});
   const nok=res.filter(r=>r.r==='nok').length;if(nok)need(x.obs,'Décrivez le défaut trouvé');
   Object.assign(t,{tech:S(x.tech),start:x.start,end:x.end,day:dayOf(x.end),est:g.est||0,locked:!!x.locked,res,nok,obs:S(x.obs),photos:x.photos||[],signature:x.signature||'',rate:+cfg(T.D).laborRate||0});
   if(S(x.minutes)!==''){const n=Number(x.minutes);if(!isFinite(n)||n<0||n>1e5)fail('Temps passé incorrect');t.minutes=Math.round(n)}
   if(S(x.meter)!==''){t.meter=ops.meter(T,e.id,x.meter,{at:x.end}).v;t.meterUnit=e.meterUnit}
   t.missed=0;if(g.mode!=='done'&&due<t.day){let d=nextFixed(g,due);while(d<=t.day&&t.missed<999){t.missed++;d=nextFixed(g,d)}}
   const want={};(x.parts||[]).forEach(p=>{const q=+p.qty;if(!(q>=0)||q!==Math.floor(q))fail('Quantité incorrecte');if(q)want[p.pid]=(want[p.pid]||0)+q});
   t.parts=Object.keys(want).map(pid=>{const p=T.get('p',pid);if(!p||p._del)fail('Cette pièce n’existe plus');T.add('m',{id:uid(),pid,at:T.now,by:T.user.name,qty:-want[pid],type:'use',why:'Préventif : '+g.name,tid:t.id});return {pid,ref:p.ref,name:p.name,qty:want[pid],price:+p.price||0}})}
  T.add('t',t);T.audit(t.skip?'Préventif non fait, passé':'Préventif réalisé',g.name,e.name+(t.nok?' · '+t.nok+' défaut'+(t.nok>1?'s':''):''));return t},
 meter(T,eid,val,o){o=o||{};if(!['work','create','equip'].some(p=>can(T.user,p)))T.need('work');const e=T.get('e',eid);if(!e||e._del)fail('Cette fiche n’existe plus');if(!e.meterUnit)fail('Cette machine n’a pas de compteur');
  const v=amount(val),at=o.at||T.now;if(v===null||!(v>=0&&v<=1e10))fail('Relevé incorrect');if(at>T.now+MIN)fail('Cette heure n’est pas encore passée');const L=meterOf(T.D,eid).L,prev=L.filter(x=>x.at<=at).pop(),next=L.find(x=>x.at>at);
  if(prev&&!o.reset){if(v<prev.v)fail('Plus petit que le relevé précédent : '+prev.v+'. Si le compteur a été remplacé, cochez la case');if(e.meterUnit==='h'&&v-prev.v>(at-prev.at)/36e5*1.02+1)fail('Plus d’heures que le temps écoulé depuis le relevé de '+prev.v+'. Vérifiez le nombre')}
  if(next&&!next.reset&&v>next.v)fail('Plus grand que le relevé suivant : '+next.v);const h=T.add('h',{id:uid(),equipId:eid,v,at,by:T.user.name,byId:T.user.id});if(o.reset&&prev){h.reset=true;T.audit('Compteur remplacé',e.name,prev.v+' → '+v+' '+e.meterUnit)}return h},
 delMeter(T,id){const h=T.get('h',id);if(!h||h._del)fail('Cette fiche n’existe plus');if(h.byId!==T.user.id)T.need('equip');T.add('h',{id,equipId:h.equipId,_del:true});T.audit('Relevé supprimé',(T.get('e',h.equipId)||{}).name,String(h.v))},
 runHandled(T,id,note){T.need('plan');need(note,'Indiquez la suite donnée');const t=T.edit('t',id);t.handled={by:T.user.name,at:T.now,note:S(note)};T.audit('Défaut traité',t.name,note);return t},
 delRun(T,id){if(T.user.role!=='admin')fail('Votre rôle ne permet pas cette opération');const t=T.get('t',id);if(!t||t._del)fail('Cette fiche n’existe plus');(t.parts||[]).forEach(p=>T.add('m',{id:uid(),pid:p.pid,at:T.now,by:T.user.name,qty:p.qty,type:'back',why:'Préventif supprimé : '+t.name,tid:id}));T.add('t',{id,gid:t.gid,name:t.name,_del:true});T.audit('Préventif réalisé supprimé',t.name,t.equipName)},
 auditOnly(T,what,target,detail){T.audit(what,target,detail)}
};
/* 2.15 : production, disponibilité, demandes d'aide, passation */
Object.assign(ops,{
 prod(T,x){T.need('prod');const u=T.user,old=x.id&&T.get('q',x.id),unit=x.unit||'pièces';if(x.id&&(!old||old._del))fail('Cette fiche n’existe plus');if(old&&old.byId!==u.id&&u.role!=='admin')fail('Seule la personne qui a déclaré, ou l’administrateur, peut corriger');if(old&&old.off)fail('Cette déclaration est annulée');
  if(!isDay(x.day))fail('Indiquez le jour');if(x.day>dayOf(T.now))fail('Ce jour n’est pas encore arrivé');need(x.team,'Choisissez l’équipe');if(PUNITS.indexOf(unit)<0)fail('Unité incorrecte');const e=x.equipId?T.get('e',x.equipId):null;if(x.equipId&&(!e||e._del))fail('Cette machine n’existe plus');if(!S(x.line)&&!e)fail('Choisissez la ligne ou la machine');
  const v={day:x.day,team:S(x.team).slice(0,80),site:S(x.site).slice(0,80),zone:S(x.zone).slice(0,80),line:S(x.line).slice(0,80),post:S(x.post).slice(0,80),equipId:e?e.id:'',equipName:e?e.name:'',article:S(x.article).slice(0,80),of:S(x.of).slice(0,80),unit,plan:qty(x.plan,unit,'Prévu'),good:qty(x.good,unit,'Bonnes'),scrap:qty(x.scrap,unit,'Rebut'),rework:qty(x.rework,unit,'Retouches'),cause:S(x.cause).slice(0,200),note:S(x.note).slice(0,1000)};
  if(v.good===null)fail('Indiquez la quantité bonne');if(v.plan===0)fail('Prévu : laissez vide si l’objectif n’est pas connu');
  const twin=live(T.D.q).find(q=>!q.off&&q.id!==x.id&&['day','team','site','line','equipId','post','article','of','unit'].every(k=>S(q[k])===S(v[k])));if(twin)fail('Déjà déclaré par '+twin.by+' pour ce jour, cette équipe et cette ligne : corrigez cette déclaration');
  if(!old){const q=T.add('q',Object.assign({id:uid(),src:'manual',by:u.name,byId:u.id,at:T.now,log:[]},v));T.audit('Production déclarée',v.day,[v.line||v.equipName,'équipe '+v.team,v.good+' '+unit].join(', '));return q}
  const L={plan:'Prévu',good:'Bonnes',scrap:'Rebut',rework:'Retouches',day:'Jour',team:'Équipe',site:'Site',zone:'Zone',line:'Ligne',post:'Poste',equipName:'Machine',article:'Article',of:'Ordre',unit:'Unité',cause:'Cause',note:'Remarque'},sh=z=>z===null||z===''||z===undefined?'vide':z,ch=Object.keys(L).filter(k=>!same(old[k],v[k])).map(k=>L[k]+' : '+sh(old[k])+' → '+sh(v[k]));if(!ch.length)return old;
  const q=T.edit('q',x.id);Object.assign(q,v);q.log=(q.log||[]).concat([{id:uid(),at:T.now,by:u.name,what:'Correction',note:ch.join(', ')}]);T.audit('Production corrigée',v.day,ch.join(', '));return q},
 skills(T,id,L){T.need('users');const u=T.get('u',id);if(!u||u._del)fail('Cette fiche n’existe plus');if(!Array.isArray(L))fail('Compétences incorrectes');const c=T.edit('u',id);c.skills=L.map(S).filter((v,i,a)=>v&&v.length<=80&&a.indexOf(v)===i).slice(0,40);T.audit('Compétences modifiées',c.login,c.skills.join(', '));return c},
 prodOff(T,id,why){T.need('prod');need(why,'Indiquez le motif');const o=T.get('q',id);if(!o||o._del)fail('Cette fiche n’existe plus');if(o.byId!==T.user.id&&T.user.role!=='admin')fail('Seule la personne qui a déclaré, ou l’administrateur, peut annuler');if(o.off)fail('Cette déclaration est annulée');const q=T.edit('q',id);q.off=true;q.log=(q.log||[]).concat([{id:uid(),at:T.now,by:T.user.name,what:'Annulation',note:S(why).slice(0,300)}]);T.audit('Production annulée',q.day,S(why));return q},
 dispo(T,x){T.need('aide');const id=x.userId||T.user.id;if(id!==T.user.id&&T.user.role!=='admin')fail('Votre rôle ne permet pas cette opération');if(!DISPO[x.state])fail('Choisissez votre disponibilité');if(!T.get('u',id)||T.get('u',id)._del)fail('Cette fiche n’existe plus');const v={id,state:x.state,note:S(x.note).slice(0,200),at:T.now,by:T.user.name};T.puts.set('v'+id,['v',v]);return v},
 help(T,x){T.need('aide');const u=T.user;if(!HELP[x.k])fail('Choisissez ce dont vous avez besoin');if((x.k==='autre'||x.k==='risque')&&!S(x.text))fail('Décrivez en quelques mots');const f=x.fid?T.get('f',x.fid):null;if(x.fid&&(!f||f._del))fail('Cette fiche n’existe plus');if(live(T.D.d).some(d=>d.byId===u.id&&d.st!=='done'&&d.k===x.k&&S(d.fid)===S(x.fid)&&S(d.text)===S(x.text)))fail('Cette demande est déjà envoyée');
  return T.add('d',{id:uid(),k:x.k,text:S(x.text).slice(0,1000),fid:f?f.id:'',no:f?f.no:'',eq:f?eqName(f):'',site:f?f.site||'':u.site||'',line:f?f.line||'':u.line||'',at:T.now,by:u.name,byId:u.id,st:'open',helper:'',helperId:'',log:[]})},
 helpSet(T,id,x){const o=T.get('d',id),u=T.user;if(!o||o._del)fail('Cette fiche n’existe plus');if(o.st==='done')fail('Cette demande est déjà terminée');const adm=u.role==='admin',mine=o.byId===u.id;if(!adm&&o.helperId!==u.id&&!(mine&&x.st==='done'))fail('Votre rôle ne permet pas cette opération');if(!HELPST[x.st])fail('État incorrect');
  const d=T.edit('d',id);if(x.helperId!==undefined&&adm){const h=x.helperId?T.get('u',x.helperId):null;if(x.helperId&&(!h||h._del))fail('Cette fiche n’existe plus');if(h&&h.id===d.byId)fail('Choisissez un autre collègue');d.helperId=h?h.id:'';d.helper=h?h.name:''}d.st=x.st;d.log=(d.log||[]).concat([{id:uid(),at:T.now,by:u.name,what:HELPST[x.st],note:S([d.helper&&x.helperId?'Confiée à '+d.helper:'',S(x.note)].filter(Boolean).join('. ')).slice(0,500)}]);return d},
 pass(T,x){T.need('relais');const u=T.user,day=x.day||dayOf(T.now);if(!isDay(day)||day>dayOf(T.now))fail('Indiquez le jour');need(x.team,'Choisissez l’équipe qui part');need(x.to,'Choisissez l’équipe qui arrive');if(x.team===x.to)fail('L’équipe qui arrive doit être différente');const t=k=>S(x[k]).slice(0,2000);
  const o=T.add('o',{id:uid(),day,team:S(x.team),to:S(x.to),site:S(x.site),at:T.now,by:u.name,byId:u.id,safe:t('safe'),todo:t('todo'),tests:t('tests'),info:t('info'),snap:snapshot(T.D,{user:u,day,team:S(x.team),site:S(x.site)},T.now)});T.audit('Passation enregistrée',day,o.team+' → '+o.to);return o},
 passRecv(T,id,note){T.need('relais');const o=T.get('o',id);if(!o||o._del)fail('Cette fiche n’existe plus');if(o.recv)fail('Déjà reçue par '+o.recv.by);if(o.byId===T.user.id)fail('Un autre agent doit recevoir cette passation');const c=T.edit('o',id);c.recv={by:T.user.name,byId:T.user.id,at:T.now,note:S(note).slice(0,1000)};T.audit('Passation reçue',c.day,c.team+' → '+c.to);return c}});
function run(D,user,name,args,now){const T=ctx(D,user,now);const r=ops[name].apply(null,[T].concat(args||[]));return {puts:T.out(),result:r}}

/* ---- reprise de Pannes 1.x ---- */
function cleanV1(o){if(!o||typeof o!=='object'||!Array.isArray(o.log))throw new Err('format');const str=x=>typeof x==='string'?x.slice(0,500):'';const pair=a=>(Array.isArray(a)?a:[]).filter(x=>x&&typeof x.fr==='string'&&x.fr).map(x=>({fr:str(x.fr),de:str(x.de)}));const arr=(a,f)=>(Array.isArray(a)?a:[]).filter(f);
 return {log:o.log.filter(e=>e&&isFinite(e.start)&&isFinite(e.min)&&typeof e.machine==='string').map(e=>({id:str(e.id)||uid(),machine:str(e.machine),start:+e.start,min:Math.max(0,Math.round(+e.min)),fault:pair([e.fault])[0]||null,actions:pair(e.actions),note:str(e.note)})),machines:arr(o.machines,x=>typeof x==='string'&&x).map(str),faults:pair(o.faults),actions:pair(o.actions),active:arr(o.active,a=>a&&typeof a.machine==='string'&&isFinite(a.start)).map(a=>({id:str(a.id)||uid(),machine:str(a.machine),start:+a.start})),codes:arr(o.codes,c=>c&&typeof c.code==='string'&&c.code&&typeof c.machine==='string').map(c=>({code:str(c.code),machine:str(c.machine)}))}}
function importV1(D,raw,now){const o=cleanV1(raw),puts=[],E=live(D.e),byName={};let no=Math.max(numOf(nextNo(D)),1);const s=clone(cfg(D));
 const names=[];o.machines.concat(o.log.map(e=>e.machine),o.active.map(a=>a.machine)).forEach(n=>{if(names.indexOf(n)<0)names.push(n)});
 names.forEach(n=>{let e=E.find(x=>low(x.name)===low(n)||low(x.shortName)===low(n));if(e)e=clone(e);else e={id:'v1-'+sha256(low(n)).slice(0,12),code:'V1-'+sha256(low(n)).slice(0,5).toUpperCase(),name:n,shortName:'',cost:'',family:'Autre',plant:'',workshop:'',line:'',location:'',ref:'',brand:'',model:'',serial:'',notes:'',photo:'',qr:[],avail:'ok',availLog:[]};
  o.codes.filter(c=>c.machine===n).forEach(c=>{if((e.qr=e.qr||[]).indexOf(c.code)<0&&!E.some(x=>(x.qr||[]).indexOf(c.code)>=0))e.qr.push(c.code)});const a=o.active.find(x=>x.machine===n);if(a&&!(D.f['v1-'+a.id])){e.avail='no';e.availLog=(e.availLog||[]).concat([{id:'v1a-'+a.id,at:a.start,by:'Pannes 1.x',state:'no',why:'Chrono en cours'}])}byName[n]=e;puts.push(['e',e])});
 const add=(e,x)=>{const id='v1-'+x.id;if(D.f[id])return 0;const eq=byName[x.machine],done=x.min!==undefined;puts.push(['f',{id,no:String(no++),v1:true,quick:true,createdAt:x.start,downSince:x.start,endAt:done?x.start+x.min*MIN:undefined,closedAt:done?x.start+x.min*MIN:undefined,minOverride:done?x.min:undefined,declarant:'Pannes 1.x',equipId:eq.id,equipName:eq.name,shortName:eq.shortName||'',cost:eq.cost||'',plant:eq.plant||'',type:x.fault||null,cats:['unk'],desc:'',prio:'A',availLog:[{id:'a0',at:x.start,state:'no'}].concat(done?[{id:'a1',at:x.start+x.min*MIN,state:'ok'}]:[]),status:done?'done':'new',noValidation:done,test:done?{ok:true,by:'Pannes 1.x',at:x.start+x.min*MIN,note:''}:undefined,agent:'',responsible:'',target:'',photos:[],comments:[],log:[{id:'l0',at:x.start,by:'Pannes 1.x',what:'Déclaration'}],ai:[]}]);
  if(done)puts.push(['i',{id:'v1i-'+x.id,fid:id,createdAt:x.start,tech:'Pannes 1.x',by:'Pannes 1.x',start:x.start,end:x.start+x.min*MIN,minutes:x.min,rate:0,actions:x.actions,action:'',diagnosis:'',cause:'',obs:x.note,supplier:'',extCost:0,parts:[],before:[],after:[]}]);return 1};
 let n=0,t=0;o.log.sort((a,b)=>a.start-b.start).forEach(e=>{n+=add(e,e)});o.active.forEach(a=>{t+=add(a,a)});
 ['faults','actions'].forEach(k=>o[k].forEach(x=>{if(!s[k].some(y=>low(y.fr)===low(x.fr)))s[k].push(x)}));puts.push(['s',s]);return {puts:JSON.parse(JSON.stringify(puts)),log:n,timers:t,machines:names.length}}

/* ---- 2.15 : production déclarée, équipe, demandes d'aide, passation ----
   Tout vient de ce que des personnes ont déclaré ou d'un calcul sur ces déclarations. Une donnée absente reste absente : elle n'est jamais remplacée par zéro.
   Aucun classement ni score de personne : les listes d'agents sont par ordre alphabétique. */
const PUNITS=['pièces','faisceaux','câbles','mètres','kg'];
const HELP={aide:'J’ai besoin d’aide',collegue:'Besoin d’un collègue',outil:'Outillage manquant',piece:'Pièce manquante',doc:'Documentation ou schéma',form:'Besoin de formation',charge:'Trop de travail en même temps',risque:'Situation à risque',autre:'Autre besoin'};
const HELPST={open:'En attente',taken:'Prise en charge',done:'Terminée'};
const DISPO={ok:'Disponible',pause:'En pause',form:'En formation',aide:'Aide un collègue',non:'Non disponible'};
/* Qui peut lire quoi. Les demandes d'aide et les disponibilités ne sont pas montrées aux autres agents. */
const visible=(u,k,d)=>!d||u.role==='admin'||(k==='q'?can(u,'prod'):k==='o'?can(u,'relais'):k==='v'?d.id===u.id:k==='w'?d.userId===u.id:k==='d'?d.byId===u.id||d.helperId===u.id:k==='y'?seesNc(u,d):k==='z'?can(u,'nc')||can(u,'ncd'):k==='j'?can(u,'nc')||can(u,'ncd'):k==='k'?d._del||seesDoc(u,d):k==='x'?seesTalk(u,d):true);
const okQty=v=>v===null||(typeof v==='number'&&isFinite(v)&&v>=0&&v<=1e8);
const okProd=d=>isDay(d.day)&&!!S(d.team)&&(!!S(d.line)||!!d.equipId)&&PUNITS.indexOf(d.unit)>=0&&typeof d.good==='number'&&['good','plan','scrap','rework'].every(k=>okQty(d[k]))&&(d.plan===null||d.plan>0);
const qty=(v,unit,l)=>{if(v===''||v==null)return null;const n=Number(S(v).replace(/[\s\u00a0\u202f]/g,'').replace(',','.'));if(!okQty(n)||n===null||(unit!=='mètres'&&unit!=='kg'&&n!==Math.floor(n)))fail(l+' : quantité incorrecte');return n};
const inQ=(x,q)=>['site','zone','line','team','equipId'].every(k=>!q[k]||x[k]===q[k]);
const prods=(D,q)=>{q=q||{};return live(D.q).filter(x=>(q.off||!x.off)&&(!q.from||x.day>=q.from)&&(!q.to||x.day<=q.to)&&inQ(x,q)).sort((a,b)=>a.day<b.day?1:a.day>b.day?-1:b.at-a.at)};
/* Totaux par unité. Taux de réalisation = bonnes ÷ prévues, seulement sur les déclarations qui ont un objectif. Taux de rebut = rebut ÷ (bonnes + rebut), seulement où le rebut est indiqué. */
function prodSum(L){const m={};L.forEach(x=>{const o=m[x.unit]||(m[x.unit]={unit:x.unit,n:0,good:0,plan:0,goodP:0,nPlan:0,scrap:0,goodS:0,nScrap:0,rework:0,nRework:0});o.n++;o.good+=x.good;if(x.plan!==null){o.nPlan++;o.plan+=x.plan;o.goodP+=x.good}if(x.scrap!==null){o.nScrap++;o.scrap+=x.scrap;o.goodS+=x.good}if(x.rework!==null){o.nRework++;o.rework+=x.rework}});
 return PUNITS.filter(u=>m[u]).map(u=>{const o=m[u];o.rate=o.nPlan&&o.plan>0?o.goodP/o.plan:null;o.scrapRate=o.nScrap&&o.goodS+o.scrap>0?o.scrap/(o.goodS+o.scrap):null;return o})}
const prodBy=(L,key)=>{const m={};L.forEach(x=>{const k=S(key(x));(m[k]=m[k]||[]).push(x)});return Object.keys(m).sort((a,b)=>a.localeCompare(b,'fr',{numeric:true})).map(k=>({k,n:m[k].length,sum:prodSum(m[k])}))};
/* Arrêts déclarés sur les BT, coupés aux limites de la période (jours). */
function stops(D,q,now){now=now||Date.now();const t=(d,n)=>{const a=d.split('-').map(Number);return new Date(a[0],a[1]-1,a[2]+n).getTime()},a=q.a||t(q.from,0),b=Math.min(q.b||t(q.to,1),now);
 const L=live(D.f).filter(f=>!f.sample&&f.status!=='cancelled'&&f.downSince<b&&(!q.site||f.site===q.site)&&(!q.zone||f.zone===q.zone)&&(!q.line||f.line===q.line)&&(!q.equipId||f.equipId===q.equipId)).map(f=>({f,min:downtime(f,now,a,b)})).filter(x=>x.min>0).sort((x,y)=>y.min-x.min);return {list:L,min:L.reduce((s,x)=>s+x.min,0)}}
/* Disponibilité déclarée par la personne. Après 12 heures elle est ancienne : on ne s'en sert plus. */
const dispoOf=(D,uid,now)=>{const v=(D.v||{})[uid];return v&&!v._del?{state:v.state,note:v.note||'',at:v.at,old:(now||Date.now())-v.at>12*36e5}:null};
const working=u=>u.active!==false&&OLD_ROLES.indexOf(u.role)<0;
function crew(D,now){const F=live(D.f).filter(f=>isOpen(f)&&!f.sample),I=live(D.i).filter(i=>!i.end&&D.f[i.fid]&&!D.f[i.fid]._del&&isOpen(D.f[i.fid])),H=live(D.d).filter(d=>d.st!=='done');
 return live(D.u).filter(working).sort((a,b)=>a.name.localeCompare(b.name,'fr')).map(u=>({u,dispo:dispoOf(D,u.id,now),plan:planNow(D,u.id,now),open:F.filter(f=>f.agent===u.name),run:F.filter(f=>I.some(i=>i.fid===f.id&&i.tech===u.name)),help:H.filter(d=>d.byId===u.id)}))}
const words=s=>norm(s).split(/[^a-z0-9]+/).filter(w=>w.length>3);
/* Proposition d'affectation : des raisons lisibles, jamais une note. Le chef décide. */
function propose(D,f,now){const e=D.e[f.equipId]||{},want=words([e.family,e.name,f.type&&f.type.fr,(f.cats||[]).map(c=>c==='unk'?'':CATS[c]).join(' ')].join(' ')),out=[],no=[];
 crew(D,now).filter(c=>can(c.u,'work')).forEach(c=>{const u=c.u,d=c.dispo&&!c.dispo.old?c.dispo:null,why=[],care=[];let w=0;
  if(d&&(d.state==='non'||d.state==='form')){no.push({u,why:DISPO[d.state]});return}
  if(c.plan&&OFFW.indexOf(c.plan)>=0&&!(d&&d.state==='ok')){no.push({u,why:'Planning : '+low(SHIFTS[c.plan])});return}if(c.plan&&OFFW.indexOf(c.plan)<0)why.push('Prévu au poste : '+low(SHIFTS[c.plan]));
  if(d&&d.state==='ok'){why.push('Se déclare disponible');w+=3}else if(d){care.push(DISPO[d.state]);w-=2}else care.push('Disponibilité non renseignée');
  const n=c.open.filter(x=>x.id!==f.id).length;if(!n){why.push('Aucun BT en cours');w+=3}else{care.push(n+' BT en cours');w-=n}
  if(c.run.some(x=>x.id!==f.id)){care.push('Une intervention est commencée');w-=2}
  if(c.help.some(h=>h.k==='charge')){care.push('A signalé trop de travail');w-=3}
  const sk=(u.skills||[]).filter(s=>words(s).some(a=>want.some(b=>a.slice(0,6)===b.slice(0,6))));if(sk.length){why.push('Compétence : '+sk.join(', '));w+=3}
  if(f.equipId&&live(D.i).some(i=>i.tech===u.name&&i.fid!==f.id&&D.f[i.fid]&&D.f[i.fid].equipId===f.equipId)){why.push('Connaît déjà cette machine');w+=2}
  if(u.line&&u.line===f.line){why.push('Affecté à cette ligne');w+=2}else if(u.site&&f.site&&u.site===f.site){why.push('Même site');w+=1}else if(u.site&&f.site){care.push('Affecté à '+u.site);w-=1}
  if(f.declarantId===u.id)care.push('A ouvert ce BT : un autre agent devra le clôturer');
  out.push({u,why,care,w})});
 out.sort((a,b)=>b.w-a.w||a.u.name.localeCompare(b.u.name,'fr'));return {list:out.map(x=>({u:x.u,why:x.why,care:x.care})),no}}
/* État des machines d'après les déclarations. « ok » veut dire : aucun arrêt déclaré, pas que la machine produit. */
function floor(D,q){q=q||{};const E=live(D.e).filter(e=>(!q.site||siteOf(D,e)===q.site)&&(!q.zone||e.location===q.zone)&&(!q.line||e.line===q.line)),F=live(D.f).filter(f=>isOpen(f)&&!f.sample&&(!q.site||f.site===q.site)&&(!q.zone||f.zone===q.zone)&&(!q.line||f.line===q.line)&&(!q.team||f.team===q.team)),av=k=>E.filter(e=>(e.avail||'ok')===k);
 return {all:E.length,ok:av('ok'),lim:av('lim'),no:av('no'),open:F,urgent:F.filter(f=>f.prio==='A'),free:F.filter(f=>!f.agent&&!f.endAt),work:F.filter(f=>f.status==='progress'&&!f.endAt),parts:F.filter(f=>f.status==='parts'),ext:F.filter(f=>f.status==='supplier'||f.status==='adjust'),check:F.filter(toCheck)}}
const byPrio=(a,b)=>a.prio<b.prio?-1:a.prio>b.prio?1:a.downSince-b.downSince;
/* Photo de la situation, prise au moment de la passation puis jamais modifiée. */
function snapshot(D,q,now){now=now||Date.now();const u=q.user,F=floor(D,{site:q.site}),S1=F.open.filter(f=>sees(u,f)).sort(byPrio),lastNote=f=>{const I=ivOf(D,f.id),i=I[I.length-1];return i?S([(i.actions||[]).map(a=>a.fr).join(', '),i.action,i.obs].filter(Boolean).join(' ; ')).slice(0,240):''},day=dayOf(now),P=plans(D).filter(x=>x.on<=day&&(!q.site||siteOf(D,x.e)===q.site));
 return {at:now,open:S1.slice(0,60).map(f=>({id:f.id,no:f.no,eq:eqName(f),line:f.line||'',prio:f.prio,st:toCheck(f)?'check':f.status,since:f.downSince,agent:f.agent||'',note:lastNote(f)})),nOpen:S1.length,
  stop:F.no.concat(F.lim).slice(0,60).map(e=>({eq:e.name,code:e.code,av:e.avail})),nStop:F.no.length,nLim:F.lim.length,
  prev:P.slice(0,20).map(x=>({t:x.g.name,eq:x.e.name,on:x.on})),nPrev:P.length,
  done:live(D.f).filter(f=>!f.sample&&f.status==='done'&&(f.closedAt||0)>now-12*36e5&&(!q.site||f.site===q.site)&&sees(u,f)).slice(0,40).map(f=>({id:f.id,no:f.no,eq:eqName(f)})),
  prod:prodSum(prods(D,{from:q.day,to:q.day,team:q.team,site:q.site})).map(x=>({unit:x.unit,good:x.good,n:x.n,plan:x.nPlan?x.plan:null,nPlan:x.nPlan,rate:x.rate,scrap:x.nScrap?x.scrap:null}))}}
/* Briefing : ce que l'application sait au début de la journée. */
function briefing(D,now,q){now=now||Date.now();q=q||{};const day=dayOf(now),yes=addDays(day,-1,'day'),F=floor(D,q),P=plans(D).filter(x=>x.on<=day&&(!q.site||siteOf(D,x.e)===q.site)),m=cfg(D).brief,w=a=>Object.assign({},q,{from:a,to:a});
 return {day,yes,msg:m&&m.day===day&&S(m.text)?m:null,floor:F,late:P.filter(x=>x.due<day),today:P.filter(x=>x.due>=day),help:live(D.d).filter(d=>d.st!=='done').sort((a,b)=>(b.k==='risque')-(a.k==='risque')||a.at-b.at),pass:live(D.o).sort((a,b)=>b.at-a.at)[0]||null,wait:live(D.o).filter(o=>!o.recv).length,
  prod:prodSum(prods(D,w(yes))),nProd:prods(D,w(yes)).length,stop:stops(D,w(yes),now),low:live(D.p).filter(p=>isLow(D,p)),rep:repeated(D,now,30)}}

/* ---- 2.16 : planning de l'équipe, rapports, import de la production ----
   w = une semaine d'une personne : {userId, week: lundi, days:{jour: code}}. Une absence n'a pas de motif : ce n'est pas l'affaire de l'application. */
const SHIFTS={M:'Matin',S:'Après-midi',N:'Nuit',J:'Journée',R:'Repos',C:'Congé',F:'Formation',X:'Absent'},OFFW='RCFX';
const isHm=v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const monday=d=>{const a=d.split('-').map(Number),n=new Date(Date.UTC(a[0],a[1]-1,a[2])).getUTCDay();return addDays(d,-((n+6)%7),'day')};
const okWeek=d=>!d._del&&typeof d.userId==='string'&&isDay(d.week)&&monday(d.week)===d.week&&d.id===d.userId+'.'+d.week&&!!d.days&&typeof d.days==='object'&&!Array.isArray(d.days)&&Object.keys(d.days).every(k=>isDay(k)&&monday(k)===d.week&&!!SHIFTS[d.days[k]]);
const shiftOf=(D,uid,day)=>{const w=(D.w||{})[uid+'.'+monday(day)];return w&&!w._del&&w.days&&w.days[day]||''};
/* Début et fin d'un poste. known = faux quand l'administrateur n'a pas donné l'horaire : on prend alors la journée entière, et l'écran le dit. */
function span(D,day,code){const a=day.split('-').map(Number),at=(n,m)=>new Date(a[0],a[1]-1,a[2]+n,0,m).getTime(),h=code&&(cfg(D).hours||{})[code];if(!h)return {from:at(0,0),to:at(1,0),known:false};const m=h.map(v=>+v.slice(0,2)*60+ +v.slice(3));return {from:at(0,m[0]),to:at(m[1]<=m[0]?1:0,m[1]),known:true}}
/* Poste prévu maintenant : une nuit commencée hier compte jusqu'à son heure de fin. */
function planNow(D,uid,now){now=now||Date.now();const day=dayOf(now),y=addDays(day,-1,'day'),c=shiftOf(D,uid,y);if(c&&OFFW.indexOf(c)<0){const s=span(D,y,c);if(s.known&&s.to>now&&dayOf(s.to)===day&&s.from<=now)return c}return shiftOf(D,uid,day)}
/* Effectif prévu un jour, par poste. Les personnes sans planning sont comptées à part, jamais supposées présentes. */
function staff(D,day,q){q=q||{};const o={n:0,none:0,by:{}};live(D.u).filter(u=>working(u)&&(!q.team||u.team===q.team)&&(!q.site||!u.site||u.site===q.site)).forEach(u=>{const c=shiftOf(D,u.id,day);o.n++;if(!c)o.none++;else o.by[c]=(o.by[c]||0)+1});return o}
const inter=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c))/MIN;
/* Interventions qui touchent la fenêtre, avec leur temps à l'intérieur de celle-ci. */
function ivIn(D,a,b,now,ok){const L=live(D.i).map(i=>{const f=D.f[i.fid];if(!f||f._del||f.sample||f.status==='cancelled'||!ok(f,i))return null;const e=typeof i.minutes==='number'&&i.minutes>=0?Math.min(i.end||Infinity,i.start+i.minutes*MIN):i.end||now;return i.start<b&&(e>a||(i.start>=a&&e<=i.start))?{i,f,min:inter(i.start,e,a,b)}:null}).filter(Boolean);return {list:L,n:L.length,min:L.reduce((s,x)=>s+x.min,0)}}
const usedParts=(D,L)=>{const m={};L.forEach(x=>(x.i.parts||[]).forEach(p=>{const o=m[p.pid]||(m[p.pid]={pid:p.pid,k:D.p[p.pid]?D.p[p.pid].ref+' · '+D.p[p.pid].name:p.ref||p.pid,n:0});o.n+=+p.qty||0}));return Object.keys(m).map(k=>m[k]).sort((a,b)=>b.n-a.n)};
/* Rapport de poste. Les arrêts sont ceux des machines : le filtre par équipe ne les coupe pas. */
function shiftReport(D,q,now){now=now||Date.now();const s=span(D,q.day,q.post),a=s.from,b=Math.min(s.to,now),ok=f=>!f.sample&&f.status!=='cancelled'&&(!q.site||f.site===q.site)&&(!q.line||f.line===q.line),F=live(D.f).filter(ok),T=t=>!q.team||t===q.team,iw=t=>t>=a&&t<s.to&&t<=now,ct=f=>{const c=btClose(D,f);return c?c.team||'':''};
 const iv=ivIn(D,a,b,now,(f,i)=>ok(f)&&T(i.team||'')),PV=live(D.t).filter(t=>!t.skip&&iw(t.end||t.at)&&(!q.site||(D.e[t.equipId]&&siteOf(D,D.e[t.equipId])===q.site))),P=prods(D,{from:q.day,to:q.day,team:q.team,site:q.site,line:q.line});
 return {day:q.day,post:q.post||'',from:a,to:s.to,known:s.known,future:a>now,running:a<=now&&s.to>now,opened:F.filter(f=>iw(f.createdAt)&&T(f.team||'')).sort(byPrio),closed:F.filter(f=>f.status==='done'&&iw(f.closedAt||0)&&T(ct(f))).sort(byPrio),
  still:F.filter(f=>f.createdAt<s.to&&f.createdAt<=now&&(isOpen(f)||(f.closedAt||0)>b)).sort(byPrio),stop:stops(D,{a,b,site:q.site,line:q.line},now),iv,parts:usedParts(D,iv.list),prev:PV,nok:PV.filter(t=>t.nok>0).length,
  prod:prodSum(P),prods:P,byLine:prodBy(P,x=>x.line||x.equipName),pass:live(D.o).filter(o=>o.day===q.day&&T(o.team)&&(!q.site||!o.site||o.site===q.site)).sort((x,y)=>x.at-y.at),staff:staff(D,q.day,q)}}
/* Rapport du mois. La comparaison n'existe que si les deux mois sont entiers et couverts par des données. */
function monthReport(D,q,now){now=now||Date.now();const mo=m=>{const a=m.split('-').map(Number);return {from:new Date(a[0],a[1]-1,1).getTime(),to:new Date(a[0],a[1],1).getTime(),d0:m+'-01',d1:addDays(addDays(m+'-01',1,'month'),-1,'day')}},A=mo(q.month),pm=addDays(q.month+'-01',-1,'month').slice(0,7),B=mo(pm),F=live(D.f).filter(f=>!f.sample&&f.status!=='cancelled'&&(!q.site||f.site===q.site)),end=Math.min(A.to,now),first=F.reduce((m,f)=>Math.min(m,f.createdAt||f.downSince),Infinity);
 const P=prods(D,{from:A.d0,to:A.d1,site:q.site}),s0=x=>stats(D,{from:x.from,to:x.to-1,site:q.site,sample:false},now),S=s0(A),full=A.to<=now,cmp=full&&first<=B.from,days={};P.forEach(x=>{days[x.day]=1});
 return {month:q.month,from:A.from,to:A.to,future:A.from>now,running:A.from<=now&&!full,first:isFinite(first)?first:0,S,prev:cmp?s0(B):null,prevMonth:pm,PV:prevStats(D,{from:A.from,to:A.to-1,site:q.site},now),closed:F.filter(f=>f.status==='done'&&f.closedAt>=A.from&&f.closedAt<A.to).length,still:F.filter(f=>f.createdAt<A.to&&f.createdAt<=now&&(isOpen(f)||(f.closedAt||0)>end)).sort(byPrio),
  prod:prodSum(P),nProd:P.length,prodDays:Object.keys(days).length,byLine:prodBy(P,x=>x.line||x.equipName),causes:Object.values(P.reduce((m,x)=>{if(x.cause){const k=norm(x.cause);(m[k]=m[k]||{k:x.cause,n:0}).n++}return m},{})).sort((a,b)=>b.n-a.n),nPass:live(D.o).filter(o=>o.day>=A.d0&&o.day<=A.d1&&(!q.site||!o.site||o.site===q.site)).length}}
/* Jour écrit dans un fichier : AAAA-MM-JJ, JJ/MM/AAAA, ou numéro de jour d'Excel. */
function dayIn(v){const s=S(v);let m=/^(20\d\d)-(\d\d?)-(\d\d?)(?:[T ].*)?$/.exec(s),d='';if(m)d=m[1]+'-'+p2(+m[2])+'-'+p2(+m[3]);else if((m=/^(\d\d?)[\/.-](\d\d?)[\/.-](\d\d|20\d\d)(?: .*)?$/.exec(s)))d=(m[3].length===2?'20':'')+m[3]+'-'+p2(+m[2])+'-'+p2(+m[1]);else if(/^\d{5}(\.\d+)?$/.test(s)&&+s>40000&&+s<80000)d=new Date(Date.UTC(1899,11,30)+Math.floor(+s)*DAY).toISOString().slice(0,10);return isDay(d)?d:''}
const UNITW={'pièces':['pieces','piece','pcs','pc','u','unite','unites'],'faisceaux':['faisceau','faisceaux'],'câbles':['cable','cables'],'mètres':['metre','metres','m'],kg:['kg','kilo','kilos','kilogramme','kilogrammes']};
const QTXT=['zone','post','article','of','cause','note'],QNUM={plan:'Prévu',good:'Bonnes',scrap:'Rebut',rework:'Retouches'},QKEY=['line','equipId','site','post','article','of'];
/* Dit ce que deviendra chaque ligne du fichier, sans rien écrire. Deux lignes qui peuvent parler de la même production ne sont jamais additionnées. */
function prodCheck(D,rows,o,user,now){o=o||{};const today=dayOf(now||Date.now()),find=L=>{const m={};L.forEach(v=>{m[norm(v)]=v});return v=>m[norm(v)]},T=find(teams(D)),St=find(sites(D)),Ln=find(list(D,'lines').map(nameOf).concat(live(D.e).map(e=>e.line).filter(Boolean))),adm=can(user,'lists'),E=live(D.e),by={},nm={};E.forEach(e=>{by[low(e.code)]=e;[e.name,eqName({equipName:e.name,shortName:e.shortName})].forEach(n=>{const k=norm(n);nm[k]=k in nm&&nm[k]!==e?null:e})});
 const idx={},put=(x,t)=>{const k=x.day+'|'+x.team+'|'+x.unit;(idx[k]=idx[k]||[]).push({x,t})};live(D.q).forEach(q=>{if(!q.off)put(q,0)});
 const eqk=(x,v,k)=>S(x[k])===S(v[k]),gap=(x,v,k)=>eqk(x,v,k)||!S(x[k])||!S(v[k]);
 /* sûr : même ligne, machine, poste, article et ordre. douteux : l'une des deux fiches est moins précise que l'autre. */
 const twin=v=>{const L=idx[v.day+'|'+v.team+'|'+v.unit]||[],sure=L.find(x=>QKEY.every(k=>k==='site'?gap(x.x,v,k):eqk(x.x,v,k)));return sure||L.find(x=>QKEY.every(k=>gap(x.x,v,k))&&((S(v.line)&&eqk(x.x,v,'line'))||(S(v.equipId)&&eqk(x.x,v,'equipId')))&&(x.maybe=true))};
 return rows.map(r=>{const bad=msg=>({row:r,code:S(r.day),st:'err',msg}),v={};if(!S(r.day))return bad('Jour manquant');v.day=dayIn(r.day);if(!v.day)return bad('Jour illisible : '+S(r.day));if(v.day>today)return bad('Ce jour n’est pas encore arrivé');
  if(!S(r.team))return bad('Équipe manquante');v.team=T(r.team)||T(S(r.team).replace(/^[ée]quipe\s+/i,''));if(!v.team)return bad('Équipe inconnue : '+S(r.team));v.site=S(r.site)?St(r.site):'';if(v.site===undefined)return bad('Site inconnu : '+S(r.site));
  let e=null,add='';if(S(r.mach)){e=by[low(S(r.mach))]||nm[norm(r.mach)];if(!e)return bad((e===null?'Plusieurs machines portent ce nom, mettez le code : ':'Machine inconnue : ')+S(r.mach))}v.equipId=e?e.id:'';v.equipName=e?e.name:'';
  if(S(r.line)){v.line=Ln(r.line);if(!v.line){if(!adm)return bad('Ligne inconnue : '+S(r.line)+'. Demandez à l’administrateur de l’ajouter');if(!o.lines)return bad('Ligne inconnue : '+S(r.line));if(S(r.line).length>80)return bad('Texte trop long');add=v.line=S(r.line)}}else v.line=e?S(e.line):'';if(!v.line&&!e)return bad('Ligne ou machine manquante');
  const u=norm(r.unit).replace(/[^a-z]/g,'');v.unit=u?PUNITS.find(k=>UNITW[k].indexOf(u)>=0):o.unit||'pièces';if(!v.unit)return bad('Unité inconnue : '+S(r.unit));for(const k of QTXT){v[k]=S(r[k]);if(v[k].length>(k==='note'?1000:k==='cause'?200:80))return bad('Texte trop long')}
  for(const k in QNUM){const n=amount(r[k]);if(n!==null&&(!okQty(n)||(v.unit!=='mètres'&&v.unit!=='kg'&&n!==Math.floor(n))))return bad(QNUM[k]+' : quantité incorrecte ('+S(r[k])+')');v[k]=n}if(v.good===null)return bad('Quantité bonne manquante');if(v.plan===0)v.plan=null;
  const t=twin(v),dup=n=>bad('Peut-être la même production que la ligne '+n+' du fichier : même jour, équipe et ligne');if(t&&t.t)return dup(t.t);if(!t){put(v,r.n||1);return {row:r,code:v.day,st:'new',v,add}}
  const q=t.x;if(t.hit)return dup(t.hit);if(t.maybe){t.maybe=false;return bad('Peut-être déjà déclaré par '+q.by+' ('+[q.good+' '+q.unit,q.article,q.post,q.equipName].filter(Boolean).join(', ')+') : vérifiez à la main')}t.hit=r.n||1;const ch=QKEY.slice(2).concat(['zone','cause','note'],Object.keys(QNUM)).filter(k=>v[k]!==''&&v[k]!==null&&!same(v[k],q[k])),txt=ch.map(k=>(QNUM[k]||{site:'Site',post:'Poste',article:'Article',of:'Ordre',zone:'Zone',cause:'Cause',note:'Remarque'}[k])+' : '+(S(q[k])||'vide')+' → '+v[k]).join(', ');
  if(!ch.length)return {row:r,code:v.day,st:'same',v};if(!o.update)return {row:r,code:v.day,st:'same',v,msg:'Différences non reprises : '+txt};if(q.byId!==user.id&&user.role!=='admin')return bad('Déjà déclaré par '+q.by+' : cette personne ou l’administrateur peut corriger');return {row:r,code:v.day,st:'upd',id:q.id,ch,v,msg:txt}})}
Object.assign(ops,{
 roster(T,L){T.need('users');if(!Array.isArray(L)||!L.length)fail('Rien à enregistrer');if(L.length>3000)fail('Trop de jours à la fois');const W={},who={};
  L.forEach(x=>{const u=T.get('u',x.userId);if(!u||u._del)fail('Cette fiche n’existe plus');if(!isDay(x.day)||(x.s&&!SHIFTS[x.s]))fail('Planning incorrect');const w=monday(x.day),id=u.id+'.'+w;if(!W[id]){const o=T.get('w',id);W[id]=o&&!o._del?clone(o):{id,userId:u.id,week:w,days:{}}}if(x.s)W[id].days[x.day]=x.s;else delete W[id].days[x.day]});
  let n=0;Object.keys(W).forEach(id=>{const o=T.D.w[id];if(o?same(o.days,W[id].days):!Object.keys(W[id].days).length)return;const d={};Object.keys(W[id].days).sort().forEach(k=>{d[k]=W[id].days[k]});if(o&&same(o.days,d))return;W[id].days=d;W[id].at=T.now;W[id].by=T.user.name;T.puts.set('w'+id,['w',W[id]]);who[W[id].userId]=1;n++});
  if(n)T.audit('Planning modifié',Object.keys(who).length>1?Object.keys(who).length+' personnes':T.D.u[Object.keys(who)[0]].name,'Semaines : '+Array.from(new Set(Object.keys(W).map(id=>W[id].week))).sort().join(', ').slice(0,200));return {n}},
 prodImport(T,rows,o){T.need('prod');o=o||{};if(!Array.isArray(rows)||rows.length>2000)fail('2 000 lignes au plus à la fois');let added=0,updated=0;const add=[];
  cached(T.D,()=>prodCheck(T.D,rows,o,T.user,T.now)).forEach(x=>{if(x.st==='new'){const v=x.v;T.add('q',{id:uid(),src:'import',by:T.user.name,byId:T.user.id,at:T.now,log:[],day:v.day,team:v.team,site:v.site,zone:v.zone,line:v.line,post:v.post,equipId:v.equipId,equipName:v.equipName,article:v.article,of:v.of,unit:v.unit,plan:v.plan,good:v.good,scrap:v.scrap,rework:v.rework,cause:v.cause,note:v.note});if(x.add&&add.indexOf(x.add)<0)add.push(x.add);added++}
   else if(x.st==='upd'){const q=T.edit('q',x.id);x.ch.forEach(k=>{q[k]=x.v[k]});q.log=(q.log||[]).concat([{id:uid(),at:T.now,by:T.user.name,what:'Correction par import',note:x.msg}]);updated++}});
  if(!added&&!updated)fail('Aucune production à enregistrer');if(add.length)ops.settings(T,{lines:clone(listAll(T.D,'lines')).concat(add)});T.audit('Production importée','',added+' ajoutées, '+updated+' corrigées');return {added,updated}}});

/* ---- 2.17 : qualité, documents, échanges entre services ----
   Qualité : une limite vient toujours d'un document de l'entreprise, jamais de l'application. Un lot bloqué n'est libéré que par une personne autorisée.
   Documents : une fiche n'est montrée à tous qu'après validation par une personne. Échanges : liés au travail, vus seulement par les services concernés. */
const DEFECTS=['Sertissage','Hauteur de sertissage','Largeur de sertissage','Force de traction','Câble','Cosse','Coupe','Dénudage','Soudure ultrasonique','Positionnement','Connecteur','Dimension','Électrique','Vision','Traçabilité','Autre'];
const LOT={susp:'Suspect',block:'Bloqué',free:'Libéré',rework:'À retoucher',scrap:'Rebuté'},NCST={open:'Ouverte',done:'Clôturée',cancel:'Annulée'};
const CHK={first:'Validation première pièce',after:'Contrôle après intervention',sample:'Échantillonnage',other:'Autre contrôle'};
const DOCT=['Procédure','Instruction','Gamme','Fiche de réglage','Fiche de sécurité','Manuel machine','Notice','Schéma électrique','Schéma pneumatique','Schéma mécanique','Documentation fabricant','Solution','Leçon apprise','Formation'],DOCST={wait:'À valider',ok:'Validé',no:'À corriger',off:'Archivé'};
const TALK={info:'Demande d’information',aide:'Demande d’assistance',reu:'Demande de réunion technique',val:'Demande de validation',msg:'Information à transmettre'};
const SERVICES=['Production','Maintenance','Méthode','Qualité','Logistique','Magasin','Industrialisation','HSE','Ressources humaines','Direction','Informatique industrielle'];
const strs=(a,n,l)=>Array.isArray(a)&&a.length<=n&&a.every(x=>typeof x==='string'&&!!x&&x.length<=(l||80)),phOk=a=>strs(a,20)&&a.every(i=>/^ph[\w-]+$/.test(i)),FID=/^dc[\w-]{4,78}$/;
const inSvc=(u,d)=>!!S(u.service)&&(low(d.from)===low(u.service)||d.to.some(s=>low(s)===low(u.service)));
const seesTalk=(u,d)=>d.byId===u.id||(can(u,'msg')&&(inSvc(u,d)||(d.men||[]).indexOf(u.id)>=0));
const seesDoc=(u,d)=>can(u,'docv')||d.byId===u.id||(d.st==='ok'&&(!d.svc.length||d.svc.some(s=>low(s)===low(u.service))));
const seesNc=(u,d)=>can(u,'nc')||can(u,'ncd')||d.byId===u.id||(d.acts||[]).some(a=>a.whoId===u.id&&!a.off);
const lotOf=d=>d.dec&&d.dec.length?d.dec[d.dec.length-1].st:'',openActs=d=>d.acts.filter(a=>!a.off&&!a.done);
/* Ce qui empêche de clôturer une non-conformité. */
const ncLeft=d=>{const o=[],l=lotOf(d);if(d.lot&&(l==='susp'||l==='block'))o.push('décider du lot '+d.lot);const n=openActs(d).length;if(n)o.push(n>1?'terminer '+n+' actions':'terminer une action');if(d.eff&&!d.eff.ok)o.push('refaire la vérification, l’action n’a pas été efficace');return o};
/* Une mesure est jugée seulement si une limite existe. */
const judge=m=>m.min===null&&m.max===null?null:(m.min===null||m.v>=m.min)&&(m.max===null||m.v<=m.max);
const okMeas=L=>Array.isArray(L)&&L.length<=30&&L.every(m=>m&&!!S(m.name)&&typeof m.v==='number'&&isFinite(m.v)&&['min','max'].every(k=>m[k]===null||(typeof m[k]==='number'&&isFinite(m[k])))&&(m.ok===judge(m))&&(m.ok===null||!!S(m.doc)));
const lims=(D,art)=>live(D.j).filter(j=>!j.off&&(!S(j.article)||low(j.article)===low(art))).sort((a,b)=>low(a.name)<low(b.name)?-1:1);
const ncs=(D,q)=>{q=q||{};return live(D.y).filter(x=>(!q.st||x.st===q.st)&&(!q.from||x.day>=q.from)&&(!q.to||x.day<=q.to)&&inQ(x,q)).sort((a,b)=>(a.st==='open'?0:1)-(b.st==='open'?0:1)||b.at-a.at)};
const ncStats=(D,q)=>{const L=ncs(D,q).filter(x=>x.st!=='cancel'),by={};L.forEach(x=>{by[x.defect]=(by[x.defect]||0)+1});return {n:L.length,open:L.filter(x=>x.st==='open').length,block:L.filter(x=>x.st==='open'&&lotOf(x)==='block').length,susp:L.filter(x=>x.st==='open'&&lotOf(x)==='susp').length,late:L.reduce((n,x)=>n+(x.st==='open'?openActs(x).filter(a=>a.due<dayOf(Date.now())).length:0),0),by:Object.keys(by).map(k=>({k,n:by[k]})).sort((a,b)=>b.n-a.n||(a.k<b.k?-1:1))}};
/* Recherche dans les fiches : tous les mots doivent s'y trouver. Le contenu des PDF n'est pas lu. */
const docText=(D,d)=>norm([d.title,d.type,d.service,d.article,d.keys,d.text].concat(d.faults||[],(d.equips||[]).map(i=>{const e=D.e[i];return e?[e.name,e.shortName,e.code,e.ref,e.brand,e.model].join(' '):''}),d.fam||'',(d.files||[]).map(f=>f.name)).join(' '));
const docFind=(D,u,q)=>{q=q||{};const W=norm(q.text).split(/[^a-z0-9]+/).filter(Boolean);return live(D.k).filter(d=>visible(u,'k',d)&&(q.st?d.st===q.st:d.st!=='off')&&(!q.type||d.type===q.type)&&(!q.service||d.service===q.service)&&(!q.equipId||(d.equips||[]).indexOf(q.equipId)>=0)).map(d=>{if(!W.length)return {d,s:0};const t=docText(D,d),ti=norm(d.title+' '+d.keys);return W.every(w=>t.indexOf(w)>=0)?{d,s:W.filter(w=>ti.indexOf(w)>=0).length}:null}).filter(Boolean).sort((a,b)=>b.s-a.s||low(a.d.title).localeCompare(low(b.d.title))).map(x=>x.d)};
const STOPW=/^(avec|dans|pour|sans|plus|mais|cette|machine|panne|probleme|defaut|autre|fait|faire)$/;
/* Fiches validées utiles pour un BT, avec la raison. Même machine, même famille, même type de panne, ou deux mots en commun. */
const docFor=(D,u,f)=>{const e=D.e[f.equipId],ty=f.type?norm(f.type.fr||f.type):'',W=norm([ty,f.desc].join(' ')).split(/[^a-z0-9]+/).filter((w,i,a)=>w.length>3&&!STOPW.test(w)&&a.indexOf(w)===i);
 return live(D.k).filter(d=>d.st==='ok'&&visible(u,'k',d)).map(d=>{const why=[];let s=0;if(f.equipId&&(d.equips||[]).indexOf(f.equipId)>=0){s+=5;why.push('même machine')}else if((d.equips||[]).length)s-=2;if(e&&d.fam&&low(d.fam)===low(e.family)){s+=3;why.push('même famille')}if(ty&&(d.faults||[]).some(x=>norm(x)===ty)){s+=4;why.push('même type de panne')}const t=docText(D,d),k=W.filter(w=>t.indexOf(w)>=0);if(k.length>1){s+=Math.min(3,k.length);why.push('mots : '+k.slice(0,3).join(', '))}return s>=3?{d,s,why:why.join(', ')}:null}).filter(Boolean).sort((a,b)=>b.s-a.s||b.d.at-a.d.at).slice(0,5)};
const talks=(D,u,st)=>live(D.x).filter(x=>visible(u,'x',x)&&(!st||x.st===st)).sort((a,b)=>lastMsg(b).at-lastMsg(a).at),lastMsg=x=>x.msgs[x.msgs.length-1];
/* À lire : le dernier message vient d'un autre et la personne n'a ni répondu ni touché « J'ai vu ». */
const talkNew=(u,x)=>x.st==='open'&&lastMsg(x).byId!==u.id&&(inSvc(u,x)||x.byId===u.id||(x.men||[]).indexOf(u.id)>=0)&&!(x.ack||[]).some(a=>a.uid===u.id&&a.at>=lastMsg(x).at);
const okDocs=d=>!!S(d.title)&&S(d.title).length<=200&&DOCT.indexOf(d.type)>=0&&!!DOCST[d.st]&&strs(d.svc,20)&&strs(d.equips,100)&&strs(d.faults,40,120)&&phOk(d.photos)&&Array.isArray(d.files)&&d.files.length<=5&&d.files.every(f=>f&&FID.test(f.id)&&!!S(f.name)&&S(f.name).length<=200)&&S(d.text).length<=8000&&(!!S(d.text)||d.files.length+d.photos.length>0);
const okTalk=d=>!!TALK[d.k]&&!!S(d.subj)&&S(d.subj).length<=160&&strs(d.to,12)&&d.to.length>0&&typeof d.from==='string'&&Array.isArray(d.msgs)&&d.msgs.length>0&&d.msgs.length<=300&&Array.isArray(d.ack)&&d.ack.length<=300&&strs(d.men,60);
const okMsg=(u,m)=>!!m&&!!m.id&&m.byId===u.id&&m.by===u.name&&typeof m.at==='number'&&S(m.text).length<=2000&&(!!S(m.text)||(m.photos||[]).length>0)&&phOk(m.photos||[])&&(!m.ans||m.ans==='oui'||m.ans==='non');
const NCF=['day','team','site','zone','line','equipId','equipName','article','lot','defect','qty','desc','photos','now','fid','no2'],NCT={day:'Jour',team:'Équipe',site:'Site',zone:'Zone',line:'Ligne',equipName:'Machine',article:'Article',lot:'Lot',defect:'Défaut',qty:'Quantité',desc:'Description',now:'Action immédiate'};
const okNc=d=>isDay(d.day)&&!!S(d.defect)&&!!S(d.desc)&&S(d.desc).length<=2000&&(d.qty===null||(okQty(d.qty)&&d.qty>0))&&phOk(d.photos)&&!!NCST[d.st]&&Array.isArray(d.dec)&&d.dec.every(x=>!!LOT[x.st])&&Array.isArray(d.acts)&&d.acts.length<=60&&d.acts.every(a=>a&&!!a.id&&!!S(a.t)&&isDay(a.due)&&(a.k==='corr'||a.k==='prev'))&&strs(d.whys,5,300);
const logIt=(T,o,what,note)=>{o.log=(o.log||[]).concat([{id:uid(),at:T.now,by:T.user.name,what,note:S(note).slice(0,1000)}])};
const ncOpen=(T,id)=>{const o=T.get('y',id);if(!o||o._del)fail('Cette fiche n’existe plus');if(o.st!=='open')fail('Cette non-conformité est '+low(NCST[o.st]));return T.edit('y',id)};
const talkOpen=(T,id)=>{T.need('msg');const o=T.get('x',id);if(!o||o._del||!visible(T.user,'x',o))fail('Cette conversation n’est pas disponible');return o};
const names2=(T,L)=>{const o=(L||[]).filter((v,i,a)=>v&&a.indexOf(v)===i);o.forEach(i=>{const u=T.get('u',i);if(!u||u._del||u.active===false)fail('Cette personne n’a plus de compte');if(!can(u,'msg'))fail(u.name+' n’a pas accès aux échanges')});return o};
Object.assign(ops,{
 nc(T,x){T.need('nc');const u=T.user,old=x.id&&T.get('y',x.id);if(x.id&&(!old||old._del))fail('Cette fiche n’existe plus');if(old&&old.st!=='open')fail('Cette non-conformité est '+low(NCST[old.st]));if(old&&old.byId!==u.id&&!can(u,'ncd'))fail('Seule la personne qui a déclaré, ou la personne qui décide des lots, peut corriger');
  if(!isDay(x.day))fail('Indiquez le jour');if(x.day>dayOf(T.now))fail('Ce jour n’est pas encore arrivé');need(x.defect,'Choisissez le défaut');need(x.desc,'Décrivez le défaut');const e=x.equipId?T.get('e',x.equipId):null;if(x.equipId&&(!e||e._del))fail('Cette machine n’existe plus');if(!S(x.line)&&!e&&!S(x.article))fail('Indiquez la ligne, la machine ou l’article');
  const t=(k,n)=>S(x[k]).slice(0,n||80),f=x.fid?T.get('f',x.fid):null,q=qty(x.qty,'pièces','Quantité concernée');if(q===0)fail('Quantité concernée : laissez vide si elle n’est pas connue');const v={day:x.day,team:t('team'),site:t('site'),zone:t('zone'),line:t('line'),equipId:e?e.id:'',equipName:e?e.name:'',article:t('article'),lot:t('lot'),defect:t('defect'),qty:q,desc:t('desc',2000),photos:(x.photos||[]).slice(0,20),now:t('now',500),fid:f?f.id:'',no2:f?f.no:''};
  if(!old){if(x.block&&!v.lot)fail('Indiquez le lot à bloquer');const id=uid(),n=T.add('y',Object.assign({id,no:'NC-'+v.day.slice(2).replace(/-/g,'')+'-'+id.slice(-3).toUpperCase(),by:u.name,byId:u.id,at:T.now,st:'open',zid:S(x.zid),dec:v.lot?[{id:uid(),at:T.now,by:u.name,byId:u.id,st:x.block?'block':'susp',note:''}]:[],whys:[],cause:'',fam:'',acts:[],eff:null,log:[]},v));logIt(T,n,'Déclaration',v.lot?'Lot '+v.lot+' : '+low(LOT[lotOf(n)]):'');T.audit('Non-conformité déclarée',n.no,v.defect);return n}
  if(old.lot&&v.lot!==old.lot&&['susp','block'].indexOf(lotOf(old))>=0&&!can(u,'ncd'))fail('Le lot '+old.lot+' est '+low(LOT[lotOf(old)])+' : une personne autorisée doit d’abord décider');
  const ch=Object.keys(NCT).filter(k=>!same(old[k],v[k])).map(k=>NCT[k]+' : '+(S(old[k])||'vide')+' → '+(S(v[k])||'vide'));if(!ch.length&&same(old.photos,v.photos))return old;const n=T.edit('y',x.id);Object.assign(n,v);if(v.lot&&!n.dec.length)n.dec=[{id:uid(),at:T.now,by:u.name,byId:u.id,st:'susp',note:''}];logIt(T,n,'Correction',ch.join(', ')||'Photos');T.audit('Non-conformité corrigée',n.no,ch.join(', '));return n},
 ncDec(T,id,x){if(x.st==='block'||x.st==='susp')T.need(can(T.user,'ncd')?'ncd':'nc');else T.need('ncd');if(!LOT[x.st])fail('Décision incorrecte');const n=ncOpen(T,id);if(!n.lot)fail('Indiquez d’abord le numéro du lot');if(lotOf(n)===x.st)fail('Le lot est déjà « '+low(LOT[x.st])+' »');if(x.st==='susp')T.need('ncd');need(x.note,'Indiquez la raison de la décision');
  n.dec=n.dec.concat([{id:uid(),at:T.now,by:T.user.name,byId:T.user.id,st:x.st,note:S(x.note).slice(0,500)}]);logIt(T,n,'Lot '+n.lot+' : '+low(LOT[x.st]),x.note);T.audit('Décision sur un lot',n.no,n.lot+' : '+low(LOT[x.st])+'. '+S(x.note));return n},
 ncWhy(T,id,x){T.need(can(T.user,'ncd')?'ncd':'nc');const n=ncOpen(T,id);n.whys=(x.whys||[]).map(w=>S(w).slice(0,300)).filter(Boolean).slice(0,5);n.cause=S(x.cause).slice(0,1000);n.fam=CAUSES[x.fam]?x.fam:'';logIt(T,n,'Recherche de la cause',n.cause||'Pas encore trouvée');return n},
 ncAct(T,id,x){T.need('ncd');need(x.t,'Décrivez l’action');if(x.k!=='corr'&&x.k!=='prev')fail('Choisissez le genre d’action');const w=T.get('u',x.whoId);if(!w||w._del||w.active===false)fail('Choisissez le responsable de l’action');if(!isDay(x.due))fail('Indiquez la date de l’action');const n=ncOpen(T,id);n.acts=n.acts.concat([{id:uid(),k:x.k,t:S(x.t).slice(0,500),who:w.name,whoId:w.id,due:x.due,done:null}]);if(n.eff)n.eff=null;logIt(T,n,x.k==='corr'?'Action corrective':'Action préventive',S(x.t)+', '+w.name);return n},
 ncDone(T,id,aid,note){const n=ncOpen(T,id),i=n.acts.findIndex(a=>a.id===aid),a=n.acts[i];if(!a||a.off)fail('Cette action n’existe plus');if(a.done)fail('Cette action est déjà faite');if(a.whoId!==T.user.id)T.need('ncd');n.acts=n.acts.slice();n.acts[i]=Object.assign({},a,{done:{by:T.user.name,at:T.now,note:S(note).slice(0,500)}});if(can(T.user,'nc')||can(T.user,'ncd'))logIt(T,n,'Action faite',a.t);return n},
 ncOff(T,id,aid,why){T.need('ncd');need(why,'Indiquez le motif');const n=ncOpen(T,id),i=n.acts.findIndex(a=>a.id===aid),a=n.acts[i];if(!a||a.off||a.done)fail('Cette action ne peut plus être retirée');n.acts=n.acts.slice();n.acts[i]=Object.assign({},a,{off:true});logIt(T,n,'Action retirée',a.t+' : '+S(why));return n},
 ncEff(T,id,ok,note){T.need('ncd');need(note,'Indiquez ce qui a été vérifié');const n=ncOpen(T,id);if(openActs(n).length)fail('Terminez d’abord les actions');if(!n.acts.some(a=>a.done))fail('Aucune action à vérifier');n.eff={ok:!!ok,by:T.user.name,byId:T.user.id,at:T.now,note:S(note).slice(0,1000)};logIt(T,n,ok?'Efficacité vérifiée':'Action pas efficace',note);return n},
 ncEnd(T,id,note){T.need('ncd');need(note,'Écrivez une conclusion');const n=ncOpen(T,id),L=ncLeft(n);if(L.length)fail('Avant de clôturer : '+L.join(', '));const miss=[n.cause?'':'cause non trouvée',n.eff?'':'efficacité non vérifiée'].filter(Boolean);n.st='done';n.end={by:T.user.name,byId:T.user.id,at:T.now,note:S(note).slice(0,1000),miss};logIt(T,n,'Clôture',S(note)+(miss.length?' ('+miss.join(', ')+')':''));T.audit('Non-conformité clôturée',n.no,S(note));return n},
 ncCancel(T,id,why){need(why,'Indiquez le motif');const n=ncOpen(T,id);if(!can(T.user,'ncd')){T.need('nc');if(n.byId!==T.user.id)fail('Seule la personne qui a déclaré, ou la personne qui décide des lots, peut annuler');if(n.dec.length)fail('Un lot est concerné : une personne autorisée doit décider')}else if(['susp','block'].indexOf(lotOf(n))>=0)fail('Décidez d’abord du lot '+n.lot);n.st='cancel';logIt(T,n,'Annulation',why);T.audit('Non-conformité annulée',n.no,S(why));return n},
 ncBack(T,id,why){T.need('ncd');need(why,'Indiquez le motif');const o=T.get('y',id);if(!o||o._del)fail('Cette fiche n’existe plus');if(o.st==='open')fail('Cette non-conformité est déjà ouverte');const n=T.edit('y',id);n.st='open';logIt(T,n,'Réouverture',why);T.audit('Non-conformité rouverte',n.no,S(why));return n},
 limit(T,x){T.need('lists');const old=x.id&&T.get('j',x.id);if(x.id&&(!old||old._del))fail('Cette fiche n’existe plus');need(x.name,'Indiquez la mesure');need(x.unit,'Indiquez l’unité');const v=k=>{if(S(x[k])==='')return null;const n=amount(x[k]);if(n===null||!isFinite(n))fail('Limite incorrecte');return n},min=v('min'),max=v('max');if(min===null&&max===null)fail('Indiquez au moins une limite');if(min!==null&&max!==null&&min>max)fail('La limite basse dépasse la limite haute');need(x.doc,'Indiquez le document de l’entreprise qui donne cette limite');
  const a={article:S(x.article).slice(0,80),name:S(x.name).slice(0,80),unit:S(x.unit).slice(0,20),min,max,doc:S(x.doc).slice(0,200)};if(live(T.D.j).some(j=>j.id!==x.id&&!j.off&&low(j.article)===low(a.article)&&low(j.name)===low(a.name)))fail('Cette mesure existe déjà pour cet article');const j=old?T.edit('j',x.id):T.add('j',{id:uid(),off:false,log:[]});if(old&&!Object.keys(a).some(k=>!same(old[k],a[k])))return old;Object.assign(j,a,{at:T.now,by:T.user.name});logIt(T,j,old?'Correction':'Ajout',[min===null?'':'min '+min,max===null?'':'max '+max,a.unit,a.doc].filter(Boolean).join(', '));T.audit(old?'Limite modifiée':'Limite ajoutée',[a.article,a.name].filter(Boolean).join(' '),[min,max].map(z=>z===null?'—':z).join(' à ')+' '+a.unit+', '+a.doc);return j},
 limitOff(T,id){T.need('lists');const j=T.edit('j',id);j.off=!j.off;logIt(T,j,j.off?'Désactivée':'Réactivée','');T.audit(j.off?'Limite désactivée':'Limite réactivée',j.name,j.article);return j},
 check(T,x){T.need('nc');const u=T.user;if(!CHK[x.k])fail('Choisissez le contrôle');const e=x.equipId?T.get('e',x.equipId):null,f=x.fid?T.get('f',x.fid):null;if(!S(x.line)&&!e&&!S(x.article))fail('Indiquez la ligne, la machine ou l’article');if(x.look!=='ok'&&x.look!=='nok')fail('Contrôle visuel : conforme ou non conforme ?');
  const meas=[];(x.meas||[]).forEach(q=>{if(S(q.v)==='')return;const j=T.get('j',q.lid);if(!j||j._del||j.off)fail('Cette limite n’existe plus');const v=amount(q.v);if(v===null||!isFinite(v))fail('Mesure incorrecte : '+j.name);const m={lid:j.id,name:j.name,unit:j.unit,min:j.min,max:j.max,doc:j.doc,v};m.ok=judge(m);meas.push(m)});const res=x.look==='nok'||meas.some(m=>m.ok===false)?'nok':'ok';if(res==='nok')need(x.note,'Décrivez ce qui n’est pas conforme');const t=k=>S(x[k]).slice(0,80);
  const z=T.add('z',{id:uid(),k:x.k,day:dayOf(T.now),at:T.now,by:u.name,byId:u.id,team:t('team'),site:t('site'),line:t('line'),equipId:e?e.id:'',equipName:e?e.name:'',article:t('article'),lot:t('lot'),fid:f?f.id:'',no2:f?f.no:'',look:x.look,meas,miss:(x.meas||[]).filter(q=>S(q.v)==='').map(q=>S((T.get('j',q.lid)||{}).name)).filter(Boolean),res,note:S(x.note).slice(0,1000)});T.audit('Contrôle qualité',CHK[x.k],(res==='ok'?'Conforme':'Non conforme')+(z.article?', '+z.article:''));return z},

 doc(T,x){const u=T.user,V=can(u,'docv');if(!V)T.need('doc');const old=x.id&&T.get('k',x.id);if(x.id&&(!old||old._del))fail('Cette fiche n’existe plus');if(old&&old.st==='off')fail('Ce document est archivé');if(old&&!V&&(old.byId!==u.id||old.st==='ok'))fail('Un document validé est corrigé par une personne autorisée');
  need(x.title,'Donnez un titre');if(DOCT.indexOf(x.type)<0)fail('Choisissez le genre de document');const files=x.files||[],photos=x.photos||[];if(!S(x.text)&&!files.length&&!photos.length)fail('Ajoutez un texte, une photo ou un fichier');const eq=(x.equips||[]).filter((v,i,a)=>a.indexOf(v)===i);eq.forEach(i=>{const e=T.get('e',i);if((!e||e._del)&&!(old&&old.equips.indexOf(i)>=0))fail('Cette machine n’existe plus')});if(S(x.text).length>8000)fail('Texte trop long');
  const v={title:S(x.title).slice(0,200),type:x.type,service:S(x.service).slice(0,80),svc:(x.svc||[]).map(S).filter(Boolean).slice(0,20),equips:eq.slice(0,100),fam:S(x.fam).slice(0,80),article:S(x.article).slice(0,80),faults:(x.faults||[]).map(S).filter(Boolean).slice(0,40),keys:S(x.keys).slice(0,300),text:S(x.text),photos:photos.slice(0,20),files:files.slice(0,5).map(f=>({id:f.id,name:S(f.name).slice(0,200),size:+f.size||0}))};
  if(old&&!Object.keys(v).some(k=>!same(old[k],v[k])))return old;const d=old?T.edit('k',x.id):T.add('k',{id:uid(),by:u.name,byId:u.id,at:T.now,ver:0,fid:S(x.fid),no2:S(x.no2),log:[]});Object.assign(d,v);d.ver++;d.upd=T.now;if(V){d.st='ok';d.val={by:u.name,byId:u.id,at:T.now}}else{d.st='wait';d.val=null}logIt(T,d,old?'Version '+d.ver:'Création',V?'Validé':'À valider');T.audit(old?'Document modifié':'Document ajouté',d.title,d.type+(V?', validé':', à valider'));return d},
 docVal(T,id,ok,note){T.need('docv');const o=T.get('k',id);if(!o||o._del)fail('Cette fiche n’existe plus');if(o.st!=='wait'&&!(o.st==='no'&&ok))fail('Ce document n’est pas à valider');if(!ok)need(note,'Dites ce qu’il faut corriger');const d=T.edit('k',id);d.st=ok?'ok':'no';d.val=ok?{by:T.user.name,byId:T.user.id,at:T.now}:null;logIt(T,d,ok?'Validé':'À corriger',note);T.audit(ok?'Document validé':'Document refusé',d.title,S(note));return d},
 docOff(T,id,why){T.need('docv');const o=T.get('k',id);if(!o||o._del)fail('Cette fiche n’existe plus');const on=o.st==='off';if(!on)need(why,'Indiquez le motif');const d=T.edit('k',id);d.st=on?'wait':'off';if(on)d.val=null;logIt(T,d,on?'Remis à valider':'Archivé',why);T.audit(on?'Document remis à valider':'Document archivé',d.title,S(why));return d},

 talk(T,x){T.need('msg');const u=T.user,from=S(x.from||u.service).slice(0,80);if(!from)fail('Votre service n’est pas renseigné : demandez à l’administrateur');if(u.role!=='admin'&&low(from)!==low(u.service))fail('Écrivez au nom de votre service');if(!TALK[x.k])fail('Choisissez le genre de demande');const to=(x.to||[]).map(S).filter((v,i,a)=>v&&a.indexOf(v)===i);if(!to.length)fail('Choisissez le service');need(x.subj,'Indiquez le sujet');need(x.text,'Écrivez votre message');if(x.when&&!(x.when>T.now))fail('La date proposée est passée');
  const l=x.link&&x.link.k?x.link:null;if(l&&['f','e','y','p','k'].indexOf(l.k)>=0&&(!T.get(l.k,l.id)||T.get(l.k,l.id)._del))fail('La fiche liée n’existe plus');const men=names2(T,x.men),d=T.add('x',{id:uid(),k:x.k,subj:S(x.subj).slice(0,160),from,to:to.slice(0,12),at:T.now,by:u.name,byId:u.id,link:l?{k:l.k,id:S(l.id),t:S(l.t).slice(0,160)}:null,when:x.k==='reu'&&x.when?x.when:0,st:'open',men,ack:[],esc:null,msgs:[{id:uid(),at:T.now,by:u.name,byId:u.id,text:S(x.text).slice(0,2000),photos:(x.photos||[]).slice(0,10)}]});return d},
 say(T,id,x){const o=talkOpen(T,id);if(o.st!=='open')fail('Cette conversation est terminée');if(!S(x.text)&&!(x.photos||[]).length)fail('Écrivez votre message');if(x.ans&&o.k!=='val')fail('Réponse incorrecte');if(x.ans&&o.byId===T.user.id)fail('Une autre personne doit valider');const d=T.edit('x',id),m={id:uid(),at:Math.max(T.now,lastMsg(o).at+1),by:T.user.name,byId:T.user.id,text:S(x.text).slice(0,2000),photos:(x.photos||[]).slice(0,10)};if(x.ans)m.ans=x.ans==='oui'?'oui':'non';d.msgs=d.msgs.concat([m]);const men=names2(T,x.men);if(men.length)d.men=d.men.concat(men.filter(i=>d.men.indexOf(i)<0));return d},
 seen(T,id){const o=talkOpen(T,id),at=Math.max(T.now,lastMsg(o).at);if(!talkNew(T.user,o))return o;const d=T.edit('x',id);d.ack=d.ack.concat([{id:uid(),uid:T.user.id,by:T.user.name,at}]);return d},
 escal(T,id,why){need(why,'Dites pourquoi');const o=talkOpen(T,id);if(o.st!=='open')fail('Cette conversation est terminée');if(o.esc)fail('Le chef est déjà prévenu');const d=T.edit('x',id);d.esc={by:T.user.name,byId:T.user.id,at:T.now,why:S(why).slice(0,500)};T.audit('Conversation transmise au chef',d.subj,S(why));return d},
 talkEnd(T,id){const o=talkOpen(T,id);if(o.byId!==T.user.id&&T.user.role!=='admin')fail('Seule la personne qui a ouvert la conversation, ou l’administrateur, peut la terminer');const d=T.edit('x',id);d.st=o.st==='open'?'done':'open';d.end=d.st==='done'?{by:T.user.name,at:T.now}:null;return d}});
/* Contrôles du serveur pour ces fiches. */
const addsOnly=(a,b,ok)=>Array.isArray(b)&&keeps(a,b)&&b.filter(x=>!(a||[]).some(y=>y.id===x.id)).every(ok);
function may217(u,kind,old,d){const c=p=>can(u,p),adm=u.role==='admin',me1=!old&&d.byId===u.id&&d.by===u.name&&typeof d.at==='number',fix=['id','by','byId','at'].every(k=>!old||same(old[k],d[k]));if(d._del||!fix||(old&&!visible(u,kind,old)))return false;const ch=old?changed(old,d):[],only=L=>ch.every(k=>L.indexOf(k)>=0),mine=l=>l.by===u.name;
 if(kind==='j')return c('lists')&&!!S(d.name)&&!!S(d.unit)&&!!S(d.doc)&&['min','max'].every(k=>d[k]===null||(typeof d[k]==='number'&&isFinite(d[k])))&&(d.min!==null||d.max!==null)&&addsOnly(old&&old.log,d.log,mine);
 if(kind==='z')return !old&&c('nc')&&me1&&!!CHK[d.k]&&okMeas(d.meas)&&(d.look==='ok'||d.look==='nok')&&d.res===(d.look==='nok'||d.meas.some(m=>m.ok===false)?'nok':'ok');
 if(kind==='y'){if(!okNc(d)||!addsOnly(old&&old.log,d.log,mine))return false;const N=c('ncd'),decOk=x=>x.byId===u.id&&x.by===u.name&&(N||x.st==='block'||(x.st==='susp'&&!(old&&old.dec.length)));if(!old)return c('nc')&&me1&&d.st==='open'&&!d.acts.length&&!d.eff&&!d.end&&d.dec.length<=1&&d.dec.every(x=>decOk(x)&&(x.st==='susp'||x.st==='block'))&&(!d.lot===!d.dec.length);
  if(d.no!==old.no||d.zid!==old.zid||!addsOnly(old.dec,d.dec,decOk))return false;const done=old.acts.every(a=>{const b=d.acts.find(z=>z.id===a.id);return !!b&&(same(a,b)||(!a.done&&!a.off&&((changed(a,b).every(k=>k==='done')&&!!b.done&&b.done.by===u.name&&(N||a.whoId===u.id))||(N&&changed(a,b).every(k=>k==='off')))))});if(!done)return false;
  if(old.st!=='open')return N&&d.st==='open'&&only(['st','log'])&&d.log.length>old.log.length;
  if(N){if(d.eff&&!same(d.eff,old.eff)&&(d.eff.byId!==u.id||openActs(d).length))return false;return d.st==='open'||(d.log.length>old.log.length&&(d.st==='done'?!ncLeft(d).length&&!!d.end&&d.end.byId===u.id:['susp','block'].indexOf(lotOf(d))<0))}
  if(only(['acts']))return d.acts.length===old.acts.length;if(!c('nc')||d.acts.length!==old.acts.length)return false;
  if(d.st==='cancel')return old.byId===u.id&&!old.dec.length&&only(['st','log']);if(d.st!=='open')return false;
  if(!only(['dec','log','whys','cause','fam','acts'].concat(old.byId===u.id?NCF:[])))return false;return !(old.lot&&d.lot!==old.lot&&['susp','block'].indexOf(lotOf(old))>=0)}
 if(kind==='k'){if(!okDocs(d)||!addsOnly(old&&old.log,d.log,mine)||(old&&d.log.length<=old.log.length))return false;const V=c('docv');if(!old&&!me1)return false;if(V)return d.st!=='ok'||(!!d.val&&(d.val.byId===u.id||!!old&&same(old.val,d.val)));return c('doc')&&d.st==='wait'&&!d.val&&(!old||(old.byId===u.id&&old.st!=='ok'&&old.st!=='off'))}
 if(kind==='x'){if(!okTalk(d)||!c('msg'))return false;if(!old)return me1&&(adm||low(d.from)===low(u.service))&&d.st==='open'&&d.msgs.length===1&&okMsg(u,d.msgs[0])&&!d.msgs[0].ans&&!d.ack.length&&!d.esc;
  if(adm&&ch.length&&only(['from','to']))return true;if(!only(['msgs','ack','men','esc','st','end']))return false;if(!addsOnly(old.msgs,d.msgs,m=>old.st==='open'&&okMsg(u,m)&&(!m.ans||(old.k==='val'&&old.byId!==u.id)))||!addsOnly(old.ack,d.ack,a=>a.uid===u.id&&a.by===u.name))return false;if(!old.men.every(i=>d.men.indexOf(i)>=0))return false;
  if(!same(old.esc,d.esc)&&(old.esc||!d.esc||d.esc.byId!==u.id))return false;return (ch.indexOf('st')<0&&ch.indexOf('end')<0)||((adm||old.byId===u.id)&&(d.st==='open'||d.st==='done'))}
 return false}
function note217(k,old,doc,users,to,cut,now){
 const P=p=>users.filter(u=>can(u,p)),id=i=>users.filter(u=>u.id===i);
 if(k==='y'){const m={tag:'y-'+doc.id,open:['ncv',doc.id]},bl=lotOf(doc)==='block'&&(!old||lotOf(old)!=='block');if(!old&&doc.at>now-DAY)to(P('ncd'),true,Object.assign({title:'Non-conformité '+doc.no,body:cut([doc.defect,doc.lot&&'Lot '+doc.lot+' '+low(LOT[lotOf(doc)])].filter(Boolean).join('\n')),urgent:bl},m));else if(bl)to(P('ncd'),true,Object.assign({title:'Lot bloqué : '+doc.lot,body:cut(doc.no+'\n'+doc.defect)},m));
  doc.acts.forEach(a=>{if(!a.done&&!a.off&&!(old&&old.acts.some(b=>b.id===a.id)))to(id(a.whoId),true,Object.assign({title:'Une action vous est confiée',body:cut(a.t+'\nPour le '+a.due.split('-').reverse().join('/'))},m,{tag:'y-'+a.id}))})}
 if(k==='k'){const m={tag:'k-'+doc.id,open:['docv',doc.id]};if(doc.st==='wait'&&(!old||old.st!=='wait'||old.ver!==doc.ver))to(P('docv'),false,Object.assign({title:'Document à valider',body:cut(doc.title)},m));if(old&&old.st==='wait'&&(doc.st==='ok'||doc.st==='no'))to(id(doc.byId),true,Object.assign({title:doc.st==='ok'?'Votre document est validé':'Votre document est à corriger',body:cut(doc.title)},m))}
 if(k==='x'){const m={tag:'x-'+doc.id,open:['talk',doc.id]},l=lastMsg(doc),see=users.filter(u=>visible(u,'x',doc)&&can(u,'msg'));if(!old&&doc.at>now-DAY){to(see.filter(u=>doc.men.indexOf(u.id)>=0),true,Object.assign({title:'On vous demande, service '+doc.from,body:cut(doc.subj)},m));to(see.filter(u=>doc.to.some(s=>low(s)===low(u.service))),true,Object.assign({title:TALK[doc.k]+', '+doc.from,body:cut(doc.subj)},m))}
  else if(old&&doc.msgs.length>old.msgs.length&&l.at>now-DAY){const in1=[doc.byId].concat(doc.msgs.map(x=>x.byId),doc.men);to(see.filter(u=>in1.indexOf(u.id)>=0),true,Object.assign({title:'Réponse de '+l.by,body:cut(doc.subj)},m))}
  if(doc.esc&&!(old&&old.esc))to(users.filter(u=>u.role==='admin'),true,Object.assign({title:'Conversation transmise au chef',body:cut(doc.subj)},m,{tag:'xe-'+doc.id,urgent:true}))}}

/* ---- synchronisation : fusion à trois voies, champ par champ ---- */
const same=(a,b)=>JSON.stringify(a===undefined?null:a)===JSON.stringify(b===undefined?null:b);
const keyOf=x=>x&&typeof x==='object'?(x.id||x.pid||x.fr||JSON.stringify(x)):String(x);
function merge(base,mine,theirs){base=base||{};if(mine._del||theirs._del)return {doc:clone(theirs._del?theirs:mine),conflicts:[]};const out=clone(theirs),conf=[];
 Object.keys(Object.assign({},base,mine,theirs)).forEach(k=>{const b=base[k],m=mine[k],t=theirs[k];if(same(m,t)||same(m,b))return;if(same(t,b)){if(m===undefined)delete out[k];else out[k]=clone(m);return}
  if(Array.isArray(m)&&Array.isArray(t)){const B={},M={},T={};(Array.isArray(b)?b:[]).forEach(x=>B[keyOf(x)]=x);m.forEach(x=>M[keyOf(x)]=x);t.forEach(x=>T[keyOf(x)]=x);const r=[];t.forEach(x=>{const q=keyOf(x);if(q in M)r.push(same(M[q],B[q])?x:same(x,B[q])?M[q]:x);else if(!(q in B)||!same(x,B[q]))r.push(x)});m.forEach(x=>{const q=keyOf(x);if(!(q in T)&&(!(q in B)||!same(x,B[q])))r.push(x)});if(r.every(x=>x&&x.at))r.sort((a,c)=>a.at-c.at);out[k]=clone(r);return}
  if(k==='agent'||k==='recv'||k==='left'||k==='no')return;   // le serveur décide : premier arrivé, premier servi
  conf.push({k,mine:clone(m===undefined?null:m),theirs:clone(t===undefined?null:t)})});return {doc:out,conflicts:conf}}
/* Contrôle serveur : le rôle de l'auteur autorise-t-il cette écriture ? L'écran cache les boutons, mais c'est ici que la règle s'applique. */
const SHUT=['status','left','ask','closedAt','endAt','minOverride','availLog','test','validation','log'];
const DECL=['team','site','line','zone','cable','article','equipId','equipName','shortName','cost','plant','pos','desc','declarant','responsible','target','meter','supplier','prevention','group','prio','type','cats','hints','photos','downSince','minOverride','availLog','log','comments'];
const LOCK=['site','line','zone','cable','article','equipId','equipName','declarant','team','desc','downSince','type','photos','prio'],ownCancel=(u,d)=>can(u,'annul')&&!!d.cancel&&d.cancel.byId===u.id&&d.cancel.to==='ANNULE_PAR_DECLARANT'&&WHY.indexOf(d.cancel.why)>=0;
const changed=(a,b)=>Object.keys(Object.assign({},a,b)).filter(k=>!same(a[k],b[k]));
/* Une ligne d'historique ou un commentaire enregistré ne peut plus être modifié ni retiré. */
const keeps=(a,b)=>{const m={};(Array.isArray(b)?b:[]).forEach(x=>{if(x&&x.id)m[x.id]=x});return (a||[]).every(x=>!x.id||(m[x.id]&&same(m[x.id],x)))};
const selfOnly=(u,a,b)=>a.id===u.id&&changed(a,b).every(k=>k==='pw'||k==='mustChange')&&!!b.pw&&(!a.mustChange||!same(a.pw,b.pw))&&!(b.mustChange&&!a.mustChange);
const goodPw=p=>!!p&&p.iter===60000&&/^[0-9a-f]{32}$/.test(p.salt)&&/^[0-9a-f]{64}$/.test(p.hash);
/* Coûts : un rôle sans le droit « cost » ne reçoit ni taux horaire ni prix. Le serveur les remet lui-même quand ce rôle écrit une fiche. */
function hideCosts(user,kind,d){
 if(!d||d._del||can(user,'cost'))return d;const o=Object.assign({},d);
 if(kind==='s')delete o.laborRate;else if(kind==='p')delete o.price;
 else if(kind==='i'||kind==='t'){delete o.rate;if(o.parts)o.parts=o.parts.map(p=>{const q=Object.assign({},p);delete q.price;return q})}
 return o}
function keepCosts(user,kind,old,d,main,part,recent){
 if(!d||d._del)return d;
 if(can(user,'cost')){ // appareil partagé : une fiche reçue sans prix ne doit pas effacer le prix du serveur
  if(!old)return d;
  if(kind==='p'&&old.price>0&&(d.price===undefined||(!recent&&!d.price)))return Object.assign({},d,{price:old.price});
  if(kind==='s'&&old.laborRate>0&&d.laborRate===undefined)return Object.assign({},d,{laborRate:old.laborRate});
  if((kind!=='i'&&kind!=='t')||d.skip||(d.rate!==undefined&&(d.parts||[]).every(p=>p.price!==undefined)))return d}
 if((kind==='i'||kind==='t')&&!d.skip){const o=Object.assign({},d,{rate:old?+old.rate||0:+(main&&main.laborRate)||0});
  if(o.parts)o.parts=o.parts.map(p=>{const was=((old&&old.parts)||[]).find(x=>x.pid===p.pid),now=part(p.pid);return Object.assign({},p,{price:was?+was.price||0:+(now&&now.price)||0})});return o}
 return d}
/* Qui prévenir après un changement accepté par le serveur. me = concerne la personne (reçu même en mode « seulement l'important »). */
function notices(k,old,doc,users,who,now){now=now||Date.now();const o=[],to=(us,me,msg)=>us.forEach(u=>{if(u.id===who)return;const p=o.find(x=>x.uid===u.id);if(!p)o.push({uid:u.id,me,msg});else if(me&&!p.me){p.me=true;p.msg=msg}}),cut=s=>S(s).slice(0,140),named=n=>n?users.filter(u=>u.name===n):[],where=d=>[eqName(d),d.plant].filter(Boolean).join(' · ');
 if(k==='f'){if(doc.v1||(doc.createdAt||0)<now-7*DAY&&!old)return o;const id=['bt',doc.id],tag='f-'+doc.id,wk=users.filter(u=>can(u,'work')),what=cut([where(doc),typeT(doc.type)||doc.desc].filter(Boolean).join('\n')),A=doc.prio==='A';
  if(doc.agent&&(!old||old.agent!==doc.agent)&&isOpen(doc))to(named(doc.agent),true,{title:'Panne '+doc.no+' : elle vous est confiée',body:what,tag,open:id,urgent:A});
  if(isOpen(doc)&&!doc.endAt&&((!old&&doc.createdAt>now-DAY/2)||(old&&A&&old.prio!=='A')))to(wk,A,{title:(A?'Panne urgente ':'Nouvelle panne ')+doc.no,body:what,tag,open:id,urgent:A});
  if(old&&doc.recv&&!old.recv&&isOpen(doc))to(users.filter(u=>u.id===doc.declarantId),true,{title:'BT '+doc.no+' pris en charge',body:cut(where(doc)+'\nPar '+doc.recv.by),tag,open:id});
  if(old&&doc.status==='cancelled'&&old.status!=='cancelled')to(wk.concat(users.filter(u=>u.id===doc.declarantId)),false,{title:'BT '+doc.no+' annulé',body:cut(where(doc)+'\n'+((doc.cancel||{}).why||'')),tag,open:id});
  if(old&&doc.ask&&!old.ask)to(users.filter(u=>can(u,'cancel')),true,{title:'BT '+doc.no+' : annulation demandée',body:cut(doc.ask.by+'\n'+doc.ask.why),tag,open:id});
  if(old&&toCheck(doc)&&!toCheck(old))to(users.filter(u=>can(u,'assign')),false,{title:'Panne '+doc.no+' : réparation faite, BT à clôturer',body:what,tag,open:id});
  if(old&&doc.status==='done'&&old.status!=='done')to(users.filter(u=>u.id===doc.declarantId),true,{title:'Panne '+doc.no+' terminée',body:what,tag,open:id})}
 if(k==='b'){if(old||doc.at<now-DAY)return o;const m={tag:'b-'+doc.fid,open:['bt',doc.fid]},hold=(us,me,t,b)=>to(us,me,Object.assign({title:'BT '+doc.no+' : '+t,body:cut([where({equipName:doc.eq,plant:doc.plant}),b].filter(Boolean).join('\n'))},m)),P=p=>users.filter(u=>u.role!=='admin'&&can(u,p));
  if(doc.k==='open')hold(named(doc.who),true,'suivi confié, reprise le '+doc.on.split('-').reverse().join('/'),doc.left);
  if(doc.k==='qual')hold(P('method').concat(P('work')),false,'défaut qualité',doc.defect);}
 if(k==='n')doc.acts.forEach(a=>{const b=old&&(old.acts||[]).find(x=>x.id===a.id);if(!a.done&&(!b||b.who!==a.who))to(named(a.who),true,{title:'Une action vous est confiée',body:cut(a.t+'\nPour le '+a.due.split('-').reverse().join('/')),tag:'n-'+a.id,open:['rca',doc.id]})});
 if(k==='d'){const m={tag:'d-'+doc.id,open:['dem',doc.id],urgent:doc.k==='risque'},bt=doc.no?'BT '+doc.no:'';
  if(!old&&doc.at>now-DAY)to(users.filter(u=>u.role==='admin'),true,Object.assign({title:'Demande d’aide de '+doc.by,body:cut([HELP[doc.k],bt].filter(Boolean).join('\n'))},m));
  if(old&&doc.helperId&&doc.helperId!==old.helperId)to(users.filter(u=>u.id===doc.helperId),true,Object.assign({title:'Un collègue a besoin de vous',body:cut([doc.by+' : '+HELP[doc.k],bt].filter(Boolean).join('\n'))},m));
  if(old&&doc.st!==old.st)to(users.filter(u=>u.id===doc.byId),true,Object.assign({title:doc.st==='done'?'Votre demande d’aide est terminée':'Votre demande d’aide est prise en charge',body:cut([HELP[doc.k],doc.helper].filter(Boolean).join('\n'))},m))}
 if(k==='w'&&addDays(doc.week,7,'day')>dayOf(now))to(users.filter(u=>u.id===doc.userId),true,{title:'Votre planning a changé',body:'Semaine du '+doc.week.split('-').reverse().join('/'),tag:'w-'+doc.id,open:['moi','planning']});
 if(k==='o'&&!old&&doc.at>now-DAY)to(users.filter(u=>can(u,'relais')),false,{title:'Passation équipe '+doc.team+' vers '+doc.to,body:cut('Par '+doc.by),tag:'o-'+doc.id,open:['passv',doc.id]});
 if(k==='r'&&!old&&doc.state==='open')to(users.filter(u=>can(u,'move')&&!can(u,'work')),true,{title:'Pièce demandée',body:cut(doc.qty+' × '+(doc.ref||'pièce')+(doc.by?', par '+doc.by:'')),tag:'r-'+doc.id,open:['part',doc.pid]});
 if('ykx'.indexOf(k)>=0)note217(k,old,doc,users,to,cut,now);
 return o}
function mayWrite(user,kind,old,doc,D){
 if(!user||user._del||user.active===false)return false;
 if(!doc||typeof doc!=='object'||typeof doc.id!=='string'||doc.id.length>80||!/^[\w.-]+$/.test(doc.id))return false;
 if(user.mustChange)return kind==='u'&&!!old&&selfOnly(user,old,doc);
 const c=p=>can(user,p),adm=user.role==='admin';if(old&&old._del)return false;
 switch(kind){
  case 'a':return !old&&!doc._del&&(doc.userId===user.id||adm);
  case 'm':if(old||doc._del||typeof doc.qty!=='number'||!isFinite(doc.qty))return false;return c('move')||(c('work')&&(doc.type==='use'||doc.type==='back')&&!!(doc.fid||doc.tid));
  case 'r':return doc._del?adm:c('reserve')||c('work')||(c('cancel')&&!!old)||(c('close')&&!!old&&doc.state==='cancelled'&&changed(old,doc).every(k=>k==='state'));
  case 'f':{if(doc._del)return adm&&!!old&&!!old.sample;if(!STATUS[doc.status]||(doc.team&&(typeof doc.team!=='string'||doc.team.length>80))||(doc.site&&(typeof doc.site!=='string'||doc.site.length>80)))return false;
   if(doc.status==='done'&&(!old||old.status!=='done')&&!(c('close')&&doc.test&&doc.test.ok&&doc.endAt&&((doc.validation&&doc.validation.ok)||doc.noValidation)))return false;
   /* clôture : signée par la personne qui l'envoie, et ce n'est pas celle qui a ouvert */
   const shut=doc.status==='done'&&!!old&&old.status!=='done';
   if(shut){const b=btClose(D,doc);if(!b||!isOpen(old)||b.byId===old.declarantId||(b.byId!==user.id&&!adm))return false}
   if(old&&!sees(user,old))return false;
   if(!old){if(!c('create'))return false;if(adm)return true;
    if(doc.declarantId!==user.id||doc.test||doc.validation||doc.endAt||doc.archivedAt)return false;if(doc.agent&&!c('assign'))return false;
    return doc.status==='new'||(doc.status==='cancelled'&&(!!doc.quick||ownCancel(user,doc)))||(doc.status==='parts'&&c('reserve'))}
   if(doc.no!==old.no)return false;if(!adm&&(!keeps(old.log,doc.log)||!keeps(old.comments,doc.comments)||doc.declarantId!==old.declarantId||doc.createdAt!==old.createdAt))return false;
   const ch=changed(old,doc);
   if(!adm){
    /* un BT annulé ne revient qu'avec le droit de rouvrir ; un BT pris en charge ne change pas de main sans ce droit */
    if(old.status==='cancelled'&&!c('validate')&&!ch.every(k=>['comments','log'].indexOf(k)>=0))return false;
    if(old.agent&&doc.agent&&doc.agent!==old.agent&&!c('assign'))return false;
    if(old.agent&&!doc.agent&&!doc.left&&!c('assign'))return false;
    /* la déclaration d'un autre agent reste telle quelle */
    if(!c('edit')&&!ownNew(user,old)&&ch.some(k=>LOCK.indexOf(k)>=0&&!!old[k]))return false;
    if(doc.status==='cancelled'&&old.status!=='cancelled'&&!c('cancel')){if(old.quick&&c('create')&&old.declarantId===user.id&&old.status==='new'&&!old.agent)return true;return ownFree(user,old)&&ownCancel(user,doc)&&ch.every(k=>['status','closedAt','cancel','ask','log','availLog'].indexOf(k)>=0)}
    if(old.declarantId===user.id&&isOpen(old)&&ch.length&&ch.every(k=>k==='ask'||k==='log')&&!!doc.ask&&doc.ask.by===user.name&&doc.log.every(l=>(old.log||[]).some(o=>o.id===l.id)||l.by===user.name))return true;
   }
   if(shut&&!c('work'))return ch.every(k=>SHUT.indexOf(k)>=0||(k==='site'&&!old.site));
   if(c('work')){if(!c('assign')&&doc.agent&&doc.agent!==old.agent&&old.agent&&doc.agent!==user.name)return false;return doc.status!=='cancelled'||old.status==='cancelled'||c('cancel')}
   if(c('create')&&old.quick&&old.declarantId===user.id&&old.status==='new'&&doc.status==='cancelled'&&!doc.test&&!doc.validation)return true;
   if(ownNew(user,old)&&doc.status==='new'&&ch.every(k=>DECL.indexOf(k)>=0))return true;
   if(c('reserve')&&ch.every(k=>['log','status','comments'].indexOf(k)>=0)&&['parts',old.status].indexOf(doc.status)>=0&&isOpen(old))return true;
   
   /* signer une fiche du BT ajoute une ligne d'historique au nom de la personne, rien d'autre */
   return ch.every(k=>k==='comments'||(k==='log'&&(c('create')||c('quality')||c('method'))&&doc.log.length<=(old.log||[]).length+20&&doc.log.every(l=>(old.log||[]).some(o=>o.id===l.id)||l.by===user.name)))}
  case 'b':return !old&&!doc._del&&!!BT[doc.k]&&c(BT[doc.k].perm)&&typeof doc.fid==='string'&&typeof doc.at==='number'&&/^[\w-]{1,80}$/.test(doc.sig||'')&&((doc.byId===user.id&&doc.by===user.name)||adm);
  case 'i':if(doc._del||typeof doc.fid!=='string'||(old&&old.fid!==doc.fid))return false;if(c('work'))return true;
   /* clôture ou relais par une personne sans droit d'intervention : sa propre ligne, ou la fin d'une intervention restée ouverte */
   return c('close')&&(old?!old.end&&changed(old,doc).every(k=>k==='end'):doc.tech===user.name&&doc.by===user.name&&!(doc.parts||[]).length&&!doc.extCost&&doc.start>0&&doc.end>=doc.start);
  case 'g':if(!c('plan'))return false;return !!doc._del||(typeof doc.equipId==='string'&&isDay(doc.start)&&!!UNITS[doc.unit]&&doc.every>=1&&doc.every<=999&&doc.every===Math.floor(doc.every)&&Array.isArray(doc.checks)&&(doc.meter===undefined||(typeof doc.meter==='number'&&doc.meter>0)));
  case 'h':if(old)return !!doc._del&&(c('equip')||(old.byId===user.id&&(c('work')||c('create'))));return !doc._del&&(c('work')||c('create')||c('equip'))&&typeof doc.equipId==='string'&&typeof doc.v==='number'&&doc.v>=0&&isFinite(doc.v)&&typeof doc.at==='number'&&isFinite(doc.at)&&(doc.byId===user.id||adm);
  case 't':if(doc._del)return adm&&!!old;if(old)return c('plan')&&changed(old,doc).every(k=>k==='handled');return c(doc.skip?'plan':'work')&&typeof doc.gid==='string'&&isDay(doc.due)&&isDay(doc.day)&&(doc.byId===user.id||adm)&&!doc.handled;
  case 'n':if(c('rca'))return !!doc._del||(typeof doc.title==='string'&&typeof doc.equipId==='string'&&Array.isArray(doc.whys)&&Array.isArray(doc.acts)&&doc.acts.every(a=>a&&a.id&&isDay(a.due)));
   /* le responsable d'une action peut seulement la marquer faite, en son nom */
   if(!c('work')||!old||old._del||doc._del||!changed(old,doc).every(k=>k==='acts')||!Array.isArray(doc.acts)||doc.acts.length!==old.acts.length)return false;return old.acts.every((a,i)=>{const b=doc.acts[i];return same(a,b)||(a.who===user.name&&!a.done&&!!b&&changed(a,b).every(k=>k==='done')&&!!b.done&&b.done.by===user.name)});
  case 'q':return !doc._del&&okProd(doc)&&(old?(old.byId===user.id&&c('prod')||adm)&&!old.off&&doc.byId===old.byId&&doc.by===old.by&&doc.at===old.at&&doc.src===old.src&&keeps(old.log,doc.log)&&(doc.log||[]).length>(old.log||[]).length:c('prod')&&doc.byId===user.id&&doc.by===user.name&&['manual','import'].indexOf(doc.src)>=0&&!doc.off);
  case 'v':return !doc._del&&!!DISPO[doc.state]&&typeof doc.at==='number'&&S(doc.note).length<=200&&((doc.id===user.id&&c('aide')&&doc.by===user.name)||adm);
  case 'd':{if(doc._del||!HELP[doc.k]||!HELPST[doc.st]||S(doc.text).length>1000)return false;if(!old)return c('aide')&&doc.byId===user.id&&doc.by===user.name&&doc.st==='open'&&!doc.helperId;
   if(old.st==='done'||!keeps(old.log,doc.log))return false;const ch=changed(old,doc);if(!ch.every(k=>['st','helper','helperId','log'].indexOf(k)>=0))return false;
   return adm||(old.helperId===user.id&&ch.indexOf('helperId')<0&&ch.indexOf('helper')<0)||(old.byId===user.id&&doc.st==='done'&&ch.every(k=>k==='st'||k==='log'))}
  case 'w':return adm&&okWeek(doc)&&(!old||(old.userId===doc.userId&&old.week===doc.week));
  case 'o':if(doc._del||!c('relais'))return false;if(!old)return doc.byId===user.id&&doc.by===user.name&&isDay(doc.day)&&!!S(doc.team)&&!!S(doc.to)&&!!doc.snap&&!doc.recv;
   return !old.recv&&changed(old,doc).every(k=>k==='recv')&&!!doc.recv&&doc.recv.byId===user.id&&doc.recv.by===user.name&&old.byId!==user.id;
  case 'j':case 'z':case 'y':case 'k':case 'x':return may217(user,kind,old,doc);
  case 'e':if(c('equip'))return true;if(!old||doc._del)return false;return changed(old,doc).every(k=>(k==='avail'&&!!AVAIL[doc.avail]&&(c('create')||c('work')))||(k==='availLog'&&(c('create')||c('work'))&&keeps(old.availLog,doc.availLog)));
  case 'p':return c('part');
  case 's':if(doc._del||doc.id!=='main')return false;if(c('settings'))return true;if(!old)return false;return changed(old,doc).every(k=>c('lists')&&LISTS.indexOf(k)>=0);
  case 'u':if(adm)return !(doc._del&&doc.id===user.id);return !!old&&!doc._del&&selfOnly(user,old,doc);
  case 'c':return old?c('validate')&&!doc._del:!doc._del&&(adm||!doc.solved)}
 return false}

/* ---- textes ---- */
const de=x=>x?(x.de||x.fr):'?';
const eqName=f=>f.shortName&&norm(f.shortName)!==norm(f.equipName)?f.equipName+' ('+f.shortName+')':f.equipName||'?';
function german(D,f,now){const I=ivOf(D,f.id),A=[];I.forEach(i=>(i.actions||[]).forEach(a=>{if(!A.some(x=>x.fr===a.fr))A.push(a)}));const note=I.map(i=>i.obs).filter(Boolean).join(' ');
 return eqName(f)+': '+(f.type?de(f.type):f.desc||'Störung')+'.'+(A.length?' Maßnahme: '+A.map(de).join(', ')+'.':'')+' Stillstand: '+Math.round(downtime(f,now||Date.now()))+' min.'+(note?' Bemerkung: '+note:'')}
/* correctif 1.2 : on compte la fin de l'arrêt, pas seulement son début */
const lastHours=(D,h,now)=>live(D.f).filter(f=>f.status!=='cancelled'&&(f.endAt||0)>now-h*36e5).sort((a,b)=>a.downSince-b.downSince);

/* ---- assistant hors ligne : historique de l'atelier + règles générales de maintenance ---- */
const KB=[
 {t:'press|crimp|sertiss|poincon|applicat',w:'sertiss|crimp|hauteur|poincon|applicat|cosse|coupe cable',c:['Poinçon ou enclume usé','Hauteur de sertissage déréglée','Applicateur encrassé ou mal verrouillé','Avance de la bande de cosses décalée'],d:['Mesurer la hauteur de sertissage au micromètre sur plusieurs pièces et comparer à la fiche de la cosse','Contrôler visuellement poinçon et enclume','Vérifier le verrouillage de l’applicateur et l’avance de la bande'],p:['Nettoyer et graisser l’applicateur selon le nombre de coups','Suivre le nombre de coups des poinçons'],s:'poincon|enclume|applicat|lame|ressort|vis'},
 {t:'test|pruf|continu',w:'continu|contact|pin|test|court circuit',c:['Pin de test usé, tordu ou encrassé','Connecteur mal positionné dans le posage','Fil ou soudure coupé dans le câblage du banc'],d:['Tester avec un faisceau étalon (dummy) pour séparer banc et produit','Contrôler l’enfoncement et le retour des pins','Mesurer la continuité du point en défaut au multimètre'],p:['Remplacer les pins selon le nombre de cycles','Faire le test dummy à chaque début d’équipe'],s:'pin|connect|cable|capteur'},
 {t:'',w:'capteur|sensor|detect|cellule',c:['Capteur mal positionné ou déréglé','Capteur encrassé','Câble ou connecteur du capteur coupé'],d:['Regarder la LED du capteur en présentant la pièce','Vérifier l’alimentation et le signal au multimètre','Échanger avec un capteur identique'],p:['Nettoyer les capteurs pendant l’entretien mensuel','Repérer la position correcte du capteur'],s:'capteur|cable|connect'},
 {t:'compress|citerne',w:'air|pneumat|fuite|pression|verin|electrovanne|compress',c:['Fuite sur raccord ou tuyau','Pression réseau trop basse','Joint de vérin usé','Électrovanne bloquée'],d:['Lire la pression au manomètre, machine à l’arrêt puis en cycle','Chercher la fuite au bruit ou à l’eau savonneuse','Commander l’électrovanne à la main, machine consignée'],p:['Purger les condensats','Faire une chasse aux fuites chaque trimestre','Contrôler les filtres à air'],s:'electrovanne|verin|raccord|joint|filtre|tuyau'},
 {t:'armoire|tgbt|t.g.b.t|condensat',w:'electri|courant|disjonct|fusible|coupure|alimentation|moteur|variateur|resistance',c:['Protection déclenchée (disjoncteur, thermique, fusible)','Connexion desserrée ou échauffée','Composant électrique en défaut','Arrêt d’urgence ou sécurité ouverte'],d:['Consigner la machine avant d’ouvrir l’armoire (personnel habilité)','Vérifier disjoncteurs, fusibles et chaîne de sécurité','Contrôler les tensions, puis chercher un échauffement'],p:['Resserrer les connexions une fois par an','Faire un contrôle thermographique'],s:'fusible|disjonct|contact|bouton|voyant|relais|resistance|commutateur'},
 {t:'',w:'soft|logiciel|pc|programme|reseau|afficheur|ecran|sps|automate|bloqu|communication',c:['Application ou PC bloqué','Liaison réseau coupée','Paramètre ou référence mal chargé','Écran ou câble vidéo en défaut'],d:['Noter le message d’erreur avant de redémarrer','Vérifier le câble réseau et la LED du port','Redémarrer l’application, puis le PC','Contrôler la référence chargée'],p:['Sauvegarder les programmes et paramètres','Planifier un redémarrage régulier du PC'],s:'pc|mini|ecran|prolite|cable|reseau'},
 {t:'imprim|zebra|alphajet',w:'etiquet|imprim|encre|zebra|scanner|scan|code barre',c:['Tête d’impression encrassée ou usée','Ruban ou étiquettes mal placés','Circuit d’encre bouché','Câble du scanner coupé'],d:['Imprimer une étiquette de test','Nettoyer la tête avec le stylo prévu','Essayer le scanner sur un autre poste'],p:['Nettoyer la tête à chaque changement de rouleau'],s:'stylo|zebra|scan|datalogic|imprim|etiquet|cable'},
 {t:'convoy|flexlink|enruban|ondal',w:'convoy|bande|tapis|chaine|courroie|coince|roulement|blocage|bourrage',c:['Corps étranger ou pièce coincée','Bande ou courroie détendue ou décalée','Roulement ou galet usé','Protection du moteur déclenchée'],d:['Consigner, puis retirer ce qui bloque','Contrôler la tension et l’alignement','Tourner à la main pour sentir un point dur'],p:['Contrôler tension et alignement chaque mois','Graisser selon la notice'],s:'bande|tapis|courroie|roulement|galet|lame|moteur'},
 {t:'clim',w:'clim|froid|chaud|temperature|gaz',c:['Filtre encrassé','Évacuation des condensats bouchée','Manque de fluide frigorigène','Ventilateur ou condensateur en défaut'],d:['Contrôler et nettoyer les filtres','Mesurer la température de soufflage','Vérifier le groupe extérieur et l’écoulement'],p:['Nettoyer les filtres chaque mois en été','Faire contrôler l’étanchéité par une entreprise habilitée'],s:'filtre|ventilat|condensat'},
 {t:'chariot',w:'chariot|batterie|roue|fourche|charge',c:['Batterie déchargée ou niveau d’électrolyte bas','Connecteur de batterie oxydé','Fuite hydraulique'],d:['Contrôler la charge et le niveau d’électrolyte','Vérifier le connecteur et le chargeur','Chercher une trace d’huile sous le mât'],p:['Contrôler le niveau d’électrolyte chaque semaine','Respecter les cycles de charge'],s:'batterie|electrolyte|roue'},
 {t:'',w:'hydraul|huile',c:['Niveau d’huile bas','Joint ou flexible fuyant','Filtre hydraulique colmaté'],d:['Contrôler le niveau et chercher la fuite','Lire la pression hydraulique','Contrôler l’indicateur du filtre'],p:['Analyser ou remplacer l’huile selon les heures','Contrôler les flexibles chaque trimestre'],s:'huile|joint|flexible|filtre'},
 {t:'',w:'regl|position|gabarit|posage|poka|planche',c:['Posage ou gabarit mal fixé','Mauvais gabarit pour la référence','Réglage décalé après un changement de série'],d:['Vérifier la fixation et le repère du posage','Comparer le gabarit à la référence en cours','Contrôler la première pièce'],p:['Marquer les positions de réglage','Utiliser une check-liste de changement de série'],s:'posage|gabarit|pin|vis|planch'},
 {t:'',w:'use|casse|usure|bruit|vibration|lame|couteau|mecan|vis',c:['Pièce d’usure en fin de vie','Fixation desserrée','Manque de graissage','Désalignement'],d:['Consigner, puis contrôler jeu, usure et serrage','Localiser le bruit ou la vibration','Vérifier le graissage'],p:['Fixer une périodicité de remplacement','Ajouter le point au plan de graissage'],s:'lame|roulement|vis|courroie|joint'}];
function assist(D,q,now){now=now||Date.now();const e=q.equipId&&D.e[q.equipId],f0=q.fid&&D.f[q.fid],txt=norm([q.text,q.type].join(' ')),et=norm([e&&e.name,e&&e.shortName,e&&e.family,q.equipName].join(' '));
 const words=txt.split(/[^a-z0-9]+/).filter(w=>w.length>3),fam=x=>{const z=D.e[x.equipId];return z?z.family:''};
 const sim=live(D.f).filter(f=>f.id!==q.fid&&f.status!=='cancelled').map(f=>{let s=0;const sameE=q.equipId&&f.equipId===q.equipId,sameT=q.type&&f.type&&norm(f.type.fr)===norm(q.type),x=norm([f.type&&f.type.fr,f.desc].concat(ivOf(D,f.id).map(i=>i.diagnosis+' '+i.cause)).join(' ')),hit=words.filter(w=>x.indexOf(w)>=0).length;if(sameT)s+=5;s+=Math.min(4,hit*1.5);if(!s&&(q.type||words.length))return null;if(sameE)s+=5;else if(e&&fam(f)&&fam(f)===e.family)s+=2;if(q.cats&&(f.cats||[]).some(c=>c!=='unk'&&q.cats.indexOf(c)>=0))s+=1;return s>=4?{f,s}:null}).filter(Boolean).sort((a,b)=>b.s-a.s||b.f.downSince-a.f.downSince).slice(0,30);
 const vote={cause:{},act:{},part:{}},V=(o,k,t,w,x)=>{if(!S(t))return;const z=o[k]||(o[k]={text:S(t),n:0,w:0,x});z.n++;z.w+=w};
 sim.forEach(({f,s})=>ivOf(D,f.id).forEach(i=>{V(vote.cause,norm(i.cause),i.cause,s);(i.actions||[]).forEach(a=>V(vote.act,a.fr,a.fr,s));if(i.action)V(vote.act,norm(i.action),i.action,s);(i.parts||[]).forEach(p=>V(vote.part,p.pid,p.ref+' · '+p.name,s,p.pid))}));
 const hist=o=>Object.keys(o).map(k=>o[k]).sort((a,b)=>b.w-a.w).slice(0,5);
 const rules=KB.map(r=>{let s=0;if(txt&&new RegExp(r.w).test(txt))s+=3;if(r.t&&et&&new RegExp(r.t).test(et))s+=txt?1:2;if(q.cats){if(q.cats.indexOf('elec')>=0&&/disjonct/.test(r.w))s+=1;if(q.cats.indexOf('hyd')>=0&&/hydraul/.test(r.w))s+=2;if(q.cats.indexOf('mec')>=0&&/usure/.test(r.w))s+=1}return {r,s}}).filter(x=>x.s>=1).sort((a,b)=>b.s-a.s).slice(0,2).filter((x,i,a)=>x.s>=a[0].s-1);
 const S1=(kind,src,text,n,pid)=>({key:kind+':'+norm(text).replace(/[^a-z0-9]+/g,'-').slice(0,60),kind,src,text,n,pid});const uniq=a=>a.filter((x,i)=>a.findIndex(y=>y.key===x.key)===i);
 const causes=uniq(hist(vote.cause).map(x=>S1('cause','hist',x.text,x.n)).concat(...rules.map(x=>x.r.c.map(t=>S1('cause','rule',t))))).slice(0,7);
 const diag=uniq([].concat(...rules.map(x=>x.r.d.map(t=>S1('diag','rule',t))))).slice(0,6),acts=hist(vote.act).map(x=>S1('act','hist',x.text,x.n)),prev=uniq([].concat(...rules.map(x=>x.r.p.map(t=>S1('prev','rule',t))))).slice(0,5);
 let parts=hist(vote.part).map(x=>S1('part','hist',x.text,x.n,x.x));live(D.p).forEach(p=>{const n=norm(p.ref+' '+p.name),c=q.equipId&&(p.compat||[]).indexOf(q.equipId)>=0,k=rules.some(x=>x.s>=3&&new RegExp(x.r.s).test(n));if(c||k)parts.push(S1('part',c?'compat':'rule',p.ref+' · '+p.name,0,p.id))});parts=parts.filter((x,i)=>parts.findIndex(y=>y.pid===x.pid)===i).slice(0,6);
 const rep=f0?repeats(D,f0):0;return {similar:sim.slice(0,5).map(x=>x.f),nSim:sim.length,causes,diag,acts,prev,parts,rep}}
function repeated(D,now,days){const from=now-(days||90)*DAY,m={};live(D.f).filter(f=>f.status!=='cancelled'&&f.type&&f.downSince>=from).forEach(f=>{const k=(f.equipId||f.equipName)+'|'+f.type.fr,x=m[k]||(m[k]={equipId:f.equipId,name:eqName(f),type:f.type,n:0,min:0,at:[]});x.n++;x.min+=downtime(f,now);x.at.push(f.downSince)});
 return Object.keys(m).map(k=>m[k]).filter(x=>x.n>=(cfg(D).repeatN||3)).map(x=>{x.at.sort((a,b)=>a-b);x.every=x.at.length>1?(x.at[x.at.length-1]-x.at[0])/(x.at.length-1)/DAY:0;return x}).sort((a,b)=>b.n-a.n||b.min-a.min)}
return {DEFECTS,LOT,NCST,CHK,DOCT,DOCST,TALK,SERVICES,lotOf,openActs,ncLeft,judge,lims,lastMsg,talkNew,inSvc,ncs:(D,...a)=>cached(D,()=>ncs(D,...a)),ncStats:(D,...a)=>cached(D,()=>ncStats(D,...a)),docFind:(D,...a)=>cached(D,()=>docFind(D,...a)),docFor:(D,...a)=>cached(D,()=>docFor(D,...a)),talks:(D,...a)=>cached(D,()=>talks(D,...a)),SHIFTS,OFFW,isHm,monday,shiftOf,span,staff,dayIn,shiftReport:(D,...a)=>cached(D,()=>shiftReport(D,...a)),monthReport:(D,...a)=>cached(D,()=>monthReport(D,...a)),prodCheck:(D,...a)=>cached(D,()=>prodCheck(D,...a)),PUNITS,HELP,HELPST,DISPO,visible,prods:(D,...a)=>cached(D,()=>prods(D,...a)),prodSum,prodBy,stops:(D,...a)=>cached(D,()=>stops(D,...a)),dispoOf,crew:(D,...a)=>cached(D,()=>crew(D,...a)),propose:(D,...a)=>cached(D,()=>propose(D,...a)),snapshot:(D,...a)=>cached(D,()=>snapshot(D,...a)),briefing:(D,...a)=>cached(D,()=>briefing(D,...a)),floor:(D,...a)=>cached(D,()=>floor(D,...a)),ADMIN_ONLY,RIGHTS,sees,list,listAll,isOff,teams,upOf,nameOf,stateOf,STATE,times,ownFree,WHY,TAKEN,NAMED,BT,BTN,btOf,btHold,btClose,mayClose,teamOf,TEAMS,sites,siteOf,prioT,prioC,prioKeys,prioFor,typeT,DAY,MIN,KINDS,ROLES,OLD_ROLES,ownNew,goodPw,PERMS,PERM_LABELS,STATUS,PRIO,AVAIL,CATS,STEPS,TRANS,Err,can,clone,S,low,norm,live,empty,fast,cached,sha256,pbkdf2,makePw,checkPw,pwRule,uid,rnd,hex,numOf,isOpen,toCheck,cfg,downtime,curAvail,ivOf,ivMin,stock,reserved,isLow,cost,steps,repeats,filter:(D,...a)=>cached(D,()=>filter(D,...a)),stats:(D,...a)=>cached(D,()=>stats(D,...a)),run,nextNo,importV1,cleanV1,merge,mayWrite,hideCosts,keepCosts,german,UNITS,repair,importCheck,partCheck:(D,...a)=>cached(D,()=>partCheck(D,...a)),CAUSES,mayAct,rcaState,rcaFails,notices,rcaEffect,dayOf,isDay,addDays,runsOf,planDue,dateDue,meterOf:(D,...a)=>cached(D,()=>meterOf(D,...a)),planMeter:(D,...a)=>cached(D,()=>planMeter(D,...a)),occurrences:(D,...a)=>cached(D,()=>occurrences(D,...a)),plans:(D,...a)=>cached(D,()=>plans(D,...a)),defects,prevStats:(D,...a)=>cached(D,()=>prevStats(D,...a)),lastHours:(D,...a)=>cached(D,()=>lastHours(D,...a)),eqName,assist:(D,...a)=>cached(D,()=>assist(D,...a)),repeated:(D,...a)=>cached(D,()=>repeated(D,...a)),KB};
});
