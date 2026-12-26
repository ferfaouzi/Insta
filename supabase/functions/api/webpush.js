/* Notifications Web Push : chiffrement du message (RFC 8291, aes128gcm) et signature du serveur (RFC 8292, VAPID).
   Google, Mozilla, Apple ou Microsoft transportent le message sans pouvoir le lire. */
const te=s=>new TextEncoder().encode(s),S=crypto.subtle,EC={name:'ECDH',namedCurve:'P-256'},SG={name:'ECDSA',namedCurve:'P-256'};
export const b64=u=>{let s='';new Uint8Array(u).forEach(x=>{s+=String.fromCharCode(x)});return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
export const unb64=s=>Uint8Array.from(atob(String(s).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const join=(...L)=>{const o=new Uint8Array(L.reduce((n,x)=>n+x.length,0));let i=0;L.forEach(x=>{o.set(x,i);i+=x.length});return o};
const hkdf=async(salt,ikm,info,n)=>new Uint8Array(await S.deriveBits({name:'HKDF',hash:'SHA-256',salt,info},await S.importKey('raw',ikm,'HKDF',false,['deriveBits']),n*8));

export async function newKey(){const k=await S.generateKey(SG,true,['sign','verify']);return JSON.stringify({priv:await S.exportKey('jwk',k.privateKey),pub:b64(await S.exportKey('raw',k.publicKey))})}

export async function encrypt(text,p256dh,auth){
 const ua=unb64(p256dh),me=await S.generateKey(EC,true,['deriveBits']),pub=new Uint8Array(await S.exportKey('raw',me.publicKey)),salt=crypto.getRandomValues(new Uint8Array(16));
 const shared=new Uint8Array(await S.deriveBits({name:'ECDH',public:await S.importKey('raw',ua,EC,false,[])},me.privateKey,256));
 const ikm=await hkdf(unb64(auth),shared,join(te('WebPush: info\0'),ua,pub),32),cek=await hkdf(salt,ikm,te('Content-Encoding: aes128gcm\0'),16),nonce=await hkdf(salt,ikm,te('Content-Encoding: nonce\0'),12);
 const body=new Uint8Array(await S.encrypt({name:'AES-GCM',iv:nonce},await S.importKey('raw',cek,'AES-GCM',false,['encrypt']),join(te(text),new Uint8Array([2]))));
 return join(salt,new Uint8Array([0,0,16,0,pub.length]),pub,body)}

export async function sign(key,endpoint,site,now=Date.now()){
 const j=o=>b64(te(JSON.stringify(o))),head=j({typ:'JWT',alg:'ES256'})+'.'+j({aud:new URL(endpoint).origin,exp:Math.floor(now/1000)+12*3600,sub:site});
 const sig=await S.sign({name:'ECDSA',hash:'SHA-256'},await S.importKey('jwk',key.priv,SG,false,['sign']),te(head));return 'vapid t='+head+'.'+b64(sig)+', k='+key.pub}

/* Rend le code du service : 201 envoyé, 404 ou 410 appareil disparu. */
export async function deliver(key,sub,msg,site){
 const r=await fetch(sub.endpoint,{method:'POST',redirect:'manual',signal:AbortSignal.timeout(10000),headers:{Authorization:await sign(key,sub.endpoint,site),'Content-Encoding':'aes128gcm','Content-Type':'application/octet-stream',TTL:String(msg.ttl||43200),Urgency:msg.urgent?'high':'normal'},body:await encrypt(JSON.stringify(msg),sub.p256dh,sub.auth)});
 if(r.body)await r.body.cancel();return r.status}
