/* Nanhe Taare service worker: works offline after the first visit.
   App files: network-first (always fresh when online, cached copy offline) — never stuck on an old version.
   Pictures/icons/data/fonts: cache-first. Firebase (login/cloud) is never cached. */
const V = 'nt-v35';
const SHELL = ['./', './index.html', './app.css?v=15', './app.js?v=34', './trip.js?v=2', './ghar.js?v=1', './trip.css?v=1', './khel.js?v=2', './khel2.js?v=7', './gyaan.js?v=6', './khel.css?v=10', './rang.js?v=1', './cloud.js?v=3', './privacy.html', './pricing.html', './terms.html', './refund.html', './firebase-config.js', './manifest.json', './data/seekho.json', './data/hindi.json', './data/gharpar.json?v=1', './icons/taara.svg', './img/taara/taara-happy.svg', './img/taara/taara-laugh.svg', './img/taara/taara-curious.svg', './img/taara/taara-jump.svg', './icons/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/firebase|googleapis|gstatic\.com\/firebasejs|accounts\.google/.test(url.href)) return; // login + cloud: always live
  const own = url.origin === location.origin;
  const isFont = url.hostname === 'nextgrade.in' && url.pathname.startsWith('/fonts/');
  const isAudio = url.hostname === 'nextgrade.in' && url.pathname.startsWith('/assets/kids-audio/');
  if (!own && !isFont && !isAudio) return;
  const cacheFirst = isFont || isAudio || /\/(icons|data|img|audio)\//.test(url.pathname);
  if (cacheFirst) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then((c) => c.put(req, cp)); } return res; })));
    return;
  }
  e.respondWith(fetch(req).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(V).then((c) => c.put(req, cp)); } return res; })
    .catch(() => caches.match(req).then((r) => r || caches.match('./index.html'))));
});
