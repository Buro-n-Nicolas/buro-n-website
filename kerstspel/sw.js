// Bewaart het spel zodat het ook zonder internet werkt. Online krijg je altijd de nieuwste versie.
const DOOS = 'gouden-lint-1';
const BESTANDEN = ['./', 'manifest.webmanifest', 'lilita-one-latin-400-normal.woff2', 'icoon-192.png', 'icoon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(DOOS).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gouden-lint-') && k !== DOOS).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(DOOS).then(c => c.put(e.request, k))) }
    return r;
  }).catch(async () => await caches.match(e.request, { ignoreSearch: true }) || Response.error()));
});
