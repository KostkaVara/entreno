const CACHE = 'entreno-731ccacc4987';
const BASE = ['./', 'app.js', 'barra-ZMZDNJ3I.js', 'chunk-4YV3FFF5.js', 'chunk-DKFOY7XR.js', 'chunk-T7LTSVES.js', 'cinta-DQJVV3AH.js', 'demo-3KZTGACE.js', 'app.css', 'letra.woff2', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(l => Promise.all(l.filter(k => k.startsWith('entreno-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Red primero para tener siempre la última versión; copia local si no hay conexión.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch:true }).then(r => r || caches.match('./'))));
});
