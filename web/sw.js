/* Garde l'application sur l'appareil pour l'ouvrir sans réseau. Aucune donnée de l'usine ici : elle reste dans la base locale (store.js).
   Une nouvelle version est téléchargée en entier, puis attend l'accord de la personne : deux versions ne se mélangent jamais.
   Juste après une publication, le réseau peut encore servir d'anciens fichiers : chacun annonce sa version, et au moindre écart rien n'est gardé.
   L'appareil réessaie à l'ouverture suivante ou une heure plus tard. */
const V = 'pannes-__VERSION__';
const FILES = ['./', 'boot.js', 'config.js', 'zxing.js', 'core.js', 'seed.js', 'export.js', 'store.js', 'ui.js', 'views.js', 'prev.js', 'import.js', 'rca.js', 'bt.js', 'feuille.js', 'agent.js', 'admin.js', 'chef.js', 'rapport.js', 'qualite.js', 'docs.js', 'echange.js', 'langues.js', 'notif.js', 'camera.js', 'files.js', 'app.js', 'style.css', 'fonts/latin-400.woff2', 'fonts/latin-600.woff2', 'fonts/latin-700.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const HERE = FILES.map(f => new URL(f, self.location).href);
self.addEventListener('install', e => e.waitUntil(Promise.all(HERE.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => {
  if (!r.ok || 'pannes-' + r.headers.get('X-Version') !== V) throw new Error('version incomplète : ' + u);
  return r;
}))).then(L => caches.open(V).then(c => Promise.all(L.map((r, i) => c.put(HERE[i], r)))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.indexOf('pannes-') === 0 && k !== V).map(k => caches.delete(k))))));
/* Notification : le contenu arrive chiffré, seul cet appareil sait le lire. */
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch (x) { return; }
  e.waitUntil(self.registration.showNotification(String(m.title || 'Pannes'), { body: String(m.body || ''), tag: m.tag || undefined, renotify: !!m.tag, requireInteraction: !!m.urgent && m.tag !== 'essai', icon: 'icon-192.png', data: m.open || null, lang: 'fr' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const o = e.notification.data;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(L => {
    if (L.length) { if (o) L[0].postMessage({ open: o }); return L[0].focus(); }
    return self.clients.openWindow('./' + (o ? '#' + o.map(encodeURIComponent).join('=') : ''));
  }));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || HERE.indexOf(u.origin + u.pathname) < 0) return;   // serveur, photos : jamais gardés ici
  e.respondWith(caches.open(V).then(c => c.match(u.origin + u.pathname)).then(r => r || fetch(e.request)));
});
