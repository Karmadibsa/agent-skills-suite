/* Service worker générique. Changer VERSION à chaque déploiement : l'ancien cache est supprimé.
   - Pages (navigation) : réseau d'abord, repli sur le cache, puis sur /hors-ligne.html.
   - Fichiers statiques du même site : cache d'abord.
   - /api/ et requêtes non GET : jamais mises en cache (données et sessions).
   Mise à jour : le nouveau worker attend ; la page propose « Recharger », qui envoie SKIP_WAITING. */
const VERSION = 'v1';
const CACHE = 'site-' + VERSION;
const PRECACHE = ['/', '/hors-ligne.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('site-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })
      .catch(() => caches.match(req).then((m) => m || caches.match('/hors-ligne.html'))));
    return;
  }
  e.respondWith(caches.match(req).then((m) => m || fetch(req).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return r;
  })));
});
