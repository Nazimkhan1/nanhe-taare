// Nanhe Taare mini-games (plan: MY-PLANS/kids-app/KIDS-APP-PLAN.md §21). Loaded only when a game opens.
// Route #<section>/<game>. Uses data/seekho.json (pictures + recorded voices), the app's look (app.css + khel.css), sounds, voice, stars.
// Every game: 5 short rounds, big pictures, the question spoken, kind errors (wiggle, hint after 2 misses, never red), +1 ⭐ at the end.

const L4 = (hi, en, hinglish, bn) => [hi, en, hinglish, bn];
const UI = {
  q: {
    pick: L4('सुनो और सही तस्वीर छुओ', 'Listen and touch the right picture', 'Suno aur sahi tasveer chhuo', 'শোনো আর ঠিক ছবিটা ছোঁও'),
    count: L4('कितने हैं? गिनो!', 'How many? Count them!', 'Kitne hain? Gino!', 'কটা আছে? গোনো!'),
    shapes: L4('यह किस आकार का है?', 'What shape is this?', 'Yeh kis aakaar ka hai?', 'এটা কোন আকার?'),
    big: L4('बड़ा वाला छुओ!', 'Touch the big one!', 'Bada wala chhuo!', 'বড়টা ছোঁও!'),
    small: L4('छोटा वाला छुओ!', 'Touch the small one!', 'Chhota wala chhuo!', 'ছোটটা ছোঁও!'),
    biggest: L4('सबसे बड़ा छुओ!', 'Touch the biggest!', 'Sabse bada chhuo!', 'সবচেয়ে বড়টা ছোঁও!'),
    smallest: L4('सबसे छोटा छुओ!', 'Touch the smallest!', 'Sabse chhota chhuo!', 'সবচেয়ে ছোটটা ছোঁও!'),
    odd: L4('इनमें कौन अलग है?', 'Which one is different?', 'Inmein kaun alag hai?', 'কোনটা আলাদা?'),
    next: L4('आगे क्या आएगा?', 'What comes next?', 'Aage kya aayega?', 'এরপর কী আসবে?'),
    shadow: L4('यह किसकी परछाईं है?', 'Whose shadow is this?', 'Yeh kiski parchhaain hai?', 'এটা কার ছায়া?'),
    pairs: L4('दो एक जैसे ढूँढो!', 'Find two that match!', 'Do ek jaise dhoondo!', 'দুটো এক রকম খোঁজো!'),
    add: [(a, b) => `${a} और ${b}, कितने हुए?`, (a, b) => `${a} and ${b} make how many?`, (a, b) => `${a} aur ${b}, kitne hue?`, (a, b) => `${a} আর ${b}, মোট কত?`],
    sub: [(a, b) => `${a} थे, ${b} चले गए। कितने बचे?`, (a, b) => `There were ${a}. ${b} went away. How many are left?`, (a, b) => `${a} the, ${b} chale gaye. Kitne bache?`, (a, b) => `${a}টা ছিল, ${b}টা চলে গেল। কটা রইল?`],
    sort: L4('यह किस टोकरी में जाएगा?', 'Which basket does this go in?', 'Yeh kis tokri mein jaayega?', 'এটা কোন ঝুড়িতে যাবে?'),
  },
  right: L4('शाबाश!', 'Well done!', 'Shaabaash!', 'দারুণ!'),
  look: L4('फिर से देखो!', 'Look again!', 'Phir se dekho!', 'আবার দেখো!'),
  done: L4('वाह! खेल पूरा!', 'Yay! Game done!', 'Waah! Khel poora!', 'বাহ! খেলা শেষ!'),
  again: L4('🔁 फिर से खेलो', '🔁 Play again', '🔁 Phir se khelo', '🔁 আবার খেলো'),
  more: L4('🎮 और खेल', '🎮 More games', '🎮 Aur khel', '🎮 আরও খেলা'),
  back: L4('पीछे', 'Back', 'Peechhe', 'পিছনে'),
  listen: L4('सुनो', 'Listen', 'Suno', 'শোনো'),
  tapHear: L4('👆 छूकर सुनो', '👆 Touch to hear', '👆 Chhookar suno', '👆 ছুঁয়ে শোনো'),
};
// Game names (the same as the section tiles in app.js)
const NAMES = {
  pick: L4('सुनो और चुनो', 'Listen and pick', 'Suno aur chuno', 'শোনো আর বাছো'), pairs: L4('जोड़ी मिलाओ', 'Match the pairs', 'Jodi milao', 'জোড়া মেলাও'),
  count: L4('गिनो और चुनो', 'Count and pick', 'Gino aur chuno', 'গোনো আর বাছো'), shapes: L4('आकार मिलाओ', 'Match the shapes', 'Aakaar milao', 'আকার মেলাও'),
  bigsmall: L4('बड़ा और छोटा', 'Big and small', 'Bada aur chhota', 'বড় আর ছোট'), odd: L4('कौन अलग है?', 'Odd one out', 'Kaun alag hai?', 'কোনটা আলাদা?'),
  next: L4('आगे क्या?', 'What comes next?', 'Aage kya?', 'এরপর কী?'), shadow: L4('परछाईं मिलाओ', 'Match the shadow', 'Parchhaain milao', 'ছায়া মেলাও'),
  memory: L4('याद के पत्ते', 'Memory cards', 'Yaad ke patte', 'মনে রাখার তাস'), add: L4('जोड़ना', 'Adding', 'Jodna', 'যোগ'),
  sub: L4('घटाना', 'Taking away', 'Ghatana', 'বিয়োগ'), pattern: L4('पैटर्न', 'Patterns', 'Pattern', 'নকশা মেলাও'), sort: L4('छाँटो', 'Sorting', 'Chhaanto', 'বাছাই'),
};

let A, root, section = '', game = '', D = null, st = {}, timers = [], clip = null;
const LI = () => ['hi', 'en', 'hinglish', 'bn'].indexOf(A.lang());
const u = (a) => a[LI()];
const esc = (s) => A.esc(s);
const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
const age = () => ((A.profile() || {}).age || '4–5');
const nOpts = () => (age() === '2–3' ? 2 : age() === '6–7' ? 4 : 3);
const maxN = () => (age() === '2–3' ? 5 : 10);
const rnd = (n) => Math.floor(Math.random() * n);
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sample = (a, n) => shuffle(a).slice(0, n);
const vlang = () => (A.lang() === 'en' ? 'en' : A.lang() === 'bn' ? 'bn' : 'hi');

// emoji that old phones may not draw (Emoji 13+) stay out of games
const NEW_EMOJI = /🫐|🫛|🫚|🫑|🐦‍⬛|🪷|🩷|🩶|🩵|🫁|🪈|🪼|🫎/u;
const setOf = (slug) => D.find((s) => s.slug === slug);
const itemsOf = (slug, emojiOnly = false) => setOf(slug).items.filter((it) => (it.e || it.img) && !(it.e && NEW_EMOJI.test(it.e)) && (!emojiOnly || it.e)).map((it) => Object.assign({ set: slug }, it));
const key = (it) => it.e || it.img;
// the word in the child's first learning language (as the word cards do), else the app language
const word = (it) => { const l = A.learnLangs()[0]; return it[l] || it[A.lang()] || it.en; };
const pic = (it, cls = '') => (it.img ? `<img class="kpic ${cls}" src="${esc(it.img)}" alt="">` : `<span class="kem ${cls}">${it.e}</span>`);
const sayItem = (it, then) => {
  if (!A.settings().sound) { if (then) later(then, 500); return; }
  const w = word(it); if (clip) clip.pause();
  try { speechSynthesis.cancel(); } catch (e) { /* none */ }
  if (w.audio) { clip = new Audio(w.audio); clip.onended = () => then && then(); clip.play().catch(() => A.say(w.say, { lang: w.vl, onend: then })); }
  else A.say(w.say || w.big, { lang: w.vl, onend: then });
};
const sayQ = (text, then) => { if (clip) clip.pause(); A.say(text, { lang: vlang(), onend: then }); };
const numItem = (n) => itemsOf('ginti')[n - 1];

// ---------------- a round = { prompt (html), speak(), opts [{k, html}], ok }
const ROUNDS = 5;
const POOL = () => (age() === '2–3' ? ['animals', 'fruits', 'vehicles'] : ['animals', 'fruits', 'vehicles', 'birds', 'vegetables', 'body-parts', 'flowers']);
const distinct = (slug, n, emojiOnly) => sample(itemsOf(slug, emojiOnly), n);
const numOpts = (ok, max) => { const s = new Set([ok]); let tries = 0; while (s.size < nOpts() && tries++ < 50) { const v = ok + (rnd(5) - 2); if (v >= 0 && v <= max) s.add(v); } return shuffle([...s]); };
const numHtml = (n) => `<span class="knum">${n}</span>`;

const MAKE = {
  pick() {
    const slug = POOL()[rnd(POOL().length)]; const its = distinct(slug, nOpts()); const ok = its[0];
    return { prompt: `<span class="kbig">🔊</span>`, text: u(UI.q.pick), speak: () => sayItem(ok), opts: shuffle(its).map((it) => ({ k: key(it), html: pic(it), it })), ok: key(ok), okIt: ok };
  },
  count() {
    const it = distinct(['fruits', 'animals', 'vehicles'][rnd(3)], 1, true)[0]; const n = 1 + rnd(maxN());
    return { prompt: `<div class="kcount">${Array(n).fill(`<span>${it.e}</span>`).join('')}</div>`, text: u(UI.q.count), speak: () => sayQ(u(UI.q.count)), opts: numOpts(n, maxN()).filter((v) => v > 0).map((v) => ({ k: String(v), html: numHtml(v), num: v })), ok: String(n), okNum: n };
  },
  shapes() {
    const OBJ = { Circle: ['🍪', '⚽', '🕐', '🍩', '🌕', '🎯'], Square: ['🎁', '🧇', '🖼️'], Triangle: ['🍕', '⛺', '🔺', '🍙'], Rectangle: ['📱', '🚪', '📏', '🍫'], Star: ['⭐', '🌟', '✴️'], Heart: ['💝', '❤️', '💖'], Oval: ['🥚', '🏉', '🥔'], Crescent: ['🌙', '🍌', '🥐'] };
    const shapes = itemsOf('shapes').filter((s) => OBJ[s.en.big]); const pickS = sample(shapes, nOpts()); const ok = pickS[0];
    const obj = OBJ[ok.en.big][rnd(OBJ[ok.en.big].length)];
    return { prompt: `<span class="kbig">${obj}</span>`, text: u(UI.q.shapes), speak: () => sayQ(u(UI.q.shapes)), opts: shuffle(pickS).map((s) => ({ k: key(s), html: `${pic(s)}<b>${esc(word(s).big)}</b>`, it: s })), ok: key(ok), okIt: ok };
  },
  bigsmall() {
    const it = distinct(POOL()[rnd(POOL().length)], 1, true)[0]; const three = age() === '6–7';
    const sizes = three ? [44, 74, 108] : [50, 108]; const wantBig = Math.random() < 0.5;
    const q = three ? (wantBig ? UI.q.biggest : UI.q.smallest) : (wantBig ? UI.q.big : UI.q.small);
    const okSize = wantBig ? Math.max(...sizes) : Math.min(...sizes);
    return { prompt: '', text: u(q), speak: () => sayQ(u(q)), opts: shuffle(sizes).map((s) => ({ k: String(s), html: `<span class="kem" style="font-size:${s}px">${it.e}</span>` })), ok: String(okSize), okIt: it };
  },
  odd() {
    const PAIRS = age() === '6–7' ? [['fruits', 'vegetables'], ['animals', 'birds'], ['vehicles', 'animals'], ['flowers', 'fruits']] : [['fruits', 'animals'], ['vehicles', 'animals'], ['birds', 'vehicles'], ['fruits', 'vehicles']];
    const [a, b] = shuffle(PAIRS[rnd(PAIRS.length)]); const same = distinct(a, nOpts() === 2 ? 2 : 3); const odd = distinct(b, 1)[0];
    const all = shuffle([...same, odd]);
    return { prompt: '', text: u(UI.q.odd), speak: () => sayQ(u(UI.q.odd)), opts: all.map((it) => ({ k: key(it), html: pic(it), it })), ok: key(odd), okIt: odd };
  },
  next(kind) {
    const PAT = age() === '2–3' ? ['AB'] : age() === '6–7' ? ['ABC', 'AABB', 'ABB', 'AAB'] : ['AB', 'ABC', 'AAB'];
    const p = PAT[rnd(PAT.length)]; const letters = [...new Set(p)];
    const src = kind === 'pattern' ? (Math.random() < 0.5 ? 'shapes' : 'colours') : POOL()[rnd(POOL().length)];
    const its = distinct(src, Math.max(letters.length + 1, nOpts()), true); const map = Object.fromEntries(letters.map((l, i) => [l, its[i]]));
    const len = p.length * 2 + (p.length === 2 ? 1 : 0); const seq = Array.from({ length: len + 1 }, (_, i) => map[p[i % p.length]]);
    const ok = seq[len]; const opts = [...new Set([ok, ...letters.map((l) => map[l]), ...its])].slice(0, nOpts());
    return { prompt: `<div class="kseq">${seq.slice(0, len).map((it) => pic(it)).join('')}<span class="kq">?</span></div>`, text: u(UI.q.next), speak: () => sayQ(u(UI.q.next)), opts: shuffle(opts).map((it) => ({ k: key(it), html: pic(it), it })), ok: key(ok), okIt: ok };
  },
  shadow() {
    const slug = ['animals', 'birds', 'vehicles', 'fruits'][rnd(4)]; const its = distinct(slug, nOpts()); const ok = its[0];
    return { prompt: pic(ok, 'kshadow'), text: u(UI.q.shadow), speak: () => sayQ(u(UI.q.shadow)), opts: shuffle(its).map((it) => ({ k: key(it), html: pic(it), it })), ok: key(ok), okIt: ok };
  },
  add() {
    const max = age() === '2–3' ? 3 : age() === '6–7' ? 10 : 5; const it = distinct('fruits', 1, true)[0];
    const a = 1 + rnd(max - 1); const b = 1 + rnd(max - a); const n = a + b;
    const grp = (k) => `<span class="kgrp">${Array(k).fill(it.e).join('')}</span>`;
    const q = UI.q.add[LI()](a, b); const qs = UI.q.add[vlang() === 'en' ? 1 : vlang() === 'bn' ? 3 : 0](a, b);
    return { prompt: `<div class="ksum">${grp(a)}<b>+</b>${grp(b)}<b>=</b><span class="kq">?</span></div>`, text: q, speak: () => sayQ(qs), opts: numOpts(n, max).filter((v) => v > 0).map((v) => ({ k: String(v), html: numHtml(v), num: v })), ok: String(n), okNum: n };
  },
  sub() {
    const max = age() === '2–3' ? 3 : age() === '6–7' ? 10 : 5; const it = distinct('fruits', 1, true)[0];
    const a = 2 + rnd(max - 1); const b = 1 + rnd(a - 1); const n = a - b;
    const q = UI.q.sub[LI()](a, b); const qs = UI.q.sub[vlang() === 'en' ? 1 : vlang() === 'bn' ? 3 : 0](a, b);
    return { prompt: `<div class="kcount">${Array(a).fill(0).map((_, i) => `<span class="${i >= n ? 'gone' : ''}">${it.e}</span>`).join('')}</div>`, text: q, speak: () => sayQ(qs), opts: numOpts(n, max).map((v) => ({ k: String(v), html: numHtml(v), num: v })), ok: String(n), okNum: n };
  },
  sort() {
    const PAIRS = age() === '2–3' ? [['animals', 'vehicles']] : age() === '6–7' ? [['fruits', 'vegetables'], ['animals', 'birds']] : [['fruits', 'vehicles'], ['animals', 'vehicles'], ['fruits', 'animals']];
    if (!st.sortPair) st.sortPair = PAIRS[rnd(PAIRS.length)];
    const [a, b] = st.sortPair; const from = Math.random() < 0.5 ? a : b; const it = distinct(from, 1)[0];
    const basket = (slug) => { const S = setOf(slug); return { k: slug, html: `<span class="kbasket">🧺<i>${S.emoji}</i></span><b>${esc(A.setName(slug) || S.name[A.lang()] || S.name.en)}</b>` }; };
    return { prompt: pic(it, 'kone'), text: u(UI.q.sort), speak: () => sayItem(it, () => later(() => sayQ(u(UI.q.sort)), 200)), opts: [basket(a), basket(b)], ok: from, okIt: it, fixed: true };
  },
};
MAKE.pattern = () => MAKE.next('pattern');

// ---------------- screen
const bar = (title) => `<div class="bar"><button class="round" data-k="up" aria-label="${esc(u(UI.back))}">⬅️</button><h1>${esc(title)}</h1><button class="round" data-k="say" aria-label="${esc(u(UI.listen))}">🔊</button></div>`;
const startRounds = () => { st = { n: 0, miss: 0 }; drawRound(); };
const drawRound = () => {
  const R = MAKE[game](); st.R = R; st.miss = 0;
  const box = document.getElementById('kbox');
  box.innerHTML = `<p class="hstep">${'⭐'.repeat(st.n)}${'☆'.repeat(ROUNDS - st.n)}</p>
    <div class="kq-row"><img class="qtaara" id="qtaara" src="img/taara/taara-happy.svg" alt=""></div>
    <button class="qhear" data-k="say">${esc(R.text)}</button>
    ${R.prompt ? `<div class="kprompt">${R.prompt}</div>` : ''}
    <div class="kopts n${R.opts.length}${R.opts[0].num != null ? ' nums' : ''}">${R.opts.map((o) => `<button class="kopt" data-o="${esc(o.k)}">${o.html}</button>`).join('')}</div>`;
  later(() => R.speak(), 350);
};
const answer = (b, k) => {
  const R = st.R; if (!R || st.lock) return;
  const face = document.getElementById('qtaara');
  if (k !== R.ok) {
    st.miss++; b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig');
    A.taaraFace(face, 'curious', 1400); A.tone([[330, 0.12], [294, 0.16]]); A.toast(u(UI.look));
    if (st.miss >= 2) { const okb = [...document.querySelectorAll('.kopt')].find((x) => x.dataset.o === R.ok); if (okb) okb.classList.add('hint'); }
    return;
  }
  st.lock = true; b.classList.add('yes'); A.taaraFace(face, 'laugh'); A.chime(); A.toast(u(UI.right));
  if (R.okIt) later(() => sayItem(R.okIt), 250); else if (R.okNum != null && numItem(R.okNum)) later(() => sayItem(numItem(R.okNum)), 250);
  later(() => { st.lock = false; st.n++; if (st.n < ROUNDS) drawRound(); else finish(); }, 1700);
};

// memory / pairs: one board
const startPairs = () => {
  const pairs = age() === '2–3' ? 3 : age() === '6–7' ? (game === 'memory' ? 8 : 6) : (game === 'memory' ? 6 : 4);
  const slug = POOL()[rnd(POOL().length)]; const its = distinct(slug, pairs, true);
  st = { cards: shuffle([...its, ...its]).map((it) => ({ it, open: false, done: false })), first: null, lock: false, found: 0, pairs };
  const cols = st.cards.length <= 6 ? 3 : 4;
  document.getElementById('kbox').innerHTML = `<p class="sub">${esc(u(UI.q.pairs))}</p><div class="kmem k${cols}">${st.cards.map((c, i) => `<button class="kcard" data-m="${i}" aria-label="?"><span class="kback">⭐</span><span class="kface">${c.it.e}</span></button>`).join('')}</div>`;
  later(() => sayQ(u(UI.q.pairs)), 300);
};
const flip = (b, i) => {
  const c = st.cards[i]; if (st.lock || c.open || c.done) return;
  c.open = true; b.classList.add('open'); A.pop();
  if (st.first == null) { st.first = i; return; }
  const a = st.cards[st.first]; const ai = st.first; st.first = null;
  if (a.it.e === c.it.e) {
    a.done = c.done = true; st.found++;
    later(() => { document.querySelectorAll(`.kcard[data-m="${ai}"], .kcard[data-m="${i}"]`).forEach((x) => x.classList.add('done')); A.chime(); sayItem(c.it); }, 300);
    if (st.found === st.pairs) later(finish, 1800);
  } else {
    st.lock = true;
    later(() => { a.open = c.open = false; document.querySelectorAll(`.kcard[data-m="${ai}"], .kcard[data-m="${i}"]`).forEach((x) => x.classList.remove('open')); st.lock = false; }, 1000);
  }
};


// ---------------- toys: no right or wrong, just play (piano, drums, my tune, magic slate, breathing)
let ctx = null;
const audio = () => { if (!A.settings().sound) return null; try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch (e) { return null; } };
const playNote = (f, d = 0.6, type = 'triangle', vol = 0.25) => {
  const c = audio(); if (!c) return; const t = c.currentTime; const o = c.createOscillator(); const g = c.createGain();
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05);
};
const noise = (d, fType, fFreq, vol) => {
  const c = audio(); if (!c) return; const t = c.currentTime; const n = Math.floor(c.sampleRate * d); const buf = c.createBuffer(1, n, c.sampleRate); const ch = buf.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const src = c.createBufferSource(); src.buffer = buf; const f = c.createBiquadFilter(); f.type = fType; f.frequency.value = fFreq; const g = c.createGain(); g.gain.value = vol;
  src.connect(f).connect(g).connect(c.destination); src.start(t);
};
const thump = (f0, f1, d, vol = 0.6) => {
  const c = audio(); if (!c) return; const t = c.currentTime; const o = c.createOscillator(); const g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05);
};
const KEYS = [['सा', 'Do', 261.63, '#FF6B6B'], ['रे', 'Re', 293.66, '#FF922B'], ['ग', 'Mi', 329.63, '#FCC419'], ['म', 'Fa', 349.23, '#51CF66'], ['प', 'So', 392.0, '#22B8CF'], ['ध', 'La', 440.0, '#4DABF7'], ['नि', 'Ti', 493.88, '#9775FA'], ['सां', 'Do', 523.25, '#F06595']];
const keyName = (k) => (A.lang() === 'en' ? KEYS[k][1] : A.lang() === 'hinglish' ? ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', 'Saa'][k] : A.lang() === 'bn' ? ['সা', 'রে', 'গা', 'মা', 'পা', 'ধা', 'নি', 'র্সা'][k] : KEYS[k][0]);
// our own little tune for "play along": Sa Sa Pa Pa Dha Dha Pa · Ma Ma Ga Ga Re Re Sa
const DEMO = [0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0];
const TOYUI = {
  pianoHint: L4('👆 रंग वाली पट्टियाँ बजाओ!', '👆 Tap the coloured keys!', '👆 Rang wali pattiyan bajaao!', '👆 রঙিন চাবি বাজাও!'),
  demo: L4('▶ धुन सुनो', '▶ Hear a tune', '▶ Dhun suno', '▶ সুর শোনো'),
  rec: L4('🔴 मेरी धुन', '🔴 My tune', '🔴 Meri dhun', '🔴 আমার সুর'),
  recOn: L4('⏺ बजाओ… (रिकॉर्ड हो रहा है)', '⏺ Play… (recording)', '⏺ Bajaao… (record ho raha hai)', '⏺ বাজাও… (রেকর্ড হচ্ছে)'),
  playMine: L4('▶ मेरी धुन सुनो', '▶ Play my tune', '▶ Meri dhun suno', '▶ আমার সুর শোনো'),
  clear: L4('🧽 मिटाओ', '🧽 Clear', '🧽 Mitaao', '🧽 মোছো'),
  tuneHint: L4('🔴 दबाओ, धुन बजाओ, फिर ▶ से सुनो!', 'Press 🔴, play a tune, then hear it with ▶!', '🔴 dabaao, dhun bajaao, phir ▶ se suno!', '🔴 টেপো, সুর বাজাও, তারপর ▶ দিয়ে শোনো!'),
  music: L4('वाह, क्या संगीत है! +1 ⭐', 'What music! +1 ⭐', 'Waah, kya sangeet hai! +1 ⭐', 'বাহ, কী সুন্দর সুর! +1 ⭐'),
  drumHint: L4('👆 ढोल बजाओ, ताली बजाओ!', '👆 Bang the drums, clap along!', '👆 Dhol bajaao, taali bajaao!', '👆 ঢোল বাজাও, তালি দাও!'),
  slateHint: L4('👆 उँगली से कुछ भी बनाओ!', '👆 Draw anything with your finger!', '👆 Ungli se kuch bhi banaao!', '👆 আঙুল দিয়ে যা খুশি আঁকো!'),
  breatheIn: L4('साँस अंदर… गुब्बारा फूल रहा है', 'Breathe in… the balloon grows', 'Saans andar… gubbaara phool raha hai', 'শ্বাস নাও… বেলুন ফুলছে'),
  breatheOut: L4('साँस बाहर… धीरे-धीरे', 'Breathe out… slowly', 'Saans baahar… dheere-dheere', 'শ্বাস ছাড়ো… আস্তে আস্তে'),
  breatheGo: L4('▶ शुरू करें', '▶ Start', '▶ Shuru karein', '▶ শুরু করি'),
  breatheHint: L4('गुब्बारे के साथ 5 बार धीरे साँस लो। मन शांत हो जाएगा 💛', 'Breathe slowly with the balloon 5 times. It makes you feel calm 💛', 'Gubbaare ke saath 5 baar dheere saans lo. Mann shaant ho jaayega 💛', 'বেলুনের সঙ্গে ৫ বার আস্তে শ্বাস নাও। মন শান্ত হবে 💛'),
  calm: L4('बहुत अच्छे! अब तुम शांत हो 💛', 'Well done! You feel calm now 💛', 'Bahut achhe! Ab tum shaant ho 💛', 'খুব ভালো! এখন তুমি শান্ত 💛'),
};
let taps = 0, starGiven = false;
const markPlayed = () => { const P = A.store.get('nt-khel', {}); P[game] = (P[game] || 0) + 1; A.store.set('nt-khel', P); };
const tapCount = () => { if (++taps >= 24 && !starGiven) { starGiven = true; markPlayed(); A.addStar(1); A.chime(); A.toast(u(TOYUI.music)); } };
const lightKey = (k) => { const b = document.querySelector(`.kkey[data-key="${k}"]`); if (b) { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); } };
const pressKey = (k) => { playNote(KEYS[k][2], 0.7); lightKey(k); tapCount(); if (st.rec) { st.tune.push([k, performance.now()]); } };
const playSeq = (seq, gap = 380) => { timers.forEach(clearTimeout); timers = []; seq.forEach((k, i) => { if (k >= 0) later(() => { playNote(KEYS[k][2], 0.7); lightKey(k); }, i * gap); }); };
const piano = (withRec) => {
  st = { rec: false, tune: [] };
  document.getElementById('kbox').innerHTML = `<p class="sub">${esc(withRec ? u(TOYUI.tuneHint) : u(TOYUI.pianoHint))}</p>
    <div class="kpiano">${KEYS.map((K, k) => `<button class="kkey" data-key="${k}" style="--kc:${K[3]}"><b>${esc(keyName(k))}</b></button>`).join('')}</div>
    <div class="wnav">${withRec ? `<button class="btn" data-k="rec" id="krec">${esc(u(TOYUI.rec))}</button><button class="btn ghost" data-k="mine">${esc(u(TOYUI.playMine))}</button>` : `<button class="btn" data-k="demo">${esc(u(TOYUI.demo))}</button>`}</div>`;
};
const DRUMS = [['🥁', L4('ढोल', 'Drum', 'Dhol', 'ঢোল'), () => thump(150, 45, 0.5, 0.8), '#FF6B6B'], ['🪘', L4('तबला', 'Tabla', 'Tabla', 'তবলা'), () => thump(420, 280, 0.35, 0.5), '#FF922B'],
  ['👏', L4('ताली', 'Clap', 'Taali', 'তালি'), () => noise(0.15, 'bandpass', 1500, 1.2), '#FCC419'], ['🔔', L4('घंटी', 'Bell', 'Ghanti', 'ঘণ্টা'), () => { playNote(1320, 1.2, 'sine', 0.2); playNote(1980, 0.8, 'sine', 0.08); }, '#51CF66'],
  ['🥢', L4('टक', 'Tick', 'Tak', 'টক'), () => thump(1200, 800, 0.06, 0.4), '#4DABF7'], ['🎊', L4('झुनझुना', 'Shaker', 'Jhunjhuna', 'ঝুমঝুমি'), () => noise(0.22, 'highpass', 5000, 0.8), '#9775FA']];
const drums = () => {
  document.getElementById('kbox').innerHTML = `<p class="sub">${esc(u(TOYUI.drumHint))}</p><div class="kdrums">${DRUMS.map((D, i) => `<button class="kpad" data-pad="${i}" style="--kc:${D[3]}"><span>${D[0]}</span><b>${esc(u(D[1]))}</b></button>`).join('')}</div>`;
};
const SLATE_COLS = ['#3B2A1A', '#FF6B6B', '#FF922B', '#FCC419', '#51CF66', '#4DABF7', '#9775FA', '#F06595'];
const slate = () => {
  document.getElementById('kbox').innerHTML = `<p class="sub">${esc(u(TOYUI.slateHint))}</p><canvas class="kslate" id="kslate"></canvas>
    <div class="kcols">${SLATE_COLS.map((c, i) => `<button class="kcol${i === 0 ? ' on' : ''}" data-col="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>
    <div class="wnav"><button class="btn ghost" data-k="wipe">${esc(u(TOYUI.clear))}</button></div>`;
  const cv = document.getElementById('kslate'); const r = cv.getBoundingClientRect(); const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = r.width * dpr; cv.height = r.height * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 9;
  st = { col: SLATE_COLS[0], g, last: null, lines: 0 };
  const pos = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); st.last = pos(e); g.strokeStyle = st.col; g.beginPath(); g.arc(st.last[0], st.last[1], 4.5, 0, 7); g.fillStyle = st.col; g.fill(); };
  cv.onpointermove = (e) => { if (!st.last) return; const p = pos(e); g.beginPath(); g.moveTo(st.last[0], st.last[1]); g.lineTo(p[0], p[1]); g.stroke(); st.last = p; };
  cv.onpointerup = cv.onpointercancel = () => { if (st.last && ++st.lines === 12 && !starGiven) { starGiven = true; markPlayed(); A.addStar(1); A.chime(); A.toast('+1 ⭐'); } st.last = null; };
};
const breathe = () => {
  document.getElementById('kbox').innerHTML = `<p class="sub">${esc(u(TOYUI.breatheHint))}</p><div class="kbreath"><div class="kballoon" id="kballoon">🎈</div></div>
    <p class="kbtext" id="kbtext">&nbsp;</p><p class="hstep" id="kbcount"></p><div class="wnav"><button class="btn" data-k="breathe" id="kbgo">${esc(u(TOYUI.breatheGo))}</button></div>`;
};
const runBreath = () => {
  const go = document.getElementById('kbgo'); if (go) go.hidden = true;
  const ball = document.getElementById('kballoon'); const tx = document.getElementById('kbtext'); const cnt = document.getElementById('kbcount');
  const IN = 4000, OUT = 4500, CYC = 5;
  for (let i = 0; i < CYC; i++) {
    const t0 = i * (IN + OUT + 600);
    later(() => { ball.className = 'kballoon in'; tx.textContent = u(TOYUI.breatheIn); cnt.textContent = '🎈'.repeat(i + 1) + '○'.repeat(CYC - i - 1); if (i === 0) sayQ(u(TOYUI.breatheIn)); playNote(392, 3.6, 'sine', 0.06); }, t0);
    later(() => { ball.className = 'kballoon out'; tx.textContent = u(TOYUI.breatheOut); if (i === 0) sayQ(u(TOYUI.breatheOut)); playNote(262, 4, 'sine', 0.05); }, t0 + IN);
  }
  later(() => { tx.textContent = u(TOYUI.calm); game = 'breathe'; finish(u(TOYUI.calm)); }, CYC * (IN + OUT + 600));
};

// ---------------- sticker album (Inaam): trip stickers + one sticker per section, grey until earned
const ALB = {
  h: L4('मेरे स्टिकर', 'My stickers', 'Mere sticker', 'আমার স্টিকার'),
  trips: L4('🧳 यात्राएँ', '🧳 Trips', '🧳 Yatraayein', '🧳 ভ্রমণ'), games: L4('🎮 खेल', '🎮 Games', '🎮 Khel', '🎮 খেলা'), learn: L4('📚 सीखो', '📚 Learn', '📚 Seekho', '📚 শেখো'),
  hint: L4('हर खेल पूरा करो, नया स्टिकर पाओ!', 'Finish the games to win new stickers!', 'Har khel poora karo, naya sticker paao!', 'সব খেলা শেষ করো, নতুন স্টিকার পাও!'),
  got: [(n, m) => `${m} में से ${n} स्टिकर मिले`, (n, m) => `${n} of ${m} stickers`, (n, m) => `${m} mein se ${n} sticker mile`, (n, m) => `${m}টার মধ্যে ${n}টা স্টিকার`],
  need: L4('अभी बाकी है', 'Not yet', 'Abhi baaki hai', 'এখনও বাকি'),
};
const album = () => {
  const P = A.store.get('nt-khel', {}); const trips = A.store.get('nt-stickers', []); const seen = A.seen();
  const card = (got, face, name, extra = '') => `<button class="kstk${got ? ' got' : ''}" data-stk="${got ? 1 : 0}" data-say="${esc(name)}"><span class="ks">${face}</span><b>${esc(name)}</b>${got ? '' : `<small>${esc(u(ALB.need))}</small>`}${extra}</button>`;
  const tripCards = A.items('yatra').filter((it) => it.to).map((it) => { const id = it.to.split('/')[1]; return card(trips.includes(id), `<img src="img/trips/${id}/sticker.svg" alt="">`, it.n); });
  const SECS = ['khelo', 'dimaag', 'ganit', 'sangeet'];
  const gameCards = SECS.map((sec) => { const games = A.items(sec).filter((x) => x.to); const done = games.filter((x) => P[x.to.split('/')[1]]).length; const got = games.length > 0 && done === games.length; const head = A.secInfo(sec);
    return card(got, head.e, head.n, `<i class="kprog">${done}/${games.length}</i>`); });
  const learnCards = A.items('seekho').map((it) => card(!!seen[it.slug], /\p{Extended_Pictographic}/u.test(it.e) ? it.e : `<span class="ktxt">${esc(it.e)}</span>`, it.n));
  const all = [...tripCards, ...gameCards, ...learnCards]; const n = all.filter((h) => h.includes(' got"')).length;
  document.getElementById('kbox').innerHTML = `<p class="sub">${esc(UI_GOT(n, all.length))}<br>${esc(u(ALB.hint))}</p>
    <h3 class="kalh">${esc(u(ALB.trips))}</h3><div class="kalbum">${tripCards.join('')}</div>
    <h3 class="kalh">${esc(u(ALB.games))}</h3><div class="kalbum">${gameCards.join('')}</div>
    <h3 class="kalh">${esc(u(ALB.learn))}</h3><div class="kalbum">${learnCards.join('')}</div>`;
  later(() => sayQ(UI_GOT(n, all.length)), 300);
};
const UI_GOT = (n, m) => ALB.got[LI()](n, m);
const TOYS = { piano: () => piano(false), tune: () => piano(true), drums, slate, breathe, album };

const finish = (title) => {
  const P = A.store.get('nt-khel', {}); P[game] = (P[game] || 0) + 1; A.store.set('nt-khel', P);
  A.addStar(1);
  const box = document.getElementById('kdone');
  box.innerHTML = `<div class="donebox"><div class="burst">${['⭐', '✨', '🌟', '💛', '⭐', '✨', '🎉', '🌟'].map((e, i) => `<i style="--a:${i * 45}deg">${e}</i>`).join('')}</div>
    <img class="doneTaara" src="img/taara/taara-jump.svg" alt=""><h2>${esc(title || u(UI.done))}</h2><p class="plus">+1 ⭐</p>
    <div class="wnav"><button class="btn" data-k="again">${esc(u(UI.again))}</button><button class="btn ghost" data-k="up">${esc(u(UI.more))}</button></div></div>`;
  box.hidden = false; A.chime(); sayQ(title || u(UI.done));
};

const start = () => {
  document.getElementById('kdone').hidden = true;
  taps = 0; starGiven = false;
  if (TOYS[game]) TOYS[game](); else if (game === 'pairs' || game === 'memory') startPairs(); else startRounds();
};

export const unmount = () => { timers.forEach(clearTimeout); timers = []; if (clip) { clip.pause(); clip = null; } if (A) A.stopSay(); };
export const mount = (api, el, sec, g, title) => {
  A = api; unmount(); root = el; section = sec; game = g;
  if (!NAMES[g] && !TOYS[g]) { location.replace(`#${sec}`); return; }
  el.innerHTML = `${bar(title || u(NAMES[g]))}<div id="kbox"><p class="sub" style="margin-top:60px">⏳</p></div><div class="done" id="kdone" hidden></div>`;
  A.loadSeekho().then((d) => { D = d; if (root === el && el.isConnected) start(); }).catch(() => { el.querySelector('#kbox').innerHTML = '<p class="sub" style="margin-top:60px">📶</p>'; });
  el.onclick = (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.m != null) { flip(b, +d.m); return; }
    if (d.stk != null) { b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing'); if (d.stk === '1') A.chime(); sayQ(d.say); return; }
    if (d.key != null) { pressKey(+d.key); return; }
    if (d.pad != null) { DRUMS[+d.pad][2](); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); tapCount(); return; }
    if (d.col) { st.col = d.col; document.querySelectorAll('.kcol').forEach((x) => x.classList.toggle('on', x === b)); return; }
    A.pop();
    if (d.o != null) { answer(b, d.o); return; }
    if (d.k === 'up') { unmount(); A.up(section); return; }
    if (d.k === 'again') { start(); return; }
    if (d.k === 'demo') { playSeq(DEMO); return; }
    if (d.k === 'rec') { st.rec = !st.rec; if (st.rec) st.tune = []; b.textContent = st.rec ? u(TOYUI.recOn) : u(TOYUI.rec); b.classList.toggle('on', st.rec); return; }
    if (d.k === 'mine') { if (st.rec) { st.rec = false; const r = document.getElementById('krec'); if (r) { r.textContent = u(TOYUI.rec); r.classList.remove('on'); } } const t0 = st.tune[0] ? st.tune[0][1] : 0; timers.forEach(clearTimeout); timers = []; st.tune.forEach(([k, t]) => later(() => { playNote(KEYS[k][2], 0.7); lightKey(k); }, Math.min(t - t0, 20000))); return; }
    if (d.k === 'wipe') { const cv = document.getElementById('kslate'); if (cv) st.g.clearRect(0, 0, cv.width, cv.height); return; }
    if (d.k === 'breathe') { runBreath(); return; }
    if (d.k === 'say') { if (st.R) st.R.speak(); else if (TOYS[game]) sayQ(document.querySelector('#kbox .sub') ? document.querySelector('#kbox .sub').textContent.replace(/[👆🔴▶💛]/gu, '') : ''); else sayQ(u(UI.q.pairs)); }
  };
};
