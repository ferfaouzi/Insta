'use strict';
/* Analyse des causes : 5 pourquoi, cause racine, actions suivies, efficacité mesurée sur les vraies pannes. Les règles sont dans core.js. */
const canRca=()=>can('stats')||can('work');
const RST={late:['new','Action en retard'],open:['progress','En cours'],check:['check','À vérifier'],back:['new','Pas efficace, à reprendre'],done:['done','Efficace, terminée']};
const people=()=>Array.from(new Set([me.name].concat(techs(),C.live(D.u).filter(u=>u.active!==false).map(u=>u.name)))).sort(cmp);
const rcaCard=n=>{const s=RST[C.rcaState(n)],k=n.acts.filter(a=>a.done).length;return '<button type="button" class="it" data-act="rca" data-id="'+h(n.id)+'"><span class="bd"><span class="t">'+h(n.title)+'</span><span>'+h([C.eqName(n),n.type].filter(Boolean).join(' · '))+'</span><span class="m">'+(n.acts.length?k+' / '+pl(n.acts.length,'action')+(k<n.acts.length?' · prochaine : '+dd(n.acts.filter(a=>!a.done).map(a=>a.due).sort()[0]):''):'Aucune action')+'</span><span class="f"><span class="st '+s[0]+'">'+s[1]+'</span></span></span></button>'};
const actRow=(n,a,own)=>'<div class="li"><div>'+h(a.t)+'<small>'+h(a.who)+' · pour le '+dd(a.due)+'</small>'+(a.done?'<small>Fait le '+dt(a.done.at)+' par '+h(a.done.by)+(a.done.note?' : '+h(a.done.note):'')+'</small>':'')+(own?'<small>'+h(C.eqName(n))+' · '+h(n.title)+'</small>':'')+'</div>'+(a.done?'<span class="st done">Fait</span>':a.due<today()?'<span class="st new">En retard</span>':'')+(!a.done&&C.mayAct(me,a)?' '+btn('rcdone','Fait','s p','',{id:n.id,a:a.id}):'')+'</div>';
/* Actions qui me sont confiées, pour l'accueil. */
const myActs=()=>{const o=[];C.live(D.n).forEach(n=>n.acts.forEach(a=>{if(!a.done&&a.who===me.name)o.push([n,a])}));return o.sort((x,y)=>x[1].due<y[1].due?-1:1)};
const effTxt=x=>x?pl(x.before,'panne')+' en '+pl(x.days,'jour')+' avant, '+pl(x.after,'panne')+' en '+pl(x.days,'jour')+' après':'';

Object.assign(VIEWS,{
rcas(p){
 if(!canRca())return no();const all=C.live(D.n),O={late:0,back:1,check:2,open:3,done:4},L=all.filter(n=>!p.tab===(C.rcaState(n)!=='done')).sort((a,b)=>O[C.rcaState(a)]-O[C.rcaState(b)]||b.createdAt-a.createdAt),done=new Set(all.filter(n=>C.rcaState(n)!=='done').map(n=>n.equipId+'|'+n.type)),R=p.tab?[]:C.repeated(D,Date.now(),90).filter(r=>r.equipId&&!done.has(r.equipId+'|'+r.type.fr));
 return '<div class="hd"><div class="wrap">'+[['','En cours'],['1','Terminées']].map(x=>'<button type="button" class="chip" data-act="rctab" data-v="'+x[0]+'" aria-pressed="'+((p.tab||'')===x[0])+'">'+x[1]+'</button>').join('')+'</div>'+(can('rca')?btn('nav','Nouvelle','s p','plus',{v:'frca'}):'')+'</div><section>'+(L.slice(0,shown).map(rcaCard).join('')||gone(p.tab?'Aucune analyse terminée.':'Aucune analyse en cours.'))+(L.length>shown?btn('more','Afficher plus','w mt t'):'')+'</section>'+
 (R.length?'<section class="card"><h2>Pannes répétitives sans analyse</h2>'+R.slice(0,10).map(r=>'<div class="li"><div>'+h(r.name)+'<small>'+h(r.type.fr)+' · '+r.n+' fois en 90 jours, '+dur(r.min)+' d’arrêt</small></div>'+(can('rca')?btn('rcnew','Analyser','s t','',{e:r.equipId,y:r.type.fr}):'')+'</div>').join('')+'</section>':'')},

rca(p){
 const n=D.n[p.id];if(!n||n._del||!canRca())return gone('Cette analyse n’existe plus.');view.t='Analyse de cause';
 const st=C.rcaState(n),F=C.rcaFails(D,n),x=C.rcaEffect(D,n),id={id:n.id},left=n.acts.filter(a=>!a.done).length,ok=n.root&&n.acts.length&&!left;
 return '<div class="card"><h2>'+h(n.title)+'</h2><p>'+h([C.eqName(n),n.type].filter(Boolean).join(' · '))+'</p><div class="wrap mt"><span class="st '+RST[st][0]+'">'+RST[st][1]+'</span></div><div class="mt">'+kv([['Constat',n.problem],['Ouverte par',n.by+', '+dt(n.createdAt)],['Pannes avant et après les actions',effTxt(x)],['Verdict',n.closed?(n.closed.ok?'Efficace':'Pas efficace')+', '+n.closed.by+', '+dt(n.closed.at)+'\n'+n.closed.note:'']])+'</div></div>'+
 (can('rca')?'<div class="g3 mt">'+(ok&&!n.closed?btn('rcclose','Efficace','g','',{id:n.id,ok:1})+btn('rcclose','Pas efficace','','',{id:n.id}):'')+btn('frca','Modifier',ok&&!n.closed?'t':'p','edit',id)+'</div>'+(!ok&&!n.closed?'<p class="mute sm mt">Le verdict sera possible quand la cause racine sera écrite et toutes les actions faites.</p>':''):'')+
 '<div class="g2"><section class="card"><h2>Pourquoi ?</h2>'+(n.whys.map((w,i)=>'<div class="li"><div><small>Pourquoi '+(i+1)+'</small>'+h(w.t)+'</div></div>').join('')||'<p class="mute">Pas encore rempli.</p>')+'<div class="mt">'+kv([['Cause racine',n.root||'À trouver'],['Famille',C.CAUSES[n.cat]||'']])+'</div></section><section class="card"><h2>Actions</h2>'+(n.acts.map(a=>actRow(n,a)).join('')||'<p class="mute">Aucune action.</p>')+'</section></div>'+
 '<section><h2>Pannes concernées <span class="cnt">'+F.length+'</span></h2>'+(F.slice(0,shown).map(failCard).join('')||gone('Aucune panne de ce type enregistrée.'))+(F.length>shown?btn('more','Afficher plus','w mt t'):'')+'</section><div class="wrap mt">'+btn('rcpdf','Rapport PDF','s t','pdf',id)+(D.e[n.equipId]&&!D.e[n.equipId]._del?btn('equip','Fiche de la machine','s t','mach',{id:n.equipId}):'')+(can('rca')?btn('rcdel','Supprimer','s d','',id):'')+'</div>'},

frca(p){
 if(!can('rca'))return no();
 if(!form){const n=p.id&&D.n[p.id];if(p.id&&(!n||n._del))return gone('Cette analyse n’existe plus.');form=n?C.clone(n):{title:'',equipId:p.equipId||'',type:p.type||'',problem:p.problem||'',whys:[],root:'',cat:'',acts:[],fid:p.fid||''};for(let i=0;i<5;i++)form['w'+i]=(form.whys[i]||{t:''}).t;form.ac_t='';form.ac_w='';form.ac_d=C.addDays(today(),7,'day')}
 const f=form,e=D.e[f.equipId],types=cfg().faults.map(t=>t.fr);let n=1;for(let i=0;i<5;i++)if(f['w'+i])n=Math.min(5,i+2);
 return '<form data-sub="frca">'+pkb('Machine','pkeq',eqLabel(e),'Choisir la machine')+sel('Type de panne','type',f.type,types,'Tous les types')+tin('Titre','title',f.title,'placeholder="Exemple : fuites répétées du vérin"')+tar('Que constate-t-on ?'+opt,'problem',f.problem,2)+
 '<fieldset class="card fd"><legend class="stp">Pourquoi ?</legend><p class="mute sm">Répondez, puis demandez « pourquoi ? » à la réponse, jusqu’à la vraie cause.</p>'+Array.from({length:n},(_,i)=>tin('Pourquoi '+(i+1),'w'+i,f['w'+i])).join('')+(n<5?btn('rcwhy','Pourquoi suivant','s t mt','plus'):'')+'</fieldset>'+
 tar('Cause racine <span class="opt">(peut être remplie plus tard)</span>','root',f.root,2)+'<fieldset class="fd"><legend>Famille de cause</legend><div class="wrap">'+Object.keys(C.CAUSES).map(k=>'<button type="button" class="chip" data-act="rccat" data-v="'+k+'" aria-pressed="'+(f.cat===k)+'">'+C.CAUSES[k]+'</button>').join('')+'</div></fieldset>'+
 '<fieldset class="card fd"><legend class="stp">Actions</legend>'+(f.acts.map((a,i)=>'<div class="li"><div>'+h(a.t)+'<small>'+h(a.who)+' · pour le '+dd(a.due)+(a.done?' · fait':'')+'</small></div>'+(a.done?'':btn('rcrm','Retirer','s d','',{i}))+'</div>').join('')||'<p class="mute">Ce qui empêchera la panne de revenir.</p>')+tin('Nouvelle action','ac_t',f.ac_t)+'<div class="g2">'+sel('Responsable','ac_w',f.ac_w,people(),'Choisir')+tin('Pour le','ac_d',f.ac_d,'type="date"')+'</div>'+btn('rcadd','Ajouter cette action','mt','plus')+'</fieldset><div class="stick"><button class="b p w">Enregistrer l’analyse</button></div></form>'}
});
Object.assign(TITLES,{rcas:'Analyse des causes',rca:'Analyse de cause',frca:'Analyse de cause'});Object.assign(TAB,{rca:'rcas',frca:'rcas'});FORMS.push('frca');
BIG.splice(1,0,['rcas','Causes','warn','stats']);
/* Lit la ligne d'action en cours de saisie. null = incomplète. */
function addAct(){const f=form;if(!f.ac_t.trim())return true;if(!f.ac_w){toast('Choisissez le responsable de l’action',true);return null}if(!C.isDay(f.ac_d)){toast('Indiquez la date de l’action',true);return null}f.acts.push({id:C.uid(),t:f.ac_t.trim(),who:f.ac_w,due:f.ac_d,done:null});f.ac_t='';return true}
async function pdfRca(n){
 const F=C.rcaFails(D,n),x=C.rcaEffect(D,n),p=new Export.Pdf({title:'Analyse de cause · '+n.title,sub:[cfg().company,C.eqName(n)].filter(Boolean).join(' · ')});
 p.kpi([['État',RST[C.rcaState(n)][1]],['Pannes concernées',String(F.length)],['Arrêt total',dur(F.reduce((s,f)=>s+C.downtime(f),0))],['Actions faites',n.acts.filter(a=>a.done).length+' / '+n.acts.length]]);
 p.h2('Constat');p.kv([['Machine',n.equipName],['Nom court',n.shortName],['Type de panne',n.type||'Tous'],['Ouverte par',n.by+', '+dt(n.createdAt)]]);if(n.problem)p.para(n.problem);
 p.h2('Pourquoi ?');n.whys.forEach((w,i)=>p.para((i+1)+'. '+w.t));p.para('Cause racine',10,1);p.para((n.root||'À trouver')+(n.cat?' ('+C.CAUSES[n.cat]+')':''));
 if(n.acts.length){p.h2('Actions');p.table(['Action','Responsable','Pour le','Fait'],n.acts.map(a=>[a.t,a.who,dd(a.due),a.done?dt(a.done.at)+', '+a.done.by+(a.done.note?' : '+a.done.note:''):'']),[6,3,2,4])}
 if(x||n.closed){p.h2('Efficacité');if(x)p.para(effTxt(x));if(n.closed)p.para((n.closed.ok?'Efficace':'Pas efficace')+' : '+n.closed.note+' ('+n.closed.by+', '+dt(n.closed.at)+')')}
 if(F.length){p.h2('Pannes concernées');p.table(['N°','Date','Type','Arrêt','Technicien'],F.slice(0,60).map(f=>[f.no,dt(f.downSince),f.type?f.type.fr:'',dur(C.downtime(f)),techOf(f)]),[2,3,5,2,3])}
 out('analyse-cause-'+iso(n.createdAt)+'.pdf',PDF,p.out(FOOT()))}
const RCA={on:{
 rctab(d){view.p.tab=d.v;shown=40;redraw()},rca(d){go('rca',{id:d.id})},frca(d){go('frca',{id:d.id})},rcnew(d){go('frca',{equipId:d.e,type:d.y})},
 rcfail(d){const f=D.f[d.id];go('frca',{equipId:f.equipId,type:f.type?f.type.fr:'',problem:f.desc||'',fid:f.id})},
 rccat(d){keep();form.cat=form.cat===d.v?'':d.v;redraw()},rcwhy(){keep();let i=0;while(i<5&&form['w'+i].trim())i++;if(i>4)return;if($('i_w'+i))toast('Répondez d’abord au pourquoi '+(i+1),true);else redraw();$('i_w'+i).focus()},
 rcadd(){keep();if(!form.ac_t.trim())return toast('Écrivez d’abord l’action',true);if(addAct())redraw()},rcrm(d){keep();form.acts.splice(+d.i,1);redraw()},
 async rcdone(d){const v=await new Promise(ok=>{openDlg('<form id="rdf"><h2>Action faite ?</h2>'+tin('Remarque'+opt,'n','')+'<div class="row">'+btn('dlgx','Retour')+'<button class="b p">Fait</button></div></form>','',()=>ok(null));$('rdf').onsubmit=e=>{e.preventDefault();const r=e.target.n.value;dlgBack=null;closeDlg();ok(r)}});if(v!==null&&await act('rcaAct',[d.id,d.a,v],'Action faite'))redraw()},
 async rcclose(d){const x=C.rcaEffect(D,D.n[d.id]),v=await ask(d.ok?'La cause est supprimée ?':'La panne revient toujours ?','Enregistrer',{input:'Qu’avez-vous constaté',sub:effTxt(x)});if(v&&await act('rcaClose',[d.id,!!d.ok,v],'Verdict enregistré'))redraw()},
 async rcdel(d){if(await ask('Supprimer cette analyse ?','Supprimer',{danger:true})&&await act('delRca',[d.id],'Analyse supprimée'))back()},rcpdf(d){return pdfRca(D.n[d.id])}
},sub:{async frca(){grab();if(!addAct())return;const f=form,r=await act('rca',[Object.assign({},f,{whys:[0,1,2,3,4].map(i=>f['w'+i])})],'Analyse enregistrée');if(r){if(f.id)back();else{form=null;view={v:'rca',p:{id:r.id}};render();m().scrollTop=0}}else redraw()}}};
