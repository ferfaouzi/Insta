/* Garde l'application sur l'appareil pour l'ouvrir sans réseau. Aucune donnée de l'usine ici : elle reste dans la base locale (store.js).
   Une nouvelle version est téléchargée en entier, puis attend l'accord de la personne : deux versions ne se mélangent jamais. */
const V = 'pannes-__VERSION__';
const FILES = ['./', 'boot.js', 'config.js', 'zxing.js', 'core.js', 'seed.js', 'export.js', 'store.js', 'ui.js', 'views.js', 'prev.js', 'import.js', 'rca.js', 'camera.js', 'files.js', 'app.js', 'style.css', 'fonts/latin-400.woff2', 'fonts/latin-600.woff2', 'fonts/latin-700.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const HERE = FILES.map(f => new URL(f, self.location).href);
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(HERE.map(u => new Request(u, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.indexOf('pannes-') === 0 && k !== V).map(k => caches.delete(k))))));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || HERE.indexOf(u.origin + u.pathname) < 0) return;   // serveur, photos : jamais gardés ici
  e.respondWith(caches.open(V).then(c => c.match(u.origin + u.pathname)).then(r => r || fetch(e.request)));
});
