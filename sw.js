/* Network-first service worker: mindig a friss verziót kéri, offline a gyorsítótárból szolgál ki. */
const C = 'emelt-matek-v3';
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'gen.js', 'data.js', 'icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && (new URL(e.request.url).origin === location.origin || e.request.url.includes('cdnjs') || e.request.url.includes('fonts.g'))) {
      const copy = r.clone(); caches.open(C).then((c) => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match(e.request).then((m) => m || caches.match('index.html'))));
});
