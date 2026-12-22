// Fonctionne hors ligne : l'appli et le module Firebase sont mis en cache.
// Les données personnelles restent dans le stockage du téléphone, jamais dans ce cache.
const VERSION = 'carnet-v18';
const COQUILLE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(COQUILLE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin === location.origin) {
    e.respondWith(
      // no-cache : GitHub Pages fait garder les pages 10 minutes, on vérifie donc toujours s'il y a du nouveau
      fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
        .then(r => { if (!r.ok) return r; const copie = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copie)); return r; })
        .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
    );
    return;
  }
  const immuable = (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) ||
                   url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (immuable) {
    e.respondWith(
      caches.match(e.request).then(r => r || fetch(e.request).then(res => {
        const copie = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copie)); return res;
      }))
    );
  }
});
