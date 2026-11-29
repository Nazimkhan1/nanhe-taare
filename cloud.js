/* Nanhe Taare — OPTIONAL parent login + cloud save (Firebase Auth Google + Cloud Firestore, project nanhe-taare-cb8ca).
   Loaded only when a parent taps "Login with Google" (or when this phone was logged in before), so guests never
   download Firebase. Login is never required: without it everything stays in localStorage as before.
   Saved (rules allow only these fields): families/{uid} { settings, updatedAt }
   families/{uid}/children/c1 { avatar, ageBand, lang, stars, streak, stickers, done{seen, rang}, createdAt, updatedAt }
   Sync = read once after login/app start, then a debounced write ~5 s after a change. No live listeners. */
const V = '13.4.0';
const CDN = `https://www.gstatic.com/firebasejs/${V}`;
let fb = null; // { auth, db, user, mod }
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
};
const CHILD = 'c1';
const RETAIN_MS = 730 * 24 * 3600 * 1000; // 24 months

async function load() {
  if (fb) return fb;
  const cfg = window.NT_FIREBASE_CONFIG;
  if (!cfg) throw new Error('no-config');
  const [app, auth, fs] = await Promise.all([import(`${CDN}/firebase-app.js`), import(`${CDN}/firebase-auth.js`), import(`${CDN}/firebase-firestore.js`)]);
  const a = app.initializeApp(cfg);
  fb = { auth: auth.getAuth(a), db: fs.getFirestore(a), user: null, A: auth, F: fs };
  await new Promise((res) => { const off = auth.onAuthStateChanged(fb.auth, (u) => { fb.user = u; off(); res(); }); });
  return fb;
}

// ---------- local <-> cloud ----------
const localSnapshot = () => {
  const p = LS.get('nt-profile', null) || {};
  const s = LS.get('nt-stars', { total: 0, streak: 0 });
  const child = {
    avatar: p.av || '⭐', ageBand: p.age || '', lang: LS.get('nt-lang', 'en') || 'en',
    stars: +s.total || 0, streak: +s.streak || 0, stickers: [],
    done: { seen: LS.get('nt-seen', {}), rang: LS.get('nt-rdone', {}), hindi: LS.get('nt-hindi', {}) },
  };
  // The child's name is never sent to the cloud (COPPA: no personal information from children); it stays on this phone.
  return { child, settings: LS.get('nt-settings', { sound: true }) };
};
const later = (a, b) => (String(a || '') > String(b || '') ? a : b);
const mergeIntoLocal = (cloud) => {
  if (!cloud) return;
  const p = LS.get('nt-profile', null);
  if (!p || !p.done) LS.set('nt-profile', { name: '', av: cloud.avatar || '⭐', age: cloud.ageBand || '', done: true });
  const s = LS.get('nt-stars', { date: '', today: 0, total: 0, streak: 0, last: '' });
  s.total = Math.max(+s.total || 0, +cloud.stars || 0);
  s.streak = Math.max(+s.streak || 0, +cloud.streak || 0);
  LS.set('nt-stars', s);
  const seen = LS.get('nt-seen', {}); const cs = (cloud.done && cloud.done.seen) || {};
  Object.keys(cs).forEach((k) => { seen[k] = later(seen[k], cs[k]); }); LS.set('nt-seen', seen);
  const hl = LS.get('nt-hindi', {}); const ch = (cloud.done && cloud.done.hindi) || {};
  Object.keys(ch).forEach((k) => { const a = hl[k], c = ch[k]; hl[k] = !a ? c : { d: later(a.d, c.d), best: Math.max(+a.best || 0, +c.best || 0) }; }); LS.set('nt-hindi', hl);
  const rd = LS.get('nt-rdone', {}); const cr = (cloud.done && cloud.done.rang) || {};
  if (Array.isArray(rd) || Array.isArray(cr)) LS.set('nt-rdone', [...new Set([...(Array.isArray(rd) ? rd : []), ...(Array.isArray(cr) ? cr : [])])]);
  else { Object.keys(cr).forEach((k) => { if (!(k in rd)) rd[k] = cr[k]; }); LS.set('nt-rdone', rd); }
};

async function pull() {
  const { db, user, F } = fb;
  const snap = await F.getDoc(F.doc(db, 'families', user.uid, 'children', CHILD));
  if (snap.exists()) mergeIntoLocal(snap.data());
}
async function push() {
  const { db, user, F } = fb;
  if (!user) return;
  const { child, settings } = localSnapshot();
  const ref = F.doc(db, 'families', user.uid, 'children', CHILD);
  const now = F.serverTimestamp();
  // Retention (privacy policy): a Firestore TTL policy on `expireAt` deletes data 24 months after the last use.
  const expireAt = F.Timestamp.fromMillis(Date.now() + RETAIN_MS);
  await F.setDoc(F.doc(db, 'families', user.uid), { settings, updatedAt: now, expireAt }, { merge: false });
  const had = await F.getDoc(ref);
  await F.setDoc(ref, Object.assign(child, { updatedAt: now, expireAt }, had.exists() ? { createdAt: had.data().createdAt || now } : { createdAt: now }), { merge: false });
  LS.set('nt-cloud-at', new Date().toISOString());
}
let tm = 0;
const schedulePush = () => { if (!fb || !fb.user) return; clearTimeout(tm); tm = setTimeout(() => push().catch(() => {}), 5000); };

// ---------- public API (used by app.js) ----------
window.NTCloud = {
  // who is logged in (null = guest)
  user: () => (fb && fb.user ? { name: fb.user.displayName || '', email: fb.user.email || '' } : null),
  lastSync: () => LS.get('nt-cloud-at', null),
  async start() { // app start on a phone that logged in before: refresh quietly
    try { await load(); if (fb.user) { await pull(); await push(); return true; } LS.del('nt-cloud'); } catch (e) { /* offline: try later */ }
    return false;
  },
  async login() {
    await load();
    const p = new fb.A.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
    try { await fb.A.signInWithPopup(fb.auth, p); } catch (e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) { await fb.A.signInWithRedirect(fb.auth, p); return null; }
      throw e;
    }
    fb.user = fb.auth.currentUser; LS.set('nt-cloud', 1);
    await pull(); await push();
    return window.NTCloud.user();
  },
  async logout() { if (!fb) await load(); await fb.A.signOut(fb.auth); fb.user = null; LS.del('nt-cloud'); LS.del('nt-cloud-at'); },
  async syncNow() { if (!fb || !fb.user) return; await pull(); await push(); },
  changed: schedulePush,
  async exportJson() { // the parent's copy of everything saved in the cloud
    const { db, user, F } = fb;
    const fam = await F.getDoc(F.doc(db, 'families', user.uid));
    const kid = await F.getDoc(F.doc(db, 'families', user.uid, 'children', CHILD));
    return { family: fam.exists() ? fam.data() : null, children: kid.exists() ? { [CHILD]: kid.data() } : {} };
  },
  async deleteAll() { // removes the family's cloud data and signs out (the phone's own copy stays)
    const { db, user, F } = fb;
    await F.deleteDoc(F.doc(db, 'families', user.uid, 'children', CHILD)).catch(() => {});
    await F.deleteDoc(F.doc(db, 'families', user.uid)).catch(() => {});
    try { await fb.A.deleteUser(user); } catch (e) { /* needs a fresh login; the data is already gone */ }
    await fb.A.signOut(fb.auth).catch(() => {}); fb.user = null; LS.del('nt-cloud'); LS.del('nt-cloud-at');
  },
};
