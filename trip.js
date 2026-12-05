// Taara's Trips player (plan: MY-PLANS/kids-app/TRIP-PLAYER-PLAN.md). Loaded only when a trip opens.
// Routes: #yatra/<id> (map) · /story · /quiz · /song · /words · /find · /end. Data: data/trips/<id>.json, pictures in its dir.
// Everything stays on the phone: nt-trips (progress), nt-stickers. Uses the app's look (app.css), sounds, voice and stars.

const UI = {
  stops: { story: ['कहानी', 'Story', 'Kahani', 'গল্প'], quiz: ['सवाल', 'Questions', 'Sawaal', 'প্রশ্ন'], song: ['गाना', 'Song', 'Gaana', 'গান'], words: ['शब्द और खेल', 'Words and game', 'Shabd aur khel', 'শব্দ আর খেলা'], end: ['इनाम', 'Prize', 'Inaam', 'পুরস্কার'] },
  stopSub: { story: ['8 पन्ने, तस्वीरों के साथ', '8 pages with pictures', '8 panne, tasveeron ke saath', 'ছবিসহ ৮ পাতা'], quiz: ['3 तस्वीर वाले सवाल', '3 picture questions', '3 tasveer wale sawaal', 'ছবির ৩টি প্রশ্ন'], song: ['गाओ और नाचो', 'Sing and move', 'Gaao aur naacho', 'গাও আর নাচো'], words: ['नए शब्द + ढूँढो खेल', 'New words + find-it game', 'Naye shabd + dhoondo khel', 'নতুন শব্দ + খোঁজার খেলা'], end: ['स्टिकर और घर का काम', 'Sticker and do-at-home', 'Sticker aur ghar ka kaam', 'স্টিকার আর বাড়ির কাজ'] },
  modeH: ['कहानी कैसे सुनें?', 'How shall we read?', 'Kahani kaise sunein?', 'গল্প কীভাবে শুনব?'],
  listen: ['🔊 मुझे सुनाओ', '🔊 Read to me', '🔊 Mujhe sunao', '🔊 আমাকে শোনাও'],
  together: ['👨‍👩‍👧 साथ पढ़ें', '👨‍👩‍👧 Read together', '👨‍👩‍👧 Saath padhein', '👨‍👩‍👧 একসঙ্গে পড়ি'],
  ask: ['💬 मम्मी-पापा पूछें', '💬 Grown-up, ask', '💬 Mummy-Papa poochhein', '💬 মা-বাবা জিজ্ঞেস করুন'],
  touch: ['👆 तस्वीर में कुछ छूकर देखो!', '👆 Touch things in the picture!', '👆 Tasveer mein kuch chhookar dekho!', '👆 ছবিতে কিছু ছুঁয়ে দেখো!'],
  page: ['पन्ना', 'Page', 'Panna', 'পাতা'],
  storyDone: ['कहानी पूरी हुई!', 'The story is done!', 'Kahani poori hui!', 'গল্প শেষ!'],
  quizDone: ['सारे सवाल हो गए!', 'All questions done!', 'Saare sawaal ho gaye!', 'সব প্রশ্ন শেষ!'],
  songDone: ['कितना प्यारा गाया!', 'What lovely singing!', 'Kitna pyaara gaaya!', 'কী সুন্দর গাইলে!'],
  findDone: ['सब ढूँढ लिया!', 'You found them all!', 'Sab dhoondh liya!', 'সব খুঁজে পেয়েছ!'],
  nextStop: ['आगे चलें ▶', 'Next stop ▶', 'Aage chalein ▶', 'এগিয়ে চলি ▶'],
  map: ['🗺️ नक्शा', '🗺️ Map', '🗺️ Naksha', '🗺️ মানচিত্র'],
  right: ['शाबाश!', 'Well done!', 'Shaabaash!', 'দারুণ!'],
  look: ['फिर से देखो!', 'Look again!', 'Phir se dekho!', 'আবার দেখো!'],
  hearQ: ['🔊 सवाल सुनो', '🔊 Hear the question', '🔊 Sawaal suno', '🔊 প্রশ্ন শোনো'],
  play: ['▶ गाना बजाओ', '▶ Play the song', '▶ Gaana bajaao', '▶ গান বাজাও'],
  stop: ['⏸ रुको', '⏸ Stop', '⏸ Ruko', '⏸ থামো'],
  slow: ['🐢 धीरे', '🐢 Slow', '🐢 Dheere', '🐢 ধীরে'],
  songHint: ['जो लाइन चमके, उसे साथ में गाओ! इशारे भी करो 👏', 'Sing the line that glows! Do the actions too 👏', 'Jo line chamke, use saath mein gaao! Ishaare bhi karo 👏', 'যে লাইন জ্বলে, সেটা একসঙ্গে গাও! ইশারাও করো 👏'],
  wordsH: ['आज के नए शब्द', 'Today’s new words', 'Aaj ke naye shabd', 'আজকের নতুন শব্দ'],
  wordsHint: ['👆 छूकर सुनो — हिंदी और English दोनों', '👆 Touch to hear — Hindi and English', '👆 Chhookar suno — Hindi aur English dono', '👆 ছুঁয়ে শোনো — হিন্দি আর English'],
  findGo: ['▶ अब तस्वीर में ढूँढो!', '▶ Now find them in the pictures!', '▶ Ab tasveer mein dhoondo!', '▶ এবার ছবিতে খোঁজো!'],
  findQ: [(w) => `${w} कहाँ है?`, (w) => `Where is the ${w}?`, (w) => `${w} kahaan hai?`, (w) => `${w} কোথায়?`],
  endH: ['शाबाश! यात्रा पूरी!', 'Well done! Trip complete!', 'Shaabaash! Yatra poori!', 'দারুণ! ভ্রমণ শেষ!'],
  sticker: ['नया स्टिकर मिला!', 'You got a new sticker!', 'Naya sticker mila!', 'নতুন স্টিকার পেলে!'],
  taskH: ['🏡 घर पर करो', '🏡 Do at home', '🏡 Ghar par karo', '🏡 বাড়িতে করো'],
  taskBtn: ['✔️ हो गया!', '✔️ We did it!', '✔️ Ho gaya!', '✔️ করে ফেলেছি!'],
  taskDone: ['बहुत अच्छे! नानी बहुत ख़ुश होंगी 💛', 'Lovely! Nani will be so happy 💛', 'Bahut achhe! Nani bahut khush hongi 💛', 'খুব ভালো! নানি খুব খুশি হবেন 💛'],
  parentsH: ['👨‍👩‍👧 मम्मी-पापा के लिए', '👨‍👩‍👧 For grown-ups', '👨‍👩‍👧 Mummy-Papa ke liye', '👨‍👩‍👧 মা-বাবার জন্য'],
  learnedH: ['आज के शब्द', 'Words from today', 'Aaj ke shabd', 'আজকের শব্দ'],
  valueH: ['अच्छी बात', 'The value', 'Achhi baat', 'ভালো কথা'],
  askH: ['आज बच्चे से पूछें', 'Ask your child today', 'Aaj bachche se poochhein', 'আজ শিশুকে জিজ্ঞেস করুন'],
  bye: ['तारा को नींद आ गई… फिर मिलेंगे! 🌙', 'Taara is sleepy… see you soon! 🌙', 'Taara ko neend aa gayi… phir milenge! 🌙', 'তারার ঘুম পেয়েছে… আবার দেখা হবে! 🌙'],
  home: ['🏠 घर', '🏠 Home', '🏠 Ghar', '🏠 বাড়ি'],
  again: ['🔁 फिर से', '🔁 Again', '🔁 Phir se', '🔁 আবার'],
  back: ['पीछे', 'Back', 'Peechhe', 'পিছনে'],
  next: ['आगे', 'Next', 'Aage', 'পরে'],
  listenBtn: ['सुनो', 'Listen', 'Suno', 'শোনো'],
};
const STOPS = [['story', '📖'], ['quiz', '❓'], ['song', '🎵'], ['words', '🔤'], ['end', '🏅']];

let A; // app API (set in mount)
let trip = null, tripId = '';
const svgCache = {};
let timers = [];
let st = { page: 0, auto: true, reading: 0, q: 0, miss: 0, f: 0, fmiss: 0, songOn: false, slow: false };
let ac = null, songStop = null;

const LI = () => ['hi', 'en', 'hinglish', 'bn'].indexOf(A.lang());
const u = (k) => UI[k][LI()];
const age = () => ((A.profile() || {}).age || '4–5');
const small = () => age() === '2–3';
const big = () => age() === '6–7';
// main line in the app language; the second line is the other language of the Hindi–English bridge
const mainKey = () => (A.lang() === 'hi' ? 'hi' : A.lang() === 'hinglish' ? 'hinglish' : 'en');
const secondKey = () => (mainKey() === 'en' ? 'hi' : 'en');
const voiceOf = (k) => (k === 'en' ? 'en' : 'hi'); // Hinglish is spoken by the Hindi voice from the Hindi text
const spokenText = (obj, k) => (k === 'hinglish' ? obj.hi : obj[k]);
const esc = (s) => A.esc(s);
const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

const prog = () => A.store.get('nt-trips', {});
const myProg = () => prog()[tripId] || { done: {}, page: 0 };
const saveProg = (patch) => { const all = prog(); all[tripId] = Object.assign(myProg(), patch, { at: Date.now() }); A.store.set('nt-trips', all); }; // at: for the parents' trip panel
const markDone = (stop) => { const d = Object.assign({}, myProg().done, { [stop]: 1 }); saveProg({ done: d }); };
const nextStop = () => { const d = myProg().done; const s = STOPS.find(([k]) => !d[k]); return s ? s[0] : 'end'; };

const loadTrip = (id) => (trip && tripId === id ? Promise.resolve(trip) : fetch(`data/trips/${id}.json?v=1`).then((r) => { if (!r.ok) throw new Error('no trip'); return r.json(); }).then((j) => { trip = j; tripId = id; warm(j); return fetch(`audio/trips/${id}/index.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({})).then((ix) => { clips = { hi: new Set(ix.hi || []), en: new Set(ix.en || []) }; return j; }); }));
// fetch every picture once, so the service worker keeps the whole trip for offline use
const warm = (j) => { const files = new Set([j.cover, j.sticker, ...j.pages.map((p) => p.img), ...Object.values(j.words).map((w) => w.img).filter(Boolean)]); setTimeout(() => files.forEach((f) => fetch(j.dir + f).catch(() => {})), 1500); };
const loadSvg = (file) => { const k = trip.dir + file; return svgCache[k] ? Promise.resolve(svgCache[k]) : fetch(k).then((r) => r.text()).then((t) => (svgCache[k] = t)); };
const img = (file, cls = '', alt = '') => `<img class="${cls}" src="${trip.dir}${file}" alt="${esc(alt)}">`;
const taaraImg = (face, cls = 'tt') => `<img class="${cls}" src="img/taara/taara-${face}.svg" alt="">`;

// ---------------- voice
// recorded voice: audio/trips/<id>/<hi|en>-<hash>.mp3 (tools/build-trip-audio.mjs); a line of several sentences plays them in turn
let clips = { hi: new Set(), en: new Set() };
const clipHash = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
const clipOf = (text, v) => { const h = clipHash(text.trim()); return clips[v] && clips[v].has(h) ? `audio/trips/${tripId}/${v}-${h}.mp3` : null; };
const speak = (text, k, onend) => {
  const v = voiceOf(k); const t = String(text || '').trim();
  const parts = sentences(t);
  if (parts.length > 1 && !clipOf(t, v) && parts.every((x) => clipOf(x, v))) {
    const run = (i) => { if (i >= parts.length) { if (onend) onend(); return; } A.say(parts[i], { lang: v, clip: clipOf(parts[i], v), onend: () => later(() => run(i + 1), 180) }); };
    run(0); return;
  }
  A.say(t, { lang: v, onend, clip: t ? clipOf(t, v) : null });
};
const speakWord = (w, then) => {
  const W = trip.words[w]; if (!W) return;
  const mk = mainKey(), sk = secondKey();
  const second = () => speak(spokenText(W, sk), sk, then);
  const main = () => speak(spokenText(W, mk), mk, () => later(second, 250));
  if (W.sound) speak(spokenText(W.sound, mk), mk, () => later(main, 200)); else main();
};

// ---------------- shared bits
const bar = (title, backTo) => `<div class="bar"><button class="round" data-tr="${backTo}" aria-label="${esc(u('back'))}">⬅️</button><h1>${esc(title)}</h1><button class="round" data-tr="say" aria-label="${esc(u('listenBtn'))}">🔊</button></div>`;
const celebrate = (title, nextPart, face = 'jump') => {
  const box = document.getElementById('tdone'); if (!box) return;
  const np = nextPart ? STOPS.find(([k]) => k === nextPart) : null;
  box.innerHTML = `<div class="donebox"><div class="burst">${['⭐', '✨', '🌟', '💛', '⭐', '✨', '🎉', '🌟'].map((e, i) => `<i style="--a:${i * 45}deg">${e}</i>`).join('')}</div>
    <img class="doneTaara" src="img/taara/taara-${face}.svg" alt=""><h2>${esc(title)}</h2>
    <div class="wnav">${np ? `<button class="btn" data-tr="go:${np[0]}">${np[1]} ${esc(UI.stops[np[0]][LI()])} ▶</button>` : ''}<button class="btn ghost" data-tr="map">${esc(u('map'))}</button></div></div>`;
  box.hidden = false; A.chime(); speak(title, mainKey());
};

// ---------------- map
const renderMap = (root) => {
  const P = myProg(); const nx = nextStop();
  root.innerHTML = `${bar(trip.title[mainKey()] || trip.title.en, 'up')}
    <div class="tcover">${img(trip.cover, '', '')}</div>
    <div class="lessons tstops">${STOPS.map(([k, e], i) => `<button class="lesson${P.done[k] ? ' done' : k === nx ? ' next' : ''}" data-tr="go:${k}">
      <span class="ln">${i + 1}</span><span class="le">${e}</span><span class="lt"><b>${esc(UI.stops[k][LI()])}</b><small>${esc(UI.stopSub[k][LI()])}</small></span>${P.done[k] ? '<span class="lok">✓</span>' : k === nx ? '<span class="lok tgo">▶</span>' : ''}</button>`).join('')}</div>
    ${small() ? '' : `<div class="panel tmode"><h3>${esc(u('modeH'))}</h3><div class="row"><button class="choice${(P.mode || 'listen') === 'listen' ? ' on' : ''}" data-tr="mode:listen">${esc(u('listen'))}</button><button class="choice${P.mode === 'together' ? ' on' : ''}" data-tr="mode:together">${esc(u('together'))}</button></div></div>`}`;
  speak(trip.title[mainKey() === 'hinglish' ? 'hi' : mainKey()] || trip.title.en, mainKey());
};

// ---------------- story
const mode = () => (small() ? 'listen' : myProg().mode || 'listen');
const pageText = (p, k) => (small() && p.short ? p.short[k] : p.text[k]);
const sentences = (s) => s.split(/(?<=[।!?.…”])\s+(?=\S)/u).filter(Boolean);
const renderStory = (root) => {
  const n = trip.pages.length;
  st.page = Math.min(myProg().page || 0, n - 1); st.auto = mode() === 'listen';
  root.innerHTML = `${bar(UI.stops.story[LI()], 'map')}
    <p class="hstep" id="tstep"></p>
    <div class="tscene" id="tscene" aria-live="polite"></div>
    <div class="ttext"><span id="tface">${taaraImg('happy')}</span><div class="tlines"><p class="tmain" id="tmain"></p><button class="tsecond" id="tsecond" data-tr="second"></button></div></div>
    <div class="tparent" id="tparent" hidden></div>
    <div class="cnav"><button class="navb" data-tr="prev" aria-label="${esc(u('back'))}">◀</button><button class="navb mid" data-tr="read" aria-label="${esc(u('listenBtn'))}">🔊</button><button class="navb go" data-tr="next" aria-label="${esc(u('next'))}">▶</button></div>
    <p class="hint">${esc(u('touch'))}</p><div class="done" id="tdone" hidden></div>`;
  showPage('');
};
const showPage = (dir) => {
  clearTimers(); A.stopSay();
  const p = trip.pages[st.page]; const n = trip.pages.length;
  const mk = mainKey(), sk = secondKey();
  document.getElementById('tstep').textContent = `${u('page')} ${st.page + 1} / ${n}  ${'●'.repeat(st.page + 1)}${'○'.repeat(n - st.page - 1)}`;
  document.getElementById('tface').innerHTML = taaraImg(p.face);
  document.getElementById('tmain').innerHTML = sentences(pageText(p, mk)).map((s, i) => `<span class="sent" data-i="${i}">${esc(s)}</span>`).join(' ');
  const second = document.getElementById('tsecond');
  second.innerHTML = `🔊 ${esc(pageText(p, sk))}`;
  const par = document.getElementById('tparent');
  par.hidden = mode() !== 'together'; par.innerHTML = `<b>${esc(u('ask'))}:</b> ${esc(p.ask[mk === 'hinglish' ? 'hinglish' : mk])}`;
  const sc = document.getElementById('tscene');
  sc.className = `tscene${dir ? ` in-${dir}` : ''}`;
  loadSvg(p.img).then((svg) => { if (!document.getElementById('tscene')) return; sc.innerHTML = svg; });
  saveProg({ page: st.page });
  if (mode() === 'listen') later(() => readPage(true), 450);
};
const readPage = (autoNext) => {
  const p = trip.pages[st.page]; const mk = mainKey();
  const spans = [...document.querySelectorAll('#tmain .sent')];
  const said = sentences(pageText(p, mk === 'hinglish' ? 'hi' : mk)); // Hinglish: the Hindi voice reads the Hindi text
  const tok = ++st.reading;
  const step = (i) => {
    if (tok !== st.reading) return;
    spans.forEach((s, j) => s.classList.toggle('on', j === i));
    if (i >= said.length) { spans.forEach((s) => s.classList.remove('on')); if (autoNext && st.auto && tok === st.reading) later(() => { if (tok === st.reading) turn(1, true); }, 1600); return; }
    speak(said[i], mk, () => later(() => step(i + 1), 220));
  };
  step(0);
};
const turn = (d, auto) => {
  const n = trip.pages.length;
  if (d > 0 && st.page === n - 1) { st.reading++; markDone('story'); saveProg({ page: 0 }); celebrate(u('storyDone'), 'quiz'); return; }
  st.page = Math.max(0, Math.min(n - 1, st.page + d));
  if (!auto) st.auto = mode() === 'listen';
  st.reading++; showPage(d > 0 ? 'r' : 'l');
};
const sceneTap = (ev) => {
  const g = ev.target.closest('.hs'); if (!g) return;
  const w = g.id.replace('hs-', ''); const W = trip.words[w]; if (!W) return;
  st.auto = false; st.reading++; clearTimers();
  g.classList.remove('hit'); void g.getBoundingClientRect(); g.classList.add('hit');
  const sc = document.getElementById('tscene'); const r = sc.getBoundingClientRect();
  const gr = g.getBoundingClientRect();
  const x = Math.min(Math.max(gr.left + gr.width / 2 - r.left, 80), r.width - 80), y = Math.max(gr.top - r.top - 4, 64);
  sc.querySelectorAll('.tword').forEach((e) => e.remove());
  const b = document.createElement('div'); b.className = 'tword'; b.style.left = `${x}px`; b.style.top = `${y}px`;
  b.innerHTML = `<b>${esc(W[mainKey()])}</b><small>${esc(W[secondKey()])}</small>`;
  sc.appendChild(b); later(() => b.remove(), 2600);
  if (w === 'taara') { const f = document.getElementById('tface'); if (f) f.innerHTML = taaraImg('laugh'); }
  speakWord(w);
};

// ---------------- quiz
const renderQuiz = (root) => {
  st.q = 0; st.miss = 0;
  root.innerHTML = `${bar(UI.stops.quiz[LI()], 'map')}<div id="tq"></div><div class="done" id="tdone" hidden></div>`;
  drawQ();
};
const drawQ = () => {
  const Q = trip.quiz[st.q]; const mk = mainKey();
  let opts = Q.opts.slice(); if (small()) opts = [Q.ok, opts.find((o) => o !== Q.ok)];
  opts.sort(() => Math.random() - 0.5);
  st.miss = 0;
  document.getElementById('tq').innerHTML = `<p class="hstep">${st.q + 1} / ${trip.quiz.length}</p>${taaraImg('happy', 'qtaara')}
    <button class="qhear" data-tr="hearq">${esc(Q.q[mk])}</button>
    <div class="tqopts${opts.length === 2 ? ' two' : ''}">${opts.map((o) => `<button class="tqopt" data-tq="${o}" aria-label="${esc(trip.words[o][mk])}">${img(trip.words[o].img)}${big() ? `<b>${esc(trip.words[o][mk])}</b>` : ''}</button>`).join('')}</div>`;
  later(() => speak(spokenText(Q.q, mk), mk), 300);
};
const answer = (b, o) => {
  const Q = trip.quiz[st.q]; const face = document.querySelector('#tq .qtaara');
  if (o !== Q.ok) {
    st.miss++; b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); A.taaraFace(face, 'curious', 1500);
    A.tone([[330, 0.12], [294, 0.16]]); A.toast(u('look'));
    if (st.miss >= 2) { const ok = document.querySelector(`.tqopt[data-tq="${Q.ok}"]`); if (ok) ok.classList.add('hint'); }
    return;
  }
  b.classList.add('yes'); A.taaraFace(face, 'laugh'); A.chime(); A.toast(u('right')); speakWord(o);
  later(() => { st.q++; if (st.q < trip.quiz.length) drawQ(); else { markDone('quiz'); celebrate(u('quizDone'), 'song'); } }, 1500);
};

// ---------------- song: our own tune on Web Audio (no files, no copied melody), the sung line glows
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const freq = (n) => { const m = /^([A-G])(#?)(\d)$/.exec(n); const semi = NOTE[m[1]] + (m[2] ? 1 : 0) + (Number(m[3]) + 1) * 12; return 440 * 2 ** ((semi - 69) / 12); };
const songLines = () => trip.song.order.flatMap((part) => trip.song.parts[part].map((l, i) => ({ ...l, part, i })));
const renderSong = (root) => {
  const mk = mainKey();
  const parts = Object.keys(trip.song.parts);
  root.innerHTML = `${bar(trip.song.title[mk] || trip.song.title.en, 'map')}
    <p class="sub">${esc(u('songHint'))}</p>
    <div class="tsongnav"><button class="btn" id="tplay" data-tr="sing">${esc(u('play'))}</button><button class="btn ghost${st.slow ? ' on' : ''}" id="tslow" data-tr="slow">${esc(u('slow'))}</button></div>
    <div class="tsong" id="tsong">${parts.map((pt) => `<div class="spart${pt === 'C' ? ' chorus' : ''}">${trip.song.parts[pt].map((l, i) => `<p class="sline" data-k="${pt}-${i}"><span class="sact">${l.act}</span><span class="stx">${esc(l[mk] || l.en)}${mk !== 'en' ? `<small>${esc(l.en)}</small>` : `<small>${esc(l.hinglish)}</small>`}</span></p>`).join('')}</div>`).join('')}</div>
    <div class="done" id="tdone" hidden></div>`;
};
const stopSong = () => { if (songStop) songStop(); songStop = null; st.songOn = false; };
const sing = () => {
  if (st.songOn) { stopSong(); renderSongBtn(); return; }
  const lines = songLines(); const beat = trip.song.beat * (st.slow ? 1.45 : 1);
  const sound = A.settings().sound;
  let ctx = null, master = null;
  if (sound) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ctx = ac; if (ctx.state === 'suspended') ctx.resume(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination); } catch (e) { ctx = null; } }
  const t0 = ctx ? ctx.currentTime + 0.25 : 0;
  const note = (f, at, d, type = 'triangle', vol = 0.16) => {
    if (!ctx) return; const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.03);
    g.gain.exponentialRampToValueAtTime(vol * 0.55, at + d * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, at + d * 0.98);
    o.connect(g).connect(master); o.start(at); o.stop(at + d);
  };
  let at = 0; const marks = [];
  lines.forEach((l, k) => {
    marks.push([`${l.part}-${l.i}`, at]);
    const ns = l.notes.split(' ').map((x) => { const [n, b] = x.split(':'); return [n, Number(b || 1)]; });
    const lineBeats = ns.reduce((s, [, b]) => s + b, 0);
    if (ctx) note(freq(l.part === 'C' ? 'C3' : 'G2') , t0 + at, lineBeats * beat, 'sine', 0.09); // soft bass under each line
    ns.forEach(([n, b], j) => {
      if (ctx) { note(freq(n), t0 + at, b * beat * 0.95); if (j % 2 === 0) note(1800, t0 + at, 0.05, 'sine', 0.025); } // melody + a light tick
      at += b * beat;
    });
    at += beat * 0.6; // breath between lines
  });
  st.songOn = true; renderSongBtn();
  const tok = {};
  marks.forEach(([k, s]) => later(() => {
    if (!st.songOn) return;
    document.querySelectorAll('.sline').forEach((p) => p.classList.toggle('on', p.dataset.k === k));
    const el = document.querySelector(`.sline[data-k="${k}"]`); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, 250 + s * 1000));
  later(() => { if (!st.songOn) return; st.songOn = false; renderSongBtn(); document.querySelectorAll('.sline').forEach((p) => p.classList.remove('on')); markDone('song'); celebrate(u('songDone'), 'words', 'laugh'); }, 250 + at * 1000 + 600);
  songStop = () => { clearTimers(); if (master && ctx) { try { master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15); setTimeout(() => master.disconnect(), 300); } catch (e) { /* ignore */ } } document.querySelectorAll('.sline').forEach((p) => p.classList.remove('on')); void tok; };
};
const renderSongBtn = () => { const b = document.getElementById('tplay'); if (b) b.textContent = st.songOn ? u('stop') : u('play'); const s = document.getElementById('tslow'); if (s) s.classList.toggle('on', st.slow); };

// ---------------- words + find-it game
const wordList = () => (small() ? trip.learnSmall : trip.learn);
const renderWords = (root) => {
  const mk = mainKey(), sk = secondKey(); const seen = myProg().seen || {};
  root.innerHTML = `${bar(u('wordsH'), 'map')}<p class="sub">${esc(u('wordsHint'))}</p>
    <div class="twords">${wordList().map((w, i) => { const W = trip.words[w]; return `<button class="tw c${i % 6}b${seen[w] ? ' seen' : ''}" data-tw="${w}">${img(W.img)}<b>${esc(W[mk])}</b><small>${esc(W[sk])}</small>${seen[w] ? '<i>⭐</i>' : ''}</button>`; }).join('')}</div>
    <button class="btn tfindgo" data-tr="go:find">${esc(u('findGo'))}</button><div class="done" id="tdone" hidden></div>`;
};
const tapWord = (b, w) => {
  b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing');
  const seen = Object.assign({}, myProg().seen, { [w]: 1 }); saveProg({ seen });
  if (!b.querySelector('i')) b.insertAdjacentHTML('beforeend', '<i>⭐</i>');
  speakWord(w);
};
const finds = () => (small() ? trip.find.slice(0, 3) : trip.find);
const renderFind = (root) => {
  st.f = 0;
  root.innerHTML = `${bar(UI.stops.words[LI()], 'go:words')}<div id="tf"></div><div class="done" id="tdone" hidden></div>`;
  drawFind();
};
const drawFind = () => {
  const F = finds()[st.f]; const W = trip.words[F.word]; const mk = mainKey();
  st.fmiss = 0;
  const q = UI.findQ[LI()](W[mk]);
  document.getElementById('tf').innerHTML = `<p class="hstep">${st.f + 1} / ${finds().length}</p>
    <button class="qhear tfq" data-tr="hearf">${taaraImg('curious', 'tfT')} ${esc(q)}</button><div class="tscene tfind" id="tscene"></div>`;
  loadSvg(F.page).then((svg) => { const sc = document.getElementById('tscene'); if (sc) sc.innerHTML = svg; });
  const spokenQ = UI.findQ[mk === 'en' ? 1 : 0](spokenText(W, mk));
  later(() => speak(spokenQ, mk), 300);
};
const findTap = (ev) => {
  const F = finds()[st.f]; const sc = document.getElementById('tscene'); if (!sc) return;
  const hit = ev.target.closest(`#hs-${F.word}`);
  if (!hit) {
    st.fmiss++; A.tone([[330, 0.1]]);
    const r = sc.getBoundingClientRect(); const dot = document.createElement('i'); dot.className = 'tmiss'; dot.style.left = `${ev.clientX - r.left}px`; dot.style.top = `${ev.clientY - r.top}px`; sc.appendChild(dot); later(() => dot.remove(), 600);
    if (st.fmiss >= 2) { sc.querySelectorAll(`#hs-${F.word}`).forEach((t) => t.classList.add('hint')); A.toast(u('look')); }
    return;
  }
  st.fmiss = -99; hit.classList.add('found'); A.chime(); A.toast(u('right')); speakWord(F.word);
  later(() => { st.f++; if (st.f < finds().length) drawFind(); else { const words = trip.learn; saveProg({ words }); markDone('words'); celebrate(u('findDone'), 'end'); } }, 1700);
};

// ---------------- end: sticker, do-at-home, grown-ups' note, calm goodbye
const renderEnd = (root) => {
  const mk = mainKey(); const P = myProg(); const first = !P.done.end;
  const stickers = A.store.get('nt-stickers', []);
  if (!stickers.includes(tripId)) A.store.set('nt-stickers', [...stickers, tripId]);
  if (first) { A.addStar(3); markDone('end'); }
  const k3 = mk === 'hinglish' ? 'hinglish' : mk;
  root.innerHTML = `${bar(u('endH'), 'map')}
    <div class="tsticker">${img(trip.sticker, 'tstk')}${first ? '<p class="plus">+3 ⭐</p>' : ''}<p class="sub">${esc(u('sticker'))}</p></div>
    <div class="panel ttask"><h3>${esc(u('taskH'))}</h3><p>${esc(trip.task[k3])}</p>${P.task ? `<p class="tok">${esc(u('taskDone'))}</p>` : `<button class="btn" data-tr="task">${esc(u('taskBtn'))}</button>`}</div>
    <details class="panel tparents"><summary>${esc(u('parentsH'))}</summary>
      <h3>${esc(u('learnedH'))}</h3><p class="chips">${trip.learn.map((w) => `<span class="chip">${esc(trip.words[w].hi)} · ${esc(trip.words[w].en)}</span>`).join(' ')}</p>
      <h3>${esc(u('valueH'))}</h3><p>${esc(trip.value[k3] || trip.value.en)}</p>
      <h3>${esc(u('askH'))}</h3><ul>${trip.parents.ask.map((a) => `<li>${esc(a[k3])}</li>`).join('')}</ul></details>
    <div class="tbye">${taaraImg('sleepy', 'tbyeT')}<p>${esc(u('bye'))}</p></div>
    <div class="wnav"><button class="btn" data-tr="home">${esc(u('home'))}</button><button class="btn ghost" data-tr="again">${esc(u('again'))}</button></div>`;
  A.chime(); later(() => speak(`${u('endH')} ${u('sticker')}`, mk === 'hinglish' ? 'hi' : mk), 400);
};

// ---------------- mount / events
const PARTS = { '': renderMap, story: renderStory, quiz: renderQuiz, song: renderSong, words: renderWords, find: renderFind, end: renderEnd };
let root = null, part = '';
export const unmount = () => { clearTimers(); stopSong(); st.reading++; if (A) A.stopSay(); };
export const mount = (api, el, id, p) => {
  A = api; unmount(); root = el; part = PARTS[p] ? p : '';
  el.innerHTML = '<p class="sub" style="margin-top:60px">⏳</p>';
  loadTrip(id).then(() => {
    if (root !== el || !el.isConnected) return;
    PARTS[part](el);
    el.onclick = onClick;
  }).catch(() => { location.replace('#yatra'); });
};
const goPart = (p) => { unmount(); location.replace(`#yatra/${tripId}${p ? `/${p}` : ''}`); };
const onClick = (ev) => {
  const t = ev.target;
  if (part === 'story' && t.closest('#tscene')) { sceneTap(ev); return; }
  if (part === 'find' && t.closest('#tscene')) { findTap(ev); return; }
  const b = t.closest('button'); if (!b) return;
  const d = b.dataset; A.pop();
  if (d.tq) { answer(b, d.tq); return; }
  if (d.tw) { tapWord(b, d.tw); return; }
  const a = d.tr || '';
  if (a === 'up') { unmount(); A.up('yatra'); return; }
  if (a === 'home') { unmount(); location.replace('#ghar'); return; }
  if (a === 'map') { goPart(''); return; }
  if (a.startsWith('go:')) { goPart(a.slice(3)); return; }
  if (a.startsWith('mode:')) { saveProg({ mode: a.slice(5) }); renderMap(root); return; }
  if (a === 'say') {
    if (part === 'story') readPage(false); else if (part === 'quiz') speak(spokenText(trip.quiz[st.q].q, mainKey()), mainKey());
    else if (part === '') speak(trip.title[mainKey() === 'hinglish' ? 'hi' : mainKey()], mainKey()); else if (part === 'find') drawFind();
    else speak(u('songHint'), mainKey());
    return;
  }
  if (a === 'prev') { turn(-1); return; }
  if (a === 'next') { turn(1); return; }
  if (a === 'read') { st.auto = false; readPage(false); return; }
  if (a === 'second') { st.auto = false; st.reading++; clearTimers(); const p = trip.pages[st.page]; const sk = secondKey(); speak(pageText(p, sk), sk); return; }
  if (a === 'hearq') { speak(spokenText(trip.quiz[st.q].q, mainKey()), mainKey()); return; }
  if (a === 'hearf') { const W = trip.words[finds()[st.f].word]; const mk = mainKey(); speak(UI.findQ[mk === 'en' ? 1 : 0](spokenText(W, mk)), mk); return; }
  if (a === 'sing') { sing(); return; }
  if (a === 'slow') { st.slow = !st.slow; if (st.songOn) { stopSong(); sing(); } renderSongBtn(); return; }
  if (a === 'task') { saveProg({ task: 1 }); A.chime(); A.toast(u('taskDone')); renderEnd(root); return; }
  if (a === 'again') { saveProg({ done: {}, page: 0 }); goPart(''); }
};

// swipe to turn story pages
let sx = null;
document.addEventListener('touchstart', (e) => { if (part === 'story' && e.target.closest('#tscene, .ttext')) sx = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', (e) => { if (sx == null || part !== 'story') return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 60) { A.pop(); turn(dx < 0 ? 1 : -1); } }, { passive: true });
