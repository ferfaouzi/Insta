'use strict';
/* Maintenance préventive : échéances, calendrier, plans, saisie d'un contrôle, historique. Les calculs sont dans core.js. */
const today=()=>iso(Date.now());
const dd=s=>s?dstr(fromD(s)):'';
const daysTo=s=>Math.round((fromD(s)-fromD(today()))/C.DAY);
const freq=g=>g.every===1?({day:'Chaque jour',week:'Chaque semaine',month:'Chaque mois'})[g.unit]:g.unit==='month'&&g.every===12?'Chaque année':'Tou'+(g.unit==='week'?'tes':'s')+' les '+g.every+' '+C.UNITS[g.unit][1];
const dueChip=s=>{const n=daysTo(s);return n<0?'<span class="st new">En retard de '+pl(-n,'jour')+'</span>':n===0?'<span class="st check">Aujourd’hui</span>':'<span class="st '+(n<=7?'progress':'')+'">'+(n===1?'Demain':n<=7?'Dans '+n+' jours':dd(s))+'</span>'};
const prevCard=x=>'<button type="button" class="it" data-act="plan" data-id="'+h(x.g.id)+'"><span class="bd"><span class="t">'+h(x.g.name)+'</span><span>'+h(eqLabel(x.e))+'</span><span class="m">'+dd(x.due)+' · '+freq(x.g)+(x.g.est?' · '+dur(x.g.est):'')+(x.g.tech?' · '+h(x.g.tech):'')+'</span><span class="f">'+(x.g.active===false?'<span class="st">Suspendu</span>':dueChip(x.due))+(x.g.stop?'<span class="lamp no"><i></i>Machine à l’arrêt</span>':'')+'</span></span></button>';
const runCard=t=>'<button type="button" class="it" data-act="run" data-id="'+h(t.id)+'"><span class="bd"><span class="t">'+h(t.name)+'</span><span>'+h(C.eqName(t))+'</span><span class="m">Prévu le '+dd(t.due)+(t.skip?'':', fait le '+dd(t.day)+' · '+h(t.tech))+'</span><span class="f">'+runStat(t)+'</span></span><span class="rt b7 nw">'+(t.skip?'':dur(C.ivMin(t)))+'</span></button>';
const runStat=t=>t.skip?'<span class="st">Non fait, passé</span>':(t.nok?'<span class="st new">'+pl(t.nok,'défaut')+'</span>':'<span class="st done">Conforme</span>')+(t.day>t.due?'<span class="st progress">En retard de '+pl(Math.round((fromD(t.day)-fromD(t.due))/C.DAY),'jour')+'</span>':'');
/* Dans le formulaire, une limite est encore du texte (« 5,5 ») : on l'affiche telle quelle si ce n'est pas un nombre. */
const lv=v=>{if(v==null||v==='')return null;const n=Number(String(v).replace(',','.'));return isFinite(n)?num(n,3):String(v)};
const lim=c=>{if(!c.num)return '';const a=lv(c.min),b=lv(c.max);return (a&&b?'entre '+a+' et '+b:a?'au moins '+a:b?'au plus '+b:'mesure')+(c.unit?' '+c.unit:'')};
/* Mon travail : ce qui m'est confié, ou à personne. */
const myPrev=n=>{const end=C.addDays(today(),n,'day');return C.plans(D,{tech:me.name}).filter(x=>x.due<=end)};
const canPrev=()=>can('stats')||can('work');
const defCard=t=>'<div class="li"><div>'+h(C.eqName(t))+'<small>'+h(t.name)+', '+dd(t.day)+' · '+h(t.tech)+'</small><span style="font-weight:400">'+h(t.obs)+'</span></div>'+btn('run','Voir','s t','',{id:t.id})+'</div>';

Object.assign(VIEWS,{
prev(p){
 if(!canPrev())return no();
 const T=[['','À faire'],['cal','Calendrier'],['plans','Plans'],['done','Faits']],tab=p.tab||'',now=today(),all=C.plans(D),X=C.defects(D);
 let s='<div class="wrap scr">'+T.map(x=>'<button type="button" class="chip" data-act="ptab" data-v="'+x[0]+'" aria-pressed="'+(tab===x[0])+'">'+x[1]+'</button>').join('')+'</div>';
 const add=can('plan')?btn('nav','Ajouter un plan','s p','plus',{v:'fplan'}):'';
 if(!tab){
  const lim7=C.addDays(now,7,'day'),lim30=C.addDays(now,30,'day'),L=p.mine?all.filter(x=>!x.g.tech||x.g.tech===me.name):all;
  const sec=(t,F)=>{const A=L.filter(F);return A.length?'<section><h2>'+t+' <span class="cnt">'+A.length+'</span></h2>'+A.slice(0,shown).map(prevCard).join('')+(A.length>shown?btn('more','Afficher plus','w mt t'):'')+'</section>':''};
  s+='<div class="hd mt"><div>'+(can('work')?'<button type="button" class="chip" data-act="pmine" aria-pressed="'+!!p.mine+'">Pour moi</button>':'')+'</div>'+add+'</div>';
  if(X.length&&(can('plan')||can('create')))s+='<section class="card"><h2>Défauts à traiter <span class="cnt">'+X.length+'</span></h2>'+X.slice(0,5).map(defCard).join('')+(X.length>5?btn('ptab','Tout voir','s t mt','',{v:'done',nok:1}):'')+'</section>';
  const body=sec('En retard',x=>x.due<now)+sec('Aujourd’hui',x=>x.due===now)+sec('Dans les 7 jours',x=>x.due>now&&x.due<=lim7)+sec('Dans les 30 jours',x=>x.due>lim7&&x.due<=lim30);
  return s+(body||gone(all.length?'Rien à faire dans les 30 prochains jours.':'Aucun plan préventif pour l’instant.'+(can('plan')?' Touchez « Ajouter un plan » pour commencer.':'')))}
 if(tab==='cal'){
  const ym=p.ym||now.slice(0,7),first=ym+'-01',last=C.addDays(C.addDays(first,1,'month'),-1,'day'),B={},R={},F0=(new Date(fromD(first)).getDay()+6)%7,n=+last.slice(8);
  all.forEach(x=>C.occurrences(D,x.g,first,last).forEach(d=>{(B[d]=B[d]||[]).push(x)}));C.live(D.t).filter(t=>!t.skip&&t.day>=first&&t.day<=last).forEach(t=>{(R[t.day]=R[t.day]||[]).push(t)});
  const sel=p.day&&p.day.slice(0,7)===ym?p.day:now.slice(0,7)===ym?now:'';let c='';for(let i=0;i<F0;i++)c+='<span></span>';
  for(let i=1;i<=n;i++){const d=ym+'-'+p2(i),a=(B[d]||[]).length,b=(R[d]||[]).length;c+='<button type="button" class="'+(d===now?'now ':'')+(a&&d<now?'late':'')+'" data-act="pday" data-d="'+d+'" aria-pressed="'+(d===sel)+'" aria-label="'+dd(d)+(a?', '+pl(a,'prévu'):'')+(b?', '+pl(b,'fait'):'')+'"><b>'+i+'</b>'+(a?'<i>'+a+'</i>':'')+(b?'<i class="ok">'+b+'</i>':'')+'</button>'}
  const M=new Date(fromD(first)).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
  s+='<div class="card mt"><div class="hd"><button type="button" class="b s t" data-act="pm" data-n="-1" aria-label="Mois précédent">'+ic('back')+'</button><h2>'+h(M.charAt(0).toUpperCase()+M.slice(1))+'</h2><button type="button" class="b s t" data-act="pm" data-n="1" aria-label="Mois suivant">'+ic('right')+'</button></div><div class="cal"><u>Lu</u><u>Ma</u><u>Me</u><u>Je</u><u>Ve</u><u>Sa</u><u>Di</u>'+c+'</div><p class="mute sm mt"><span class="cal lgd"><i>1</i></span> prévu &nbsp; <span class="cal lgd"><i class="ok">1</i></span> fait</p></div>';
  if(sel){const a=B[sel]||[],b=R[sel]||[];s+='<section><h2>'+dd(sel)+'</h2>'+(a.map(x=>prevCard(Object.assign({},x,{due:sel}))).join('')+b.map(runCard).join('')||gone('Rien ce jour-là.'))+'</section>'}
  return s}
 const q=C.norm(p.text),hit=a=>{const z=C.norm(a.join(' '));return !q||q.split(/\s+/).every(w=>z.indexOf(w)>=0)},find='<input type="search" data-ps placeholder="Plan, machine, technicien…" aria-label="Chercher dans le préventif" class="mt" value="'+h(p.text||'')+'">';
 if(tab==='plans'){const L=C.plans(D,{all:true}).filter(x=>hit([x.g.name,x.e.name,x.e.shortName,x.e.code,x.g.tech]));
  return s+find+'<div class="hd mt"><p class="b7">'+pl(L.length,'plan')+'</p><div class="wrap">'+(can('export')?btn('pxl','Excel','s t','xls'):'')+add+'</div></div>'+(L.slice(0,shown).map(prevCard).join('')||gone('Aucun plan ne correspond.'))+(L.length>shown?btn('more','Afficher plus','w mt t'):'')}
 const S=C.prevStats(D,{from:Date.now()-30*C.DAY}),K=(b,t,c)=>'<div class="k '+(c||'')+'"><b>'+b+'</b><span>'+t+'</span></div>',L=(p.nok?X:C.live(D.t)).filter(t=>hit([t.name,t.equipName,t.shortName,t.tech,t.obs])).sort((a,b)=>b.at-a.at);
 return s+'<section class="kp">'+K(S.rate==null?'—':num(S.rate*100,0)+' %','Réalisé à temps, 30 jours')+K(S.done+' / '+S.total,'Faits sur prévus, 30 jours')+K(S.late,'En retard',S.late?'r':'')+K(dur(S.min),'Temps passé, 30 jours')+'</section>'+find+'<div class="wrap mt"><button type="button" class="chip" data-act="pnok" aria-pressed="'+!!p.nok+'">Défauts à traiter ('+X.length+')</button></div><div class="mt">'+(L.slice(0,shown).map(runCard).join('')||gone(p.nok?'Aucun défaut à traiter.':'Aucun préventif enregistré.'))+'</div>'+(L.length>shown?btn('more','Afficher plus','w mt t'):'')},

plan(p){
 const g=D.g[p.id],e=g&&D.e[g.equipId];if(!g||g._del||!e||e._del||!canPrev())return gone('Ce plan n’existe plus.');view.t='Plan préventif';
 const due=C.planDue(D,g),on=g.active!==false,R=C.runsOf(D,g.id),id={id:g.id},next=on?C.occurrences(D,g,due,'2099-12-31').slice(1,4):[];
 return '<div class="card"><h2>'+h(g.name)+'</h2><p>'+h(eqLabel(e))+'</p><div class="wrap mt" style="align-items:center">'+(on?dueChip(due):'<span class="st">Suspendu</span>')+(g.stop?'<span class="lamp no"><i></i>Machine à l’arrêt</span>':'')+'</div><div class="mt">'+kv([['Prochaine date',dd(due)],['Périodicité',freq(g)],['Calcul des dates',g.mode==='done'?'À partir du dernier contrôle fait':'Dates fixes'],['Ensuite',next.map(dd).join(', ')],['Durée prévue',g.est?dur(g.est):''],['Technicien',g.tech||'Au premier disponible']])+'</div></div>'+
 '<div class="g3 mt">'+(on&&can('work')?btn('dorun','Faire maintenant','p','edit',id):'')+btn('equip','Fiche de la machine','','mach',{id:e.id})+'</div>'+
 (can('plan')?'<div class="wrap mt">'+btn('fplan','Modifier','s t','edit',id)+(on?btn('pmove','Reporter','s t','',id)+btn('pskip','Passer cette fois','s t','',id):'')+btn('pcopy','Copier vers d’autres machines','s t','copy',id)+btn('pon',on?'Suspendre':'Reprendre','s t','',id)+btn('pdelg','Supprimer','s d','',id)+'</div>':'')+
 '<div class="g2"><section class="card"><h2>Contrôles</h2>'+g.checks.map((c,i)=>'<div class="li"><div>'+(i+1)+'. '+h(c.t)+(c.num?'<small>'+h(lim(c))+'</small>':'')+'</div></div>').join('')+(g.notes?'<h3 class="mt">Consignes</h3><p style="white-space:pre-line">'+h(g.notes)+'</p>':'')+(g.parts.length?'<h3 class="mt">Pièces à prévoir</h3>'+g.parts.map(x=>'<div class="li"><div>'+x.qty+' × '+h((D.p[x.pid]||{}).ref)+'<small>'+h((D.p[x.pid]||{}).name)+' · en stock : '+stockTxt(x.pid)+'</small></div></div>').join(''):'')+'</section>'+
 '<section class="card"><h2>Reports</h2><div class="tl">'+((g.moves||[]).slice().sort((a,b)=>b.at-a.at).slice(0,20).map(x=>'<p>'+dd(x.from)+' → '+dd(x.to)+'<br>'+h(x.why)+'<small>'+dt(x.at)+' · '+h(x.by)+'</small></p>').join('')||'<p class="mute">Aucun report.</p>')+'</div></section></div>'+
 '<section><h2>Historique</h2>'+(R.slice(0,shown).map(runCard).join('')||gone('Jamais fait pour l’instant.'))+(R.length>shown?btn('more','Afficher plus','w mt t'):'')+'</section>'},

fplan(p){
 if(!can('plan'))return no();
 if(!form){const g=p.id&&D.g[p.id];if(p.id&&(!g||g._del))return gone('Ce plan n’existe plus.');form=g?Object.assign(C.clone(g),{start:C.planDue(D,g)}):{name:'',equipId:p.equipId||'',every:1,unit:'month',mode:'fixed',start:today(),est:'',tech:'',stop:false,notes:'',checks:[],parts:[]};['ck_t','ck_u','ck_a','ck_b'].forEach(k=>{form[k]=''})}
 const f=form,e=D.e[f.equipId],F=[['Jour',1,'day'],['Semaine',1,'week'],['Mois',1,'month'],['3 mois',3,'month'],['6 mois',6,'month'],['Année',12,'month']],sug=e?C.assist(D,{equipId:e.id,text:''}).prev.filter(x=>x.src==='rule'&&!f.checks.some(c=>c.t===x.text)).slice(0,4):[];
 return '<form data-sub="fplan">'+pkb('Machine','pkeq',eqLabel(e),'Choisir la machine')+tin('Que faut-il faire ?','name',f.name,'placeholder="Exemple : entretien mensuel"')+
 '<fieldset class="fd"><legend>Tous les combien ?</legend><div class="wrap">'+F.map(x=>'<button type="button" class="chip" data-act="pq" data-n="'+x[1]+'" data-u="'+x[2]+'" aria-pressed="'+(+f.every===x[1]&&f.unit===x[2])+'">'+x[0]+'</button>').join('')+'</div></fieldset><div class="g2">'+tin('Nombre','every',f.every,'type="number" min="1" max="999" inputmode="numeric"')+field('Unité','<select id="i_unit" name="unit">'+Object.keys(C.UNITS).map(u=>'<option value="'+u+'"'+(f.unit===u?' selected':'')+'>'+C.UNITS[u][1]+'</option>').join('')+'</select>','i_unit')+'</div>'+
 tin(f.id?'Prochaine date':'Première date','start',f.start,'type="date"')+'<fieldset class="fd"><legend>Si le contrôle est fait en retard</legend>'+seg('mode',f.mode,[['fixed','Garder les dates prévues'],['done','Repartir du jour où il est fait']])+'</fieldset>'+
 '<fieldset class="card fd"><legend class="stp">Contrôles à faire</legend>'+(f.checks.map((c,i)=>'<div class="li"><div>'+(i+1)+'. '+h(c.t)+(c.num?'<small>'+h(lim(c))+'</small>':'')+'</div>'+(i?btn('ckup','Monter','s t','',{i})+' &nbsp;':'')+btn('ckrm','Retirer','s d','',{i})+'</div>').join('')||'<p class="mute">Ajoutez au moins un contrôle.</p>')+
 tar('Nouveau contrôle <span class="opt">(un par ligne)</span>','ck_t',f.ck_t,2)+'<details class="mt"'+(f.ck_u||f.ck_a||f.ck_b?' open':'')+'><summary>C’est une mesure (pression, température…)</summary><div class="g3">'+tin('Unité','ck_u',f.ck_u,'placeholder="bar, °C, mm"')+tin('Minimum'+opt,'ck_a',f.ck_a,'inputmode="decimal"')+tin('Maximum'+opt,'ck_b',f.ck_b,'inputmode="decimal"')+'</div></details>'+btn('ckadd','Ajouter ce contrôle','mt','plus')+
 (sug.length?'<p class="mute sm mt">Idées générales pour cette machine, à valider :</p><div class="wrap mt">'+sug.map(x=>'<button type="button" class="chip" data-act="cksug" data-x="'+h(x.text)+'">+ '+h(x.text)+'</button>').join('')+'</div>':'')+'</fieldset>'+
 '<label class="ck fd"><input type="checkbox" name="stop"'+(f.stop?' checked':'')+'>La machine doit être arrêtée et consignée</label>'+
 '<div class="g2">'+tin('Durée prévue en minutes'+opt,'est',f.est||'','type="number" min="0" inputmode="numeric"')+'<div>'+pkb('Technicien'+opt,'pkpe',f.tech,'Au premier disponible','tech')+(f.tech?btn('notech','Personne en particulier','s t mt'):'')+'</div></div>'+partsField().replace('Pièces utilisées','Pièces à prévoir')+tar('Consignes'+opt,'notes',f.notes,3)+'<div class="stick"><button class="b p w">Enregistrer le plan</button></div></form>'},

dorun(p){
 const g=D.g[p.id],e=g&&D.e[g.equipId];if(!can('work'))return no();if(!g||g._del||!e||e._del)return gone('Ce plan n’existe plus.');
 if(!form)form={gid:g.id,due:C.planDue(D,g),tech:can('assign')?g.tech||me.name:me.name,start:Date.now(),end:0,res:{},parts:g.parts.filter(x=>D.p[x.pid]&&!D.p[x.pid]._del).map(x=>({pid:x.pid,qty:x.qty})),obs:'',photos:[],locked:false,minutes:''};
 const f=form,n=g.checks.filter(c=>f.res[c.id]||String(f['v_'+c.id]||'').trim()).length;
 return '<form data-sub="dorun"><h2>'+h(g.name)+'</h2><p class="mute">'+h(eqLabel(e))+' · prévu le '+dd(f.due)+'</p>'+(g.notes?'<div class="al i mt" style="white-space:pre-line">'+h(g.notes)+'</div>':'')+
 (g.stop?'<label class="ck al mt"><input type="checkbox" name="locked"'+(f.locked?' checked':'')+'>Machine arrêtée et consignée : j’ai vérifié</label>':'')+
 '<section><h2>Contrôles <span class="cnt">'+n+' / '+g.checks.length+'</span></h2>'+g.checks.map((c,i)=>{const r=f.res[c.id];return '<fieldset class="card" style="margin-bottom:10px"><legend class="stp"><i class="'+(r||String(f['v_'+c.id]||'').trim()?'on':'')+'">'+(i+1)+'</i>'+h(c.t)+'</legend>'+
  (c.num?(r==='na'?'':'<label class="f" for="i_v_'+h(c.id)+'">'+h(lim(c).charAt(0).toUpperCase()+lim(c).slice(1))+'</label><input id="i_v_'+h(c.id)+'" name="v_'+h(c.id)+'" inputmode="decimal" autocomplete="off" value="'+h(f['v_'+c.id])+'">')+'<div class="mt"><button type="button" class="chip" data-act="rk" data-i="'+h(c.id)+'" data-v="na" aria-pressed="'+(r==='na')+'">Sans objet</button></div>':
  '<div class="seg v3" role="radiogroup" aria-label="'+h(c.t)+'">'+[['ok','Bon'],['nok','Défaut'],['na','Sans objet']].map(o=>'<button type="button" role="radio" data-act="rk" data-i="'+h(c.id)+'" data-v="'+o[0]+'" aria-checked="'+(r===o[0])+'">'+o[1]+'</button>').join('')+'</div>')+'</fieldset>'}).join('')+'</section>'+
 tar('Observations <span class="opt">(obligatoire s’il y a un défaut)</span>','obs',f.obs,3)+photoField('Photos','photos')+partsField()+pkb('Technicien','pkpe',f.tech,'Choisir','tech')+'<div class="g2">'+tin('Début','start',isoT(f.start),'type="datetime-local"')+tin('Fin <span class="opt">(vide = maintenant)</span>','end',isoT(f.end),'type="datetime-local"')+'</div>'+tin('Temps passé en minutes <span class="opt">(vide = fin moins début)</span>','minutes',f.minutes,'type="number" min="0" inputmode="numeric"')+
 '<div class="stick"><button class="b p w">Enregistrer</button></div></form>'},

run(p){
 const t=D.t[p.id];if(!t||t._del||!canPrev())return gone('Cette fiche n’existe plus.');view.t='Préventif réalisé';
 const f=C.live(D.f).find(x=>x.tid===t.id),todo=t.nok&&!t.handled&&!f,W={ok:['done','Bon'],nok:['new','Défaut'],na:['','Sans objet']},id={id:t.id},co=can('cost')&&!t.skip?C.ivMin(t)/60*(+t.rate||0)+t.parts.reduce((s,x)=>s+x.qty*(+x.price||0),0):0;
 return '<div class="card"><h2>'+h(t.name)+'</h2><p>'+h(C.eqName(t))+'</p><div class="wrap mt">'+runStat(t)+'</div><div class="mt">'+kv([['Prévu le',dd(t.due)],['Fait le',t.skip?'':dd(t.day)],['Technicien',t.tech],['Début',dt(t.start)],['Fin',dt(t.end)],['Temps passé',t.skip?'':dur(C.ivMin(t))+(t.est?' (prévu : '+dur(t.est)+')':'')],['Coût',co?money(co):''],['Consignation',t.locked?'Machine arrêtée et consignée':''],['Échéances manquées',t.missed||''],['Pièces',(t.parts||[]).map(x=>x.qty+' × '+x.ref+' '+x.name).join('\n')],[t.skip?'Motif':'Observations',t.obs],['Enregistré par',t.by+', '+dt(t.at)],['Suite donnée',t.handled?t.handled.note+'\n'+t.handled.by+', '+dt(t.handled.at):'']])+'</div>'+(t.photos&&t.photos.length?'<div class="mt">'+thumbs(t.photos)+'</div>':'')+'</div>'+
 (todo&&(can('create')||can('plan'))?'<div class="g3 mt">'+(can('create')?btn('rdecl','Déclarer une panne','p','plus',id):'')+(can('plan')?btn('rhand','Noter la suite donnée','','edit',id):'')+'</div>':'')+(f?btn('fail','Ouvrir la panne '+h(f.no),'w mt','',{id:f.id}):'')+
 (t.res?'<section class="card"><h2>Contrôles</h2>'+t.res.map((r,i)=>'<div class="li"><div>'+(i+1)+'. '+h(r.t)+(r.v!=null?'<small>'+num(r.v,3)+' '+h(r.unit)+' · attendu : '+h(lim(Object.assign({num:true},r)))+'</small>':'')+'</div><span class="st '+W[r.r][0]+'">'+W[r.r][1]+'</span></div>').join('')+'</section>':'')+
 '<div class="wrap mt">'+(t.skip?'':btn('rpdf','Rapport PDF','s t','pdf',id))+(D.g[t.gid]&&!D.g[t.gid]._del?btn('plan','Voir le plan','s t','',{id:t.gid}):'')+(me.role==='admin'?btn('rdel','Supprimer','s d','',id):'')+'</div>'}
});

/* Une ligne = un contrôle. Unité ou limite remplie = une mesure. */
function addChecks(){const f=form,L=String(f.ck_t||'').split('\n').map(x=>x.trim()).filter(Boolean),m=!!(f.ck_u.trim()||f.ck_a.trim()||f.ck_b.trim());if(!L.length)return false;L.forEach(t=>f.checks.push(m?{id:C.uid(),t,num:true,unit:f.ck_u.trim(),min:f.ck_a.trim(),max:f.ck_b.trim()}:{id:C.uid(),t}));f.ck_t=f.ck_u=f.ck_a=f.ck_b='';return true}
const PREV={on:{
 ptab(d){view.p={tab:d.v,nok:d.nok?1:0};shown=40;redraw();m().scrollTop=0},pmine(){view.p.mine=!view.p.mine;redraw()},pnok(){view.p.nok=view.p.nok?0:1;redraw()},
 pm(d){view.p.ym=C.addDays((view.p.ym||today().slice(0,7))+'-01',+d.n,'month').slice(0,7);view.p.day='';redraw()},pday(d){view.p.day=d.d;redraw()},
 plan(d){go('plan',{id:d.id})},fplan(d){go('fplan',{id:d.id,equipId:d.e})},dorun(d){go('dorun',{id:d.id})},run(d){go('run',{id:d.id})},
 pq(d){keep();form.every=+d.n;form.unit=d.u;redraw()},notech(){keep();form.tech='';redraw()},
 ckadd(){keep();if(!addChecks())return toast('Écrivez d’abord le contrôle',true);redraw();$('i_ck_t').focus()},ckrm(d){keep();form.checks.splice(+d.i,1);redraw()},ckup(d){keep();const i=+d.i,c=form.checks.splice(i,1)[0];form.checks.splice(i-1,0,c);redraw()},cksug(d){keep();form.checks.push({id:C.uid(),t:d.x});redraw()},
 rk(d){keep();form.res[d.i]=form.res[d.i]===d.v?'':d.v;redraw()},
 async pmove(d){const g=D.g[d.id],v=await new Promise(ok=>{openDlg('<form id="pmf"><h2>Reporter ce préventif</h2><p class="mt mute">Les dates suivantes partiront de la nouvelle date.</p>'+tin('Nouvelle date','d',C.planDue(D,g),'type="date"')+tin('Motif','w','')+'<div class="row">'+btn('dlgx','Retour')+'<button class="b p">Reporter</button></div></form>','',()=>ok(null));$('pmf').onsubmit=e=>{e.preventDefault();const r=[e.target.d.value,e.target.w.value];dlgBack=null;closeDlg();ok(r)}});if(v&&await act('planMove',[d.id,v[0],v[1]],'Date changée'))redraw()},
 async pskip(d){const n=await ask('Passer ce préventif cette fois ?','Passer',{input:'Motif',danger:true,sub:'Il sera compté comme non fait dans les indicateurs.'});if(n&&await act('planRun',[d.id,{skip:true,obs:n}],'Passé, prochaine date calculée'))redraw()},
 async pcopy(d){const g=D.g[d.id],v=await pick({title:'Copier vers quelles machines ?',multi:true,items:eqItems().filter(e=>e.id!==g.equipId)});if(v&&v.length&&await act('planCopy',[d.id,v],pl(v.length,'plan copié','plans copiés')))redraw()},
 async pon(d){const on=D.g[d.id].active===false;if(await act('planOn',[d.id,on],on?'Plan repris':'Plan suspendu'))redraw()},
 async pdelg(d){if(await ask('Supprimer ce plan ?','Supprimer',{danger:true,sub:'Les contrôles déjà faits restent dans l’historique.'})&&await act('delPlan',[d.id],'Plan supprimé'))back()},
 async rhand(d){const n=await ask('Quelle suite a été donnée ?','Enregistrer',{input:'Suite donnée'});if(n&&await act('runHandled',[d.id,n],'Suite enregistrée'))redraw()},
 rdecl(d){const t=D.t[d.id];go('decl',{equipId:t.equipId,tid:t.id,desc:'Trouvé pendant « '+t.name+' » : '+t.obs})},
 async rdel(d){if(await ask('Supprimer cet enregistrement ?','Supprimer',{danger:true,sub:'Le contrôle redevient à faire et les pièces reviennent en stock.'})&&await act('delRun',[d.id],'Enregistrement supprimé'))back()},
 rpdf(d){return pdfRun(D.t[d.id])},pxl(){xlsPrev()}
},sub:{
 async fplan(){grab();addChecks();if(await act('plan',[form],'Plan enregistré'))back();else redraw()},
 async dorun(){grab();const f=form,res={};D.g[f.gid].checks.forEach(c=>{res[c.id]={r:f.res[c.id],v:f['v_'+c.id]}});const r=await act('planRun',[f.gid,{due:f.due,tech:f.tech,start:f.start,end:f.end||Date.now(),res,parts:f.parts,obs:f.obs,photos:f.photos,locked:f.locked,minutes:f.minutes}]);
  if(r){form=null;hist=hist.filter(x=>x.v!=='plan'||x.p.id!==f.gid);view={v:'run',p:{id:r.id}};render();m().scrollTop=0;toast(r.nok?'Enregistré avec '+pl(r.nok,'défaut'):'Préventif enregistré')}}
}};
