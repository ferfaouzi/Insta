'use strict';
/* La feuille du bon de travail, remplie directement : on touche une case, on choisit ou on écrit, la valeur apparaît dessus.
   Le contenu vient de btSheet(f,0) (bt.js), qui sert aussi au PDF. Les règles et les droits restent dans core.js.
   form (écran « sheet ») : nouvelle feuille = les champs de declare ; BT ouvert = la ligne d'intervention et la clôture de la personne connectée. */
/* Taille de la feuille : « lect » (cases lisibles, même feuille), « larg » (A4 à la largeur), « page » (A4 entière) ou un nombre (zoom choisi). */
let zm='';const zmOf=()=>zm||(innerWidth>=700?'larg':'lect');
const zmW=()=>{const z=zmOf(),W=(m()?m().clientWidth:innerWidth)-34,H=(m()?m().clientHeight:innerHeight)-70;return z==='lect'?0:z==='larg'?Math.max(.3,Math.min(1.35,W/760)):z==='page'?Math.max(.25,Math.min(1.35,W/760,H/1080)):z};
const CELLN={mach:'Machine',code:'Code machine',line:'Ligne',zone:'Zone',article:'Article',cable:'Réf. câble',cause:'Cause de la panne',start:'Date et heure de début',prio:'Priorité',desc:'Panne',sig:'Signature de l’ouverture',is:'Début de l’intervention',ie:'Fin de l’intervention',it:'Équipe',iw:'Travaux réalisés',end:'Date et heure de fin',sum:'Travaux réalisés',part:'Pièce changée',csig:'Signature de la clôture',site:'Lieu',team:'Équipe',av:'État de la machine',cteam:'Équipe qui clôture',cav:'État final de la machine'};
const EMPTY={id:'',status:'new',log:[],photos:[]};
const ownNew=f=>f.declarantId===me.id&&f.status==='new'&&!f.agent&&can('create');

/* Saisie de départ. */
function shInit(p){const f=p.id&&D.f[p.id];
 if(f){const I=C.ivOf(D,f.id),o=can('work')&&I.find(i=>!i.end&&i.tech===me.name);return {start:o?o.start:0,end:0,actions:o?C.clone(o.actions||[]):[],report:o?o.action||'':'',cause:o?o.cause||'':'',full:!!o,summary:'',avail:'',parts:[],team:C.teamOf(D,me)||me.team||'',site:'',csig:''}}
 const x={equipId:'',equipName:'',site:'',line:'',zone:'',cable:'',article:'',team:C.teamOf(D,me)||me.team||'',at:Date.now(),avail:p.tid?'lim':'',prio:'',type:null,desc:p.desc||'',photos:[],safe:false,tid:p.tid||'',sig:'',no:C.nextNo(D,Store.code)};if(me.site&&C.sites(D).indexOf(me.site)>=0)x.site=me.site;x.zone=me.zone||'';x.line=me.line||'';if(p.equipId&&D.e[p.equipId])shMach(x,D.e[p.equipId]);return x}
/* La fiche de la machine remplit ce qu'elle connaît ; un choix déjà fait n'est pas effacé par une case vide. */
function shMach(x,e){x.equipId=e.id;x.equipName=e.name;x.site=C.siteOf(D,e)||x.site;x.line=e.line||x.line;x.zone=e.location||x.zone}
const shPrio=x=>x.safe?'A':x.prio||(x.avail?PRIO_OF(x):'');
/* La feuille telle qu'elle sera : le BT enregistré, complété par la saisie en cours. */
const shDoc=x=>Object.assign({},EMPTY,{no:x.no,equipId:x.equipId,equipName:x.equipName,shortName:(D.e[x.equipId]||{}).shortName||'',site:x.site,line:x.line,zone:x.zone,cable:x.cable,article:x.article,team:x.team,declarant:me.name,declarantId:me.id,downSince:x.at,createdAt:0,availLog:x.avail?[{at:x.at,state:x.avail}]:[],prio:shPrio(x),type:x.type,desc:x.desc,photos:x.photos});
const shWork=x=>[x.actions.map(a=>a.fr).join(', '),x.report].filter(Boolean).join('\n');
const shSum=(f,x)=>x.summary||C.ivOf(D,f.id).filter(i=>!(x.full&&!i.end&&i.tech===me.name)).map(actTxt).concat(shWork(x)).filter(Boolean).join('\n');
/* Quelles cases cette personne peut remplir. */
function shCan(f){const o={},on=s=>s.split(' ').forEach(k=>{o[k]=1});
 if(!f.id){on('mach code line zone cable article start prio desc sig site team av');return o}
 if(!C.isOpen(f))return o;if(can('edit')||ownNew(f))on('mach code line zone cable article start prio desc site team');
 const end=C.mayClose(me,f);if(end||can('work'))on('is ie it iw');if(end){on('end sum part cause csig cteam cav');if(!f.site)on('site')}return o}

/* ---- petites fenêtres de saisie, ouvertes par la case ---- */
const dlgHd=t=>'<div class="hd"><h2>'+h(t)+'</h2><button type="button" class="b s t" data-x>Fermer</button></div>';
const dlgRun=(html,go)=>new Promise(ok=>{openDlg(html,'',()=>ok(null));const end=v=>{dlgBack=null;closeDlg();ok(v)};$('dlg').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('x' in b.dataset)return closeDlg();go(b,end)}});
/* Date et heure. */
const askDt=(t,v,o)=>dlgRun(dlgHd(t)+'<button type="button" class="b p w big1 mt" data-now>'+h((o&&o.now)||'Maintenant')+'</button><label class="f mt" for="dt1">Ou choisir la date et l’heure</label><input id="dt1" type="datetime-local" value="'+isoT(v||Date.now())+'"><div class="row"><button type="button" class="b" data-x>Annuler</button><button type="button" class="b" data-ok>Valider</button></div>',(b,end)=>{if('now' in b.dataset)return end(Date.now());const n=fromT($('dt1').value);if(!n)return toast('Indiquez la date et l’heure',true);end(v&&isoT(v)===$('dt1').value?v:n)});
/* Texte libre et choix habituels, ensemble. */
const askTxt=(t,o)=>{const S=new Set(o.sel||[]),items=o.items||[];let P=(o.sub||[]).slice();
 /* sous-catégories : le niveau suivant apparaît quand on choisit ; toucher un niveau déjà choisi y revient */
 const lvl=()=>{const k=Array.from(S)[0];if(!o.tree||!k)return '';const T=o.tree(k).map(v=>v.split(' > ')),N=[];T.forEach(v=>{if(P.every((a,i)=>v[i]===a)&&v[P.length]&&N.indexOf(v[P.length])<0)N.push(v[P.length])});if(!P.length&&!N.length)return '';return '<p class="sm mt"><b>'+h(k)+'</b>, plus précisément :</p><div class="wrap">'+P.map((v,i)=>'<button type="button" class="chip" data-up="'+i+'" aria-pressed="true">'+h(v)+'</button>').join('')+N.map(v=>'<button type="button" class="chip" data-dn="'+h(v)+'" aria-pressed="false">'+h(v)+'</button>').join('')+'</div>'},redo=()=>{const e=document.querySelector('#dlg .lvl');if(e)e.innerHTML=lvl()};const chips=q=>items.filter(x=>S.has(x)||!q||C.norm(x).indexOf(q)>=0).slice(0,60).map(x=>'<button type="button" class="chip" data-c="'+h(x)+'" aria-pressed="'+S.has(x)+'">'+h(x)+'</button>').join('')||'<p class="mute sm">Pas dans la liste : écrivez-le dessous.</p>';
 const r=dlgRun(dlgHd(t)+(items.length?(items.length>8?'<input id="ps" type="search" placeholder="Chercher" aria-label="Chercher" autocomplete="off">':'')+'<div class="wrap chs mt">'+chips('')+'</div>':'')+plusBtn(o.plus)+'<div class="lvl">'+lvl()+'</div><label class="f mt" for="tx1">'+h(o.label||'Écrire')+'</label><textarea id="tx1" rows="3" maxlength="2000">'+h(o.text||'')+'</textarea><div class="row"><button type="button" class="b" data-x>Annuler</button><button type="button" class="b p" data-ok>Valider</button></div>',
  (b,end)=>{if('plus' in b.dataset)return end({plus:$('ps')?$('ps').value.trim():'',sel:Array.from(S),sub:P,text:$('tx1').value});if('up' in b.dataset){P=P.slice(0,+b.dataset.up);return redo()}if('dn' in b.dataset){P.push(b.dataset.dn);return redo()}if('c' in b.dataset){P=[];const c=b.dataset.c,on=S.has(c);if(!o.multi)S.clear();on?S.delete(c):S.add(c);document.querySelectorAll('#dlg [data-c]').forEach(q=>q.setAttribute('aria-pressed',S.has(q.dataset.c)));return redo()}if('ok' in b.dataset)end({sel:Array.from(S),sub:P,text:$('tx1').value.trim()})});
 if($('ps'))$('ps').oninput=()=>{document.querySelector('#dlg .chs').innerHTML=chips(C.norm($('ps').value))};
 return r.then(async v=>{if(!v||v.plus===undefined)return v;const n=await o.plus.go(v.plus),k=n&&n.id;return askTxt(t,Object.assign({},o,{text:v.text,items:k?[k].concat(items.filter(x=>x!==k)):items,sel:k?(o.multi?v.sel.concat(k):[k]):v.sel,sub:k&&!o.multi?[]:v.sub}))})};
/* Signature au doigt, au stylet ou à la souris. Elle n'est gardée que pour cette feuille. */
const askSig=t=>{const r=dlgRun(dlgHd(t)+'<p class="mute sm">'+h(me.name)+', signez dans le cadre. C’est une signature simple : elle montre qui a signé et quand.</p><canvas class="sign mt" aria-label="Zone de signature"></canvas><div class="row"><button type="button" class="b" data-er>Effacer</button><button type="button" class="b p" data-ok>Valider</button></div>',(b,end)=>{const c=document.querySelector('#dlg canvas');if('er' in b.dataset){c.getContext('2d').clearRect(0,0,c.width,c.height);c.used=false}else if('ok' in b.dataset){if(!c.used)return toast('Signez dans le cadre',true);end(flat(c))}});signPad(document.querySelector('#dlg canvas'));return r};
/* Valeurs proposées pour une ligne, une zone ou un câble : la liste de l'administrateur, les machines, puis les anciens BT ; celles du même site d'abord. */
function shOpts(k,site,zone){const n={},K=k+'s',off=v=>C.isOff(D,K,v),add=(v,w)=>{v=String(v||'').trim();if(v&&!off(v))n[v]=(n[v]||0)+w};
 C.list(D,K).forEach(v=>add(C.nameOf(v),1));if(k==='line'||k==='zone')C.live(D.e).forEach(e=>add(k==='line'?e.line:e.location,site&&C.siteOf(D,e)===site?50:1));if(!agentOn()||!C.list(D,K).length)C.live(D.f).forEach(f=>add(f[k],site&&f.site===site?50:1));
 /* zone rattachée à un site, ligne rattachée à une zone : ce qui appartient ailleurs n'est pas proposé */
 const up=v=>C.upOf(D,K,v),out=v=>k==='zone'?!!site&&!!up(v)&&up(v)!==site:k==='line'?zone?!!up(v)&&up(v)!==zone:!!site&&!!C.upOf(D,'zones',up(v))&&C.upOf(D,'zones',up(v))!==site:false;Object.keys(n).forEach(v=>{if(out(v))delete n[v]});
 return Object.keys(n).sort((a,b)=>(n[b]>=50)-(n[a]>=50)||cmp(a,b)).map(v=>({id:v,t:v,s:site&&n[v]>=50?site:''}))}
const shMachines=(site,code,line,zone,all)=>{const clash=(a,b)=>!!a&&!!b&&a!==b,E=C.live(D.e).filter(e=>all||!(clash(e.site,site)||clash(e.line,line)||clash(e.location,zone))).map(e=>({e,here:!!site&&C.siteOf(D,e)===site}));return E.sort((a,b)=>b.here-a.here||(code?cmp(a.e.code,b.e.code):cmp(a.e.name,b.e.name)||cmp(a.e.shortName,b.e.shortName))).map(({e})=>({id:e.id,t:code?e.code||e.name:e.name,s:[code?e.name:e.code,e.shortName,C.siteOf(D,e),e.line&&'ligne '+e.line].filter(Boolean).join(' · ')}))};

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
 if(c==='mach'||c==='code'){{const go=all=>{const L=shMachines(cur('site'),c==='code',cur('line'),cur('zone'),all),n=C.live(D.e).length;return pick({search:true,title:c==='code'?'Code machine':'Quelle machine ?',items:all||L.length===n?L:L.concat([{id:'*',t:'Afficher toutes les machines ('+n+')'}]),add:f||c==='code'||agentOn()?'':'Machine pas dans la liste :',last:true,plus:plusEq(()=>({site:cur('site'),line:cur('line'),location:cur('zone')}),c==='code')})};r=await go();if(r==='*')r=await go(true)}if(!r)return;
  if(r.add)return shSet({equipId:'',equipName:r.add});const e=D.e[r],o={site:cur('site'),line:cur('line'),zone:cur('zone')};shMach(o,e);delete o.equipName;if(f&&!o.site)delete o.site;if(!f)o.equipName=e.name;return shSet(o,saved)}
 if(c==='line'||c==='zone'||c==='cable'||c==='article'){r=await pick({title:T,items:(cur(c)?[{id:'',t:'Vider la case'}]:[]).concat(shOpts(c,cur('site'),cur('zone'))),search:true,add:agentOn()&&C.list(D,c+'s').length?'':'Écrire',plus:plusRef(c+'s',c==='zone'?cur('site'):c==='line'?cur('zone'):'')});if(r===null)return;return shSet({[c]:r.add?r.add.slice(0,80):r},saved)}
 if(c==='site'){const o={site:!saved&&x.site===v?'':v},e=D.e[cur('equipId')];
  /* une zone, une ligne ou une machine d'un autre site ne reste pas sur la feuille */
  if(!f&&o.site){const z=C.upOf(D,'zones',x.zone),l=C.upOf(D,'zones',C.upOf(D,'lines',x.line));if(z&&z!==o.site)o.zone='';if(l&&l!==o.site)o.line='';if(e&&e.site&&e.site!==o.site){o.equipId='';o.equipName=''}}return shSet(o,saved)}
 if(c==='cause'){const L=[],add=v=>{v=String(v||'').trim();if(v&&L.indexOf(v)<0&&!C.isOff(D,'causes',v))L.push(v)};C.list(D,'causes').forEach(v=>add(C.nameOf(v)));C.live(D.b).forEach(b=>add(b.cause));r=await askTxt('Cause de la panne',{items:L.slice(0,60),sel:L.indexOf(x.cause)>=0?[x.cause]:[],text:L.indexOf(x.cause)>=0?'':x.cause,label:'Ou écrire la cause',plus:plusRef('causes')});return r&&shSet({cause:r.text||r.sel[0]||''})}
 if(c==='team')return shSet({team:v},saved);
 if(c==='av')return shSet({avail:v});
 if(c==='cav')return shSet({avail:v});
 if(c==='cteam')return shSet({team:v});
 if(c==='it'){r=await pick({title:'Votre équipe',items:C.teams(D).map(t=>({id:t,t:btTeam(t)})),plus:plusRef('teams')});return r&&shSet({team:r})}
 if(c==='prio'){r=await pick({title:T,items:C.prioKeys(D).map(k=>({id:k,t:k+' = '+C.prioT(D,k)}))});return r&&shSet({prio:r},saved)}
 if(c==='start'){r=await askDt(T,saved?f.downSince:x.at);return r&&shSet(saved?{downSince:r}:{at:r},saved)}
 if(c==='desc'){const L=(cfg().faults||[]).map(a=>a.fr),t=cur('type');if(t&&L.indexOf(t.fr)<0)L.unshift(t.fr);r=await askTxt('Quelle panne ?',{items:L,sel:t?[t.fr]:[],sub:t&&t.sub,tree:k=>((cfg().faults||[]).find(a=>a.fr===k)||{}).sub||[],text:cur('desc'),label:'Décrire avec vos mots',plus:plusRef('faults')});if(!r)return;const k=r.sel[0],q=k&&((cfg().faults||[]).find(a=>a.fr===k)||t),y=k?{fr:q.fr,de:q.de||''}:null;if(y&&r.sub.length)y.sub=r.sub;return shSet({type:y,desc:r.text},saved)}
 if(c==='is'){r=await askDt(T,x.start,{now:'Commencer maintenant'});if(!r)return;await shSet({start:r});
  /* pour un intervenant, le début est visible tout de suite par les autres */
  if(can('work')&&!C.ivOf(D,f.id).some(i=>!i.end&&i.tech===me.name)&&r<=Date.now()&&r+6e4>f.downSince&&await act('intervention',[f.id,{tech:me.name,start:Math.max(r,f.downSince),end:0,team:x.team}],'Intervention commencée'))x.full=true;return true}
 if(c==='ie'||c==='end'){r=await askDt(T,x.end,{now:c==='ie'?'Terminer maintenant':'Maintenant'});return r&&shSet({end:r})}
 if(c==='iw'){const A=allActs();x.actions.forEach(a=>{if(!A.some(b=>b.fr===a.fr))A.unshift(a)});r=await askTxt(T,{items:A.map(a=>a.fr),sel:x.actions.map(a=>a.fr),multi:true,text:x.report,label:'Écrire le travail fait',plus:plusRef('actions')});return r&&shSet({actions:r.sel.map(k=>C.clone(A.concat(allActs()).find(a=>a.fr===k))),report:r.text})}
 if(c==='sum'){r=await askTxt('Résumé des travaux',{text:shSum(f,x),label:'Résumé écrit sur la feuille'});return r&&shSet({summary:r.text})}
 if(c==='part'){const P=C.live(D.p).sort((a,b)=>cmp(a.ref,b.ref)).map(q=>({id:q.ref,t:q.ref,s:[q.name,'en stock : '+stockTxt(q.id)].join(' · ')}));x.parts.forEach(k=>{if(!P.some(q=>q.id===k))P.unshift({id:k,t:k})});r=await pick({title:'Pièce changée',multi:true,sel:x.parts,items:P,add:'Utiliser la référence',plus:plusPart(p=>p.ref)});return r&&shSet({parts:r.map(k=>k.replace(/^\+/,''))})}
 if(c==='sig'||c==='csig'){const b=c==='sig'?shMiss():shMissEnd(f);if(b)return shBad(b);r=await askSig(T);return r&&shSet({[c]:r})}}

/* ---- contrôles avant de signer ou d'envoyer : [case, message] ---- */
const shMiss=()=>{const x=form;return !x.site?['site','Cochez le site']:!x.equipId&&!x.equipName?['mach','Choisissez la machine']:!x.team?['team','Cochez votre équipe']:!x.at?['start','Indiquez la date et l’heure de début']:!x.avail?['av','Cochez l’état de la machine']:!x.type&&!x.desc?['desc','Indiquez la panne']:null};
const shMissEnd=f=>{const x=form;return !f.site&&!x.site?['site','Cochez le site']:!C.ivOf(D,f.id).length&&!x.start?['is','Indiquez le début de l’intervention']:x.start&&!shWork(x)?['iw','Indiquez les travaux réalisés']:!shSum(f,x)?['sum','Indiquez les travaux réalisés']:x.start&&x.end&&x.end+6e4<=x.start?['ie','La fin est avant le début']:!x.team?['cteam','Cochez votre équipe']:!x.avail?['cav','Cochez l’état final de la machine']:null};
const shBad=b=>{form.bad=b[0];redraw();shShow(b[0]);toast(b[1],true)};
const shArg=(x,o)=>Object.assign({actions:x.actions,report:x.report,cause:x.cause,full:!!x.full,part:x.parts.join(', '),team:x.team,start:x.start,end:x.end||undefined},o);

Object.assign(VIEWS,{
sheet(p){
 const f=p.id?D.f[p.id]:null;if(p.id?!f||f._del||!C.isOpen(f):!can('create'))return p.id?gone('Ce BT est clôturé ou n’existe plus.'):no();if(!form)form=shInit(p);const x=form;
 const dup=!f&&x.equipId&&C.live(D.f).filter(q=>q.equipId===x.equipId&&C.isOpen(q)&&!q.endAt&&!q.sample).sort((a,b)=>b.downSince-a.downSince)[0];
 view.t=f?'BT '+f.no:agentOn()?'Nouveau BT':'Ouvrir un BT';const ag=agentOn();
 return '<form data-sub="sheet">'+(ag?agTop(f):'')+shBar(1)+(dup?'<div class="al mt"><b>Déjà signalée : BT '+h(dup.no)+'</b><br>'+h(typeOf(dup))+'<div class="mt">'+btn('bt','Ouvrir ce BT','s p','',{id:dup.id})+'</div></div>':'')+shPaper(f||shDoc(x),x,f?ag?'j':btCopy(f):'r')+
 (f&&ag?agWork(f):f?C.mayClose(me,f)?'<div class="stick"><button class="b g w big1">Clôturer le BT</button></div>':'<p class="al i mt">Vous avez ouvert ce BT. Un autre agent doit le clôturer.</p>':
  '<div class="card mt"><label class="ck"><input type="checkbox" name="safe"'+(x.safe?' checked':'')+'>Danger pour les personnes (priorité A)</label>'+photoField('Photo de la panne','photos')+'</div><div class="stick"><button class="b p w big1">'+(ag?'Déclarer la panne':'Ouvrir le BT')+'</button></div>'+(ag?'':'<div class="wrap">')+(ag?'':btn('nav','Formulaire rapide','s t','',{v:'decl'})+btn('chrono','Lancer seulement le chrono','s t','timer')+'</div>'))+'</form>'}
});
const shBar=on=>{const z=zmOf(),b=(k,t,l)=>'<button type="button" class="chip" data-act="zm" data-z="'+k+'"'+(l?' aria-label="'+l+'"':' aria-pressed="'+(z===k)+'"')+'>'+t+'</button>';return '<div class="shb"><div class="zmb" role="group" aria-label="Taille de la feuille">'+b('lect','Lecture')+b('larg','Largeur')+b('page','Page')+b('-','−','Zoom arrière')+b('+','+','Zoom avant')+'<button type="button" class="chip" data-act="plein" aria-label="'+(plein?'Quitter le plein écran':'Plein écran')+'" aria-pressed="'+plein+'">'+'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(plein?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')+'"/></svg></button></div>'+(on?'<p class="mute sm">Touchez une case pour la remplir.</p>':'')+'</div>'};
let plein=false;
/* La feuille : le même modèle que le PDF, avec les cases à toucher. */
function shPaper(f,x,k){const on=shCan(f),s=btSheet(f,0,x)[0],w=zmW();return '<div class="shx"><div class="shw'+(w?' a4':'')+'"'+(w?' style="zoom:'+w.toFixed(3)+'"':'')+'>'+paper(f,s,1,1,k,on,x.bad)+'</div></div>'}
TITLES.sheet='Bon de travail';FORMS.push('sheet');
let a4T=0;window.addEventListener('resize',()=>{if(!me||!zmW()||['bt','sheet','todo'].indexOf(view.v)<0||!$('dlg').hidden)return;clearTimeout(a4T);a4T=setTimeout(redraw,150)});

const SHUI={on:{
 /* Taille de la feuille, gardée sur l'appareil. */
 zm(d){if(form)grab();const w=zmW()||Math.min(1,(m().clientWidth-34)/760),z=d.z;zm=z==='+'?Math.min(2.5,w*1.25):z==='-'?Math.max(.3,w/1.25):z;Store.setMeta('zoom',String(zm));redraw()},
 plein(){if(form)grab();plein=!plein;document.body.classList.toggle('plein',plein);const e=document.documentElement;try{const p=plein?e.requestFullscreen&&e.requestFullscreen():document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen();if(p&&p.catch)p.catch(()=>{})}catch(x){}redraw()},
 async cellplus(d){const n=await plusRef(CKP[d.k]).go('');if(n)await ON.cell({c:d.k,v:n.id})},
 async cell(d){const c=d.c;
  /* depuis la feuille affichée, la première case touchée ouvre la saisie sans changer d'écran */
  if(view.v==='bt'||view.v==='todo'){const y=m().scrollTop;hist.push({v:'bt',p:view.p,y});{const id=view.p.id||d.id;view={v:'sheet',p:{id}}}form=shInit(view.p);render();shShow(c)}
  else grab();
  const n=view;if(await shCell(c,d.v)&&view===n){redraw();const e=shAt(c);if(e)e.focus({preventScroll:true})}},
 clo(d){go('sheet',{id:d.id});shShow(C.ivOf(D,d.id).length?'cav':'is')},
 /* ajoute la ligne au tableau : le BT reste ouvert pour le poste suivant */
 async addiv(){const f=shF(),x=form;if(!f)return;const b=!x.start?['is','Indiquez le début de l’intervention']:!shWork(x)?['iw','Indiquez les travaux réalisés']:!x.team?['it','Choisissez votre équipe']:null;if(b)return shBad(b);
  if(await act('relay',[f.id,shArg(x,{part:x.parts.join(', '),stay:agentOn()&&can('work')})],'Intervention ajoutée, le BT reste ouvert')){await settle(f.id);if(form!==x)return;const keepOn={team:x.team};form=Object.assign(shInit(view.p),keepOn);dropDraft();redraw();shShow('is')}}
},sub:{
 async sheet(){if(me.sim)return toast(SIMNO,true);grab();const f=shF(),x=form;let b=f?shMissEnd(f):shMiss();if(f&&!C.mayClose(me,f))return;if(!b&&!x[f?'csig':'sig'])b=[f?'csig':'sig','Signez la feuille'];if(b)return shBad(b);
  let sig;try{const A=s=>f?['close',[f.id,shArg(x,{summary:shSum(f,x),avail:x.avail,site:x.site,sig:s})]]:['declare',[{equipId:x.equipId,equipName:x.equipName,site:x.site,line:x.line,zone:x.zone,cable:x.cable,article:x.article,type:x.type,desc:x.desc,prio:shPrio(x),avail:x.avail,cats:x.safe?['safe']:[],photos:x.photos,declarant:me.name,team:x.team,downSince:x.at,tid:x.tid,dev:Store.code,sig:s}]];
   C.run(D,me,A('x')[0],A('x')[1]);sig=await Store.photoAdd(x[f?'csig':'sig']);const r=await act(A(sig)[0],A(sig)[1],f?'BT clôturé':'BT ouvert');if(r){btDone(f?f.id:r.id,0);await settle(f?f.id:r.id)}}
  catch(e){toast(e instanceof C.Err?e.message:'Erreur inattendue : '+e.message,true)}}
}};

/* Zoom avec deux doigts : la feuille suit, puis la taille est gardée. */
(()=>{let d0=0,w0=0,w=0;const D2=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY),el=()=>document.querySelector('.shw');
 document.addEventListener('touchstart',e=>{if(e.touches.length!==2||!e.target.closest||!e.target.closest('.shx'))return;d0=D2(e.touches);w0=w=zmW()||Math.min(1,(m().clientWidth-34)/760)},{passive:true});
 document.addEventListener('touchmove',e=>{if(!d0||e.touches.length!==2)return;e.preventDefault();w=Math.max(.3,Math.min(2.5,w0*D2(e.touches)/d0));const s=el();if(s){s.classList.add('a4');s.style.zoom=w.toFixed(3)}},{passive:false});
 document.addEventListener('touchend',e=>{if(!d0||e.touches.length>1)return;d0=0;if(Math.abs(w-w0)<.03)return;if(form)grab();zm=w;Store.setMeta('zoom',String(w));redraw()})})();
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&plein){plein=false;document.body.classList.remove('plein');if(me){if(form)grab();redraw()}}});
