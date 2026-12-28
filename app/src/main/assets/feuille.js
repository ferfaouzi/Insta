'use strict';
/* La feuille du bon de travail, remplie directement : on touche une case, on choisit ou on écrit, la valeur apparaît dessus.
   Le contenu vient de btSheet(f,0) (bt.js), qui sert aussi au PDF. Les règles et les droits restent dans core.js.
   form (écran « sheet ») : nouvelle feuille = les champs de declare ; BT ouvert = la ligne d'intervention et la clôture de la personne connectée. */
let a4=false;
const CELLN={mach:'Machine',code:'Code machine',line:'Ligne',zone:'Zone',cable:'Réf. câble',start:'Date et heure de début',prio:'Priorité',desc:'Panne',sig:'Signature de l’ouverture',is:'Début de l’intervention',ie:'Fin de l’intervention',it:'Équipe',iw:'Travaux réalisés',end:'Date et heure de fin',sum:'Travaux réalisés',part:'Pièce changée',csig:'Signature de la clôture',site:'Lieu',team:'Équipe',av:'État de la machine',cteam:'Équipe qui clôture',cav:'État final de la machine'};
const EMPTY={id:'',status:'new',log:[],photos:[]};
const ownNew=f=>f.declarantId===me.id&&f.status==='new'&&!f.agent&&can('create');

/* Saisie de départ. */
function shInit(p){const f=p.id&&D.f[p.id];
 if(f){const I=C.ivOf(D,f.id),o=can('work')&&I.find(i=>!i.end&&i.tech===me.name);return {start:o?o.start:0,end:0,actions:[],report:'',summary:'',avail:'',parts:[],team:C.teamOf(D,me),site:'',csig:''}}
 const x={equipId:'',equipName:'',site:'',line:'',zone:'',cable:'',team:C.teamOf(D,me),at:Date.now(),avail:p.tid?'lim':'',prio:'',type:null,desc:p.desc||'',photos:[],safe:false,tid:p.tid||'',sig:'',no:C.nextNo(D,Store.code)};if(p.equipId&&D.e[p.equipId])shMach(x,D.e[p.equipId]);return x}
/* La fiche de la machine remplit ce qu'elle connaît ; un choix déjà fait n'est pas effacé par une case vide. */
function shMach(x,e){x.equipId=e.id;x.equipName=e.name;x.site=C.siteOf(D,e)||x.site;x.line=e.line||x.line;x.zone=e.location||x.zone}
const shPrio=x=>x.safe?'A':x.prio||(x.avail?PRIO_OF(x):'');
/* La feuille telle qu'elle sera : le BT enregistré, complété par la saisie en cours. */
const shDoc=x=>Object.assign({},EMPTY,{no:x.no,equipId:x.equipId,equipName:x.equipName,shortName:(D.e[x.equipId]||{}).shortName||'',site:x.site,line:x.line,zone:x.zone,cable:x.cable,team:x.team,declarant:me.name,declarantId:me.id,downSince:x.at,createdAt:0,availLog:x.avail?[{at:x.at,state:x.avail}]:[],prio:shPrio(x),type:x.type,desc:x.desc,photos:x.photos});
const shWork=x=>[x.actions.map(a=>a.fr).join(', '),x.report].filter(Boolean).join('\n');
const shSum=(f,x)=>x.summary||C.ivOf(D,f.id).map(actTxt).concat(shWork(x)).filter(Boolean).join('\n');
/* Quelles cases cette personne peut remplir. */
function shCan(f){const o={},on=s=>s.split(' ').forEach(k=>{o[k]=1});
 if(!f.id){on('mach code line zone cable start prio desc sig site team av');return o}
 if(!C.isOpen(f))return o;if(can('edit')||ownNew(f))on('mach code line zone cable start prio desc site team');
 const end=C.mayClose(me,f);if(end||can('work'))on('is ie it iw');if(end){on('end sum part csig cteam cav');if(!f.site)on('site')}return o}

/* ---- petites fenêtres de saisie, ouvertes par la case ---- */
const dlgHd=t=>'<div class="hd"><h2>'+h(t)+'</h2><button type="button" class="b s t" data-x>Fermer</button></div>';
const dlgRun=(html,go)=>new Promise(ok=>{openDlg(html,'',()=>ok(null));const end=v=>{dlgBack=null;closeDlg();ok(v)};$('dlg').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('x' in b.dataset)return closeDlg();go(b,end)}});
/* Date et heure. */
const askDt=(t,v,o)=>dlgRun(dlgHd(t)+'<button type="button" class="b p w big1 mt" data-now>'+h((o&&o.now)||'Maintenant')+'</button><label class="f mt" for="dt1">Ou choisir la date et l’heure</label><input id="dt1" type="datetime-local" value="'+isoT(v||Date.now())+'"><div class="row"><button type="button" class="b" data-x>Annuler</button><button type="button" class="b" data-ok>Valider</button></div>',(b,end)=>{if('now' in b.dataset)return end(Date.now());const n=fromT($('dt1').value);if(!n)return toast('Indiquez la date et l’heure',true);end(v&&isoT(v)===$('dt1').value?v:n)});
/* Texte libre et choix habituels, ensemble. */
const askTxt=(t,o)=>{const S=new Set(o.sel||[]),items=o.items||[];let P=(o.sub||[]).slice();
 /* sous-catégories : le niveau suivant apparaît quand on choisit ; toucher un niveau déjà choisi y revient */
 const lvl=()=>{const k=Array.from(S)[0];if(!o.tree||!k)return '';const T=o.tree(k).map(v=>v.split(' > ')),N=[];T.forEach(v=>{if(P.every((a,i)=>v[i]===a)&&v[P.length]&&N.indexOf(v[P.length])<0)N.push(v[P.length])});if(!P.length&&!N.length)return '';return '<p class="sm mt"><b>'+h(k)+'</b>, plus précisément :</p><div class="wrap">'+P.map((v,i)=>'<button type="button" class="chip" data-up="'+i+'" aria-pressed="true">'+h(v)+'</button>').join('')+N.map(v=>'<button type="button" class="chip" data-dn="'+h(v)+'" aria-pressed="false">'+h(v)+'</button>').join('')+'</div>'},redo=()=>{const e=document.querySelector('#dlg .lvl');if(e)e.innerHTML=lvl()};const chips=q=>items.filter(x=>S.has(x)||!q||C.norm(x).indexOf(q)>=0).slice(0,60).map(x=>'<button type="button" class="chip" data-c="'+h(x)+'" aria-pressed="'+S.has(x)+'">'+h(x)+'</button>').join('')||'<p class="mute sm">Pas dans la liste : écrivez-le dessous.</p>';
 const r=dlgRun(dlgHd(t)+(items.length?(items.length>8?'<input id="ps" type="search" placeholder="Chercher" aria-label="Chercher" autocomplete="off">':'')+'<div class="wrap chs mt">'+chips('')+'</div>':'')+'<div class="lvl">'+lvl()+'</div><label class="f mt" for="tx1">'+h(o.label||'Écrire')+'</label><textarea id="tx1" rows="3" maxlength="2000">'+h(o.text||'')+'</textarea><div class="row"><button type="button" class="b" data-x>Annuler</button><button type="button" class="b p" data-ok>Valider</button></div>',
  (b,end)=>{if('up' in b.dataset){P=P.slice(0,+b.dataset.up);return redo()}if('dn' in b.dataset){P.push(b.dataset.dn);return redo()}if('c' in b.dataset){P=[];const c=b.dataset.c,on=S.has(c);if(!o.multi)S.clear();on?S.delete(c):S.add(c);document.querySelectorAll('#dlg [data-c]').forEach(q=>q.setAttribute('aria-pressed',S.has(q.dataset.c)));return redo()}if('ok' in b.dataset)end({sel:Array.from(S),sub:P,text:$('tx1').value.trim()})});
 if($('ps'))$('ps').oninput=()=>{document.querySelector('#dlg .chs').innerHTML=chips(C.norm($('ps').value))};return r};
/* Signature au doigt, au stylet ou à la souris. Elle n'est gardée que pour cette feuille. */
const askSig=t=>{const r=dlgRun(dlgHd(t)+'<p class="mute sm">'+h(me.name)+', signez dans le cadre. C’est une signature simple : elle montre qui a signé et quand.</p><canvas class="sign mt" aria-label="Zone de signature"></canvas><div class="row"><button type="button" class="b" data-er>Effacer</button><button type="button" class="b p" data-ok>Valider</button></div>',(b,end)=>{const c=document.querySelector('#dlg canvas');if('er' in b.dataset){c.getContext('2d').clearRect(0,0,c.width,c.height);c.used=false}else if('ok' in b.dataset){if(!c.used)return toast('Signez dans le cadre',true);end(flat(c))}});signPad(document.querySelector('#dlg canvas'));return r};
/* Valeurs proposées pour une ligne, une zone ou un câble : la liste de l'administrateur, les machines, puis les anciens BT ; celles du même site d'abord. */
function shOpts(k,site){const n={},add=(v,w)=>{v=String(v||'').trim();if(v)n[v]=(n[v]||0)+w};
 (cfg()[k+'s']||[]).forEach(v=>add(v.fr||v,1));if(k!=='cable')C.live(D.e).forEach(e=>add(k==='line'?e.line:e.location,site&&C.siteOf(D,e)===site?50:1));C.live(D.f).forEach(f=>add(f[k],site&&f.site===site?50:1));
 return Object.keys(n).sort((a,b)=>(n[b]>=50)-(n[a]>=50)||cmp(a,b)).map(v=>({id:v,t:v,s:site&&n[v]>=50?site:''}))}
const shMachines=(site,code)=>{const E=C.live(D.e).map(e=>({e,here:!!site&&C.siteOf(D,e)===site}));return E.sort((a,b)=>b.here-a.here||(code?cmp(a.e.code,b.e.code):cmp(a.e.name,b.e.name)||cmp(a.e.shortName,b.e.shortName))).map(({e})=>({id:e.id,t:code?e.code||e.name:e.name,s:[code?e.name:e.code,e.shortName,C.siteOf(D,e),e.line&&'ligne '+e.line].filter(Boolean).join(' · ')}))};

/* ---- toucher une case ---- */
const shF=()=>view.p.id?D.f[view.p.id]:null;
const shAt=c=>document.querySelector('.ppr [data-c="'+c+'"]');
const shShow=c=>{const e=shAt(c);if(e)e.scrollIntoView({block:'center'})};
/* Enregistre la valeur : dans la saisie, ou tout de suite sur le serveur pour les cases d'un BT déjà ouvert. */
async function shSet(o,saved){
 if(saved)return !!await act('update',[view.p.id,o],'Enregistré');
 const s=view.p.id?'csig':'sig',had=form[s]&&!(s in o);Object.assign(form,o);if(had){form[s]='';toast('Feuille modifiée : signez à nouveau',true)}form.bad='';form.dirty=true;saveDraft();return true}
async function shCell(c,v){
 const f=shF(),x=form,doc=f||shDoc(x),saved=!!f&&!((c==='site')&&!f.site&&!can('edit')&&!ownNew(f)),T=CELLN[c],cur=k=>saved?f[k]:x[k];let r;
 if(!shCan(doc)[c])return;
 if(c==='mach'||c==='code'){r=await pick({title:c==='code'?'Code machine':'Quelle machine ?',items:shMachines(cur('site'),c==='code'),add:f||c==='code'?'':'Machine pas dans la liste :',last:true});if(!r)return;
  if(r.add)return shSet({equipId:'',equipName:r.add});const e=D.e[r],o={site:cur('site'),line:cur('line'),zone:cur('zone')};shMach(o,e);delete o.equipName;if(f&&!o.site)delete o.site;if(!f)o.equipName=e.name;return shSet(o,saved)}
 if(c==='line'||c==='zone'||c==='cable'){r=await pick({title:T,items:(cur(c)?[{id:'',t:'Vider la case'}]:[]).concat(shOpts(c,cur('site'))),add:'Écrire'});if(r===null)return;return shSet({[c]:r.add?r.add.slice(0,80):r},saved)}
 if(c==='site')return shSet({site:!saved&&x.site===v?'':v},saved);
 if(c==='team')return shSet({team:v},saved);
 if(c==='av')return shSet({avail:v});
 if(c==='cav')return shSet({avail:v});
 if(c==='cteam')return shSet({team:v});
 if(c==='it'){r=await pick({title:'Votre équipe',items:C.teams(D).map(t=>({id:t,t:btTeam(t)}))});return r&&shSet({team:r})}
 if(c==='prio'){r=await pick({title:T,items:C.prioKeys(D).map(k=>({id:k,t:k+' = '+C.prioT(D,k)}))});return r&&shSet({prio:r},saved)}
 if(c==='start'){r=await askDt(T,saved?f.downSince:x.at);return r&&shSet(saved?{downSince:r}:{at:r},saved)}
 if(c==='desc'){const L=(cfg().faults||[]).map(a=>a.fr),t=cur('type');if(t&&L.indexOf(t.fr)<0)L.unshift(t.fr);r=await askTxt('Quelle panne ?',{items:L,sel:t?[t.fr]:[],sub:t&&t.sub,tree:k=>((cfg().faults||[]).find(a=>a.fr===k)||{}).sub||[],text:cur('desc'),label:'Décrire avec vos mots'});if(!r)return;const k=r.sel[0],q=k&&((cfg().faults||[]).find(a=>a.fr===k)||t),y=k?{fr:q.fr,de:q.de||''}:null;if(y&&r.sub.length)y.sub=r.sub;return shSet({type:y,desc:r.text},saved)}
 if(c==='is'){r=await askDt(T,x.start,{now:'Commencer maintenant'});if(!r)return;await shSet({start:r});
  /* pour un intervenant, le début est visible tout de suite par les autres */
  if(can('work')&&!C.ivOf(D,f.id).some(i=>!i.end&&i.tech===me.name)&&r<=Date.now()&&r+6e4>f.downSince)await act('intervention',[f.id,{tech:me.name,start:Math.max(r,f.downSince),end:0}],'Intervention commencée');return true}
 if(c==='ie'||c==='end'){r=await askDt(T,x.end,{now:c==='ie'?'Terminer maintenant':'Maintenant'});return r&&shSet({end:r})}
 if(c==='iw'){const A=allActs();x.actions.forEach(a=>{if(!A.some(b=>b.fr===a.fr))A.unshift(a)});r=await askTxt(T,{items:A.map(a=>a.fr),sel:x.actions.map(a=>a.fr),multi:true,text:x.report,label:'Écrire le travail fait'});return r&&shSet({actions:r.sel.map(k=>C.clone(A.find(a=>a.fr===k))),report:r.text})}
 if(c==='sum'){r=await askTxt('Résumé des travaux',{text:shSum(f,x),label:'Résumé écrit sur la feuille'});return r&&shSet({summary:r.text})}
 if(c==='part'){const P=C.live(D.p).sort((a,b)=>cmp(a.ref,b.ref)).map(q=>({id:q.ref,t:q.ref,s:[q.name,'en stock : '+stockTxt(q.id)].join(' · ')}));x.parts.forEach(k=>{if(!P.some(q=>q.id===k))P.unshift({id:k,t:k})});r=await pick({title:'Pièce changée',multi:true,sel:x.parts,items:P,add:'Ajouter la référence'});return r&&shSet({parts:r.map(k=>k.replace(/^\+/,''))})}
 if(c==='sig'||c==='csig'){const b=c==='sig'?shMiss():shMissEnd(f);if(b)return shBad(b);r=await askSig(T);return r&&shSet({[c]:r})}}

/* ---- contrôles avant de signer ou d'envoyer : [case, message] ---- */
const shMiss=()=>{const x=form;return !x.site?['site','Cochez le site']:!x.equipId&&!x.equipName?['mach','Choisissez la machine']:!x.team?['team','Cochez votre équipe']:!x.at?['start','Indiquez la date et l’heure de début']:!x.avail?['av','Cochez l’état de la machine']:!x.type&&!x.desc?['desc','Indiquez la panne']:null};
const shMissEnd=f=>{const x=form;return !f.site&&!x.site?['site','Cochez le site']:!C.ivOf(D,f.id).length&&!x.start?['is','Indiquez le début de l’intervention']:x.start&&!shWork(x)?['iw','Indiquez les travaux réalisés']:!shSum(f,x)?['sum','Indiquez les travaux réalisés']:x.start&&x.end&&x.end+6e4<=x.start?['ie','La fin est avant le début']:!x.team?['cteam','Cochez votre équipe']:!x.avail?['cav','Cochez l’état final de la machine']:null};
const shBad=b=>{form.bad=b[0];redraw();shShow(b[0]);toast(b[1],true)};
const shArg=(x,o)=>Object.assign({actions:x.actions,report:x.report,part:x.parts.join(', '),team:x.team,start:x.start,end:x.end||undefined},o);

Object.assign(VIEWS,{
sheet(p){
 const f=p.id?D.f[p.id]:null;if(p.id?!f||f._del||!C.isOpen(f):!can('create'))return p.id?gone('Ce BT est clôturé ou n’existe plus.'):no();if(!form)form=shInit(p);const x=form;
 const dup=!f&&x.equipId&&C.live(D.f).filter(q=>q.equipId===x.equipId&&C.isOpen(q)&&!q.endAt&&!q.sample).sort((a,b)=>b.downSince-a.downSince)[0];
 view.t=f?'BT '+f.no:'Ouvrir un BT';
 return '<form data-sub="sheet">'+shBar()+(dup?'<div class="al mt"><b>Déjà signalée : BT '+h(dup.no)+'</b><br>'+h(typeOf(dup))+'<div class="mt">'+btn('bt','Ouvrir ce BT','s p','',{id:dup.id})+'</div></div>':'')+shPaper(f||shDoc(x),x,f?btCopy(f):'r')+
 (f?C.mayClose(me,f)?'<div class="stick"><button class="b g w big1">Clôturer le BT</button></div>':'<p class="al i mt">Vous avez ouvert ce BT. Un autre agent doit le clôturer.</p>':
  '<div class="card mt"><label class="ck"><input type="checkbox" name="safe"'+(x.safe?' checked':'')+'>Danger pour les personnes (priorité A)</label>'+photoField('Photo de la panne','photos')+'</div><div class="stick"><button class="b p w big1">Ouvrir le BT</button></div><div class="wrap">'+btn('nav','Formulaire rapide','s t','',{v:'decl'})+btn('chrono','Lancer seulement le chrono','s t','timer')+'</div>')+'</form>'}
});
const shBar=()=>'<div class="hd shb"><p class="mute sm">Touchez une case pour la remplir.</p>'+btn('a4',a4?'Lecture facile':'Page entière','s t')+'</div>';
/* La feuille : le même modèle que le PDF, avec les cases à toucher. */
function shPaper(f,x,k){const on=shCan(f),s=btSheet(f,0,x)[0],w=a4?Math.min(1,(Math.min(innerWidth,1100)-34)/760):0;return '<div class="shw'+(a4?' a4':'')+'"'+(a4?' style="zoom:'+w.toFixed(3)+'"':'')+'>'+paper(f,s,1,1,k,on,x.bad)+'</div>'}
TITLES.sheet='Bon de travail';FORMS.push('sheet');
let a4T=0;window.addEventListener('resize',()=>{if(!a4||!me||['bt','sheet'].indexOf(view.v)<0||!$('dlg').hidden)return;clearTimeout(a4T);a4T=setTimeout(redraw,150)});

const SHUI={on:{
 a4(){if(form)grab();a4=!a4;redraw()},
 async cell(d){const c=d.c;
  /* depuis la feuille affichée, la première case touchée ouvre la saisie sans changer d'écran */
  if(view.v==='bt'){const y=m().scrollTop;hist.push({v:'bt',p:view.p,y});view={v:'sheet',p:{id:view.p.id}};form=shInit(view.p);render();shShow(c)}
  else grab();
  const n=view;if(await shCell(c,d.v)&&view===n){redraw();const e=shAt(c);if(e)e.focus({preventScroll:true})}},
 clo(d){go('sheet',{id:d.id});shShow(C.ivOf(D,d.id).length?'cav':'is')},
 /* ajoute la ligne au tableau : le BT reste ouvert pour le poste suivant */
 async addiv(){const f=shF(),x=form;if(!f)return;const b=!x.start?['is','Indiquez le début de l’intervention']:!shWork(x)?['iw','Indiquez les travaux réalisés']:!x.team?['it','Choisissez votre équipe']:null;if(b)return shBad(b);
  if(await act('relay',[f.id,shArg(x,{part:''})],'Intervention ajoutée, le BT reste ouvert')){const keepOn={team:x.team};form=Object.assign(shInit(view.p),keepOn);dropDraft();redraw();shShow('is')}}
},sub:{
 async sheet(){grab();const f=shF(),x=form;let b=f?shMissEnd(f):shMiss();if(f&&!C.mayClose(me,f))return;if(!b&&!x[f?'csig':'sig'])b=[f?'csig':'sig','Signez la feuille'];if(b)return shBad(b);
  let sig;try{const A=s=>f?['close',[f.id,shArg(x,{summary:shSum(f,x),avail:x.avail,site:x.site,sig:s})]]:['declare',[{equipId:x.equipId,equipName:x.equipName,site:x.site,line:x.line,zone:x.zone,cable:x.cable,type:x.type,desc:x.desc,prio:shPrio(x),avail:x.avail,cats:x.safe?['safe']:[],photos:x.photos,declarant:me.name,team:x.team,downSince:x.at,tid:x.tid,dev:Store.code,sig:s}]];
   C.run(D,me,A('x')[0],A('x')[1]);sig=await Store.photoAdd(x[f?'csig':'sig']);const r=await act(A(sig)[0],A(sig)[1],f?'BT clôturé':'BT ouvert');if(r)btDone(f?f.id:r.id,0)}
  catch(e){toast(e instanceof C.Err?e.message:'Erreur inattendue : '+e.message,true)}}
}};
