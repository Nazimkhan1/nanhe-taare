/* Nanhe Taare service worker: works offline after the first visit.
   App files: network-first (always fresh when online, cached copy offline) — never stuck on an old version.
   Pictures/icons/data/fonts: cache-first. Firebase (login/cloud) is never cached.
   Voice clips (.mp3) and fonts live in MEDIA, which an app update does not wipe, so offline voices survive updates.
   The parents' "Download for offline" sends a list of URLs; they are fetched whole (no Range) into MEDIA. */
const V = 'nt-v40';
const MEDIA = 'nt-media-1';
const isMediaUrl = (u) => /\.mp3$/.test(u.pathname) || (u.hostname === 'nextgrade.in' && u.pathname.startsWith('/fonts/'));
const SHELL = ['./', './index.html', './app.css?v=17', './app.js?v=39', './trip.js?v=4', './ghar.js?v=1', './trip.css?v=1', './khel.js?v=2', './khel2.js?v=7', './gyaan.js?v=6', './khel.css?v=10', './rang.js?v=1', './cloud.js?v=3', './privacy.html', './pricing.html', './terms.html', './refund.html', './firebase-config.js', './manifest.json', './data/seekho.json', './data/hindi.json', './data/gharpar.json?v=1', './icons/taara.svg', './img/taara/taara-happy.svg', './img/taara/taara-laugh.svg', './img/taara/taara-curious.svg', './img/taara/taara-jump.svg', './icons/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V && k !== MEDIA).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/firebase|googleapis|gstatic\.com\/firebasejs|accounts\.google/.test(url.href)) return; // login + cloud: always live
  const own = url.origin === location.origin;
  const isFont = url.hostname === 'nextgrade.in' && url.pathname.startsWith('/fonts/');
  const isAudio = url.hostname === 'nextgrade.in' && url.pathname.startsWith('/assets/kids-audio/');
  if (!own && !isFont && !isAudio) return;
  const cacheFirst = isFont || isAudio || /\/(icons|data|img|audio)\//.test(url.pathname);
  if (isMediaUrl(url)) { // whole file once, then always from MEDIA (also answers Range requests with the whole file)
    const key = url.href;
    e.respondWith(caches.open(MEDIA).then((c) => c.match(key).then((hit) => hit || caches.match(key).then((old) => old || fetch(key, { mode: 'cors' }).then((res) => { if (res.ok && res.status === 200) c.put(key, res.clone()); return res; }).catch(() => fetch(req))))));
    return;
  }
  if (cacheFirst) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then((c) => c.put(req, cp)); } return res; })));
    return;
  }
  e.respondWith(fetch(req).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(V).then((c) => c.put(req, cp)); } return res; })
    .catch(() => caches.match(req).then((r) => r || caches.match('./index.html'))));
});

// "Download for offline" from the parents' part: { type: 'offline', urls: [...] } → progress messages back to the page
self.addEventListener('message', (e) => {
  const d = e.data || {}; if (d.type !== 'offline' || !Array.isArray(d.urls)) return;
  const src = e.source; const tell = (m) => { try { src.postMessage(Object.assign({ type: 'offline' }, m)); } catch (err) { /* page gone */ } };
  e.waitUntil((async () => {
    const media = await caches.open(MEDIA); const app = await caches.open(V);
    let done = 0; let bad = 0; const list = d.urls.slice(0, 3000);
    const one = async (u) => {
      try {
        const url = new URL(u, self.registration.scope); const c = isMediaUrl(url) ? media : app;
        if (!(await c.match(url.href))) { const res = await fetch(url.href, { mode: url.origin === location.origin ? 'same-origin' : 'cors' }); if (res.ok && res.status === 200) await c.put(url.href, res); else bad++; }
      } catch (err) { bad++; }
      done++; if (done % 10 === 0 || done === list.length) tell({ done, total: list.length, bad });
    };
    for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i + 6).map(one));
    tell({ done: list.length, total: list.length, bad, end: true });
  })());
});
