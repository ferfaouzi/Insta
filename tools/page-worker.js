// Page Web (Cloudflare Pages, projet pannes-tkyaxj). Elle sert les fichiers du dépôt public, figés sur un commit.
// __COMMIT__, __STOP__, __API__ (https://xxx.supabase.co) et __FN__ (/functions/v1 ou /functions/v1/api-test) sont remplacés par tools/page.sh.
const RAW = 'https://raw.githubusercontent.com/ferfaouzi/insta/__COMMIT__/';
const API = '__API__', FN = '__FN__', TEST = FN !== '/functions/v1';
const VERSION = '__COMMIT__'.slice(0, 12);
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', txt: 'text/plain; charset=utf-8', woff2: 'font/woff2', png: 'image/png', webmanifest: 'application/manifest+json; charset=utf-8' };
const APP = ['index.html', 'boot.js', 'bt.js', 'feuille.js', 'agent.js', 'admin.js', 'chef.js', 'rapport.js', 'qualite.js', 'docs.js', 'echange.js', 'langues.js', 'app.js', 'camera.js', 'core.js', 'export.js', 'files.js', 'import.js', 'notif.js', 'prev.js', 'rca.js', 'store.js', 'style.css', 'ui.js', 'views.js', 'zxing.js', 'zxing-LICENSE.txt', 'fonts/latin-400.woff2', 'fonts/latin-600.woff2', 'fonts/latin-700.woff2', 'fonts/LICENSE.txt'];
const WEB = ['sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const FIXED = {
  'config.js': 'window.CONFIG={server:"' + API + FN + '",region:"eu-west-1"' + (TEST ? ',test:true' : '') + '};',
  'seed.js': 'self.Seed={docs:function(){return []},admin:{pw:{}}};',
};
// Retour à une version sans fonctionnement hors ligne : ce programme efface les fichiers gardés sur les appareils, puis se retire.
const STOP = '__STOP__' === 'retrait';
const BYE = `self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.indexOf('pannes-') === 0) await caches.delete(k);
  const L = await self.clients.matchAll({ type: 'window' });
  await self.registration.unregister();
  for (const c of L) c.navigate(c.url).catch(() => {});
})()));`;
const CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src 'self' " + API + ' ' + API.replace('https', 'wss') + "; manifest-src 'self'; worker-src 'self'; form-action 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'";
const plain = (t, status) => new Response(t, { status, headers: { 'Content-Type': TYPES.txt, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
export default {
  async fetch(req) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return plain('Méthode refusée', 405);
    const p = new URL(req.url).pathname.slice(1) || 'index.html', web = WEB.includes(p);
    const h = {
      'Content-Type': TYPES[p.split('.').pop()] || TYPES.txt,
      'Content-Security-Policy': CSP, 'X-Frame-Options': 'DENY', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex',
      'Strict-Transport-Security': 'max-age=31536000', 'Permissions-Policy': 'camera=(self), microphone=(), geolocation=(), payment=(), usb=()', 'Cross-Origin-Opener-Policy': 'same-origin',
      'Cache-Control': p === 'sw.js' ? 'no-cache' : 'max-age=300',
      'X-Version': VERSION,   // lu par sw.js, pour refuser un mélange de deux versions
    };
    if (p === 'sw.js' && STOP) return new Response(BYE, { headers: h });
    if (FIXED[p]) return new Response(FIXED[p], { headers: h });
    if (!web && !APP.includes(p)) return plain('Page inconnue', 404);
    const r = await fetch(RAW + (web ? 'web/' : 'app/src/main/assets/') + p, { cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 86400, '400-599': 0 } } });
    if (!r.ok) return plain('Page momentanément indisponible, réessayez.', 502);
    if (p !== 'index.html' && p !== 'sw.js') return new Response(r.body, { headers: h });
    const t = await r.text(), n = p === 'sw.js' ? t.replace('__VERSION__', VERSION) : t.replace('connect-src *', "connect-src 'self' data: blob: " + API + ' ' + API.replace('https', 'wss'));
    if (n === t) return plain('Erreur de préparation', 500);
    return new Response(n, { headers: h });
  },
};
