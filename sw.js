/* Nanhe Taare service worker (scope /, nanhe-taare.nextgrade.in).
   The page itself (navigations): network-first, so a new build shows up as soon as the phone is online;
   the last copy opens offline. App files + icons: cache-first, refreshed in the background (never stale forever). */
const VER = 'nt-v3';
const SHELL = ['./', 'app.css', 'app.js', 'rang.js', 'data/seekho.json', 'manifest.json', 'icons/taara.svg', 'icons/icon-192.png'];

self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(VER).then((c) => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('nt-') && k !== VER).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VER).then((c) => c.put('./', copy)); }
      return res;
    }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => {
    const net = fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(VER).then((c) => c.put(req, copy)); } return res; });
    return hit ? (net.catch(() => {}), hit) : net;
  }));
});
