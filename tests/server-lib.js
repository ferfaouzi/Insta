'use strict';
/* Le vrai serveur (supabase/functions/api/api.js) sur un PostgreSQL de test. PG_URL : base jetable, elle est vidée à chaque lancement. */
const http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),as=path.join(root,'app/src/main/assets');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/manifest+json'};
async function start(o={}){
 const PG=process.env.PG_URL||'postgres://postgres:test@127.0.0.1:5432/pannes_test';if(!/127\.0\.0\.1|localhost/.test(PG))throw new Error('PG_URL doit être une base locale de test');
 const db=o.db||'t'+process.pid+Math.random().toString(36).slice(2,7),postgres=require('postgres'),adm=postgres(PG,{max:1,onnotice(){}});await adm.unsafe('create database '+db);
 for(const r of ['anon','authenticated'])await adm.unsafe("do $$ begin if not exists(select 1 from pg_roles where rolname='"+r+"') then create role "+r+" login password 'x'; end if; exception when others then null; end $$");
 const u=new URL(PG);u.pathname='/'+db;const sql=postgres(u.href,{max:1,prepare:false,onnotice(){}});const mdir=path.join(root,'supabase/migrations'),mig=async()=>{for(const f of fs.readdirSync(mdir).sort())await sql.unsafe(fs.readFileSync(path.join(mdir,f),'utf8'))};await mig();
 const {makeApi}=await import('file://'+path.join(root,'supabase/functions/api/api.js')),store=new Map(),errors=[],later=[];
 const mk=pass=>makeApi({sql,Core:require(path.join(as,'core.js')),Seed:o.online?{docs:()=>require(path.join(as,'seed.js')).online()}:require(path.join(as,'seed.js')),adminPass:pass,photos:{async put(i,d){if(!store.has(i))store.set(i,d)},async get(i){return store.get(i)||''}},log:e=>errors.push(e),later:p=>later.push(p),pushHost:o.pushHost,google:o.google,googleGet:o.googleGet,live:o.live});
 let api=mk('adminPass' in o?o.adminPass:'Depart2027');
 const srv=http.createServer((q,s)=>{const a=[];q.on('data',c=>a.push(c)).on('end',async()=>{const p=new URL(q.url,'http://x').pathname;
  if(p.startsWith('/api/')){const r=await api(new Request('http://x'+q.url,{method:q.method,headers:{...q.headers,'x-forwarded-for':q.headers['x-forwarded-for']||'10.0.0.1'},body:a.length?Buffer.concat(a):undefined}));s.writeHead(r.status,Object.fromEntries(r.headers));return s.end(Buffer.from(await r.arrayBuffer()))}
  let f=path.join(o.web||as,p==='/'?'index.html':path.normalize(p));if(!fs.existsSync(f))f=path.join(root,'web',path.normalize(p));if(!(f.startsWith(o.web||as)||f.startsWith(path.join(root,'web')))||!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','X-Version':'__VERSION__'});s.end(fs.readFileSync(f))})});
 await new Promise(r=>srv.listen(o.port||0,'127.0.0.1',r));
 return {url:'http://127.0.0.1:'+srv.address().port,sql,pg:u,errors,mig,sent:()=>Promise.all(later),setPass(p){api=mk(p)},async stop(){srv.closeAllConnections();srv.close();await sql.end();await adm.unsafe('drop database '+db+' with (force)');await adm.end()}}}
module.exports={start};
