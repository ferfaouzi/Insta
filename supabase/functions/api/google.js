/* Connexion Google (OpenID Connect) : le jeton d'identité est vérifié ici, sur le serveur, avec les clés publiques de Google.
   Aucun secret : seul l'identifiant client est nécessaire, et il est public. */
const te=s=>new TextEncoder().encode(s);
const b64u=s=>{const t=atob(String(s).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(t,c=>c.charCodeAt(0))};
const json=s=>JSON.parse(new TextDecoder().decode(b64u(s)));
const url64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
let keys=null,until=0;
async function keyFor(kid,get){if(!keys||Date.now()>until||!keys.some(k=>k.kid===kid)){const r=await get('https://www.googleapis.com/oauth2/v3/certs');if(!r.ok)throw new Error('clés Google '+r.status);keys=(await r.json()).keys;until=Date.now()+36e5}return keys.find(k=>k.kid===kid)}
/* Rend {sub,email,name,nonce} si le jeton est vrai, sinon null. */
export async function verifyGoogle(token,client,get=fetch){
 const p=String(token||'').split('.');if(p.length!==3||token.length>8000)return null;let h,c;try{h=json(p[0]);c=json(p[1])}catch(e){return null}
 if(h.alg!=='RS256'||typeof h.kid!=='string')return null;const k=await keyFor(h.kid,get);if(!k)return null;
 const key=await crypto.subtle.importKey('jwk',{kty:k.kty,n:k.n,e:k.e,alg:'RS256',ext:true},{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 let ok=false;try{ok=await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,b64u(p[2]),te(p[0]+'.'+p[1]))}catch(e){return null}
 const now=Date.now()/1000;
 if(!ok||c.aud!==client||['https://accounts.google.com','accounts.google.com'].indexOf(c.iss)<0||!(c.exp>now-30)||!(c.iat<now+300)||c.email_verified!==true||typeof c.sub!=='string'||!c.sub||typeof c.email!=='string')return null;
 return {sub:c.sub,email:c.email.trim().toLowerCase(),name:String(c.name||''),nonce:String(c.nonce||'')}}
/* Valeur à usage unique, signée par le serveur : elle empêche de rejouer un ancien jeton. */
const hmac=async(secret,s)=>url64(await crypto.subtle.sign('HMAC',await crypto.subtle.importKey('raw',te(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']),te(s)));
export const newNonce=async secret=>{const s=Math.floor(Date.now()/1000)+'.'+url64(crypto.getRandomValues(new Uint8Array(12)));return s+'.'+await hmac(secret,'g|'+s)};
export const goodNonce=async(secret,n)=>{const p=String(n).split('.');if(p.length!==3||!(+p[0]>Date.now()/1000-900))return false;return await hmac(secret,'g|'+p[0]+'.'+p[1])===p[2]};
