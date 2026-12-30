const CACHE = 'entreno-72e66f9961d2';
const BASE = ['./', 'app.js', 'barra-BHHB3A76.js', 'chunk-3BEPCZVR.js', 'chunk-DKFOY7XR.js', 'chunk-L23RALO7.js', 'chunk-SQE76S5B.js', 'chunk-T7LTSVES.js', 'chunk-Z4YB5KMM.js', 'chunk-Z6GPNR7P.js', 'cinta-PX3XUZFS.js', 'demo-4YZNHQI3.js', 'nativo-2VEN37Z4.js', 'web-2NQQUNES.js', 'web-A2WABVT2.js', 'web-I6UV744F.js', 'web-IBIOUMWH.js', 'app.css', 'letra.woff2', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];
/* Cada versión se guarda entera y se sirve desde el móvil: abre al instante y nunca mezcla archivos de dos versiones. */
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(u => new Request(u, { cache:'reload' }))))));
self.addEventListener('message', e => { if (e.data === 'ya') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(l => Promise.all(l.filter(k => k.startsWith('entreno-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch:true })).then(r => r || fetch(e.request)));
});
