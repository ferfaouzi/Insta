'use strict';
const path=require('path'),fs=require('fs');let pw;try{pw=require('playwright')}catch(e){pw=require(process.env.PLAYWRIGHT||'/opt/node-tools/node_modules/playwright')}
const PAGE='file://'+path.join(__dirname,'../app/src/main/assets/index.html');let bad=0,n=0;
const ok=(c,t)=>{n++;if(!c)bad++;console.log((c?'ok   ':'ÉCHEC ')+t)};
async function open(b,o={}){const c=await b.newContext({viewport:o.size||{width:393,height:851},acceptDownloads:true,colorScheme:o.dark?'dark':'light',hasTouch:!!o.touch});const p=await c.newPage();p.setDefaultTimeout(6000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_/.test(m.text()))p.errs.push(m.text())});
 if(o.init)await p.addInitScript(o.init,o.arg);await p.goto(o.url||PAGE);await p.waitForFunction(()=>window._ready);return p}
async function login(p,l='admin',w='Insta2027!',nw='Atelier2027'){await p.fill('#i_login',l);await p.fill('#i_pass',w);await p.click('form button');await p.waitForFunction(()=>document.querySelector('#i_n1')||document.querySelector('nav'));if(await p.locator('#i_n1').count()){await p.fill('#i_n1',nw);await p.fill('#i_n2',nw);await p.click('form button');await p.waitForSelector('nav');await p.waitForTimeout(150);if(await p.locator('#rcode').count()){p.code=await p.textContent('#rcode');await p.click('#dlg button')}}}
/* Montre l'interface complète aussi aux autres rôles : les écrans de l'administrateur restent ainsi vérifiés avec des droits différents. L'interface réelle des agents est dans ui-13 et ui-15. */
const full=p=>p.addInitScript(()=>document.addEventListener('DOMContentLoaded',()=>{window.agentOn=()=>false})).then(()=>p.evaluate(()=>{window.agentOn=()=>false}));
const act=(p,a,x='')=>p.click('[data-act="'+a+'"]'+x+':visible');
const pick=async(p,t)=>{if(await p.locator('#ps').count())await p.fill('#ps',t);await p.locator('#dlg .ls button',{hasText:t}).first().click()};
const nav=(p,v)=>p.evaluate(x=>ON.nav({v:x}),v).then(()=>p.waitForTimeout(60));
const toast=async(p,re)=>{try{await p.waitForFunction(s=>{const t=document.querySelector('#toast');return !t.hidden&&new RegExp(s,'i').test(t.textContent)},re.source,{timeout:5000});return true}catch(e){console.log('   message affiché :',await p.textContent('#toast'));return false}};
/* Signe dans le cadre, à la souris. */
const sign=async p=>{const c=p.locator('canvas.sign');await c.scrollIntoViewIfNeeded();const q=await c.boundingBox();await p.mouse.move(q.x+20,q.y+30);await p.mouse.down();for(const [x,y] of [[60,90],[100,25],[140,95],[190,40]])await p.mouse.move(q.x+x,q.y+y);await p.mouse.up()};
/* Choisit l'équipe ; clôture le BT affiché (écran « Clôturer le BT »). */
const team=(p,t)=>act(p,'seg','[data-k=team][data-val='+t+']');
const site=(p,n)=>act(p,'seg','[data-k=site][data-val="Site '+n+'"]');
const shut=async(p,t,report)=>{await act(p,'fcl');if(!await p.inputValue('#i_start'))await p.fill('#i_start',await p.evaluate(()=>isoT(D.f[view.p.id].downSince)));if(await p.locator('[data-k=site]').count())await site(p,1);await p.fill('#i_report',report||'réglé');await team(p,t);await sign(p);await p.click('main form .stick button')};
const end=(p)=>{p.forEach(x=>ok(!x.errs.length,'aucune erreur JavaScript'+(x.errs.length?' : '+x.errs.join(' | '):'')));console.log(n-bad+'/'+n+' réussis');process.exitCode=bad?1:0};
module.exports={full,pw,ok,open,login,act,pick,nav,toast,sign,team,site,shut,end,PAGE};
