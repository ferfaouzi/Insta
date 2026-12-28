/* Synchronisation en direct : après chaque enregistrement, le serveur envoie « il y a du nouveau » sur Supabase Realtime (WebSocket).
   Le message ne contient aucune donnée : chaque appareil relit ensuite le serveur avec sa propre session et ses propres droits. */
export function makeLive({url,anon,service,schema,get=fetch}){
 let t='';const topic=async()=>t=t||'bt-'+Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('direct|'+schema+'|'+service))),x=>x.toString(16).padStart(2,'0')).join('').slice(0,32);
 return {
  /* Donné seulement à une personne connectée. */
  async info(){return anon?{url:url.replace(/^http/,'ws')+'/realtime/v1/websocket?vsn=1.0.0&apikey='+encodeURIComponent(anon),topic:await topic()}:{}},
  async send(){const r=await get(url+'/realtime/v1/api/broadcast',{method:'POST',headers:{apikey:service,Authorization:'Bearer '+service,'Content-Type':'application/json'},body:JSON.stringify({messages:[{topic:await topic(),event:'maj',payload:{}}]})});await r.text();if(!r.ok)throw new Error('direct '+r.status)}}}
