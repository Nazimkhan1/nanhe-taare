// Nanhe Taare games, part 2 (plan: MY-PLANS/kids-app/KIDS-APP-PLAN.md §23 batch A). Loaded only when one of these games opens.
// Same rules as khel.js: big touch targets, every question spoken, kind errors (wiggle, a hint after 2 misses, never red),
// the level follows the child (nt-level, per game), +1 ⭐ when a game is done.
// Games: khelo/gayab · dimaag/jigsaw, maze · coding/teer, loop, raasta, galti · ganit/ghadi, sikke, naap · likho/hindi, abc, bangla, ginti · inaam/certificate · sangeet/bansuri, band

import { COMMON, YOGA, MANN, VIGYAN, DUNIYA, SONA, STORY, LORI_WORDS, STORY_UI, SONGS, SONG_UI, STORIES, LISTEN, FESTS, FEST_UI, PARIVAAR, CALL, AWAAZ } from './gyaan.js?v=6';

const L4 = (hi, en, hinglish, bn) => [hi, en, hinglish, bn];
let A, root, section = '', game = '', D = null, st = {}, timers = [], ivals = [], clip = null, ctx = null;
const LI = () => ['hi', 'en', 'hinglish', 'bn'].indexOf(A.lang());
const u = (a) => a[LI()];
const VI = () => (A.lang() === 'en' ? 1 : A.lang() === 'bn' ? 3 : 0); // which text the voice reads (Hinglish is read in Hindi)
const uv = (a) => a[VI()];
const esc = (s) => A.esc(s);
const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
const box = () => document.getElementById('kbox');
const age = () => ((A.profile() || {}).age || '4–5');
const BASE = () => (age() === '2–3' ? 0 : age() === '6–7' ? 2 : 1);
const lvl = () => (A.store.get('nt-level', {})[game] || 0);
const DL = () => Math.max(0, Math.min(3, BASE() + lvl()));
const nudge = (d) => { const L = A.store.get('nt-level', {}); const v = Math.max(-1, Math.min(2, (L[game] || 0) + d)); if (BASE() + v > 3 || BASE() + v < 0) return; L[game] = v; A.store.set('nt-level', L); };
const nOpts = () => [2, 3, 4, 4][DL()];
const rnd = (n) => Math.floor(Math.random() * n);
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sample = (a, n) => shuffle(a).slice(0, n);
const vlang = () => (A.lang() === 'en' ? 'en' : A.lang() === 'bn' ? 'bn' : 'hi');
const BN = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

const NEW_EMOJI = /🫐|🫛|🫚|🫑|🐦‍⬛|🪷|🩷|🩶|🩵|🫁|🪈|🪼|🫎/u;
const setOf = (slug) => D.find((s) => s.slug === slug);
const itemsOf = (slug, emojiOnly = false) => setOf(slug).items.filter((it) => (it.e || it.img) && !(it.e && NEW_EMOJI.test(it.e)) && (!emojiOnly || it.e)).map((it) => Object.assign({ set: slug }, it));
const key = (it) => it.e || it.img;
const word = (it) => { const l = A.learnLangs()[0]; return it[l] || it[A.lang()] || it.en; };
const sayItem = (it, then) => {
  if (!A.settings().sound) { if (then) later(then, 500); return; }
  const w = word(it); if (clip) clip.pause();
  try { speechSynthesis.cancel(); } catch (e) { /* none */ }
  if (w.audio) { clip = new Audio(w.audio); clip.onended = () => then && then(); clip.play().catch(() => A.say(w.say, { lang: w.vl, onend: then })); }
  else A.say(w.say || w.big, { lang: w.vl, onend: then });
};
const sayQ = (text, then) => { if (clip) clip.pause(); A.say(text, { lang: vlang(), onend: then }); };
const POOL = () => (DL() === 0 ? ['animals', 'fruits', 'vehicles'] : ['animals', 'fruits', 'vehicles', 'birds', 'vegetables']);

const UI = {
  right: L4('शाबाश!', 'Well done!', 'Shaabaash!', 'দারুণ!'),
  look: L4('फिर से देखो!', 'Look again!', 'Phir se dekho!', 'আবার দেখো!'),
  done: L4('वाह! खेल पूरा!', 'Yay! Game done!', 'Waah! Khel poora!', 'বাহ! খেলা শেষ!'),
  again: L4('🔁 फिर से खेलो', '🔁 Play again', '🔁 Phir se khelo', '🔁 আবার খেলো'),
  more: L4('🎮 और खेल', '🎮 More games', '🎮 Aur khel', '🎮 আরও খেলা'),
  back: L4('पीछे', 'Back', 'Peechhe', 'পিছনে'),
  listen: L4('सुनो', 'Listen', 'Suno', 'শোনো'),
  // what's missing
  gLook: L4('ध्यान से देखो और याद करो!', 'Look carefully and remember!', 'Dhyaan se dekho aur yaad karo!', 'ভালো করে দেখো আর মনে রাখো!'),
  gQ: L4('क्या गायब हुआ?', 'What went missing?', 'Kya gaayab hua?', 'কী হারিয়ে গেল?'),
  // jigsaw, maze
  jQ: L4('दो टुकड़े छूकर उनकी जगह बदलो। पूरी तस्वीर बनाओ!', 'Touch two pieces to swap them. Make the picture!', 'Do tukde chhookar unki jagah badlo. Poori tasveer banao!', 'দুটো টুকরো ছুঁয়ে জায়গা বদলাও। পুরো ছবি বানাও!'),
  mQ: L4('उँगली से तारा को रास्ता दिखाओ!', 'Show Taara the way with your finger!', 'Ungli se Taara ko raasta dikhao!', 'আঙুল দিয়ে তারাকে পথ দেখাও!'),
  mGot: L4('पहुँच गए!', 'You made it!', 'Pahunch gaye!', 'পৌঁছে গেছি!'),
  // coding
  cTeer: L4('तीर लगाओ, फिर ▶ दबाओ। रोबोट को ⭐ तक पहुँचाओ!', 'Add arrows, then press ▶. Take the robot to the ⭐!', 'Teer lagao, phir ▶ dabao. Robot ko ⭐ tak pahunchao!', 'তীর বসাও, তারপর ▶ টেপো। রোবটকে ⭐ পর্যন্ত নিয়ে যাও!'),
  cLoop: [(n) => `सिर्फ़ ${n} डिब्बे! 🔁 से तीर को दोहराओ।`, (n) => `Only ${n} boxes! Use 🔁 to repeat an arrow.`, (n) => `Sirf ${n} dibbe! 🔁 se teer ko dohrao.`, (n) => `মাত্র ${BN(n)}টা বাক্স! 🔁 দিয়ে তীর আবার করো।`],
  cRaasta: L4('रोबोट से ⭐ तक खाने छूकर रास्ता बनाओ। 🧱 से बचना!', 'Touch the squares from the robot to the ⭐. Go around the 🧱!', 'Robot se ⭐ tak khaane chhookar raasta banao. 🧱 se bachna!', 'রোবট থেকে ⭐ পর্যন্ত ঘর ছুঁয়ে পথ বানাও। 🧱 এড়িয়ে চলো!'),
  cGalti: L4('एक तीर गलत है! उसे छूकर ठीक करो, फिर ▶ दबाओ।', 'One arrow is wrong! Touch it to fix it, then press ▶.', 'Ek teer galat hai! Use chhookar theek karo, phir ▶ dabao.', 'একটা তীর ভুল! ছুঁয়ে ঠিক করো, তারপর ▶ টেপো।'),
  cBump: L4('ओह! टकरा गया। फिर कोशिश करो!', 'Oops! Bump. Try again!', 'Oh! Takra gaya. Phir koshish karo!', 'উফ! ধাক্কা খেল। আবার চেষ্টা করো!'),
  cShort: L4('अभी ⭐ तक नहीं पहुँचा। और तीर लगाओ!', 'Not at the ⭐ yet. Add more arrows!', 'Abhi ⭐ tak nahin pahuncha. Aur teer lagao!', 'এখনও ⭐ পৌঁছায়নি। আরও তীর বসাও!'),
  cGot: L4('रोबोट पहुँच गया! शाबाश!', 'The robot made it! Well done!', 'Robot pahunch gaya! Shaabaash!', 'রোবট পৌঁছে গেছে! দারুণ!'),
  cFull: L4('डिब्बे भर गए!', 'The boxes are full!', 'Dibbe bhar gaye!', 'বাক্স ভরে গেছে!'),
  // maths
  clockQ: L4('घड़ी में कितने बजे हैं?', 'What time is it?', 'Ghadi mein kitne baje hain?', 'ঘড়িতে কটা বাজে?'),
  coinQ: L4('कुल कितने पैसे हैं? गिनो!', 'How much money in all? Count!', 'Kul kitne paise hain? Gino!', 'মোট কত টাকা? গোনো!'),
  coin1Q: L4('कितने सिक्के हैं? गिनो!', 'How many coins? Count!', 'Kitne sikke hain? Gino!', 'কটা কয়েন? গোনো!'),
  longQ: L4('सबसे लंबा कौन है? छुओ!', 'Touch the longest one!', 'Sabse lamba kaun hai? Chhuo!', 'সবচেয়ে লম্বাটা ছোঁও!'),
  shortQ: L4('सबसे छोटा कौन है? छुओ!', 'Touch the shortest one!', 'Sabse chhota kaun hai? Chhuo!', 'সবচেয়ে ছোটটা ছোঁও!'),
  tallQ: L4('सबसे ऊँची मीनार छुओ!', 'Touch the tallest tower!', 'Sabse oonchi meenar chhuo!', 'সবচেয়ে উঁচু মিনার ছোঁও!'),
  heavyQ: L4('तराज़ू देखो। कौन भारी है?', 'Look at the scale. Which is heavier?', 'Taraazu dekho. Kaun bhaari hai?', 'দাঁড়িপাল্লা দেখো। কোনটা ভারী?'),
  lightQ: L4('तराज़ू देखो। कौन हल्का है?', 'Look at the scale. Which is lighter?', 'Taraazu dekho. Kaun halka hai?', 'দাঁড়িপাল্লা দেখো। কোনটা হালকা?'),
  // writing
  wQ: L4('उँगली से अक्षर के ऊपर लिखो!', 'Trace the letter with your finger!', 'Ungli se akshar ke upar likho!', 'আঙুল দিয়ে অক্ষরের ওপর লেখো!'),
  wQn: L4('उँगली से गिनती के ऊपर लिखो!', 'Trace the number with your finger!', 'Ungli se ginti ke upar likho!', 'আঙুল দিয়ে সংখ্যার ওপর লেখো!'),
  wMore: L4('थोड़ा और, पूरे अक्षर पर चलाओ!', 'A bit more, go over the whole letter!', 'Thoda aur, poore akshar par chalao!', 'আরেকটু, পুরো অক্ষরের ওপর দিয়ে চালাও!'),
  wOut: L4('लाइन के ऊपर ही लिखो 🙂', 'Stay on the letter 🙂', 'Line ke upar hi likho 🙂', 'অক্ষরের ওপরেই লেখো 🙂'),
  wipe: L4('🧽 मिटाओ', '🧽 Clear', '🧽 Mitaao', '🧽 মোছো'),
  skip: L4('अगला ⏭', 'Next ⏭', 'Agla ⏭', 'পরেরটা ⏭'),
  // music
  fluteHint: L4('👆 छेद दबाकर रखो, बाँसुरी बजेगी! उँगली सरकाओ।', '👆 Hold a hole to play the flute. Slide your finger!', '👆 Chhed dabaakar rakho, baansuri bajegi! Ungli sarkao.', '👆 ফুটো চেপে ধরো, বাঁশি বাজবে! আঙুল সরাও।'),
  demo: L4('▶ धुन सुनो', '▶ Hear a tune', '▶ Dhun suno', '▶ সুর শোনো'),
  bandHint: L4('👆 जानवर छुओ, वो बजाने लगेगा! सबको मिलाकर बैंड बनाओ।', '👆 Touch an animal to make it play! Mix them into a band.', '👆 Janwar chhuo, woh bajaane lagega! Sabko milakar band banao.', '👆 পশু ছোঁও, সে বাজাবে! সবাইকে নিয়ে ব্যান্ড বানাও।'),
  music: L4('वाह, क्या संगीत है! +1 ⭐', 'What music! +1 ⭐', 'Waah, kya sangeet hai! +1 ⭐', 'বাহ, কী সুন্দর সুর! +1 ⭐'),
  stop: L4('⏹ सब रोको', '⏹ Stop all', '⏹ Sab roko', '⏹ সব থামাও'),
};

// ---------------- the round engine (question + picture answers), as in khel.js
const head = () => `<p class="hstep">${'⭐'.repeat(st.n)}${'☆'.repeat(st.N - st.n)}</p><div class="kq-row"><img class="qtaara" id="qtaara" src="img/taara/taara-happy.svg" alt=""></div>`;
const rounds = (make, n = 5, onDone) => { st = { n: 0, N: n, make, miss: 0, streak: 0, onDone }; drawR(); };
const drawR = () => {
  const R = st.make(); st.R = R; st.miss = 0;
  box().innerHTML = `${head()}<button class="qhear" data-k="say" id="qtext">${esc(R.text)}</button>
    ${R.prompt ? `<div class="kprompt" id="kprompt">${R.prompt}</div>` : ''}
    <div class="kopts n${R.opts.length}${R.nums ? ' nums' : ''}${R.rows ? ' rows' : ''}" id="kopts"${R.hideOpts ? ' hidden' : ''}>${R.opts.map((o) => `<button class="kopt" data-o="${esc(o.k)}">${o.html}</button>`).join('')}</div>`;
  later(() => R.speak(), 350);
  if (R.onShow) R.onShow(R);
};
const wrong = (b) => {
  st.miss++; st.streak = 0; if (st.miss === 2) nudge(-1);
  if (b) { b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); }
  A.taaraFace(document.getElementById('qtaara'), 'curious', 1400); A.tone([[330, 0.12], [294, 0.16]]); A.toast(u(UI.look));
};
const answer = (b, k) => {
  const R = st.R; if (!R || st.lock) return;
  if (k !== R.ok) {
    wrong(b);
    if (st.miss >= 2) { const okb = [...document.querySelectorAll('.kopt')].find((x) => x.dataset.o === R.ok); if (okb) okb.classList.add('hint'); }
    return;
  }
  if (st.miss === 0 && ++st.streak >= 3) { st.streak = 0; nudge(1); }
  st.lock = true; b.classList.add('yes'); A.taaraFace(document.getElementById('qtaara'), 'laugh'); A.chime(); A.toast(u(UI.right));
  if (R.after) later(R.after, 250);
  if (R.tip) later(() => A.toast(u(R.tip)), 900);
  later(() => { st.lock = false; st.n++; if (st.n < st.N) drawR(); else if (st.onDone) st.onDone(); else finish(); }, R.tip ? 2600 : 1800);
};

// ---------------- Khelo: what's missing? (look, the curtain falls, one picture is gone)
const gayab = () => {
  const n = [3, 3, 4, 5][DL()]; const slug = POOL()[rnd(POOL().length)];
  const its = sample(itemsOf(slug, true), n); const gone = rnd(n);
  const others = sample(itemsOf(slug, true).filter((x) => !its.includes(x) && !its.some((y) => key(y) === key(x))), nOpts() - 1);
  const ok = its[gone];
  const R = {
    prompt: `<div class="kgone" id="kgone">${its.map((it, i) => `<span class="kg" data-i="${i}">${it.e}</span>`).join('')}</div>`,
    text: u(UI.gLook), speak: () => sayQ(uv(UI.gLook)), hideOpts: true,
    opts: shuffle([ok, ...others]).map((it) => ({ k: key(it), html: `<span class="kem">${it.e}</span>` })), ok: key(ok), after: () => sayItem(ok),
    onShow: () => {
      const look = 2200 + 650 * n;
      later(() => { const g = document.getElementById('kgone'); if (g) g.classList.add('cover'); A.tone([[392, 0.1], [330, 0.1], [262, 0.18]]); }, look);
      later(() => {
        const g = document.getElementById('kgone'); if (!g) return;
        const s = g.querySelector(`[data-i="${gone}"]`); s.textContent = '?'; s.classList.add('kq');
        g.classList.remove('cover'); document.getElementById('kopts').hidden = false;
        document.getElementById('qtext').textContent = u(UI.gQ); R.speak = () => sayQ(uv(UI.gQ)); R.speak();
      }, look + 1100);
    },
  };
  return R;
};

// ---------------- Dimaag: jigsaw (tap two pieces to swap)
const BG = ['#FFE3E3', '#FFF3BF', '#D3F9D8', '#D0EBFF', '#E5DBFF', '#FFE8CC', '#C5F6FA'];
const emojiPic = (e) => {
  const c = document.createElement('canvas'); c.width = c.height = 600; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 600, 600); const b = BG[rnd(BG.length)]; gr.addColorStop(0, '#fff'); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 600, 600);
  g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(rnd(600), rnd(600), 10 + rnd(30), 0, 7); g.fill(); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '420px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.fillText(e, 300, 330);
  return c.toDataURL('image/png');
};
const jigsaw = () => { st = { n: 0, N: 3, miss: 0 }; jigOne(); };
const jigOne = () => {
  const [cols, rows] = [[2, 2], [3, 2], [3, 3], [4, 3]][DL()]; const P = cols * rows;
  const it = sample(itemsOf(POOL()[rnd(POOL().length)], true), 1)[0]; const url = emojiPic(it.e);
  let order; do { order = shuffle([...Array(P).keys()]); } while (order.every((p, i) => p === i));
  Object.assign(st, { it, url, cols, rows, order, sel: null, lock: false });
  const bgp = (p) => `background-image:url(${url});background-size:${cols * 100}% ${rows * 100}%;background-position:${cols > 1 ? ((p % cols) * 100) / (cols - 1) : 0}% ${rows > 1 ? (Math.floor(p / cols) * 100) / (rows - 1) : 0}%`;
  st.bgp = bgp;
  box().innerHTML = `${head()}<button class="qhear" data-k="say">${esc(u(UI.jQ))}</button>
    <div class="kjhead"><img class="kjref" src="${url}" alt=""></div>
    <div class="kjig" id="kjig" style="grid-template-columns:repeat(${cols},1fr)">${order.map((p, i) => `<button class="kpc${p === i ? ' ok' : ''}" data-pc="${i}" style="${bgp(p)}" aria-label="${i + 1}"></button>`).join('')}</div>`;
  later(() => sayQ(uv(UI.jQ)), 350);
};
const tapPiece = (i) => {
  if (st.lock) return;
  const btns = [...document.querySelectorAll('.kpc')];
  if (st.sel == null) { st.sel = i; btns[i].classList.add('sel'); A.pop(); return; }
  const j = st.sel; st.sel = null; btns[j].classList.remove('sel'); if (i === j) return;
  [st.order[i], st.order[j]] = [st.order[j], st.order[i]];
  [i, j].forEach((x) => { btns[x].setAttribute('style', st.bgp(st.order[x])); btns[x].classList.toggle('ok', st.order[x] === x); btns[x].classList.remove('boing'); void btns[x].offsetWidth; btns[x].classList.add('boing'); });
  if (st.order[i] === i || st.order[j] === j) A.tone([[523, 0.08], [659, 0.12]]); else A.pop();
  if (st.order.every((p, x) => p === x)) {
    st.lock = true; document.getElementById('kjig').classList.add('solved'); A.chime(); A.toast(u(UI.right)); later(() => sayItem(st.it), 300);
    later(() => { st.n++; if (st.n < st.N) jigOne(); else { nudge(1); finish(); } }, 2200);
  }
};

// ---------------- Dimaag: maze (drag Taara through the paths; a new maze each time)
const makeMaze = (N) => {
  const W = Array.from({ length: N * N }, () => [1, 1, 1, 1]); // top right bottom left
  const seen = new Set([0]); const stack = [0];
  const nb = (c) => { const r = Math.floor(c / N), q = c % N; return [[r - 1, q, 0, 2], [r, q + 1, 1, 3], [r + 1, q, 2, 0], [r, q - 1, 3, 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N).map(([a, b, w, o]) => [a * N + b, w, o]); };
  while (stack.length) {
    const c = stack[stack.length - 1]; const free = nb(c).filter(([x]) => !seen.has(x));
    if (!free.length) { stack.pop(); continue; }
    const [x, w, o] = free[rnd(free.length)]; W[c][w] = 0; W[x][o] = 0; seen.add(x); stack.push(x);
  }
  return W;
};
const maze = () => { st = { n: 0, N: 3, miss: 0 }; mazeOne(); };
const mazeOne = () => {
  const N = [3, 4, 6, 8][DL()]; const W = makeMaze(N); const goal = sample(itemsOf('fruits', true), 1)[0];
  Object.assign(st, { M: N, W, path: [0], goal, done: false });
  const S = 10; const lines = [];
  W.forEach((w, c) => { const x = (c % N) * S, y = Math.floor(c / N) * S; if (w[0]) lines.push(`M${x} ${y}h${S}`); if (w[3]) lines.push(`M${x} ${y}v${S}`); if (c % N === N - 1 && w[1]) lines.push(`M${x + S} ${y}v${S}`); if (c >= N * (N - 1) && w[2]) lines.push(`M${x} ${y + S}h${S}`); });
  box().innerHTML = `${head()}<button class="qhear" data-k="say">${esc(u(UI.mQ))}</button>
    <svg class="kmaze" id="kmaze" viewBox="-2 -2 ${N * S + 4} ${N * S + 4}"><rect x="-2" y="-2" width="${N * S + 4}" height="${N * S + 4}" rx="4" fill="#FFF4E0"/>
      <polyline id="mtrail" fill="none" stroke="#FFA94D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".75" points="5 5"/>
      <text x="${(N - 1) * S + 5}" y="${(N - 1) * S + 6.5}" font-size="7.5" text-anchor="middle" dominant-baseline="middle">${goal.e}</text>
      <path d="${lines.join('')}" stroke="#8B5E34" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <image id="mtaara" href="img/taara/taara-happy.svg" x="0.6" y="0.6" width="8.8" height="8.8"/></svg>`;
  const svg = document.getElementById('kmaze');
  const cellAt = (e) => { const r = svg.getBoundingClientRect(); const k = (N * S + 4) / r.width; const x = (e.clientX - r.left) * k - 2, y = (e.clientY - r.top) * k - 2; const q = Math.floor(x / S), w = Math.floor(y / S); return q < 0 || w < 0 || q >= N || w >= N ? -1 : w * N + q; };
  const open = (a, b) => { const d = b - a; return (d === -N && !W[a][0]) || (d === 1 && a % N !== N - 1 && !W[a][1]) || (d === N && !W[a][2]) || (d === -1 && a % N !== 0 && !W[a][3]); };
  const draw = () => {
    const pts = st.path.map((c) => `${(c % N) * S + 5} ${Math.floor(c / N) * S + 5}`).join(' ');
    document.getElementById('mtrail').setAttribute('points', pts);
    const c = st.path[st.path.length - 1]; const t = document.getElementById('mtaara'); t.setAttribute('x', (c % N) * S + 0.6); t.setAttribute('y', Math.floor(c / N) * S + 0.6);
  };
  const move = (e) => {
    if (st.done) return; const c = cellAt(e); const cur = st.path[st.path.length - 1]; if (c < 0 || c === cur) return;
    if (st.path.length > 1 && c === st.path[st.path.length - 2]) { st.path.pop(); draw(); return; }
    if (!open(cur, c)) return;
    st.path.push(c); draw(); A.tone([[440 + (st.path.length % 8) * 40, 0.05]]);
    if (c === N * N - 1) {
      st.done = true; A.chime(); A.toast(u(UI.mGot)); later(() => sayItem(goal), 300);
      later(() => { st.n++; if (st.n < st.N) mazeOne(); else { nudge(1); finish(); } }, 2000);
    }
  };
  svg.onpointerdown = (e) => { svg.setPointerCapture(e.pointerId); st.drag = true; move(e); };
  svg.onpointermove = (e) => { if (st.drag) move(e); };
  svg.onpointerup = svg.onpointercancel = () => { st.drag = false; };
  later(() => sayQ(uv(UI.mQ)), 350);
};

// ---------------- Coding: a robot on a grid. teer = make a program, loop = with repeats, raasta = draw the path, galti = fix one wrong arrow
const DIR = { U: [-1, 0, '⬆️'], D: [1, 0, '⬇️'], L: [0, -1, '⬅️'], R: [0, 1, '➡️'] };
const DK = ['R', 'D', 'L', 'U'];
const bfs = (G, from, to) => { // shortest list of moves avoiding rocks
  const N = G.N; const prev = new Map([[from, null]]); const q = [from];
  while (q.length) { const c = q.shift(); if (c === to) break; for (const k of DK) { const n = step(G, c, k); if (n >= 0 && !prev.has(n)) { prev.set(n, [c, k]); q.push(n); } } }
  if (!prev.has(to)) return null; const mv = []; let c = to; while (prev.get(c)) { const [p, k] = prev.get(c); mv.unshift(k); c = p; } return mv;
};
const step = (G, c, k) => { const N = G.N; const r = Math.floor(c / N) + DIR[k][0], q = (c % N) + DIR[k][1]; if (r < 0 || q < 0 || r >= N || q >= N) return -1; const n = r * N + q; return G.rocks.has(n) ? -1 : n; };
const makeGrid = (N, rocksN, minLen) => {
  for (let t = 0; t < 200; t++) {
    const start = rnd(N * N); const goal = rnd(N * N); if (start === goal) continue;
    const rocks = new Set(); while (rocks.size < rocksN) { const x = rnd(N * N); if (x !== start && x !== goal) rocks.add(x); }
    const G = { N, start, goal, rocks }; const p = bfs(G, start, goal);
    if (p && p.length >= minLen && p.length <= minLen + N) { G.best = p; return G; }
  }
  return null;
};
const gridHtml = (G, extra = '') => `<div class="cgrid" id="cgrid" style="--n:${G.N}">${Array.from({ length: G.N * G.N }, (_, i) => `<span class="cc${G.road && G.road.has(i) ? ' road' : ''}" data-cell="${i}">${G.rocks.has(i) ? '🧱' : i === G.goal ? '⭐' : ''}</span>`).join('')}<span class="crobot" id="crobot" style="--r:${Math.floor(G.start / G.N)};--c:${G.start % G.N}">🤖</span>${extra}</div>`;
const putRobot = (c) => { const r = document.getElementById('crobot'); if (r) { r.style.setProperty('--r', Math.floor(c / st.G.N)); r.style.setProperty('--c', c % st.G.N); } };
const bumpRobot = () => { const r = document.getElementById('crobot'); if (r) { r.classList.remove('bump'); void r.offsetWidth; r.classList.add('bump'); } };
const flat = (prog) => prog.flatMap((b) => Array(b.n || 1).fill(b.k));
const runProg = (moves, onEnd) => {
  st.running = true; let c = st.G.start; putRobot(c);
  const blocks = document.querySelectorAll('.cblk'); let bi = 0, inBlock = 0;
  const go = (i) => {
    blocks.forEach((b, x) => b.classList.toggle('now', x === bi));
    if (i >= moves.length) { st.running = false; blocks.forEach((b) => b.classList.remove('now')); onEnd(c === st.G.goal ? 'ok' : 'short', c); return; }
    const n = step(st.G, c, moves[i]);
    if (n < 0) { bumpRobot(); A.tone([[200, 0.15]]); st.running = false; later(() => { blocks.forEach((b) => b.classList.remove('now')); onEnd('bump', c); }, 500); return; }
    c = n; putRobot(c); A.tone([[392 + i * 30, 0.06]]);
    const prog = st.prog || []; inBlock++; if (prog[bi] && inBlock >= (prog[bi].n || 1)) { bi++; inBlock = 0; }
    if (c === st.G.goal) { later(() => { st.running = false; blocks.forEach((b) => b.classList.remove('now')); onEnd('ok', c); }, 450); return; }
    later(() => go(i + 1), 420);
  };
  later(() => go(0), 250);
};
const codeWin = () => {
  st.lock = true; const g = document.getElementById('cgrid'); if (g) g.classList.add('win');
  if (st.miss === 0 && ++st.streak >= 2) { st.streak = 0; nudge(1); }
  A.taaraFace(document.getElementById('qtaara'), 'laugh'); A.chime(); A.toast(u(UI.cGot)); sayQ(uv(UI.cGot));
  later(() => { st.lock = false; st.n++; if (st.n < st.N) codeOne(); else finish(); }, 2100);
};
const codeFail = (why) => {
  wrong(null); A.toast(u(why === 'bump' ? UI.cBump : UI.cShort)); sayQ(uv(why === 'bump' ? UI.cBump : UI.cShort));
  later(() => putRobot(st.G.start), 900);
  if (st.miss >= 2) later(codeHint, 1000);
};
const codeHint = () => {
  document.querySelectorAll('.hint').forEach((x) => x.classList.remove('hint'));
  if (game === 'galti') { const b = document.querySelector(`.cblk[data-b="${st.bad}"]`); if (b && st.prog[st.bad].k !== st.fix) b.classList.add('hint'); return; }
  if (game === 'raasta') { const nx = bfs(st.G, st.path[st.path.length - 1], st.G.goal); if (nx && nx.length) { const c = step(st.G, st.path[st.path.length - 1], nx[0]); const el = document.querySelector(`.cc[data-cell="${c}"]`); if (el) el.classList.add('hint'); } return; }
  let c = st.G.start; for (const k of flat(st.prog)) { const n = step(st.G, c, k); if (n < 0) { const del = document.querySelector('[data-cb="del"]'); if (del) del.classList.add('hint'); return; } c = n; }
  const rest = bfs(st.G, c, st.G.goal); if (!rest || !rest.length) { const del = document.querySelector('[data-cb="del"]'); if (del) del.classList.add('hint'); return; }
  const b = document.querySelector(`[data-cb="${rest[0]}"]`); if (b) b.classList.add('hint');
};
const progHtml = () => {
  const cap = st.cap; const p = st.prog;
  return `${p.map((b, i) => `<button class="cblk" data-b="${i}">${DIR[b.k][2]}${b.n > 1 ? `<i>×${b.n}</i>` : ''}</button>`).join('')}${cap ? Array(Math.max(0, cap - p.length)).fill('<span class="cblk empty"></span>').join('') : ''}`;
};
const drawProg = () => { const el = document.getElementById('cprog'); if (el) el.innerHTML = progHtml(); document.querySelectorAll('.hint').forEach((x) => x.classList.remove('hint')); };
const coding = () => { st = { n: 0, N: 4, miss: 0, streak: 0 }; box().classList.add('compact'); codeOne(); };
const codeOne = () => {
  const L = DL(); st.miss = 0; st.running = false; st.prog = []; st.cap = 0;
  let text = '';
  if (game === 'teer' || game === 'galti') {
    const N = [3, 4, 5, 5][L]; st.G = makeGrid(N, [0, 1, 3, 5][L], [2, 3, 4, 5][L]) || makeGrid(3, 0, 2);
    st.cap = st.G.best.length + 3;
    if (game === 'galti') {
      st.prog = st.G.best.map((k) => ({ k, n: 1 }));
      for (let t = 0; t < 30; t++) { const i = rnd(st.prog.length); const k = DK[rnd(4)]; if (k === st.prog[i].k) continue; const p2 = st.prog.map((b, x) => (x === i ? k : b.k)); let c = st.G.start, ok = true; for (const m of p2) { c = step(st.G, c, m); if (c < 0) { ok = false; break; } } if (!ok || c !== st.G.goal) { st.bad = i; st.fix = st.prog[i].k; st.prog[i] = { k, n: 1 }; break; } }
      st.cap = 0; text = u(UI.cGalti);
    } else text = u(UI.cTeer);
  } else if (game === 'loop') {
    const N = 6; const segs = [1, 2, 2, 3][L]; let c, path;
    for (let t = 0; t < 200; t++) {
      c = rnd(N * N); path = [c]; const moves = []; let ok = true; let last = '';
      for (let s = 0; s < segs; s++) {
        const opts = DK.filter((k) => k !== last && !(DIR[k][0] === -DIR[last]?.[0] && DIR[k][1] === -DIR[last]?.[1]));
        const k = opts[rnd(opts.length)]; const len = 2 + rnd(3); last = k;
        for (let i = 0; i < len; i++) { const n = step({ N, rocks: new Set() }, c, k); if (n < 0 || path.includes(n)) { ok = false; break; } c = n; path.push(n); moves.push(k); }
        if (!ok) break;
      }
      if (ok) { st.G = { N, start: path[0], goal: c, rocks: new Set(), road: new Set(path), best: moves }; break; }
    }
    st.cap = segs; text = UI.cLoop[LI()](segs);
  } else { // raasta
    const N = [4, 5, 6, 6][L]; st.G = makeGrid(N, [2, 4, 7, 10][L], [3, 4, 6, 7][L]) || makeGrid(4, 2, 3); st.path = [st.G.start]; text = u(UI.cRaasta);
  }
  st.say = text;
  const pad = game === 'raasta' ? '' : game === 'galti'
    ? '<div class="cpad"><button class="btn" data-cb="run">▶</button></div>'
    : `<div class="cpad">${DK.map((k) => `<button class="cbtn" data-cb="${k}">${DIR[k][2]}</button>`).join('')}${game === 'loop' ? '<button class="cbtn" data-cb="rep">🔁</button>' : ''}<button class="cbtn" data-cb="del">⌫</button><button class="btn" data-cb="run">▶</button></div>`;
  box().innerHTML = `${head()}<button class="qhear" data-k="say">${esc(text)}</button>${gridHtml(st.G, game === 'raasta' ? '<svg class="ctrail" id="ctrail" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="" /></svg>' : '')}
    ${game === 'raasta' ? '' : `<div class="cprog${st.cap ? ' capped' : ''}" id="cprog">${progHtml()}</div>`}${pad}`;
  later(() => sayQ(game === 'loop' ? UI.cLoop[VI()](st.cap) : uv(game === 'galti' ? UI.cGalti : game === 'raasta' ? UI.cRaasta : UI.cTeer)), 350);
};
const codeBtn = (k) => {
  if (st.running || st.lock) return;
  if (k === 'run') { if (!st.prog.length) { codeHint(); return; } A.pop(); runProg(flat(st.prog), (r) => (r === 'ok' ? codeWin() : codeFail(r))); return; }
  if (k === 'del') { st.prog.pop(); A.pop(); drawProg(); putRobot(st.G.start); return; }
  if (k === 'rep') { const b = st.prog[st.prog.length - 1]; if (!b) return; b.n = b.n >= 5 ? 1 : (b.n || 1) + 1; A.tone([[523, 0.08]]); drawProg(); return; }
  if (st.cap && st.prog.length >= st.cap) { A.toast(u(UI.cFull)); A.tone([[262, 0.15]]); return; }
  st.prog.push({ k, n: 1 }); A.tone([[440, 0.06]]); drawProg();
};
const fixBlock = (i) => { if (game !== 'galti' || st.running || st.lock) return; const b = st.prog[i]; b.k = DK[(DK.indexOf(b.k) + 1) % 4]; A.pop(); drawProg(); };
const pathTap = (c) => {
  if (game !== 'raasta' || st.lock || st.running) return; const p = st.path; const cur = p[p.length - 1];
  const at = p.indexOf(c); if (at >= 0) { p.length = at + 1; drawTrail(); A.pop(); return; }
  if (st.G.rocks.has(c)) { wrong(null); bumpRobot(); return; }
  const adj = DK.some((k) => step(st.G, cur, k) === c); if (!adj) { A.tone([[300, 0.08]]); return; }
  p.push(c); drawTrail(); A.tone([[440 + p.length * 25, 0.06]]);
  if (c === st.G.goal) { st.running = true; let i = 0; const walk = () => { putRobot(p[i]); if (++i < p.length) later(walk, 300); else later(() => { st.running = false; codeWin(); }, 350); }; later(walk, 200); }
};
const drawTrail = () => { const N = st.G.N; const pl = document.querySelector('#ctrail polyline'); if (pl) pl.setAttribute('points', st.path.map((c) => `${((c % N) + 0.5) * (100 / N)} ${(Math.floor(c / N) + 0.5) * (100 / N)}`).join(' ')); document.querySelectorAll('.cc').forEach((el) => el.classList.toggle('on', st.path.includes(+el.dataset.cell))); document.querySelectorAll('.hint').forEach((x) => x.classList.remove('hint')); };

// ---------------- Ganit: clock, coins, measuring
const timeWords = (h, m, li) => {
  const nh = (h % 12) + 1; const bn = (x) => BN(x);
  if (m === 0) return [`${h} बजे`, `${h} o'clock`, `${h} baje`, `${bn(h)}টা`][li];
  if (m === 30) return [h === 1 ? 'डेढ़ बजे' : h === 2 ? 'ढाई बजे' : `साढ़े ${h} बजे`, `half past ${h}`, h === 1 ? 'dedh baje' : h === 2 ? 'dhaai baje' : `saadhe ${h} baje`, h === 1 ? 'দেড়টা' : h === 2 ? 'আড়াইটা' : `সাড়ে ${bn(h)}টা`][li];
  if (m === 15) return [`सवा ${h} बजे`, `quarter past ${h}`, `sawa ${h} baje`, `সোয়া ${bn(h)}টা`][li];
  return [`पौने ${nh} बजे`, `quarter to ${nh}`, `paune ${nh} baje`, `পৌনে ${bn(nh)}টা`][li];
};
const clockSvg = (h, m) => {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const nums = Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) * 30 - 90) * Math.PI / 180; return `<text x="${100 + 72 * Math.cos(a)}" y="${100 + 72 * Math.sin(a)}" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="800" fill="#3B2A1A">${A.lang() === 'bn' ? BN(i + 1) : i + 1}</text>`; }).join('');
  const ticks = Array.from({ length: 60 }, (_, i) => { const a = (i * 6 - 90) * Math.PI / 180; const r1 = i % 5 ? 88 : 85; return `<line x1="${100 + r1 * Math.cos(a)}" y1="${100 + r1 * Math.sin(a)}" x2="${100 + 92 * Math.cos(a)}" y2="${100 + 92 * Math.sin(a)}" stroke="#C9B49A" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }).join('');
  return `<svg class="kclock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="97" fill="#FF922B"/><circle cx="100" cy="100" r="90" fill="#fff"/>${ticks}${nums}
    <line x1="100" y1="100" x2="100" y2="52" stroke="#E8590C" stroke-width="9" stroke-linecap="round" transform="rotate(${ha} 100 100)"/>
    <line x1="100" y1="100" x2="100" y2="26" stroke="#1C7ED6" stroke-width="5.5" stroke-linecap="round" transform="rotate(${ma} 100 100)"/><circle cx="100" cy="100" r="7" fill="#3B2A1A"/></svg>`;
};
const ghadi = () => rounds(() => {
  const L = DL(); const mins = [[0], [0], [0, 30], [0, 15, 30, 45]][L];
  const h = 1 + rnd(12); const m = mins[rnd(mins.length)]; const seen = new Set([`${h}:${m}`]); const opts = [[h, m]];
  while (opts.length < nOpts()) { const hh = L >= 3 && Math.random() < 0.4 ? h : 1 + rnd(12); const mm = mins[rnd(mins.length)]; if (!seen.has(`${hh}:${mm}`)) { seen.add(`${hh}:${mm}`); opts.push([hh, mm]); } }
  const lab = ([a, b]) => { const s = `${a}:${String(b).padStart(2, '0')}`; return A.lang() === 'bn' ? BN(s) : s; };
  return { prompt: clockSvg(h, m), text: u(UI.clockQ), speak: () => sayQ(uv(UI.clockQ)), nums: true,
    opts: shuffle(opts).map((o) => ({ k: `${o[0]}:${o[1]}`, html: `<span class="ktime">${lab(o)}</span><b>${esc(timeWords(o[0], o[1], LI()))}</b>` })),
    ok: `${h}:${m}`, after: () => sayQ(timeWords(h, m, VI())) };
});
const coinHtml = (v) => `<span class="kcoin v${v}"><b>${A.lang() === 'bn' ? BN(v) : v}</b></span>`;
const sikke = () => rounds(() => {
  const L = DL(); const vals = [[1], [1, 2], [1, 2, 5], [1, 2, 5, 10]][L]; const maxT = [5, 10, 20, 30][L]; const k = L === 0 ? 1 + rnd(5) : 2 + rnd(L + 2);
  let total = 0; const cs = [];
  for (let i = 0; i < k; i++) { const ok = vals.filter((v) => total + v <= maxT); if (!ok.length) break; const v = ok[rnd(ok.length)]; cs.push(v); total += v; }
  cs.sort((a, b) => b - a);
  const s = new Set([total]); let t = 0; while (s.size < nOpts() && t++ < 60) { const v = total + (rnd(7) - 3); if (v > 0 && v <= maxT + 3) s.add(v); }
  const q = L === 0 ? UI.coin1Q : UI.coinQ;
  return { prompt: `<div class="kcoins">${cs.map(coinHtml).join('')}</div>`, text: u(q), speak: () => sayQ(uv(q)), nums: true,
    opts: shuffle([...s]).map((v) => ({ k: String(v), html: `<span class="knum">${A.lang() === 'bn' ? BN(v) : v}</span>` })), ok: String(total), after: () => sayQ(String(total)) };
});
const RIB = ['#FF6B6B', '#FF922B', '#FCC419', '#51CF66', '#4DABF7', '#9775FA', '#F06595'];
const HEAVY = [['🐘', '🐭'], ['🍉', '🍒'], ['🚚', '🚲'], ['🐻', '🐦'], ['🎃', '🍓'], ['🐄', '🐔'], ['🧱', '🍃']];
const naap = () => rounds(() => {
  const L = DL(); const kind = ['long', 'tall', 'heavy'][rnd(3)]; const n = L >= 2 ? 3 : 2;
  if (kind === 'long') {
    const lens = sample([30, 45, 60, 75, 95], n); const wantLong = Math.random() < 0.6; const ok = wantLong ? Math.max(...lens) : Math.min(...lens); const q = wantLong ? UI.longQ : UI.shortQ; const cols = sample(RIB, n);
    return { prompt: '', text: u(q), speak: () => sayQ(uv(q)), rows: true, opts: lens.map((l, i) => ({ k: String(l), html: `<span class="krib" style="width:${l}%;--rc:${cols[i]}"><i>🐛</i></span>` })), ok: String(ok) };
  }
  if (kind === 'tall') {
    const hs = sample([2, 3, 4, 5, 6], n); const ok = Math.max(...hs); const cols = sample(RIB, n);
    return { prompt: '', text: u(UI.tallQ), speak: () => sayQ(uv(UI.tallQ)), opts: hs.map((h, i) => ({ k: String(h), html: `<span class="ktower">${Array(h).fill(`<i style="background:${cols[i]}"></i>`).join('')}</span>` })), ok: String(ok) };
  }
  let a, b; if (L >= 2) { const f = sample(itemsOf('fruits', true), 1)[0].e; const x = 1 + rnd(2), y = x + 1 + rnd(2); a = f.repeat(y); b = f.repeat(x); } else [a, b] = HEAVY[rnd(HEAVY.length)];
  const heavyLeft = Math.random() < 0.5; const left = heavyLeft ? a : b, right = heavyLeft ? b : a; const wantHeavy = Math.random() < 0.65; const q = wantHeavy ? UI.heavyQ : UI.lightQ;
  const tilt = heavyLeft ? -12 : 12;
  const pan = (x, s) => `<g transform="translate(${x} ${s})"><path d="M-38 0 h76 l-10 16 h-56 z" fill="#FFD8A8" stroke="#8B5E34" stroke-width="2.5"/><text y="-8" text-anchor="middle" font-size="${left.length > 3 ? 20 : 30}">${x < 100 ? left : right}</text></g>`;
  const dy = (s) => Math.sin(tilt * Math.PI / 180) * 70 * s;
  const prompt = `<svg class="kscale" viewBox="0 0 200 150"><path d="M100 140 v-92" stroke="#8B5E34" stroke-width="6" stroke-linecap="round"/><path d="M70 140 h60" stroke="#8B5E34" stroke-width="8" stroke-linecap="round"/>
    <line x1="30" y1="${48 - dy(1)}" x2="170" y2="${48 + dy(1)}" stroke="#8B5E34" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="48" r="6" fill="#FF922B"/>
    ${pan(30, 88 - dy(1))}${pan(170, 88 + dy(1))}<line x1="30" y1="${48 - dy(1)}" x2="30" y2="${88 - dy(1)}" stroke="#8B5E34" stroke-width="1.5"/><line x1="170" y1="${48 + dy(1)}" x2="170" y2="${88 + dy(1)}" stroke="#8B5E34" stroke-width="1.5"/></svg>`;
  const ok = wantHeavy ? a : b;
  return { prompt, text: u(q), speak: () => sayQ(uv(q)), opts: [left, right].map((x) => ({ k: x, html: `<span class="kem${x.length > 3 ? ' sm' : ''}">${x}</span>` })), ok };
});

// ---------------- Likho: trace a letter with a finger (it checks you went over most of the letter and stayed on it)
const LSETS = { hindi: ['hindi-varnamala', 'hi'], abc: ['abc', 'en'], bangla: ['bangla-bornomala', 'bn'], ginti: ['ginti', null] };
const letters = () => {
  const [slug, l] = LSETS[game]; const its = setOf(slug).items.map((it) => Object.assign({ set: slug }, it));
  if (!l) return its.slice(0, DL() >= 2 ? 20 : 10).map((it) => ({ ch: A.lang() === 'bn' ? (it.bn.e || BN(it.e)) : it.e, it }));
  return its.map((it) => ({ ch: it[l].big, it }));
};
const likho = () => { st = { n: 0, N: 5, list: letters(), miss: 0, streak: 0 }; const P = A.store.get('nt-likho', {}); st.i = (P[game] || 0) % st.list.length; traceOne(); };
const traceOne = () => {
  const L = st.list[st.i]; st.cur = L; st.ok = false;
  const q = game === 'ginti' ? UI.wQn : UI.wQ;
  box().innerHTML = `${head()}<button class="qhear" data-k="say">${esc(u(q))}</button>
    <div class="ktrace"><canvas id="tguide"></canvas><canvas id="tink"></canvas></div>
    <div class="wnav"><button class="btn ghost" data-k="wipe">${esc(u(UI.wipe))}</button><button class="btn ghost" data-k="hearL">🔊 ${esc(L.ch)}</button><button class="btn ghost" data-k="skipL">${esc(u(UI.skip))}</button></div>`;
  const fam = '"Baloo 2","Noto Sans Devanagari","Noto Sans Bengali",system-ui,sans-serif';
  const ready = document.fonts && document.fonts.load ? document.fonts.load(`800 200px ${fam}`, L.ch).catch(() => null) : Promise.resolve();
  ready.then(() => { if (st.cur === L) setupTrace(L, fam); });
  later(() => sayItem(L.it), 300);
};
const setupTrace = (L, fam) => {
  const gc = document.getElementById('tguide'); const ic = document.getElementById('tink'); if (!gc) return;
  const r = gc.getBoundingClientRect(); const dpr = Math.min(window.devicePixelRatio || 1, 2); const W = r.width * dpr, H = r.height * dpr;
  [gc, ic].forEach((c) => { c.width = W; c.height = H; });
  // the letter: as big as fits
  const off = document.createElement('canvas'); off.width = W; off.height = H; const o = off.getContext('2d');
  let fs = H * 0.78; o.font = `800 ${fs}px ${fam}`; const mw = o.measureText(L.ch).width; if (mw > W * 0.86) fs *= (W * 0.86) / mw;
  const font = `800 ${fs}px ${fam}`; const lay = (g) => { g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; };
  const g = gc.getContext('2d'); lay(g);
  g.fillStyle = '#FFE3BF'; g.fillText(L.ch, W / 2, H * 0.53);
  g.setLineDash([3 * dpr, 6 * dpr]); g.lineWidth = 2.5 * dpr; g.strokeStyle = '#E0A458'; g.strokeText(L.ch, W / 2, H * 0.53);
  // sample points of the letter, and a fattened copy to see if ink stayed on it
  lay(o); o.fillStyle = '#000'; o.fillText(L.ch, W / 2, H * 0.53); const lp = o.getImageData(0, 0, W, H).data;
  const fat = document.createElement('canvas'); fat.width = W; fat.height = H; const f = fat.getContext('2d'); lay(f); f.fillStyle = f.strokeStyle = '#000'; f.lineWidth = 34 * dpr; f.lineJoin = 'round'; f.fillText(L.ch, W / 2, H * 0.53); f.strokeText(L.ch, W / 2, H * 0.53); const fp = f.getImageData(0, 0, W, H).data;
  const S = Math.round(7 * dpr); const pts = []; for (let y = 0; y < H; y += S) for (let x = 0; x < W; x += S) if (lp[(y * W + x) * 4 + 3] > 128) pts.push(y * W + x);
  const ink = ic.getContext('2d'); ink.lineCap = 'round'; ink.lineJoin = 'round'; ink.lineWidth = Math.max(22 * dpr, fs * 0.13); ink.strokeStyle = '#FF922B';
  let last = null;
  const pos = (e) => { const b = ic.getBoundingClientRect(); return [(e.clientX - b.left) * dpr, (e.clientY - b.top) * dpr]; };
  ic.onpointerdown = (e) => { if (st.ok) return; ic.setPointerCapture(e.pointerId); last = pos(e); ink.beginPath(); ink.arc(last[0], last[1], ink.lineWidth / 2, 0, 7); ink.fillStyle = ink.strokeStyle; ink.fill(); };
  ic.onpointermove = (e) => { if (!last) return; const p = pos(e); ink.beginPath(); ink.moveTo(last[0], last[1]); ink.lineTo(p[0], p[1]); ink.stroke(); last = p; };
  ic.onpointerup = ic.onpointercancel = () => { if (!last) return; last = null; check(); };
  const check = () => {
    const id = ink.getImageData(0, 0, W, H).data;
    const hit = pts.filter((p) => id[p * 4 + 3] > 0).length / (pts.length || 1);
    let inkN = 0, out = 0; for (let y = 0; y < H; y += S) for (let x = 0; x < W; x += S) { const p = y * W + x; if (id[p * 4 + 3] > 0) { inkN++; if (fp[p * 4 + 3] < 50) out++; } }
    const need = [0.55, 0.65, 0.75, 0.8][DL()];
    if (hit >= need && out / (inkN || 1) < 0.3) { done(); return; }
    if (out / (inkN || 1) >= 0.3 && inkN > 40) { st.miss++; A.toast(u(UI.wOut)); if (st.miss === 2) { sayQ(uv(UI.wOut)); nudge(-1); } }
    else if (hit > need * 0.5) A.toast(u(UI.wMore));
  };
  const done = () => {
    st.ok = true; ink.globalCompositeOperation = 'source-in'; ink.fillStyle = '#51CF66'; ink.fillRect(0, 0, W, H); ink.globalCompositeOperation = 'source-over';
    A.chime(); A.toast(u(UI.right)); A.taaraFace(document.getElementById('qtaara'), 'laugh'); later(() => sayItem(L.it), 250);
    if (st.miss === 0 && ++st.streak >= 3) { st.streak = 0; nudge(1); }
    const P = A.store.get('nt-likho', {}); P[game] = st.i + 1; A.store.set('nt-likho', P);
    later(() => { st.n++; st.i = (st.i + 1) % st.list.length; st.miss = 0; if (st.n < st.N) traceOne(); else finish(); }, 1900);
  };
  st.wipe = () => { ink.clearRect(0, 0, W, H); };
};

// ---------------- Inaam: certificate (name, stars, a level that grows with the stars; save it as a picture)
const LEVELS = [[0, L4('नन्हा तारा', 'Little Star', 'Nanha Taara', 'ছোট্ট তারা'), '⭐'], [25, L4('चमकता तारा', 'Shining Star', 'Chamakta Taara', 'ঝলমলে তারা'), '🌟'], [75, L4('सुपर तारा', 'Super Star', 'Super Taara', 'সুপার তারা'), '💫'], [150, L4('चाँद सितारा', 'Moon Star', 'Chaand Sitaara', 'চাঁদ তারা'), '🌙'], [300, L4('सूरज सितारा', 'Sun Star', 'Sooraj Sitaara', 'সূর্য তারা'), '☀️']];
const CT = {
  title: L4('शाबाशी पत्र', 'Certificate of Stars', 'Shaabaashi Patra', 'সাবাশি পত্র'),
  to: L4('यह शाबाशी पत्र मिला है', 'This certificate goes to', 'Yeh shaabaashi patra mila hai', 'এই সাবাশি পত্র পেল'),
  kid: L4('हमारे नन्हे तारे', 'our little star', 'Hamaare nanhe taare', 'আমাদের ছোট্ট তারা'),
  for: [(n) => `${n} तारे जीतने के लिए!`, (n) => `for winning ${n} stars!`, (n) => `${n} taare jeetne ke liye!`, (n) => `${BN(n)}টা তারা জেতার জন্য!`],
  from: L4('— तारा और NextGrade टीम', '— Taara and the NextGrade team', '— Taara aur NextGrade team', '— তারা আর NextGrade টিম'),
  next: [(n, l) => `और ${n} तारे जीतो, फिर "${l}" बनोगे!`, (n, l) => `Win ${n} more stars to become "${l}"!`, (n, l) => `Aur ${n} taare jeeto, phir "${l}" banoge!`, (n, l) => `আর ${BN(n)}টা তারা জেতো, তাহলে "${l}" হবে!`],
  top: L4('तुम सबसे ऊँचे स्तर पर हो! ☀️', 'You are at the top level! ☀️', 'Tum sabse oonche star par ho! ☀️', 'তুমি সবচেয়ে উঁচু ধাপে! ☀️'),
  save: L4('💾 सेव करो / भेजो', '💾 Save / share', '💾 Save karo / bhejo', '💾 সেভ / পাঠাও'),
  saved: L4('सेव हो गया ✓', 'Saved ✓', 'Save ho gaya ✓', 'সেভ হয়েছে ✓'),
};
const certificate = () => {
  const s = A.store.get('nt-stars', { total: 0 }); const total = s.total || 0; const p = A.profile() || {};
  let li = 0; LEVELS.forEach((l, i) => { if (total >= l[0]) li = i; }); const lv = LEVELS[li]; const nx = LEVELS[li + 1];
  box().innerHTML = `<div class="kcert"><img id="kcimg" alt="${esc(u(CT.title))}"></div><p class="sub">${esc(nx ? CT.next[LI()](nx[0] - total, u(nx[1])) : u(CT.top))}</p><div class="wnav"><button class="btn" data-k="savecert">${esc(u(CT.save))}</button></div>`;
  const W = 1080, H = 1440; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const fam = '"Baloo 2","Noto Sans Devanagari","Noto Sans Bengali",sans-serif';
  const draw = (taara) => {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#FFF3D6'); gr.addColorStop(1, '#FFE3EC'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#FF922B'; g.lineWidth = 18; g.beginPath(); g.roundRect(40, 40, W - 80, H - 80, 60); g.stroke();
    g.strokeStyle = '#FCC419'; g.lineWidth = 6; g.setLineDash([4, 22]); g.lineCap = 'round'; g.beginPath(); g.roundRect(78, 78, W - 156, H - 156, 44); g.stroke(); g.setLineDash([]);
    g.font = '64px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    [[150, 160], [930, 160], [150, 1280], [930, 1280]].forEach(([x, y], i) => g.fillText(['⭐', '🌟', '✨', '💫'][i], x, y));
    g.fillStyle = '#E8590C'; g.font = `800 92px ${fam}`; g.fillText(u(CT.title), W / 2, 210);
    if (taara) g.drawImage(taara, W / 2 - 170, 290, 340, 340);
    g.fillStyle = '#7A6650'; g.font = `700 44px ${fam}`; g.fillText(u(CT.to), W / 2, 700);
    const name = p.name || u(CT.kid); let fs = 120; g.font = `800 ${fs}px ${fam}`; while (g.measureText(name).width > W - 240 && fs > 50) { fs -= 6; g.font = `800 ${fs}px ${fam}`; }
    g.fillStyle = '#3B2A1A'; g.fillText(name, W / 2, 820);
    g.strokeStyle = '#FFC078'; g.lineWidth = 5; g.beginPath(); g.moveTo(220, 900); g.lineTo(W - 220, 900); g.stroke();
    g.fillStyle = '#4A3826'; g.font = `700 52px ${fam}`; g.fillText(CT.for[LI()](total), W / 2, 980);
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(W / 2 - 300, 1050, 600, 120, 60); g.fill(); g.strokeStyle = '#FF922B'; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#E8590C'; g.font = `800 58px ${fam}`; g.fillText(`${lv[2]} ${u(lv[1])}`, W / 2, 1112);
    const d = new Date(); g.fillStyle = '#7A6650'; g.font = `600 36px ${fam}`; g.fillText(`${u(CT.from)} · ${d.toLocaleDateString(A.lang() === 'bn' ? 'bn-IN' : A.lang() === 'en' ? 'en-GB' : 'hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, W / 2, 1240);
    g.font = `700 30px ${fam}`; g.fillText('⭐ Nanhe Taare · nanhe-taare.nextgrade.in', W / 2, 1330);
    const im = document.getElementById('kcimg'); if (im) im.src = c.toDataURL('image/png');
    st.cert = c;
  };
  const t = new Image(); t.onload = () => draw(t); t.onerror = () => draw(null); t.src = 'img/taara/taara-jump.svg';
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (st.cert) draw(t.complete ? t : null); });
  st = { cert: null };
  later(() => sayQ(`${uv(CT.to)} ${p.name || uv(CT.kid)}. ${CT.for[VI()](total)}`), 400);
};
const saveCert = () => {
  if (!st.cert) return;
  st.cert.toBlob((blob) => {
    const name = 'nanhe-taare-certificate.png'; const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(() => {}); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); A.toast(u(CT.saved));
  }, 'image/png');
};

// ---------------- Sangeet: bansuri (flute) and the animal band. Sounds are made right here (Web Audio), no files.
const audio = () => { if (!A.settings().sound) return null; try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch (e) { return null; } };
const note = (f, d = 0.5, type = 'triangle', vol = 0.2, when = 0) => {
  const c = audio(); if (!c) return; const t = c.currentTime + when; const o = c.createOscillator(); const g = c.createGain();
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05);
};
const noise = (d, fType, fFreq, vol) => {
  const c = audio(); if (!c) return; const n = Math.floor(c.sampleRate * d); const buf = c.createBuffer(1, n, c.sampleRate); const ch = buf.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const src = c.createBufferSource(); src.buffer = buf; const f = c.createBiquadFilter(); f.type = fType; f.frequency.value = fFreq; const g = c.createGain(); g.gain.value = vol;
  src.connect(f).connect(g).connect(c.destination); src.start();
};
const thump = (f0, f1, d, vol = 0.6) => {
  const c = audio(); if (!c) return; const t = c.currentTime; const o = c.createOscillator(); const g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05);
};
let taps = 0, starGiven = false;
const giveToyStar = () => { if (starGiven) return; starGiven = true; const P = A.store.get('nt-khel', {}); P[game] = (P[game] || 0) + 1; A.store.set('nt-khel', P); A.addStar(1); A.chime(); A.toast(u(UI.music)); };
// flute: one breathy voice that follows the finger
const HOLES = [['सा', 'Sa', 523.25], ['रे', 'Re', 587.33], ['ग', 'Ga', 659.25], ['प', 'Pa', 783.99], ['ध', 'Dha', 880.0], ['सां', 'Saa', 1046.5]];
const holeName = (i) => (A.lang() === 'bn' ? ['সা', 'রে', 'গা', 'পা', 'ধা', 'র্সা'][i] : A.lang() === 'hi' ? HOLES[i][0] : HOLES[i][1]);
let fl = null;
const fluteOn = (f) => {
  const c = audio(); if (!c) return;
  if (!fl) {
    const o = c.createOscillator(); o.type = 'sine'; const g = c.createGain(); g.gain.value = 0.0001;
    const lfo = c.createOscillator(); lfo.frequency.value = 5.2; const lg = c.createGain(); lg.gain.value = 6; lfo.connect(lg).connect(o.frequency);
    const o2 = c.createOscillator(); o2.type = 'triangle'; const g2 = c.createGain(); g2.gain.value = 0.25; o2.connect(g2).connect(g);
    o.connect(g).connect(c.destination); o.start(); o2.start(); lfo.start(); fl = { o, o2, g, lfo };
  }
  const t = c.currentTime; fl.o.frequency.setTargetAtTime(f, t, 0.03); fl.o2.frequency.setTargetAtTime(f * 2, t, 0.03); fl.g.gain.cancelScheduledValues(t); fl.g.gain.setTargetAtTime(0.22, t, 0.04);
  noise(0.12, 'bandpass', f * 2, 0.08);
};
const fluteOff = () => { if (!fl || !ctx) return; const t = ctx.currentTime; fl.g.gain.cancelScheduledValues(t); fl.g.gain.setTargetAtTime(0.0001, t, 0.06); };
const fluteKill = () => { if (fl) { try { fl.o.stop(); fl.o2.stop(); fl.lfo.stop(); } catch (e) { /* stopped */ } fl = null; } };
const bansuri = () => {
  box().innerHTML = `<p class="sub">${esc(u(UI.fluteHint))}</p>
    <div class="kflute" id="kflute"><span class="kfend"></span>${HOLES.map((h, i) => `<button class="khole" data-hole="${i}"><i></i><b>${esc(holeName(i))}</b></button>`).join('')}<span class="kfend r"></span></div>
    <div class="kfbird" aria-hidden="true">🦚</div><div class="wnav"><button class="btn" data-k="fdemo">${esc(u(UI.demo))}</button></div>`;
  const F = document.getElementById('kflute'); let cur = -1;
  const holeAt = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); const h = el && el.closest('.khole'); return h ? +h.dataset.hole : -1; };
  const set = (i) => { if (i === cur) return; document.querySelectorAll('.khole').forEach((b, x) => b.classList.toggle('on', x === i)); cur = i; if (i >= 0) { fluteOn(HOLES[i][2]); if (++taps >= 20) giveToyStar(); } else fluteOff(); };
  F.onpointerdown = (e) => { e.preventDefault(); F.setPointerCapture(e.pointerId); set(holeAt(e)); };
  F.onpointermove = (e) => { if (cur >= 0 || e.buttons) set(holeAt(e)); };
  F.onpointerup = F.onpointercancel = () => set(-1);
};
// our own little tune: Sa Re Ga · Ga Pa Ga Re · Sa Re Ga Re Sa
const FDEMO = [[0, 1], [1, 1], [2, 2], [-1, 1], [2, 1], [3, 1], [2, 1], [1, 2], [-1, 1], [0, 1], [1, 1], [2, 1], [1, 1], [0, 3]];
const fluteDemo = () => {
  timers.forEach(clearTimeout); timers = []; let t = 0;
  FDEMO.forEach(([h, len]) => { const at = t; later(() => { document.querySelectorAll('.khole').forEach((b, x) => b.classList.toggle('on', x === h)); if (h >= 0) fluteOn(HOLES[h][2]); else fluteOff(); }, at); t += len * 330; later(fluteOff, t - 40); });
  later(() => document.querySelectorAll('.khole').forEach((b) => b.classList.remove('on')), t);
};
// animal band: each animal plays its own part on a shared beat; tap to start or stop it
const BAND = [
  ['🐮', L4('ढोल', 'Drum', 'Dhol', 'ঢোল'), (s) => { if (s % 4 === 0) thump(140, 45, 0.45, 0.8); }, '#FF6B6B'],
  ['🐶', L4('ताली', 'Claps', 'Taali', 'তালি'), (s) => { if (s % 8 === 4) noise(0.14, 'bandpass', 1500, 1.1); }, '#FF922B'],
  ['🐸', L4('झुनझुना', 'Shaker', 'Jhunjhuna', 'ঝুমঝুমি'), (s) => { if (s % 2 === 0) noise(0.07, 'highpass', 6000, s % 4 === 2 ? 0.5 : 0.25); }, '#51CF66'],
  ['🐘', L4('बाजा', 'Tuba', 'Baaja', 'বাজনা'), (s) => { const B = [130.81, 0, 0, 0, 98, 0, 0, 0, 110, 0, 0, 0, 98, 0, 116.54, 0]; if (B[s]) note(B[s], 0.35, 'square', 0.07); }, '#4DABF7'],
  ['🐱', L4('घंटी', 'Bells', 'Ghanti', 'ঘণ্টা'), (s) => { const M = [784, 0, 659, 0, 784, 0, 880, 0, 784, 0, 659, 0, 587, 0, 523, 0]; if (M[s]) { note(M[s], 0.5, 'sine', 0.12); note(M[s] * 2, 0.3, 'sine', 0.03); } }, '#FCC419'],
  ['🐦', L4('सीटी', 'Whistle', 'Seeti', 'বাঁশি'), (s) => { const M = [0, 0, 1047, 1175, 0, 0, 1319, 0, 0, 0, 1175, 1047, 0, 0, 880, 0]; if (M[s]) note(M[s], 0.18, 'sine', 0.09); }, '#9775FA'],
];
const band = () => {
  st = { on: new Set(), s: 0, beats: 0 };
  box().innerHTML = `<p class="sub">${esc(u(UI.bandHint))}</p><div class="kband">${BAND.map((b, i) => `<button class="kani" data-ani="${i}" style="--kc:${b[3]}" aria-pressed="false"><span>${b[0]}</span><b>${esc(u(b[1]))}</b></button>`).join('')}</div>
    <div class="wnav"><button class="btn ghost" data-k="bandstop">${esc(u(UI.stop))}</button></div>`;
};
const bandTick = () => {
  const s = st.s; st.s = (st.s + 1) % 16;
  st.on.forEach((i) => { BAND[i][2](s); if (s % 2 === 0) { const el = document.querySelector(`.kani[data-ani="${i}"] span`); if (el) { el.classList.remove('bop'); void el.offsetWidth; el.classList.add('bop'); } } });
  if (st.on.size >= 3 && ++st.beats >= 32) giveToyStar();
};
const bandToggle = (i, b) => {
  audio(); if (st.on.has(i)) st.on.delete(i); else { st.on.add(i); A.say(u(BAND[i][1]), { lang: vlang() }); }
  b.classList.toggle('on', st.on.has(i)); b.setAttribute('aria-pressed', st.on.has(i));
  if (st.on.size && !st.iv) { st.iv = setInterval(bandTick, 150); ivals.push(st.iv); }
  if (!st.on.size && st.iv) { clearInterval(st.iv); st.iv = null; }
};

// ================= batch B (plan §23): yoga, feelings & habits, science, our world. All words are in gyaan.js.
const deal = (arr) => { let pool = []; return () => { if (!pool.length) pool = shuffle(arr); return pool.pop(); }; };
const optHtml = (e, l) => `<span class="kem">${e}</span>${l ? `<b>${esc(u(l))}</b>` : ''}`;
const lim = (opts, okIdx) => { const n = Math.max(2, Math.min(opts.length, nOpts())); const others = shuffle(opts.map((_, i) => i).filter((i) => i !== okIdx)).slice(0, n - 1); return shuffle([okIdx, ...others]); };
// a question with picture answers; q and say are [hi, en, hinglish, bn]
const qRound = (q, opts, okIdx, extra = {}) => {
  const idx = lim(opts, okIdx);
  return Object.assign({ text: u(q), speak: () => sayQ(uv(q)), opts: idx.map((i) => ({ k: String(i), html: opts[i] })), ok: String(okIdx) }, extra);
};
// ---- quizzes
const shukriya = () => { const S = MANN.shukriya; const next = deal(S.items); rounds(() => { const [sit, ok] = next(); return qRound([0, 1, 2, 3].map((i) => `${sit[i]} ${S.q[i]}`), S.words.map(([e, l]) => optHtml(e, l)), ok, { after: () => sayQ(uv(S.words[ok][1])) }); }); };
const sadak = () => { const next = deal(MANN.sadak.items); rounds(() => { const [q, os] = next(); return qRound(q, os.map(([e, l]) => optHtml(e, l)), 0, { after: () => sayQ(uv(os[0][1])) }); }); };
const bhavna = () => {
  const S = MANN.bhavna; const next = deal(S.sits);
  rounds(() => {
    const opts = S.faces.map(([e, l]) => optHtml(e, l));
    if (Math.random() < 0.4) { const k = rnd(S.faces.length); const q = S.pick.map((f, i) => f(S.faces[k][1][i])); return qRound(q, opts, k, { prompt: '' }); }
    const [sit, k] = next(); const q = [0, 1, 2, 3].map((i) => `${sit[i]} ${S.how[i]}`);
    return qRound(q, opts, k, { tip: S.tips[k], after: () => sayQ(uv(S.faces[k][1])) });
  });
};
const mausam = () => {
  const S = DUNIYA.mausam; const next = deal(S.items);
  rounds(() => {
    if (Math.random() < 0.35) { const k = rnd(S.names.length); const q = S.pick.map((f, i) => f(S.names[k][1][i])); return qRound(q, S.names.map(([e, l]) => optHtml(e, l)), k); }
    const [q, os] = next(); return qRound(q, os.map(([e, l]) => optHtml(e, l)), 0, { after: () => sayQ(uv(os[0][1])) });
  });
};
const janwar = () => {
  const S = DUNIYA.janwar; const next = deal(S.items);
  rounds(() => { const [e, h, l] = next(); return qRound(S.q, S.homes.map(([he, hl]) => optHtml(he, hl)), h, { prompt: `<span class="kbig">${e}</span><b class="kname">${esc(u(l))}</b>`, speak: () => sayQ(`${uv(l)}. ${uv(S.q)}`), after: () => sayQ(uv(S.homes[h][1])) }); }, 6);
};
// ---- sort into two baskets
const sortGame = (S) => {
  const next = deal(S.items);
  rounds(() => {
    const [e, side, l] = next(); const ok = side === 'a' ? 0 : 1;
    const opts = [S.a, S.b].map(([be, bl]) => `<span class="kbasket2">${be}</span><b>${esc(u(bl))}</b>`);
    return { prompt: `<div class="ksortitem" id="ksi"><span class="kbig">${e}</span><b class="kname">${esc(u(l))}</b></div>`, text: u(S.q), speak: () => sayQ(`${uv(l)}. ${uv(S.q)}`), opts: opts.map((h, i) => ({ k: String(i), html: h })), ok: String(ok), fixed: true,
      after: () => { if (S.water) { const p = document.getElementById('ksi'); if (p) { p.classList.add('wet'); p.insertAdjacentHTML('beforeend', `<span class="kwater ${ok ? 'sink' : 'float'}"><i>${e}</i></span>`); } } sayQ(uv([S.a, S.b][ok][1])); } };
  }, 6, () => finish(null, S.end));
};
// ---- put steps in order
const COCOON = '<svg viewBox="0 0 60 80" class="kcocoon"><path d="M8 6h44" stroke="#8B5E34" stroke-width="5" stroke-linecap="round"/><path d="M30 6v8" stroke="#8B5E34" stroke-width="3"/><ellipse cx="30" cy="44" rx="15" ry="30" fill="#A9845A"/><path d="M18 34q12 6 24 0M17 46q13 6 26 0M19 58q11 5 22 0" stroke="#7A5A36" stroke-width="2.5" fill="none"/></svg>';
const stepPic = (e) => (e === 'cocoon' ? COCOON : `<span class="kem">${e}</span>`);
const orderGame = (S, then) => {
  st = { n: 0, N: 1, miss: 0, at: 0, steps: S.steps, order: shuffle(S.steps.map((_, i) => i)), then, S };
  drawOrder(); later(() => sayQ(uv(COMMON.orderQ)), 350);
};
const drawOrder = () => {
  const { steps, order, at } = st;
  box().innerHTML = `${head()}<button class="qhear" data-k="say">${esc(u(COMMON.orderQ))}</button>
    <div class="kslots">${steps.map((s, i) => `<div class="kslot${i < at ? ' full' : ''}"><i>${i + 1}</i>${i < at ? `${stepPic(s[0])}<b>${esc(u(s[1]))}</b>` : ''}</div>`).join('')}</div>
    <div class="kopts n${Math.min(3, steps.length - at)}">${order.filter((i) => i >= at).map((i) => `<button class="kopt" data-st="${i}">${stepPic(steps[i][0])}<b>${esc(u(steps[i][1]))}</b></button>`).join('')}</div>`;
};
const tapStep = (b, i) => {
  if (st.lock) return;
  if (i !== st.at) { wrong(b); if (st.miss >= 2) { const h = document.querySelector(`[data-st="${st.at}"]`); if (h) h.classList.add('hint'); } return; }
  st.lock = true; b.classList.add('yes'); A.tone([[523, 0.08], [659, 0.12]]); sayQ(uv(st.steps[i][1]));
  later(() => { st.lock = false; st.at++; st.miss = 0; drawOrder(); if (st.at >= st.steps.length) { A.chime(); later(() => (st.then ? st.then() : finish(null, st.S.end)), 900); } }, 700);
};
// ---- rainbow: colour the bands in order, then mix colours
const rainbow = () => {
  const S = VIGYAN.indradhanush; st = { at: 0, miss: 0, n: 0, N: 1, order: shuffle(S.cols.map((_, i) => i)) };
  const draw = () => {
    const arcs = S.cols.map((c, i) => { const r = 92 - i * 9; return `<path d="M${100 - r} 104 A${r} ${r} 0 0 1 ${100 + r} 104" fill="none" stroke="${i < st.at ? c[0] : '#EEE6DA'}" stroke-width="8.4"/>`; }).join('');
    box().innerHTML = `${head()}<button class="qhear" data-k="say">${esc(u(S.q))}</button><div class="kprompt"><svg class="krain" viewBox="0 0 200 110">${arcs}<text x="18" y="104" font-size="18">☁️</text><text x="160" y="104" font-size="18">☁️</text></svg></div>
      <div class="kswatch">${st.order.filter((i) => i >= st.at).map((i) => `<button class="ksw" data-rb="${i}" style="--c:${S.cols[i][0]}"><b>${esc(u(S.cols[i][1]))}</b></button>`).join('')}</div>`;
  };
  st.drawRain = draw; draw(); later(() => sayQ(uv(S.q)), 350);
};
const tapRain = (b, i) => {
  const S = VIGYAN.indradhanush; if (st.lock) return;
  if (i !== st.at) { wrong(b); if (st.miss >= 2) { const h = document.querySelector(`[data-rb="${st.at}"]`); if (h) h.classList.add('hint'); } return; }
  st.lock = true; A.tone([[392 + i * 50, 0.15]]); sayQ(uv(S.cols[i][1]));
  later(() => { st.lock = false; st.at++; st.miss = 0; st.drawRain(); if (st.at >= S.cols.length) { A.chime(); later(mixQuiz, 1200); } }, 500);
};
const mixQuiz = () => {
  const S = VIGYAN.indradhanush; const next = deal(S.mix); const blob = (c) => `<span class="kblob" style="--c:${c}"></span>`;
  rounds(() => { const [a, b, c, l] = next(); const others = sample(S.mix.filter((m) => m[2] !== c), 2); const opts = [[c, l], ...others.map((m) => [m[2], m[3]])].map(([cc, ll]) => `${blob(cc)}<b>${esc(u(ll))}</b>`);
    return qRound(S.mixQ, opts, 0, { prompt: `<div class="kmix">${blob(a)}<b>+</b>${blob(b)}<b>=</b><span class="kq">?</span></div>`, after: () => sayQ(uv(l)) }); }, 3, () => finish(null, S.end));
};
// ---- cards to do with your body (yoga, move like animals): Taara reads, then counts down
const cardsGame = (S) => { st = { i: 0, S, n: 0, N: S.cards.length }; drawCard(); };
const drawCard = () => {
  const { S, i } = st; const [e, l] = S.cards[i]; st.n = i; st.cardId = (st.cardId || 0) + 1; const id = st.cardId;
  box().innerHTML = `${head().replace(/<div class="kq-row">.*<\/div>/, '')}<div class="kcardbig"><span class="kbig kmove">${e}</span><p>${esc(u(l))}</p>
    <svg class="kring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#FFE3BF" stroke-width="8"/><circle id="kringc" cx="50" cy="50" r="44" fill="none" stroke="#FF922B" stroke-width="8" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="276.5" transform="rotate(-90 50 50)"/><text id="kringt" x="50" y="58" text-anchor="middle" font-size="26" font-weight="800" fill="#3B2A1A"></text></svg></div>
    <div class="wnav"><button class="btn" data-k="cardnext">${esc(u(COMMON.next))}</button></div>`;
  sayQ(uv(l), () => {
    if (st.cardId !== id) return; const T = S.secs; let t = 0; const c = document.getElementById('kringc'); const tx = document.getElementById('kringt');
    const tick = () => { if (st.cardId !== id || !c) return; t++; c.style.strokeDashoffset = 276.5 * (1 - t / T); tx.textContent = A.lang() === 'bn' ? BN(T - t) : T - t; note(t === T ? 784 : 523, 0.12, 'sine', 0.12);
      if (t === Math.floor(T / 2)) sayQ(uv(COMMON.holdOn)); if (t < T) later(tick, 1000); else later(nextCard, 1200); };
    later(tick, 600);
  });
};
const nextCard = () => { st.i++; if (st.i < st.S.cards.length) drawCard(); else finish(st.S.done); };
// ---- freeze dance
const freeze = () => {
  const S = YOGA.naacho; st = { k: 0, n: 0, N: 6, on: false };
  box().innerHTML = `${head().replace(/<div class="kq-row">.*<\/div>/, '')}<p class="sub">${esc(u(S.hint))}</p><div class="kdance" id="kdance"><img src="img/taara/taara-jump.svg" alt=""><p id="kdtext"></p></div><div class="wnav"><button class="btn" data-k="dancego" id="kdgo">${esc(u(COMMON.start))}</button></div>`;
  later(() => sayQ(uv(S.hint)), 300);
};
const danceRun = () => {
  const S = YOGA.naacho; const go = document.getElementById('kdgo'); if (go) go.hidden = true; audio();
  const d = document.getElementById('kdance'); const tx = document.getElementById('kdtext'); const mix = [0, 1, 3, 4];
  const play = () => {
    d.className = 'kdance on'; tx.textContent = u(S.dance); st.s = 0;
    const iv = setInterval(() => { const s = st.s; st.s = (st.s + 1) % 16; mix.forEach((i) => BAND[i][2](s)); }, 150); ivals.push(iv);
    later(() => { clearInterval(iv); d.className = 'kdance off'; tx.textContent = u(S.freeze); sayQ(uv(S.freeze)); st.n++; const h = document.querySelector('.hstep'); if (h) h.textContent = '⭐'.repeat(st.n) + '☆'.repeat(st.N - st.n);
      later(() => (st.n < st.N ? play() : finish(S.done)), 3200); }, 4000 + rnd(5000));
  };
  play();
};
// ---- Taara says
const simon = () => {
  const S = YOGA.kehti; st = { n: 0, N: 8, last: -1 };
  box().innerHTML = `<p class="sub">${esc(u(S.rule))}</p><div class="wnav"><button class="btn" data-k="simongo">${esc(u(COMMON.start))}</button></div>`;
  later(() => sayQ(uv(S.rule)), 300);
};
const simonRound = () => {
  const S = YOGA.kehti; let k; do { k = rnd(S.cmds.length); } while (k === st.last); st.last = k; st.says = Math.random() < 0.68; st.lock = false;
  const [e, l] = S.cmds[k]; const line = (i) => `${st.says ? S.says[i] : ''}${l[i]}${st.says ? '' : '!'}`;
  box().innerHTML = `${head()}<div class="kcardbig"><span class="kbig kmove">${e}</span><p>${esc(line(LI()))}</p></div>
    <div class="wnav"><button class="btn" data-k="sdid">${esc(u(S.did))}</button><button class="btn ghost" data-k="sdidnt">${esc(u(S.didnt))}</button></div>`;
  sayQ(line(VI()));
};
const simonAnswer = (did) => {
  const S = YOGA.kehti; if (st.lock) return; st.lock = true; const ok = did === st.says;
  if (ok) { A.chime(); A.toast(u(UI.right)); A.taaraFace(document.getElementById('qtaara'), 'laugh'); } else { A.tone([[330, 0.12], [294, 0.16]]); A.toast(u(st.says ? S.missed : S.trick)); sayQ(uv(st.says ? S.missed : S.trick)); }
  st.n++; later(() => (st.n < st.N ? simonRound() : finish()), ok ? 1300 : 2600);
};
// ---- brushing timer: 2 minutes, 4 parts
const brush = () => {
  const S = MANN.brush; st = {};
  box().innerHTML = `<p class="sub">${esc(u(S.hint))}</p><div class="kteeth" id="kteeth">${[0, 1, 2, 3].map((i) => `<div class="kq4" data-q="${i}"><span>🦷</span><b>${esc(u(S.parts[i]))}</b></div>`).join('')}</div>
    <div class="kbar"><i id="kbarf"></i></div><p class="kbtext" id="kbt">&nbsp;</p><div class="wnav"><button class="btn" data-k="brushgo" id="kbgo">${esc(u(COMMON.start))}</button></div>`;
  later(() => sayQ(uv(S.hint)), 300);
};
const brushRun = (secs = 120) => {
  const S = MANN.brush; const go = document.getElementById('kbgo'); if (go) go.hidden = true; let t = 0; const part = secs / 4;
  const tick = () => {
    const q = Math.min(3, Math.floor(t / part)); document.querySelectorAll('.kq4').forEach((x) => x.classList.toggle('on', +x.dataset.q === q));
    if (t % part === 0 && t < secs) { sayQ(`${uv(S.parts[q])}. ${t === 0 ? uv(S.how) : ''}`); document.getElementById('kbt').textContent = u(S.parts[q]); }
    const f = document.getElementById('kbarf'); if (f) f.style.width = `${(t / secs) * 100}%`;
    if (t % 2 === 0) note([523, 587, 659, 587][(t / 2) % 4], 0.25, 'sine', 0.06);
    if (++t <= secs) later(tick, 1000); else finish(S.done);
  };
  tick();
};
// ---- sharing equally
const FRIENDS = ['🐻', '🐰', '🐱', '🐶'];
const share = () => { st = { n: 0, N: 3 }; shareOne(); };
const shareOne = () => {
  const n = [2, 2, 3, 4][DL()]; const k = [2, 3, 3, 3][DL()] + rnd(2); const food = sample(['🍪', '🍎', '🍬', '🍌', '🧁', '🍊'], 1)[0];
  Object.assign(st, { fr: FRIENDS.slice(0, n), got: Array(n).fill(0), left: n * k, food, lock: false });
  const S = MANN.baantna;
  box().innerHTML = `${head()}<button class="qhear" data-k="say">${esc(u(S.hint))}</button><div class="ktray" id="ktray">${food.repeat(st.left)}</div>
    <div class="kfriends">${st.fr.map((f, i) => `<button class="kfr" data-fr="${i}"><span>${f}</span><i id="kplate${i}"></i></button>`).join('')}</div>`;
  later(() => sayQ(uv(S.hint)), 300);
};
const giveTo = (b, i) => {
  const S = MANN.baantna; if (st.lock || !st.left) return;
  if (st.got[i] > Math.min(...st.got)) { b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); A.toast(u(S.first)); A.tone([[330, 0.12]]); return; }
  st.got[i]++; st.left--; document.getElementById(`kplate${i}`).textContent = st.food.repeat(st.got[i]); document.getElementById('ktray').textContent = st.food.repeat(st.left);
  A.tone([[440 + st.got[i] * 60, 0.08]]); b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing');
  if (!st.left) { st.lock = true; const fair = st.got.every((g) => g === st.got[0]); A.chime(); A.toast(u(fair ? S.fair : UI.right)); sayQ(uv(fair ? S.fair : UI.right)); later(() => { st.n++; if (st.n < st.N) shareOne(); else finish(); }, 2600); }
};
// ---- learn cards, then a quiz (dinosaurs, space, flags)
const learn = (S) => { st = { i: 0, S }; drawLearn(); };
const drawLearn = () => {
  const { S, i } = st; const [e, name, fact, extra] = S.cards[i];
  box().innerHTML = `<p class="hstep">${S.cards.map((_, j) => (j <= i ? '●' : '○')).join(' ')}</p><button class="kcardbig klearn" data-k="lsay"><span class="kbig">${e}${extra ? `<small>${extra}</small>` : ''}</span><b class="kname">${esc(u(name))}</b>${fact ? `<p>${esc(u(fact))}</p>` : ''}</button>
    <div class="wnav">${i > 0 ? '<button class="btn ghost" data-k="lprev">◀</button>' : ''}${i < S.cards.length - 1 ? `<button class="btn" data-k="lnext">${esc(u(COMMON.next))}</button>` : `<button class="btn" data-k="lquiz">${esc(u(COMMON.play))}</button>`}</div>`;
  sayLearn();
};
const sayLearn = () => { const [, name, fact] = st.S.cards[st.i]; sayQ(fact ? `${uv(name)}. ${uv(fact)}` : uv(name)); };
const learnQuiz = () => {
  const S = st.S;
  if (S.ask) { const next = deal(S.ask); rounds(() => { const [q, os] = next(); return qRound(q, os.map(([e, l]) => optHtml(e, l)), 0, { after: () => sayQ(uv(os[0][1])) }); }); return; }
  if (S.quiz) { const next = deal(S.quiz); rounds(() => { const [q, os, ok] = next(); return qRound(q, os.map((e) => `<span class="kem">${e}</span>`), ok); }); return; }
  const next = deal(S.cards.map((_, i) => i));
  rounds(() => { const k = next(); const nm = S.cards[k][1]; return qRound(COMMON.hearPick, S.cards.map((c) => `<span class="kem">${c[0]}</span>`), k, { prompt: '<span class="kbig">🔊</span>', speak: () => sayQ(uv(nm)), after: () => sayQ(uv(nm)) }); });
};
// ---- hello around the world (each in its own voice, if the phone has it)
const speakHello = (it) => {
  if (!A.settings().sound) return; try { speechSynthesis.cancel(); } catch (e) { /* none */ }
  const v = (speechSynthesis.getVoices() || []).find((x) => x.lang && x.lang.replace('_', '-').toLowerCase().startsWith(it[3].slice(0, 2).toLowerCase()));
  if (!v) { A.say(it[2], { lang: 'en' }); return; }
  const m = new SpeechSynthesisUtterance(it[1]); m.voice = v; m.lang = v.lang; m.rate = 0.85; speechSynthesis.speak(m);
};
const hello = () => {
  const S = DUNIYA.hello; st = { heard: new Set() };
  box().innerHTML = `<p class="sub">${esc(u(S.hint))}</p><div class="khello">${S.items.map((it, i) => `<button class="khi" data-hi="${i}"><span>${esc(it[0])}</span><b>${esc(it[1])}</b><small>${esc(it[2])} · ${esc(u(it[4]))}</small></button>`).join('')}</div>
    <div class="wnav"><button class="btn" data-k="hquiz" id="khq" hidden>${esc(u(COMMON.play))}</button></div>`;
  later(() => sayQ(uv(S.hint)), 300);
};
const tapHello = (b, i) => { const S = DUNIYA.hello; speakHello(S.items[i]); b.classList.add('heard'); st.heard.add(i); if (st.heard.size >= 5) document.getElementById('khq').hidden = false; };
const helloQuiz = () => {
  const S = DUNIYA.hello; const next = deal(S.items.map((_, i) => i));
  rounds(() => { const k = next(); const it = S.items[k]; return qRound(S.q, S.items.map((x) => `<span class="kem kscript">${esc(x[0])}</span><b>${esc(u(x[4]))}</b>`), k, { prompt: `<button class="khi big" data-k="hagain"><b>${esc(it[1])}</b><small>${esc(it[2])}</small></button>`, speak: () => { sayQ(uv(S.q), () => later(() => speakHello(it), 200)); }, after: () => sayQ(uv(it[4])) }); });
};

// ================= batch C: bedtime (sleep timer, tuck Taara in). Original slow lullaby tune made here, no files.
// our own tune (C major pentatonic, slow 3/4): [note, beats]
const LORI = [['E4', 2], ['G4', 1], ['A4', 2], ['G4', 1], ['E4', 2], ['D4', 1], ['C4', 3], ['D4', 2], ['E4', 1], ['G4', 2], ['E4', 1], ['D4', 3], ['-', 3],
  ['E4', 2], ['G4', 1], ['A4', 2], ['C5', 1], ['A4', 2], ['G4', 1], ['E4', 3], ['D4', 2], ['E4', 1], ['D4', 2], ['C4', 1], ['C4', 3], ['-', 3]];
const FREQ = { C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0, C5: 523.25 };
const loriLoop = (vol = () => 1) => {
  let i = 0; const BEAT = 520;
  const stepNote = () => { const [n, b] = LORI[i % LORI.length]; i++; const v = vol(); if (n !== '-' && v > 0) { note(FREQ[n], b * BEAT / 1000 + 0.4, 'sine', 0.09 * v); note(FREQ[n] / 2, b * BEAT / 1000 + 0.6, 'sine', 0.035 * v); } const id = setTimeout(stepNote, b * BEAT); ivals.push(id); };
  stepNote();
};
const starsHtml = (n) => Array.from({ length: n }, () => `<i style="left:${rnd(96)}%;top:${rnd(70)}%;animation-delay:${(Math.random() * 3).toFixed(1)}s;font-size:${8 + rnd(10)}px">✦</i>`).join('');
const sleepTimer = () => {
  st = {};
  box().innerHTML = `<div class="knight"><div class="ksky">${starsHtml(26)}<span class="kmoon">🌙</span></div><img class="ksleepT" src="img/taara/taara-sleepy.svg" alt=""><p class="kntext">${esc(u(SONA.timerQ))}</p>
    <div class="kmins">${[5, 10, 15].map((m) => `<button class="btn ghost" data-sleep="${m}">${esc(SONA.mins[LI()](A.lang() === 'bn' ? BN(m) : m))}</button>`).join('')}</div></div>`;
  later(() => sayQ(uv(SONA.timerQ)), 300);
};
const sleepRun = (m) => {
  audio(); const total = m * 60e3; const t0 = Date.now();
  document.documentElement.classList.add('nt-night');
  box().innerHTML = `<div class="knight full"><div class="ksky">${starsHtml(40)}<span class="kmoon">🌙</span></div><img class="ksleepT" src="img/taara/taara-sleep.svg" alt=""><p class="kntext">${esc(u(SONA.night))}</p><p class="kleft" id="kleft"></p>
    <div class="wnav"><button class="btn ghost" data-k="sleepstop">${esc(u(SONA.stop))}</button></div></div>`;
  sayQ(uv(SONA.night));
  const vol = () => { const left = total - (Date.now() - t0); return left <= 0 ? 0 : Math.min(1, left / 60e3); }; // fades in the last minute
  later(() => loriLoop(vol), 2500);
  const tick = () => { const left = total - (Date.now() - t0); const el = document.getElementById('kleft'); if (el) el.textContent = `${Math.max(0, Math.ceil(left / 60e3))} ⏲️`; if (left > 0) later(tick, 15e3); else sleepEnd(); };
  tick();
};
const sleepEnd = () => { ivals.forEach(clearTimeout); ivals = []; const t = document.querySelector('.kntext'); if (t) t.textContent = u(SONA.gn); const b = document.querySelector('.knight .wnav'); if (b) b.hidden = true; document.querySelector('.knight')?.classList.add('dark'); };
// tuck Taara in: five little jobs, then lights off
const taaraSleepy = () => {
  st = { at: 0 };
  const draw = () => {
    const d = st.at >= SONA.steps.length;
    box().innerHTML = `<div class="kroom${d ? ' off' : ''}" id="kroom">${d ? `<div class="ksky">${starsHtml(22)}<span class="kmoon">🌙</span></div>` : '<span class="kwin">🧸</span>'}<img class="ksleepT" id="kst" src="img/taara/taara-${d ? 'sleep' : st.at >= 3 ? 'sleepy' : 'happy'}.svg" alt="">${st.at >= 4 ? '<span class="kblanket"></span>' : ''}
      <p class="kntext">${esc(d ? SONA.slept[LI()]((A.profile() || {}).name || '') : u(SONA.sleepyH))}</p></div>
      ${d ? '' : `<div class="kopts n${Math.min(3, SONA.steps.length - st.at)}">${SONA.steps.map((s, i) => (i < st.at ? '' : `<button class="kopt" data-tuck="${i}"><span class="kem">${s[0]}</span><b>${esc(u(s[1]))}</b></button>`)).join('')}</div>`}`;
  };
  st.draw = draw; draw(); later(() => sayQ(uv(SONA.sleepyH)), 300);
};
const tuck = (b, i) => {
  if (st.lock) return;
  if (i !== st.at) { b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); const h = document.querySelector(`[data-tuck="${st.at}"]`); if (h) h.classList.add('hint'); A.tone([[330, 0.12]]); return; }
  st.lock = true; b.classList.add('yes'); sayQ(uv(SONA.steps[i][1])); note([392, 349, 330, 294, 262][i], 0.6, 'sine', 0.12);
  later(() => { st.lock = false; st.at++; st.draw(); if (st.at >= SONA.steps.length) { audio(); loriLoop(() => 0.8); later(() => sayQ(SONA.slept[VI()]((A.profile() || {}).name || '')), 600); later(() => { ivals.forEach(clearTimeout); ivals = []; finish(SONA.gn); }, 16000); } }, 900);
};

// ================= bedtime story (read-along, our own night pictures) and the lullaby with words
const SKY = { sunset: ['#FF8A65', '#FFD8A8'], yawn: ['#8E5BB5', '#F7A07A'], moon: ['#4B3A8C', '#9C6FC4'], moon2: ['#3E3380', '#7E5CB8'], bird: ['#33306E', '#5E4A9E'], cow: ['#2C2A63', '#514290'], frog: ['#272660', '#463D86'], window: ['#22225A', '#3D387E'], blanket: ['#1F2055', '#363377'], sleep: ['#1B1D4E', '#2F2E6E'], night: ['#15173F', '#272862'] };
const sStars = (n, seed) => Array.from({ length: n }, (_, i) => { const x = (seed * 37 + i * 83) % 390 + 5, y = (seed * 11 + i * 47) % 150 + 6; return `<text x="${x}" y="${y}" font-size="${7 + (i % 3) * 3}" fill="#FFF3BF" class="tw" style="animation-delay:${(i % 5) * 0.6}s">✦</text>`; }).join('');
const moonSvg = (x, y, r, smile = true) => `<g><circle cx="${x}" cy="${y}" r="${r + 10}" fill="#FFF3BF" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3BF"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.25}" r="${r * 0.12}" fill="#F1DFA0"/><circle cx="${x + r * 0.4}" cy="${y + r * 0.35}" r="${r * 0.1}" fill="#F1DFA0"/>
  <path d="M${x - r * 0.42} ${y - r * 0.02} q${r * 0.14} ${r * 0.14} ${r * 0.28} 0 M${x + r * 0.14} ${y - r * 0.02} q${r * 0.14} ${r * 0.14} ${r * 0.28} 0" stroke="#8B6B3A" stroke-width="2.4" fill="none" stroke-linecap="round"/>${smile ? `<path d="M${x - r * 0.25} ${y + r * 0.3} q${r * 0.25} ${r * 0.22} ${r * 0.5} 0" stroke="#8B6B3A" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : ''}<circle cx="${x - r * 0.5}" cy="${y + r * 0.2}" r="${r * 0.1}" fill="#F7A9A0" opacity=".7"/><circle cx="${x + r * 0.5}" cy="${y + r * 0.2}" r="${r * 0.1}" fill="#F7A9A0" opacity=".7"/></g>`;
const tImg = (face, x, y, s) => `<image href="img/taara/taara-${face}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const zz = (x, y) => `<text x="${x}" y="${y}" font-size="16" font-weight="800" fill="#D0BFFF" class="zz">z<tspan dx="2" dy="-8" font-size="12">z</tspan></text>`;
const emo = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
const storyScene = (k, i) => {
  const [a, b] = SKY[k]; const night = i >= 2;
  const hill = `<path d="M0 230 Q90 190 180 225 T400 215 V300 H0 Z" fill="${night ? '#1E3A3A' : '#5C9E5A'}"/><path d="M0 260 Q120 235 240 262 T400 255 V300 H0 Z" fill="${night ? '#183030' : '#4A8A48'}"/>`;
  let x = '';
  if (k === 'sunset') x = `<circle cx="210" cy="222" r="46" fill="#FFB347"/><path d="M190 214 q8 7 16 0 M216 214 q8 7 16 0" stroke="#B35900" stroke-width="3" fill="none" stroke-linecap="round"/>${hill}${tImg('happy', 40, 40, 70)}`;
  else if (k === 'yawn') x = `${sStars(8, i)}${hill}${tImg('sleepy', 130, 50, 140)}<text x="275" y="90" font-size="26" fill="#fff" font-weight="800">आ…ह</text>`;
  else if (k === 'moon' || k === 'moon2') x = `${sStars(14, i)}${moonSvg(300, 85, 48)}${hill}${tImg(k === 'moon' ? 'happy' : 'laugh', 70, 70, 110)}`;
  else if (k === 'bird') x = `${sStars(16, i)}${moonSvg(330, 60, 32)}${hill}<rect x="96" y="150" width="18" height="90" rx="6" fill="#5A3A22"/><circle cx="105" cy="130" r="62" fill="#2F6B3A"/><path d="M78 128 q27 18 54 0" stroke="#8B5E34" stroke-width="10" fill="none" stroke-linecap="round"/>${emo('🐦', 105, 124, 34)}${zz(128, 100)}${tImg('wave', 250, 110, 70)}`;
  else if (k === 'cow') x = `${sStars(16, i)}${moonSvg(330, 60, 32)}${hill}${emo('🐄', 170, 250, 70)}${zz(205, 195)}${tImg('wave', 40, 70, 70)}`;
  else if (k === 'frog') x = `${sStars(18, i)}${moonSvg(330, 60, 32)}${hill}<ellipse cx="200" cy="262" rx="110" ry="26" fill="#3B5BDB" opacity=".85"/><ellipse cx="200" cy="262" rx="40" ry="9" fill="#FFF3BF" opacity=".25"/>${emo('🐸', 160, 262, 44)}${zz(185, 225)}${tImg('wave', 40, 70, 70)}`;
  else if (k === 'window') x = `${sStars(18, i)}${moonSvg(330, 60, 32)}${hill}<path d="M120 170 L200 115 L280 170 Z" fill="#B5543A"/><rect x="135" y="168" width="130" height="92" fill="#E9C9A0"/><rect x="165" y="185" width="72" height="56" rx="6" fill="#FFE8A3" stroke="#7A4E1D" stroke-width="5"/><path d="M201 185v56M165 213h72" stroke="#7A4E1D" stroke-width="3"/>${emo('🛌', 201, 233, 34)}${tImg('wave', 40, 80, 70)}`;
  else if (k === 'blanket') x = `${sStars(22, i)}${moonSvg(300, 70, 40)}${hill}<path d="M0 200 Q50 180 100 200 T200 200 T300 200 T400 200 V300 H0 Z" fill="#DDE3F7" opacity=".55"/><path d="M0 200 Q50 180 100 200 T200 200 T300 200 T400 200" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>${[60, 150, 240, 330].map((p) => `<text x="${p}" y="235" font-size="14" fill="#fff">✨</text>`).join('')}`;
  else if (k === 'sleep') x = `${sStars(24, i)}${moonSvg(320, 70, 40, false)}${hill}${tImg('sleep', 110, 70, 150)}${zz(250, 90)}`;
  else x = `${sStars(40, i)}${moonSvg(200, 110, 56, false)}${hill}${tImg('sleep', 20, 200, 70)}`;
  return `<svg class="kstoryscene" viewBox="0 0 400 300"><defs><linearGradient id="sg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#sg${i})"/>${x}</svg>`;
};
const nameFill = (s, li, S = STORY) => s.replaceAll('{n}', (A.profile() || {}).name || (S.friend || STORY.friend)[li]);
const sentences = (s) => s.split(/(?<=[।.!?…])\s+(?=[^\s])/u);
const storyPlay = (S, auto = false, listenMode = false) => { st = { S, p: 0, auto, listen: listenMode, read: 0, starred: false }; drawPage(); };
const bedStory = () => storyPlay(Object.assign({ art: 'bed' }, STORY));
const drawPage = () => {
  const { p, S } = st; const [k, t] = S.pages[p]; const shown = sentences(nameFill(u(t), LI(), S));
  box().innerHTML = `<p class="hstep kstoryt">${esc(nameFill(u(S.title), LI(), S))}</p><button class="kscene${st.listen ? ' dim' : ''}" data-k="reread">${ART[S.art || 'bed'](k, p)}</button>
    <p class="kstorytext" id="kstx">${shown.map((s, i) => `<span class="sent" data-s="${i}">${esc(s)}</span>`).join(' ')}</p>
    <div class="tsongnav"><button class="btn ghost" data-k="pprev"${p ? '' : ' disabled'}>◀</button>${st.auto ? '' : `<button class="btn" data-k="pauto">${esc(u(STORY_UI.auto))}</button>`}<button class="btn ghost" data-k="pnext"${p < S.pages.length - 1 ? '' : ' disabled'}>▶</button></div>
    <p class="hstep">${S.pages.map((_, i) => (i === p ? '●' : '○')).join(' ')}</p>`;
  readPage();
};
const readPage = () => {
  const S = st.S; const id = ++st.read; const [, t] = S.pages[st.p]; const vs = sentences(nameFill(uv(t), VI(), S)); const spans = [...document.querySelectorAll('#kstx .sent')];
  const lightUp = (i) => spans.forEach((s, j) => s.classList.toggle('on', spans.length === vs.length ? j === i : true));
  const go = (i) => {
    if (st.read !== id) return;
    if (i >= vs.length) { spans.forEach((s) => s.classList.remove('on')); if (st.p === S.pages.length - 1) later(storyEnd, 1200); else if (st.auto) later(() => { if (st.read === id) { st.p++; drawPage(); } }, 1500); return; }
    lightUp(i); A.say(vs[i], { lang: vlang(), onend: () => later(() => go(i + 1), 250) });
  };
  later(() => go(0), 500);
};
const storyEnd = () => {
  if (st.S.fest) { festWords(); return; }
  const S = st.S; const bed = (S.art || 'bed') === 'bed';
  if (!st.starred) { st.starred = true; const P = A.store.get('nt-khel', {}); P[game] = (P[game] || 0) + 1; A.store.set('nt-khel', P); A.addStar(1); }
  const b = document.getElementById('kdone'); const msg = bed ? STORY_UI.end : LISTEN.end;
  b.innerHTML = `<div class="donebox${bed ? ' knightbox' : ''}"><img class="doneTaara" src="img/taara/taara-${bed ? 'sleep' : 'jump'}.svg" alt="" style="animation:float 5s ease-in-out infinite"><h2>${esc(u(msg))}</h2>${S.ask ? `<p class="kfact">${esc(u(S.ask))}</p>` : ''}<p class="plus">+1 ⭐</p>
    <div class="wnav">${bed ? `<button class="btn" data-k="golori">${esc(u(STORY_UI.lori))}</button>` : `<button class="btn ghost" data-k="up">${esc(u(UI.more))}</button>`}<button class="btn${bed ? ' ghost' : ''}" data-k="storyagain">${esc(u(STORY_UI.again))}</button></div></div>`;
  b.hidden = false; sayQ(uv(msg));
};
// lullaby: our tune plays; each line lights up as it is sung (12 beats a line)
const loriSong = () => {
  st = { playing: false, starred: false };
  box().innerHTML = `<div class="knight lorib"><div class="ksky">${starsHtml(24)}<span class="kmoon">🌙</span></div><img class="ksleepT" src="img/taara/taara-sleepy.svg" alt=""><p class="kntext">${esc(u(LORI_WORDS.title))}</p>
    <div class="klori">${LORI_WORDS.lines.map((l, i) => `<p class="lline${i % 4 === 3 ? ' gap' : ''}" data-l="${i}">${esc(u(l))}</p>`).join('')}</div>
    <p class="ksmall">${esc(u(LORI_WORDS.sing))}</p>
    <div class="wnav"><button class="btn" data-k="loriplay" id="klp">${esc(u(LORI_WORDS.play))}</button><button class="btn ghost" data-k="loriread">${esc(u(LORI_WORDS.read))}</button></div></div>`;
};
const loriLine = (i) => document.querySelectorAll('.lline').forEach((x) => x.classList.toggle('on', +x.dataset.l === i));
const loriStop = () => { ivals.forEach((x) => { clearInterval(x); clearTimeout(x); }); ivals = []; st.playing = false; loriLine(-1); const b = document.getElementById('klp'); if (b) b.textContent = u(LORI_WORDS.play); };
const loriPlay = () => {
  if (st.playing) { loriStop(); return; }
  try { speechSynthesis.cancel(); } catch (e) { /* none */ }
  audio(); st.playing = true; document.getElementById('klp').textContent = u(LORI_WORDS.pause);
  const BEAT = 560; let beat = 0, n = 0; const TOTAL = 96 * 2; // the whole song, twice
  const stepNote = () => {
    if (beat >= TOTAL) { loriStop(); if (!st.starred) { st.starred = true; A.addStar(1); A.toast('+1 ⭐'); } return; }
    const [nn, b] = LORI[n % LORI.length]; n++; loriLine(Math.floor(beat / 12) % 8);
    if (nn !== '-') { note(FREQ[nn], b * BEAT / 1000 + 0.4, 'sine', 0.1); note(FREQ[nn] / 2, b * BEAT / 1000 + 0.6, 'sine', 0.04); }
    beat += b; const id = setTimeout(stepNote, b * BEAT); ivals.push(id);
  };
  stepNote();
};
const loriRead = () => { loriStop(); const L = LORI_WORDS.lines; const id = (st.rd = (st.rd || 0) + 1); const go = (i) => { if (st.rd !== id || i >= L.length) { loriLine(-1); return; } loriLine(i); A.say(uv(L[i]), { lang: vlang(), onend: () => later(() => go(i + 1), 300) }); }; go(0); };

// ================= day stories (Meethu, magic seed): our own pictures, same player as the bedtime story
const DAYSKY = ['#8FD3FE', '#E7F5FF'];
const ground = '<path d="M0 235 Q100 215 200 232 T400 228 V300 H0 Z" fill="#69DB7C"/><path d="M0 262 Q140 248 260 266 T400 262 V300 H0 Z" fill="#51CF66"/>';
const sunSvg = '<circle cx="345" cy="55" r="30" fill="#FFD43B"/><circle cx="345" cy="55" r="40" fill="#FFD43B" opacity=".25"/>';
const cloud = (x, y, s = 1, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="0" r="16"/><circle cx="18" cy="-8" r="20"/><circle cx="40" cy="0" r="16"/><rect x="0" y="0" width="40" height="16"/></g>`;
const mango = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="20" width="20" height="95" rx="6" fill="#8B5E34"/><circle cx="0" cy="0" r="62" fill="#2F9E44"/><circle cx="-38" cy="20" r="36" fill="#37B24D"/><circle cx="40" cy="18" r="38" fill="#37B24D"/>${[[-30, -10], [20, -25], [35, 30], [-10, 30]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="6" ry="8" fill="#FCC419"/>`).join('')}</g>`;
const nest = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="12" fill="#A9845A"/><path d="M-30 -2 q30 22 60 0" stroke="#7A5A36" stroke-width="5" fill="none"/><path d="M-24 4 l48 -6 M-26 -4 l50 8" stroke="#C9A27A" stroke-width="2"/></g>`;
const notes = (x, y) => `<text x="${x}" y="${y}" font-size="20" fill="#E8590C" class="zz">♪</text><text x="${x + 22}" y="${y - 18}" font-size="16" fill="#9775FA" class="zz" style="animation-delay:.8s">♫</text>`;
const meethuScene = (k, i) => {
  let bg = DAYSKY, x = '';
  if (k === 'tree') x = `${sunSvg}${cloud(40, 50)}${ground}${mango(150, 120)}${nest(150, 95)}${emo('🦜', 150, 92, 34)}${notes(180, 70)}`;
  else if (k === 'rain') { bg = ['#6C7A89', '#B0BEC5']; x = `${cloud(20, 40, 1.4, '#ECEFF1')}${cloud(200, 30, 1.6, '#ECEFF1')}${Array.from({ length: 26 }, (_, j) => `<line x1="${(j * 41) % 400}" y1="${70 + (j * 23) % 120}" x2="${(j * 41) % 400 - 8}" y2="${88 + (j * 23) % 120}" stroke="#E7F5FF" stroke-width="2.5" stroke-linecap="round"/>`).join('')}${ground}${mango(150, 125)}<g transform="rotate(-25 300 110)">${nest(300, 110, 0.8)}</g><text x="330" y="150" font-size="22" fill="#fff">💨</text>${emo('🦜', 110, 122, 30)}`; }
  else if (k === 'wet') { bg = ['#90A4AE', '#CFD8DC']; x = `${cloud(60, 40, 1.2, '#ECEFF1')}${ground}${mango(260, 125)}${emo('🦜', 140, 215, 60)}<text x="170" y="160" font-size="18">💧</text><text x="112" y="150" font-size="14">💧</text><text x="190" y="195" font-size="20">😢</text>`; }
  else if (k === 'squirrel') x = `${sunSvg}${cloud(30, 45)}${ground}${mango(270, 125)}${emo('🦜', 120, 210, 46)}${emo('🐿️', 200, 240, 54)}<path d="M225 238 l40 -12 M228 245 l38 -4" stroke="#A9845A" stroke-width="4" stroke-linecap="round"/>`;
  else if (k === 'helpers') x = `${sunSvg}${ground}${mango(300, 120, 0.9)}${emo('🐘', 110, 250, 90)}${emo('🐦', 200, 150, 34)}<text x="225" y="165" font-size="20">🍃</text>${emo('🦜', 300, 92, 28)}`;
  else if (k === 'build') x = `${sunSvg}${cloud(40, 40)}${ground}${mango(200, 120)}${nest(200, 92, 1.2)}${emo('🦜', 200, 88, 30)}${emo('🐿️', 110, 250, 40)}${emo('🐘', 310, 255, 64)}${emo('🐦', 250, 70, 24)}<text x="170" y="60" font-size="18">✨</text>`;
  else if (k === 'sing') x = `${sunSvg}${cloud(40, 40)}${ground}${mango(200, 120)}${nest(200, 92, 1.2)}${emo('🦜', 200, 88, 34)}${notes(225, 60)}${emo('🐿️', 100, 255, 40)}${emo('🐘', 315, 258, 60)}${emo('🐦', 60, 140, 26)}`;
  else x = `${sunSvg}${ground}<path d="M200 205 C150 160 95 150 95 110 C95 80 130 68 155 80 C175 88 190 100 200 115 C210 100 225 88 245 80 C270 68 305 80 305 110 C305 150 250 160 200 205 Z" fill="#FF8787" opacity=".9"/>${emo('🦜', 200, 160, 44)}${emo('🐿️', 90, 262, 34)}${emo('🐘', 320, 262, 50)}${emo('🐦', 200, 60, 22)}`;
  return `<svg class="kstoryscene" viewBox="0 0 400 300"><defs><linearGradient id="dg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="400" height="300" fill="url(#dg${i})"/>${x}</svg>`;
};
const kidE = () => ((A.profile() || {}).av || '🧒');
const fruitTree = (x, y, s, fruits) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="10" width="24" height="110" rx="8" fill="#8B5E34"/><circle cx="0" cy="-20" r="70" fill="#2F9E44"/><circle cx="-50" cy="10" r="42" fill="#37B24D"/><circle cx="50" cy="8" r="44" fill="#37B24D"/>${fruits ? [['#F03E3E', -40, -30], ['#FCC419', 10, -55], ['#339AF0', 40, -15], ['#40C057', -10, 0], ['#9C36B5', -60, 15], ['#FD7E14', 60, 25], ['#F783AC', 20, 30]].map(([c, a, b]) => `<circle cx="${a}" cy="${b}" r="11" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('') : ''}</g>`;
const beejScene = (k, i) => {
  let bg = DAYSKY, x = '';
  const soil = '<ellipse cx="200" cy="250" rx="70" ry="16" fill="#8B5E34"/>';
  if (k === 'seed') x = `${sunSvg}${cloud(40, 50)}${ground}${emo('🌷', 60, 250, 30)}${emo('🌼', 330, 255, 30)}<circle cx="200" cy="240" r="9" fill="#C68A3F"/><circle cx="200" cy="240" r="24" fill="#FFE066" opacity=".45" class="tw"/><text x="215" y="222" font-size="18" class="tw">✨</text>${emo(kidE(), 140, 250, 54)}`;
  else if (k === 'taara') x = `${sunSvg}${ground}${tImg('happy', 210, 120, 100)}${emo(kidE(), 120, 250, 56)}<circle cx="185" cy="245" r="9" fill="#C68A3F"/><text x="195" y="228" font-size="16" class="tw">✨</text>`;
  else if (k === 'plant') x = `${sunSvg}${cloud(240, 50)}${ground}${soil}${emo(kidE(), 110, 252, 56)}${emo('💧', 230, 215, 26)}${emo('💧', 245, 190, 18)}<text x="190" y="252" font-size="14">🌱</text>`;
  else if (k === 'night') { bg = ['#1F2055', '#3B2F6B']; x = `${sStars(20, 3)}${moonSvg(310, 70, 36)}<path d="M0 235 Q100 215 200 232 T400 228 V300 H0 Z" fill="#1E3A3A"/>${soil.replace('#8B5E34', '#4A3322')}<text x="190" y="246" font-size="16">🌱</text><circle cx="198" cy="240" r="22" fill="#FFE066" opacity=".25" class="tw"/>`; }
  else if (k === 'tree') x = `${sunSvg}${ground}${fruitTree(250, 140, 0.95, false)}<rect x="30" y="120" width="110" height="130" fill="#E9C9A0"/><rect x="55" y="150" width="62" height="56" fill="#FFF3BF" stroke="#7A4E1D" stroke-width="5"/>${emo(kidE(), 86, 196, 36)}<text x="140" y="120" font-size="22">😮</text>`;
  else if (k === 'fruits') x = `${sunSvg}${cloud(30, 40)}${ground}${fruitTree(200, 140, 1.1, true)}<text x="80" y="90" font-size="18" class="tw">✨</text><text x="310" y="110" font-size="18" class="tw">✨</text>`;
  else if (k === 'share') x = `${sunSvg}${ground}${fruitTree(320, 145, 0.7, true)}${emo(kidE(), 110, 250, 50)}${['🐻', '🐰', '🐱'].map((f, j) => emo(f, 170 + j * 50, 255, 40)).join('')}${[['#F03E3E', 160], ['#FCC419', 210], ['#339AF0', 260]].map(([c, xx]) => `<circle cx="${xx}" cy="212" r="8" fill="${c}"/>`).join('')}`;
  else x = `${sunSvg}${ground}${fruitTree(200, 140, 1.1, true)}<path d="M180 120 q20 16 40 0" stroke="#1E3A1E" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="182" cy="100" r="4" fill="#1E3A1E"/><circle cx="218" cy="100" r="4" fill="#1E3A1E"/>${emo('💛', 90, 90, 26)}${emo('💛', 320, 80, 22)}`;
  return `<svg class="kstoryscene" viewBox="0 0 400 300"><defs><linearGradient id="bg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="400" height="300" fill="url(#bg${i})"/>${x}</svg>`;
};
const ART = { bed: storyScene, meethu: meethuScene, beej: beejScene };
// ================= songs with our own tunes: each line lights up; its picture jumps; counting adds a star each line
const PH = [
  [['C4', 1], ['C4', 1], ['E4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['G4', 2]],
  [['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2]],
  [['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 1], ['E4', 1], ['D4', 2]],
  [['E4', 1], ['G4', 1], ['C5', 1], ['A4', 1], ['G4', 1], ['E4', 1], ['C4', 2]],
  [['C5', 1], ['C5', 1], ['A4', 1], ['G4', 1], ['E4', 1], ['G4', 1], ['C5', 2]],
  [['G4', 2], ['E4', 2], ['D4', 2], ['C4', 2]],
];
const F2 = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25 };
const STARPOS = [[60, 50], [150, 30], [250, 55], [330, 28], [100, 100], [200, 85], [300, 105], [50, 140], [170, 140], [280, 150]];
const songPlay = (S) => {
  st = { S, playing: false, starred: false, cur: -1 };
  box().innerHTML = `<div class="ksongtop${S.count ? ' night' : ''}" id="ksongtop">${S.count ? `<svg viewBox="0 0 400 180" class="kcountsky">${STARPOS.map(([x, y], i) => `<text x="${x}" y="${y}" font-size="34" class="cst" data-cs="${i}">⭐</text>`).join('')}</svg><b class="kcountn" id="kcn"></b>` : `<span class="kbig ksongpic" id="kspic">${S.lines[0][1]}</span>`}</div>
    <p class="hstep">${esc(u(S.title))}</p>
    <div class="wnav ksongbtn"><button class="btn" data-k="songplay" id="ksp">${esc(u(SONG_UI.play))}</button><button class="btn ghost" data-k="songread">${esc(u(SONG_UI.read))}</button></div>
    <div class="ksong">${S.lines.map((l, i) => `<p class="sline${(S.chorus || []).includes(i) ? ' chorus' : ''}" data-l="${i}"><span class="sact">${S.count ? '⭐' : l[1]}</span><span class="stx">${esc(u(l[0]))}</span></p>`).join('')}</div>
    <p class="ksmall2">${esc(u(SONG_UI.hint))}</p>`;
  later(() => sayQ(uv(S.title)), 300);
};
const songLine = (i) => {
  const S = st.S; st.cur = i;
  document.querySelectorAll('.ksong .sline').forEach((x) => x.classList.toggle('on', +x.dataset.l === i));
  const on = document.querySelector(`.ksong .sline[data-l="${i}"]`); if (on) on.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  if (i < 0) return;
  if (S.count) { document.querySelectorAll('.cst').forEach((x) => x.classList.toggle('in', +x.dataset.cs <= i)); const n = document.getElementById('kcn'); if (n) { n.textContent = A.lang() === 'bn' ? BN(i + 1) : i + 1; n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); } }
  else { const p = document.getElementById('kspic'); if (p) { p.textContent = S.lines[i][1]; p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); } }
};
const songStop = () => { ivals.forEach((x) => { clearInterval(x); clearTimeout(x); }); ivals = []; st.playing = false; const b = document.getElementById('ksp'); if (b) b.textContent = u(SONG_UI.play); };
const songStart = () => {
  if (st.playing) { songStop(); return; }
  try { speechSynthesis.cancel(); } catch (e) { /* none */ }
  audio(); st.playing = true; document.getElementById('ksp').textContent = u(SONG_UI.pause);
  const S = st.S; const B = S.beat; const ev = []; let t = 0;
  S.lines.forEach((l, i) => { ev.push([t, 'line', i]); PH[l[2]].forEach(([n, b]) => { ev.push([t, 'note', n, b]); if (S.drum) for (let k = 0; k < b; k++) ev.push([t + k * B, 'drum', k]); t += b * B; }); t += (l[3] || 0) * B; if (l[3] && S.drum) for (let k = 0; k < l[3]; k++) ev.push([t - (l[3] - k) * B, 'drum', k]); });
  ev.forEach((e) => { const id = setTimeout(() => {
    if (e[1] === 'line') songLine(e[2]);
    else if (e[1] === 'note') { note(F2[e[2]], e[3] * B / 1000 + 0.15, 'triangle', 0.16); note(F2[e[2]] / 2, e[3] * B / 1000 + 0.2, 'sine', 0.05); }
    else thump(150, 50, 0.18, 0.35);
  }, e[0]); ivals.push(id); });
  const id = setTimeout(() => { songStop(); songLine(-1); if (!st.starred) { st.starred = true; finish(SONG_UI.done); } }, t + 600); ivals.push(id);
};
const songRead = () => { songStop(); const L = st.S.lines; const id = (st.rd = (st.rd || 0) + 1); const go = (i) => { if (st.rd !== id || i >= L.length) { songLine(-1); return; } songLine(i); A.say(uv(L[i][0]), { lang: vlang(), onend: () => later(() => go(i + 1), 250) }); }; go(0); };
// ================= "Listen to a story": pick one, screen goes dim, the story reads itself
const listen = () => {
  const list = [['📖', STORY, 'bed'], ['🦜', STORIES.meethu], ['🌱', STORIES.beej]];
  st = {};
  box().innerHTML = `<p class="sub">${esc(u(LISTEN.h))}</p><div class="tiles">${list.map(([e, S], i) => `<button class="tile c${[1, 2, 3][i]}" data-listen="${i}"><span class="e">${e}</span><b>${esc(nameFill(u(S.title), LI(), S))}</b></button>`).join('')}</div>`;
  st.list = list; later(() => sayQ(uv(LISTEN.h)), 300);
};

// ================= festivals: read-along with our own pictures → 6 words → one small game → greeting
const NIGHT = ['#1F2055', '#3B2F6B'], DUSK = ['#FF9A76', '#FFD3A5'], HOME = ['#FFE8CC', '#FFD8A8'], SPRING = ['#A5D8FF', '#FFF0F6'];
const svgWrap = (bg, x, i, cls = 'kstoryscene') => `<svg class="${cls}" viewBox="0 0 400 300"><defs><linearGradient id="fg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="400" height="300" fill="url(#fg${i})"/>${x}</svg>`;
const floor = (c = '#E8B27A') => `<rect x="0" y="235" width="400" height="65" fill="${c}"/><rect x="0" y="235" width="400" height="5" fill="#000" opacity=".08"/>`;
const nightGround = '<path d="M0 240 Q100 222 200 238 T400 234 V300 H0 Z" fill="#2B2A5A"/>';
const glow = (x, y, r, c = '#FFE066', o = 0.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const crescent = (x, y, r, c = '#FFF3BF') => `<path d="M${x} ${y - r} A${r} ${r} 0 1 0 ${x} ${y + r} A${r * 0.78} ${r} 0 1 1 ${x} ${y - r} Z" fill="${c}"/>`;
const BALLC = ['#F03E3E', '#FCC419', '#339AF0', '#E64980', '#40C057', '#FD7E14', '#9775FA'];
const BALLS = [[-18, -48], [20, -40], [-36, 6], [32, 2], [-52, 56], [2, 40], [50, 58]];
const xTree = (x, y, s, balls = 7, star = true) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="74" width="24" height="30" fill="#8B5E34"/><path d="M0 -15 L-85 75 H85 Z" fill="#2B8A3E"/><path d="M0 -60 L-65 20 H65 Z" fill="#2F9E44"/><path d="M0 -100 L-45 -30 H45 Z" fill="#37B24D"/>${BALLS.slice(0, balls).map(([a, b], j) => `<circle cx="${a}" cy="${b}" r="9" fill="${BALLC[j]}" stroke="#fff" stroke-width="2"/>`).join('')}${star ? `${glow(0, -104, 22)}<text x="0" y="-92" font-size="34" text-anchor="middle">⭐</text>` : ''}</g>`;
const diya = (x, y, lit = true, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${lit ? `<circle cy="-18" r="20" fill="#FFD43B" opacity=".35"/><path d="M0 -34 Q9 -16 0 -5 Q-9 -16 0 -34Z" fill="#FF922B"/><path d="M0 -25 Q4 -15 0 -8 Q-4 -15 0 -25Z" fill="#FFF3BF"/>` : '<path d="M0 -8 v-6" stroke="#495057" stroke-width="3" stroke-linecap="round"/>'}<path d="M-26 -4 Q0 24 26 -4 Z" fill="#D9480F"/><path d="M-26 -4 Q0 6 26 -4" stroke="#FCC419" stroke-width="3" fill="none"/></g>`;
const house = (lights = true) => `<path d="M110 165 L200 105 L290 165 Z" fill="#B5543A"/><rect x="125" y="163" width="150" height="80" fill="#E9C9A0"/><rect x="185" y="190" width="30" height="53" rx="3" fill="#7A4E1D"/><rect x="140" y="180" width="30" height="26" fill="#FFE8A3"/><rect x="230" y="180" width="30" height="26" fill="#FFE8A3"/>${lights ? bulbs(118, 282, 165, 9, true) : ''}`;
const bulbs = (x1, x2, y, n, on = true, id = false) => `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + 16} ${x2} ${y}" stroke="#495057" stroke-width="2" fill="none"/>${Array.from({ length: n }, (_, j) => { const t = n === 1 ? 0.5 : j / (n - 1); const xx = x1 + (x2 - x1) * t; const yy = y + 16 * 4 * t * (1 - t) * 0.5 + 6; const c = BALLC[j % 7]; return id ? `<g class="fl" data-fl="${j}"><circle cx="${xx}" cy="${yy}" r="6" fill="#868E96"/><circle class="lit" cx="${xx}" cy="${yy}" r="6" fill="${c}"/><circle class="lit" cx="${xx}" cy="${yy}" r="12" fill="${c}" opacity=".3"/></g>` : `<circle cx="${xx}" cy="${yy}" r="5" fill="${on ? c : '#868E96'}"/>${on ? `<circle cx="${xx}" cy="${yy}" r="10" fill="${c}" opacity=".25" class="tw" style="animation-delay:${j * 0.2}s"/>` : ''}`; }).join('')}`;
const rangoli = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s} ${s * 0.45})">${[['#E64980', 44], ['#FCC419', 32], ['#339AF0', 20], ['#fff', 8]].map(([c, r]) => `<circle r="${r}" fill="${c}"/>`).join('')}${Array.from({ length: 8 }, (_, j) => `<ellipse rx="9" ry="16" fill="#F76707" transform="rotate(${j * 45}) translate(0 -54)"/>`).join('')}</g>`;
const puff = (x, y, r, c) => `<g fill="${c}"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x - r * 0.8}" cy="${y + r * 0.3}" r="${r * 0.6}"/><circle cx="${x + r * 0.8}" cy="${y + r * 0.2}" r="${r * 0.65}"/><circle cx="${x + r * 0.2}" cy="${y - r * 0.7}" r="${r * 0.55}"/></g>`;
const fire = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 L30 -6 M-30 -6 L30 0" stroke="#8B5E34" stroke-width="8" stroke-linecap="round"/><path d="M0 -70 Q30 -30 18 -6 H-18 Q-30 -30 0 -70Z" fill="#FF6B6B"/><path d="M0 -48 Q16 -22 9 -6 H-9 Q-16 -22 0 -48Z" fill="#FFD43B"/>${glow(0, -30, 46, '#FF922B', 0.22)}</g>`;
const mosque = (x, y, s = 1, c = '#F1F3F5') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><rect x="-70" y="-50" width="140" height="70"/><path d="M-40 -50 Q0 -120 40 -50 Z"/><rect x="-100" y="-110" width="16" height="130"/><rect x="84" y="-110" width="16" height="130"/><path d="M-100 -110 L-92 -130 L-84 -110 Z M84 -110 L92 -130 L100 -110 Z"/><path d="M-14 20 V-10 Q0 -26 14 -10 V20 Z" fill="#7A4E1D" opacity=".6"/></g>`;
const lantern = (x, y) => `<line x1="${x}" y1="0" x2="${x}" y2="${y - 16}" stroke="#FCC419" stroke-width="2"/><rect x="${x - 10}" y="${y - 16}" width="20" height="28" rx="6" fill="#FFD43B"/><rect x="${x - 6}" y="${y - 10}" width="12" height="16" rx="3" fill="#FFF3BF"/>${glow(x, y - 2, 18, '#FFE066', 0.25)}`;
const wheat = (x, y, s = 1, c = '#F2B705') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-80" stroke="${c === '#F2B705' ? '#C98E00' : '#74B816'}" stroke-width="4"/>${[-70, -58, -46, -34].map((b) => `<ellipse cx="-6" cy="${b}" rx="5" ry="9" fill="${c}" transform="rotate(-25 -6 ${b})"/><ellipse cx="6" cy="${b}" rx="5" ry="9" fill="${c}" transform="rotate(25 6 ${b})"/>`).join('')}<ellipse cx="0" cy="-82" rx="4" ry="9" fill="${c}"/></g>`;
const field = (n = 14, c) => Array.from({ length: n }, (_, j) => wheat(15 + j * (370 / (n - 1)), 255 + (j % 3) * 8, 0.9 + (j % 2) * 0.15, c)).join('');
const POOK = [['#F76707', 92], ['#FAB005', 74], ['#FFFFFF', 56], ['#D6336C', 40], ['#FCC419', 24], ['#E8590C', 10]];
const pookalam = (x, y, s = 1, n = 6) => `<g transform="translate(${x} ${y}) scale(${s} ${s * 0.5})">${POOK.map(([c, r], j) => `<circle r="${r}" fill="${j < n ? c : '#FFF8E7'}" stroke="${j < n ? '#fff' : '#ADB5BD'}" stroke-width="2" ${j < n ? 'stroke-dasharray="4 5"' : ''}/>`).join('')}</g>`;
const pot = (x, y, s = 1, boil = false, flame = true) => `<g transform="translate(${x} ${y}) scale(${s})">${flame ? fire(0, 70, 0.7) : ''}<ellipse cx="0" cy="10" rx="58" ry="52" fill="#B5651D"/><path d="M-52 -8 Q0 8 52 -8" stroke="#FCC419" stroke-width="5" fill="none"/><path d="M-50 22 Q0 38 50 22" stroke="#2F9E44" stroke-width="5" fill="none"/><ellipse cx="0" cy="-38" rx="36" ry="10" fill="#8B4513"/><ellipse cx="0" cy="-40" rx="30" ry="7" fill="#FFF8E7"/>${boil ? '<path d="M-36 -40 Q-44 -10 -40 10 Q-34 -4 -30 -38 Z M30 -38 Q38 -6 44 14 Q48 -14 36 -40 Z" fill="#FFF8E7"/><circle cx="-10" cy="-52" r="12" fill="#FFF8E7"/><circle cx="10" cy="-56" r="14" fill="#FFF8E7"/><circle cx="0" cy="-66" r="10" fill="#FFF8E7"/>' : ''}</g>`;
const kolam = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s} ${s * 0.45})" fill="none" stroke="#fff" stroke-width="4">${Array.from({ length: 9 }, (_, j) => `<circle cx="${(j % 3 - 1) * 34}" cy="${(Math.floor(j / 3) - 1) * 34}" r="4" fill="#fff"/>`).join('')}<circle r="60"/><path d="M-50 0 Q0 -60 50 0 Q0 60 -50 0Z"/><path d="M0 -50 Q60 0 0 50 Q-60 0 0 -50Z"/></g>`;
const pandal = (x, y, s = 1, lit = true) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-150 120 V-10 Q0 -110 150 -10 V120 Z" fill="#C92A2A"/><path d="M-120 120 V0 Q0 -80 120 0 V120 Z" fill="#FFE8CC"/><path d="M-150 -10 Q0 -110 150 -10" stroke="#FCC419" stroke-width="8" fill="none"/>${Array.from({ length: 9 }, (_, j) => { const a = Math.PI * (j + 1) / 10; const xx = -150 * Math.cos(a); const yy = -10 - 100 * Math.sin(a) * 0.95; return `<circle cx="${xx}" cy="${yy}" r="6" fill="${lit ? BALLC[j % 7] : '#868E96'}"/>`; }).join('')}</g>`;
const leaf = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-150 0 Q-140 -50 0 -52 Q140 -50 150 0 Q140 40 0 42 Q-140 40 -150 0Z" fill="#2F9E44"/><path d="M-150 0 H150" stroke="#8CE99A" stroke-width="3"/></g>`;
const rakhi = (x, y, s = 1, beads = 6) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-160 0 Q0 18 160 0" stroke="#E03131" stroke-width="6" fill="none"/><path d="M-160 4 Q0 22 160 4" stroke="#FCC419" stroke-width="3" fill="none"/>${[-110, -80, -50, 50, 80, 110].slice(0, beads).map((bx, j) => `<circle cx="${bx}" cy="${9 - Math.abs(bx) / 40}" r="10" fill="${BALLC[j]}" stroke="#fff" stroke-width="2"/>`).join('')}${Array.from({ length: 8 }, (_, j) => `<ellipse rx="10" ry="20" fill="#F783AC" transform="rotate(${j * 45}) translate(0 -22)"/>`).join('')}<circle r="18" fill="#FCC419"/><circle r="8" fill="#E03131"/></g>`;
const plate = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="90" ry="26" fill="#ADB5BD"/><ellipse rx="78" ry="20" fill="#DEE2E6"/></g>`;
const boat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-170 0 Q-60 18 160 4 Q180 -30 190 -40 Q170 -8 150 -6 Q-60 2 -170 0Z" fill="#5C3A1E"/>${Array.from({ length: 12 }, (_, j) => `<circle cx="${-140 + j * 24}" cy="-8" r="6" fill="${j % 2 ? '#fff' : '#FFD8A8'}"/><path d="M${-140 + j * 24} -2 l-10 16" stroke="#8B5E34" stroke-width="3"/>`).join('')}</g>`;
const kids = (x, y, s = 40, list = ['🧒', '👧']) => list.map((e, j) => emo(e, x + j * s * 1.1, y, s)).join('');
const FEST_ART = {
  christmas: [
    () => [NIGHT, `${sStars(18, 1)}${glow(200, 62, 46, '#FFF3BF', 0.25)}<text x="200" y="78" font-size="46" text-anchor="middle">⭐</text>${nightGround}<path d="M120 245 V175 L200 130 L280 175 V245 Z" fill="#8B5E34"/><path d="M110 178 L200 122 L290 178" stroke="#5C3A1E" stroke-width="10" fill="none"/><rect x="170" y="190" width="60" height="55" fill="#FFE8A3" opacity=".8"/>${emo('🐑', 95, 262, 38)}${emo('🐄', 310, 262, 46)}`],
    () => [HOME, `${floor()}${bulbs(10, 390, 20, 12)}${xTree(200, 150, 1.05)}${emo('🎁', 120, 262, 40)}${emo('🎁', 285, 262, 34)}${tImg('happy', 300, 110, 80)}`],
    () => [NIGHT, `${sStars(22, 2)}${moonSvg(330, 60, 30)}${nightGround}${emo('🎅', 130, 230, 90)}${emo('🦌', 270, 235, 70)}${emo('🎁', 205, 262, 36)}${emo('🎁', 60, 268, 28)}`],
    () => [HOME, `${floor()}${bulbs(10, 390, 20, 12)}<rect x="110" y="200" width="180" height="12" fill="#8B5E34"/>${emo('🎂', 200, 196, 60)}${kids(95, 182, 46, ['🧒', '👧'])}${emo('👦', 305, 182, 46)}${notes(250, 90)}${notes(120, 80)}`],
    () => [SPRING, `${sunSvg}${ground}${xTree(320, 150, 0.6)}${emo('🤗', 120, 220, 60)}${emo('💛', 70, 110, 30)}${emo('💛', 180, 90, 24)}${tImg('wave', 180, 140, 90)}`],
  ],
  diwali: [
    () => [NIGHT, `${sStars(16, 3)}${nightGround}${house()}${[50, 100, 300, 350].map((x) => diya(x, 262)).join('')}`],
    () => [DUSK, `${glow(200, 120, 120, '#FFF3BF', 0.3)}<rect x="110" y="70" width="30" height="170" fill="#E9C9A0"/><rect x="260" y="70" width="30" height="170" fill="#E9C9A0"/><path d="M100 80 Q200 0 300 80" stroke="#E9C9A0" stroke-width="26" fill="none"/>${floor('#DDB07A')}${[[40, 270], [90, 260], [140, 252], [260, 252], [310, 260], [360, 270]].map(([x, y]) => diya(x, y, true, 0.8)).join('')}${emo('🙏', 50, 210, 34)}${emo('🙌', 350, 210, 34)}`],
    () => [SPRING, `${sunSvg}${floor('#E9C9A0')}<rect x="140" y="80" width="120" height="160" fill="#B5543A"/><rect x="160" y="100" width="80" height="140" fill="#7A4E1D"/>${bulbs(130, 270, 76, 7)}${rangoli(200, 268, 1)}${diya(110, 262, true, 0.8)}${diya(290, 262, true, 0.8)}${emo('🧹', 345, 230, 40)}`],
    () => [HOME, `${floor()}${bulbs(10, 390, 20, 12)}${emo('👵', 100, 200, 70)}${emo('🙏', 175, 205, 40)}${emo('🧒', 235, 210, 60)}${emo('🍬', 310, 220, 40)}${emo('👗', 340, 140, 40)}${emo('👕', 60, 110, 36)}`],
    () => [NIGHT, `${sStars(20, 4)}${nightGround}${[40, 110, 180, 250, 320].map((x) => diya(x + 20, 228, true, 0.8)).join('')}${emo('🐶', 120, 280, 44)}${emo('🐱', 280, 280, 44)}${emo('💛', 200, 120, 34)}`],
  ],
  holi: [
    () => [SPRING, `${sunSvg}${ground}${puff(80, 90, 20, '#F783AC')}${puff(200, 70, 24, '#FCC419')}${puff(300, 110, 20, '#69DB7C')}${emo('🌸', 60, 250, 34)}${emo('🌼', 340, 250, 34)}${emo('🌷', 200, 262, 30)}${tImg('happy', 150, 120, 100)}`],
    () => [NIGHT, `${sStars(20, 5)}${nightGround}${fire(200, 250, 1.6)}${emo('🧒', 70, 262, 44)}${emo('👧', 330, 262, 44)}`],
    () => [SPRING, `${ground}${puff(70, 80, 26, '#F03E3E')}${puff(330, 90, 26, '#FCC419')}${puff(200, 60, 22, '#40C057')}${puff(110, 170, 18, '#F783AC')}${puff(300, 180, 18, '#339AF0')}${tImg('laugh', 140, 110, 120)}${emo('🧒', 70, 262, 44)}${emo('👧', 330, 262, 44)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('💦', 120, 150, 60)}${emo('🎈', 300, 120, 50)}${emo('🎈', 340, 150, 40)}${plate(200, 255, 0.7)}${emo('🥟', 180, 252, 30)}${emo('🥟', 215, 252, 30)}${emo('🥛', 80, 262, 40)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('🐶', 110, 250, 64)}${emo('💛', 110, 170, 30)}${emo('😊', 280, 250, 64)}${puff(280, 110, 18, '#F783AC')}${puff(320, 90, 14, '#FCC419')}`],
  ],
  eid: [
    () => [DUSK, `${crescent(320, 60, 26)}${mosque(190, 230, 1, '#FFF8E7')}${lantern(40, 110)}${lantern(370, 90)}${floor('#E9C9A0')}`],
    () => [DUSK, `<circle cx="200" cy="215" r="60" fill="#FF922B" opacity=".6"/>${floor('#C4874D')}<rect x="60" y="230" width="280" height="14" fill="#7A4E1D"/>${emo('🍉', 110, 228, 34)}${emo('🍲', 170, 228, 34)}${emo('🥛', 230, 228, 30)}${emo('🍇', 290, 228, 30)}${emo('👨', 80, 190, 40)}${emo('👩', 320, 190, 40)}${emo('🧒', 200, 175, 36)}`],
    () => [NIGHT, `${sStars(24, 6)}${crescent(290, 70, 22)}${glow(290, 70, 36, '#FFF3BF', 0.2)}${cloud(40, 70, 1, '#5C5F9E')}${nightGround}${emo('🧒', 110, 262, 50)}${emo('👧', 170, 262, 50)}${emo('👆', 220, 200, 34)}`],
    () => [SPRING, `${sunSvg}${mosque(200, 200, 0.8)}${floor('#E9C9A0')}${emo('🤗', 120, 280, 54)}${emo('🤗', 280, 280, 54)}`],
    () => [HOME, `${floor()}${lantern(60, 90)}${lantern(340, 80)}${emo('🍜', 160, 220, 74)}${emo('💌', 260, 210, 50)}${tImg('happy', 240, 70, 80)}`],
  ],
  vaisakhi: [
    () => [SPRING, `${sunSvg}${cloud(40, 50)}<rect x="0" y="180" width="400" height="120" fill="#E9B949"/>${field(16)}`],
    () => [SPRING, `${sunSvg}<rect x="0" y="180" width="400" height="120" fill="#E9B949"/>${field(10)}${emo('👨‍🌾', 110, 210, 64)}${emo('🚜', 300, 220, 64)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('🥁', 200, 230, 70)}${emo('💃', 90, 240, 60)}${emo('🕺', 320, 240, 60)}${notes(230, 120)}${notes(130, 110)}`],
    () => [SPRING, `${sunSvg}<rect x="140" y="110" width="120" height="110" fill="#fff"/><path d="M165 110 Q200 50 235 110 Z" fill="#FCC419"/><rect x="185" y="160" width="30" height="60" fill="#7A4E1D" opacity=".5"/>${ground}${[70, 130, 270, 330].map((x) => emo('🍛', x, 268, 30)).join('')}${emo('🙏', 70, 225, 30)}${emo('🙏', 330, 225, 30)}`],
    () => [SPRING, `${sunSvg}${ground}${wheat(90, 250, 1.2)}${wheat(110, 252, 1.1)}${wheat(310, 250, 1.2)}${wheat(290, 252, 1.1)}${tImg('jump', 140, 100, 120)}<text x="130" y="90" font-size="20" class="tw">✨</text><text x="270" y="100" font-size="20" class="tw">✨</text>`],
  ],
  onam: [
    () => [SPRING, `${sunSvg}<rect x="0" y="200" width="400" height="100" fill="#4DABF7"/>${emo('🌴', 60, 200, 90)}${emo('🌴', 340, 205, 80)}${emo('🛶', 200, 240, 50)}${emo('🌼', 200, 120, 30)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('☂️', 200, 120, 60)}${emo('🤴', 200, 220, 90)}${emo('🙌', 70, 260, 40)}${emo('🙌', 330, 260, 40)}`],
    () => [SPRING, `${sunSvg}${floor('#E9C9A0')}${pookalam(200, 250, 1.4)}${tImg('happy', 30, 120, 80)}`],
    () => [HOME, `${floor()}${leaf(200, 220, 1)}${emo('🍚', 200, 228, 40)}${[[110, 220], [150, 200], [250, 200], [290, 222]].map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="13" fill="${['#FCC419', '#E8590C', '#F8F9FA', '#C92A2A'][j]}"/>`).join('')}${emo('🍌', 320, 196, 30)}`],
    () => [SPRING, `${sunSvg}<rect x="0" y="170" width="400" height="130" fill="#339AF0"/><path d="M0 200 Q50 190 100 200 T200 200 T300 200 T400 200" stroke="#fff" opacity=".5" stroke-width="3" fill="none"/>${boat(190, 220, 0.95)}${boat(210, 270, 0.75)}`],
  ],
  pongal: [
    () => [SPRING, `${sunSvg}<rect x="0" y="200" width="400" height="100" fill="#8CE99A"/>${field(12, '#94D82D')}${emo('🍚', 200, 150, 44)}`],
    () => [SPRING, `${sunSvg}${floor('#E9C9A0')}${pot(200, 170, 0.9)}${emo('🍚', 70, 240, 40)}${emo('🥛', 330, 240, 40)}${emo('🟫', 70, 170, 30)}`],
    () => [SPRING, `${sunSvg}${floor('#E9C9A0')}${pot(200, 170, 0.9, true)}${emo('🙌', 70, 210, 44)}${emo('🙌', 330, 210, 44)}${tImg('laugh', 290, 60, 70)}`],
    () => [['#FFE8CC', '#FFF9DB'], `<circle cx="200" cy="70" r="40" fill="#FFD43B"/><path d="M185 70 q15 12 30 0" stroke="#B35900" stroke-width="3" fill="none"/>${floor('#6C5240')}${kolam(200, 262, 1.2)}${emo('🙏', 80, 200, 40)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('🐄', 140, 250, 80)}<circle cx="122" cy="196" r="5" fill="#E03131"/><circle cx="158" cy="196" r="5" fill="#339AF0"/>${emo('🪁', 300, 100, 44)}${emo('🪁', 230, 70, 30)}${fire(320, 268, 0.5)}`],
  ],
  durga: [
    () => [NIGHT, `${sStars(14, 7)}${nightGround}${pandal(200, 140, 1)}${emo('🌸', 200, 220, 50)}`],
    () => [NIGHT, `${sStars(10, 8)}${glow(200, 160, 110, '#FFE066', 0.25)}${nightGround}${emo('🦁', 200, 230, 90)}${emo('🌺', 110, 160, 40)}${emo('🌺', 290, 160, 40)}<text x="200" y="110" font-size="30" class="tw" text-anchor="middle">✨</text>`],
    () => [NIGHT, `${sStars(14, 9)}${nightGround}${pandal(200, 140, 1)}${emo('🥁', 200, 250, 70)}${notes(250, 160)}`],
    () => [NIGHT, `${sStars(10, 10)}${nightGround}${pandal(200, 140, 1)}${emo('👗', 110, 250, 44)}${emo('🧒', 160, 255, 44)}${emo('👧', 240, 255, 44)}${emo('🍬', 300, 250, 34)}`],
    () => [DUSK, `${floor('#C4874D')}${emo('🌸', 70, 120, 40)}${emo('🌸', 330, 110, 40)}${emo('🤗', 140, 220, 64)}${emo('🍬', 260, 220, 50)}${tImg('wave', 160, 40, 80)}`],
  ],
  rakhi: [
    () => [HOME, `${floor()}${emo('👫', 200, 220, 110)}${emo('💖', 300, 100, 40)}${emo('💖', 100, 90, 30)}`],
    () => [HOME, `${floor()}<rect x="0" y="130" width="400" height="60" rx="30" fill="#F1C27D"/>${rakhi(200, 155, 0.85)}${emo('✨', 80, 110, 20)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('👧', 140, 240, 80)}${emo('👦', 260, 240, 80)}${emo('🤝', 200, 160, 40)}${emo('💛', 200, 100, 30)}`],
    () => [HOME, `${floor()}${plate(200, 230, 1)}${emo('🍬', 170, 228, 34)}${emo('🪔', 230, 226, 30)}${emo('🎁', 320, 200, 50)}${emo('🎁', 80, 205, 40)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('👭', 90, 250, 64)}${emo('👬', 200, 250, 64)}${emo('👫', 310, 250, 64)}${rakhi(200, 120, 0.5)}`],
  ],
  ganesh: [
    () => [HOME, `${floor()}${bulbs(10, 390, 20, 12)}${glow(200, 160, 90, '#FFE066', 0.35)}${emo('🐘', 200, 210, 110)}${emo('👑', 200, 105, 36)}${diya(90, 255)}${diya(310, 255)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('🐘', 160, 230, 110)}${emo('👑', 160, 125, 30)}${emo('🐭', 290, 258, 50)}`],
    () => [NIGHT, `${sStars(12, 11)}${nightGround}${pandal(200, 140, 1)}${emo('🐘', 200, 220, 80)}${emo('🌺', 130, 230, 34)}${emo('🌼', 270, 230, 34)}`],
    () => [HOME, `${floor()}${plate(200, 230, 1.1)}${[150, 185, 220, 255].map((x) => emo('🥟', x, 228, 34)).join('')}${emo('🥟', 200, 205, 34)}${emo('🐘', 80, 150, 70)}${emo('😋', 330, 150, 40)}`],
    () => [SPRING, `${sunSvg}${ground}${emo('🐘', 200, 200, 90)}${emo('👑', 200, 110, 26)}${emo('🥁', 70, 255, 50)}${emo('🙌', 320, 250, 46)}${notes(260, 120)}`],
  ],
};
ART.fest = (k, i) => { const [bg, x] = FEST_ART[st.S.fest][+k](); return svgWrap(bg, x, `f${i}`); };
const festPlay = (fid) => { const F = FESTS[fid]; storyPlay({ art: 'fest', fest: fid, title: F.title, pages: F.pages.map((t, i) => [String(i), t]) }); };
const festWords = () => {
  const fid = st.S.fest; const F = FESTS[fid];
  st = { fid, F, heard: new Set(), say: () => sayQ(uv(FEST_UI.words)) };
  box().innerHTML = `<p class="hstep">${esc(u(F.title))} ${F.e}</p><p class="sub">${esc(u(FEST_UI.words))}</p>
    <div class="kfwords">${F.words.map(([e, w], i) => `<button class="kfw" data-fw="${i}"><span class="kbig">${e}</span><b>${esc(u(w))}</b></button>`).join('')}</div>
    <div class="wnav"><button class="btn" data-k="festact">${esc(u(FEST_UI.play))}</button></div>`;
  later(() => sayQ(uv(FEST_UI.words)), 300);
};
const festWord = (t, i) => { const w = st.F.words[i]; st.heard.add(i); t.classList.add('heard'); t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); A.say(uv(w[1]), { lang: vlang() }); };
// the small games: tap each thing once; it changes. Each festival only sets its picture and its targets.
const GSTEP = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];
const FT = (x, y, off, on, r = 26) => ({ x, y, off, on, r });
const FEST_GAME = {
  christmas: () => ({ bg: HOME, base: `${floor()}${xTree(200, 160, 1.2, 0, false)}${emo('🎁', 70, 270, 40)}${emo('🎁', 330, 270, 34)}`,
    t: [...BALLS.map(([a, b], j) => FT(200 + a * 1.2, 160 + b * 1.2, `<circle r="11" fill="#fff" opacity=".55" stroke="#fff" stroke-dasharray="3 3" stroke-width="2"/>`, `<circle r="11" fill="${BALLC[j]}" stroke="#fff" stroke-width="2.5"/><circle cx="-4" cy="-4" r="3" fill="#fff" opacity=".8"/>`, 22)),
      FT(200, 160 - 104 * 1.2, '<text y="12" font-size="34" text-anchor="middle" opacity=".35">⭐</text>', `${glow(0, 0, 28)}<text y="12" font-size="40" text-anchor="middle">⭐</text>`, 26)],
    fin: `${bulbs(80, 320, 60, 9)}<text x="60" y="120" font-size="24" class="tw">✨</text><text x="330" y="130" font-size="24" class="tw">✨</text>` }),
  diwali: () => ({ bg: NIGHT, base: `${sStars(16, 3)}${nightGround}${house(false)}`,
    t: [[40, 280], [95, 262], [150, 280], [250, 280], [305, 262], [360, 280], [200, 100]].map(([x, y]) => FT(x, y, diya(0, 0, false, 0.9), diya(0, 0, true, 0.9), 28)),
    fin: `${bulbs(118, 282, 165, 9)}${rangoli(200, 265, 0.5)}` }),
  holi: () => { const C = ['#F03E3E', '#FCC419', '#40C057', '#F783AC', '#339AF0', '#9775FA', '#FD7E14']; return { bg: SPRING, base: `${sunSvg}${ground}${tImg('happy', 150, 150, 100)}`,
    t: [[70, 80], [190, 60], [310, 80], [60, 180], [330, 180], [130, 250], [270, 250]].map(([x, y], j) => FT(x, y, puff(0, 0, 18, '#fff'), puff(0, 0, 24, C[j]), 34)),
    fin: `${tImg('laugh', 150, 150, 100)}<path d="M40 150 A160 120 0 0 1 360 150" stroke="#F03E3E" stroke-width="8" fill="none" opacity=".6"/><path d="M52 150 A148 110 0 0 1 348 150" stroke="#FCC419" stroke-width="8" fill="none" opacity=".6"/><path d="M64 150 A136 100 0 0 1 336 150" stroke="#40C057" stroke-width="8" fill="none" opacity=".6"/>` }; },
  eid: () => { const pos = [[70, 70], [190, 50], [310, 70], [110, 150], [270, 150]]; const m = Math.floor(Math.random() * pos.length); return { bg: NIGHT, stop: m,
    base: `${sStars(26, 12)}${crescent(pos[m][0] + 18, pos[m][1] + 4, 22)}${nightGround}${mosque(200, 262, 0.55, '#3B3F7A')}`,
    t: pos.map(([x, y]) => FT(x, y, cloud(-20, 0, 1.3, '#868E96'), '', 40)),
    fin: `${glow(pos[m][0] + 18, pos[m][1] + 4, 44, '#FFF3BF', 0.3)}${lantern(40, 120)}${lantern(360, 120)}` }; },
  vaisakhi: () => ({ bg: SPRING, base: `${sunSvg}<rect x="0" y="200" width="400" height="100" fill="#C4874D"/>`,
    t: [40, 95, 150, 205, 260, 315, 365].map((x, j) => FT(x, 250 - (j % 2) * 12, wheat(0, 30, 1.2), `<path d="M0 30 v-12" stroke="#C98E00" stroke-width="4"/><text y="10" font-size="22" text-anchor="middle">✂️</text>`, 30)),
    fin: `${emo('🌾', 120, 140, 60)}${emo('🌾', 280, 140, 60)}${emo('👨‍🌾', 200, 150, 60)}${emo('🥁', 330, 80, 34)}` }),
  onam: () => ({ bg: SPRING, base: `${sunSvg}${floor('#E9C9A0')}${emo('🌴', 40, 200, 60)}${emo('🌴', 360, 200, 60)}`, rings: true,
    t: POOK.map(([c, r], j) => FT(200, 175, `<circle r="${r * 1.2}" fill="#FFF8E7" stroke="#ADB5BD" stroke-width="2" stroke-dasharray="5 5"/>`, `<circle r="${r * 1.2}" fill="${c}" stroke="#fff" stroke-width="3" stroke-dasharray="4 6"/>`, r * 1.2)),
    fin: `${emo('🌼', 60, 80, 34)}${emo('🌸', 340, 80, 34)}${emo('🤴', 340, 290, 40)}` }),
  pongal: () => ({ bg: SPRING, base: `${sunSvg}${floor('#E9C9A0')}${pot(200, 170, 0.95)}`,
    t: [FT(70, 130, emo('🍚', 0, 14, 50), emo('🍚', 115, 2, 20), 34), FT(330, 130, emo('🥛', 0, 14, 50), emo('🥛', -125, 2, 20), 34), FT(70, 250, emo('🟫', 0, 14, 40), emo('🟫', 125, -126, 16), 30)],
    fin: `${pot(200, 170, 0.95, true)}${emo('🙌', 60, 200, 44)}${emo('🙌', 340, 200, 44)}${tImg('laugh', 290, 40, 70)}` }),
  durga: () => ({ bg: NIGHT, rep: 9, base: `${sStars(14, 7)}${nightGround}<path d="M50 260 V150 Q200 40 350 150 V260 Z" fill="#C92A2A"/><path d="M80 260 V160 Q200 70 320 160 V260 Z" fill="#FFE8CC"/>${emo('🌸', 200, 210, 44)}${Array.from({ length: 9 }, (_, j) => { const a = Math.PI * (j + 1) / 10; const x = 200 - 150 * Math.cos(a); const y = 150 - 110 * Math.sin(a); return `<g class="fl" data-fl="${j}"><circle cx="${x}" cy="${y}" r="8" fill="#868E96"/><circle class="lit" cx="${x}" cy="${y}" r="8" fill="${BALLC[j % 7]}"/><circle class="lit" cx="${x}" cy="${y}" r="16" fill="${BALLC[j % 7]}" opacity=".35"/></g>`; }).join('')}`,
    t: [FT(200, 262, emo('🥁', 0, 20, 64), emo('🥁', 0, 20, 64), 40)], fin: `${glow(200, 180, 120, '#FFE066', 0.2)}${notes(260, 210)}${notes(110, 200)}` }),
  rakhi: () => ({ bg: HOME, base: `${floor()}<path d="M20 160 Q200 186 380 160" stroke="#E03131" stroke-width="6" fill="none"/><path d="M20 165 Q200 191 380 165" stroke="#FCC419" stroke-width="3" fill="none"/>`,
    t: [[60, 168], [105, 173], [150, 177], [250, 177], [295, 173], [340, 168]].map(([x, y], j) => FT(x, y, '<circle r="11" fill="#fff" stroke="#868E96" stroke-dasharray="3 3" stroke-width="2.5"/>', `<circle r="12" fill="${BALLC[j]}" stroke="#fff" stroke-width="2.5"/>`, 22)).concat([FT(200, 178, '<circle r="30" fill="#fff" stroke="#868E96" stroke-dasharray="4 4" stroke-width="2.5"/><text y="9" font-size="26" text-anchor="middle" opacity=".35">🌸</text>', `${Array.from({ length: 8 }, (_, j) => `<ellipse rx="11" ry="22" fill="#F783AC" transform="rotate(${j * 45}) translate(0 -24)"/>`).join('')}<circle r="20" fill="#FCC419"/><circle r="9" fill="#E03131"/>`, 34)]),
    fin: `${emo('💖', 200, 80, 40)}<text x="80" y="90" font-size="22" class="tw">✨</text><text x="310" y="100" font-size="22" class="tw">✨</text>` }),
  ganesh: () => { const n = [3, 4, 5, 7][DL()]; const pile = n + 2; return { bg: HOME, need: n, count: true, base: `${floor()}${emo('🐘', 330, 120, 80)}${plate(140, 250, 1)}<text x="140" y="290" font-size="22" text-anchor="middle" fill="#495057" id="kfcount"></text>`,
    t: Array.from({ length: pile }, (_, j) => FT(40 + (j % 5) * 50, 70 + Math.floor(j / 5) * 56, emo('🥟', 0, 14, 40), `<g transform="translate(${100 + (j % 4) * 26 - (40 + (j % 5) * 50)} ${244 - Math.floor(j / 4) * 14 - (70 + Math.floor(j / 5) * 56)})">${emo('🥟', 0, 10, 30)}</g>`, 26)),
    fin: `${emo('😋', 330, 200, 40)}${emo('🌺', 260, 60, 30)}${emo('🌼', 380, 60, 30)}` }; },
};
const festAct = () => {
  const { fid, F } = st; const G = FEST_GAME[fid]();
  const actText = u(F.act).replaceAll('{n}', A.lang() === 'bn' ? BN(G.need || 0) : G.need || 0); const actVoice = uv(F.act).replaceAll('{n}', G.need || 0);
  st = { fid, F, G, done: new Set(), n: 0, over: false, say: () => sayQ(actVoice) };
  box().innerHTML = `<p class="sub">${esc(actText)}</p><div class="kfgame">${svgWrap(G.bg, `${G.base}${G.t.map((t, i) => `<g class="cc ft" data-ft="${i}" transform="translate(${t.x} ${t.y})"><circle r="${t.r}" fill="transparent"/><g class="off">${t.off}</g><g class="on">${t.on}</g></g>`).join('')}<g class="fin">${G.fin}</g>`, 'act', 'kfsvg')}</div>`;
  later(() => sayQ(actVoice), 300);
};
const festTap = (el, i) => {
  const s = st; if (s.over) return; const G = s.G;
  if (G.rep) {
    s.n++; thump(160, 55, 0.22, 0.5); if (s.n % 2) later(() => thump(120, 45, 0.15, 0.3), 140);
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    const b = document.querySelector(`.fl[data-fl="${s.n - 1}"]`); if (b) b.classList.add('done');
    if (s.n >= G.rep) festWin(); return;
  }
  if (s.done.has(i)) return; s.done.add(i); el.classList.add('done');
  const k = s.done.size; note(GSTEP[(k - 1) % GSTEP.length], 0.35, 'triangle', 0.18);
  if (fid() === 'holi') noise(0.25, 'bandpass', 1800, 0.25);
  if (G.count) { const c = document.getElementById('kfcount'); if (c) c.textContent = A.lang() === 'bn' ? BN(k) : k; A.say(String(k), { lang: vlang() }); }
  if (G.stop != null ? i === G.stop : k >= (G.need || G.t.length)) festWin();
};
const fid = () => st.fid;
const festWin = () => {
  st.over = true; const F = st.F; const sv = document.querySelector('.kfsvg'); if (sv) sv.classList.add('all');
  [0, 1, 2, 3].forEach((j) => note(GSTEP[j * 2], 0.4, 'triangle', 0.16, j * 0.12));
  later(() => finish(F.greet), 1400);
};
// countdown: days left to each festival (dates checked online; Eid follows the moon)
const ymd = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const festNext = () => { const now = ymd(new Date()); return Object.entries(FESTS).map(([id, F]) => { const d = F.date.map((s) => new Date(`${s}T00:00:00`)).find((x) => x >= now); return d ? { id, F, d, left: Math.round((d - now) / 864e5) } : null; }).filter(Boolean).sort((a, b) => a.d - b.d); };
const leftText = (x, voice) => { const L = voice ? uv : u; const n = A.lang() === 'bn' && !voice ? BN(x.left) : x.left; const f = L(x.F.title); return L(x.left === 0 ? FEST_UI.today : x.left === 1 ? FEST_UI.one : FEST_UI.left).replaceAll('{f}', f).replaceAll('{d}', n); };
const ulti = () => {
  const list = festNext(); const loc = { hi: 'hi-IN', en: 'en-IN', hinglish: 'en-IN', bn: 'bn-IN' }[A.lang()];
  if (!list.length) { box().innerHTML = '<p class="sub">🌱</p>'; return; }
  const [top, ...rest] = list; st = { say: () => sayQ(leftText(top, true)) };
  const dt = (d) => d.toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
  box().innerHTML = `<button class="kfnext" data-fgo="${top.id}"><span class="kbig">${top.F.e}</span><b class="kfdays">${A.lang() === 'bn' ? BN(top.left) : top.left}</b><b>${esc(leftText(top))}</b><small>${esc(dt(top.d))}${top.F.moon ? ` · ${esc(u(FEST_UI.moon))}` : ''}</small><small>${esc(u(FEST_UI.open))}</small></button>
    <p class="hstep">${esc(u(FEST_UI.count))}</p><div class="kflist">${rest.map((x) => `<button class="kfrow" data-fgo="${x.id}"><span>${x.F.e}</span><b>${esc(u(x.F.title))}</b><small>${esc(dt(x.d))}${x.F.moon ? ' 🌙' : ''}</small><i>${esc(leftText(x))}</i></button>`).join('')}</div>`;
  later(() => sayQ(leftText(top, true)), 300);
};

// ================= Parivaar: family words, the call game, and family voices kept on this phone
const vdb = () => new Promise((res, rej) => { const r = indexedDB.open('nt-voice', 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const vtx = (mode, fn) => vdb().then((db) => new Promise((res) => { const tx = db.transaction('clips', mode); const q = fn(tx.objectStore('clips')); tx.oncomplete = () => res(q && q.result); tx.onerror = () => res(null); })).catch(() => null);
const vget = (k) => vtx('readonly', (s) => s.get(k));
const vput = (k, blob) => vtx('readwrite', (s) => s.put(blob, k));
const vdel = (k) => vtx('readwrite', (s) => s.delete(k));
const vkeys = () => vtx('readonly', (s) => s.getAllKeys()).then((k) => k || []);
// plays a family clip if there is one; resolves true when it played to the end, false if there is none
const voicePlay = (k) => vget(k).then((b) => new Promise((res) => {
  if (!b || !A.settings().sound) { res(false); return; }
  try { speechSynthesis.cancel(); } catch (e) { /* none */ }
  if (clip) clip.pause(); const url = URL.createObjectURL(b); clip = new Audio(url);
  clip.onended = () => { URL.revokeObjectURL(url); res(true); }; clip.onerror = () => res(false); clip.play().catch(() => res(false));
}));
let recNow = null;
const recStop = () => { if (recNow && recNow.state === 'recording') recNow.stop(); };
const awaaz = () => {
  st = { say: () => sayQ(uv(AWAAZ.kid)) };
  vkeys().then((have) => {
    if (!box()) return; const S = AWAAZ.slots.filter((s) => have.includes(s[1]));
    box().innerHTML = `<p class="sub">${esc(u(S.length ? AWAAZ.kid : AWAAZ.none))}</p>
      <div class="kvlist">${S.map(([e, k, l]) => `<button class="kvplay" data-vplay="${k}"><span class="kbig">${e}</span><b>${esc(u(l).replace(/\s*\(.*\)$/, ''))}</b></button>`).join('')}</div>
      <div class="wnav"><button class="btn ghost" data-k="vparent">${esc(u(AWAAZ.parent))}</button></div>`;
    if (!S.length) later(() => sayQ(uv(AWAAZ.none)), 300);
  });
};
const voiceAdmin = () => {
  st = { admin: true, say: () => {} };
  vkeys().then((have) => {
    if (!box()) return;
    box().innerHTML = `<p class="hstep">${esc(u(AWAAZ.h))} 🎙️</p><p class="kfact">${esc(u(AWAAZ.note))}</p>
      <div class="kvadmin">${AWAAZ.slots.map(([e, k, l]) => { const got = have.includes(k); return `<div class="kvrow${got ? ' got' : ''}"><span class="kvslot">${e}</span><b>${esc(u(l))}${got ? ' ✅' : ''}</b>
        <div class="kvbtns"><button class="btn" data-vrec="${k}" id="kvr-${k}">${esc(u(AWAAZ.rec))}</button>${got ? `<button class="btn ghost" data-vplay="${k}">▶</button><button class="btn ghost" data-vdel="${k}">${esc(u(AWAAZ.del))}</button>` : ''}</div></div>`; }).join('')}</div>
      <p class="ksmall2" id="kvmsg"></p><div class="wnav"><button class="btn ghost" data-k="vkid">${esc(u(AWAAZ.back))}</button></div>`;
  });
};
const voiceRec = (k) => {
  if (recNow && recNow.state === 'recording') { recStop(); return; }
  const msg = (t) => { const m = document.getElementById('kvmsg'); if (m) m.textContent = t; };
  if (!navigator.mediaDevices || !window.MediaRecorder) { msg(u(AWAAZ.nomic)); return; }
  try { speechSynthesis.cancel(); } catch (e) { /* none */ }
  navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
    const mr = new MediaRecorder(stream); const chunks = []; recNow = mr;
    const b = document.getElementById(`kvr-${k}`); if (b) { b.textContent = u(AWAAZ.stop); b.classList.add('reclive'); }
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); recNow = null; const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' }); (blob.size > 800 ? vput(k, blob) : Promise.resolve()).then(() => { if (st.admin) voiceAdmin(); }); };
    mr.start(); later(recStop, k === 'lori' ? 60000 : 15000);
  }).catch(() => msg(u(AWAAZ.nomic)));
};
// the call game: Nani (or Dadi, Nana, Dada) calls; Nani's line is spoken; the child taps one of two answers
const callGame = (video) => {
  st = { video, say: () => sayQ(uv(CALL.who)) };
  box().innerHTML = `<p class="sub">${esc(u(CALL.who))}</p><div class="tiles">${CALL.people.map((p, i) => `<button class="tile c${i + 1}" data-cw="${i}"><span class="e">${p.e}</span><b>${esc(u(p.n))}</b></button>`).join('')}</div>`;
  later(() => sayQ(uv(CALL.who)), 300);
};
const gName = (s, voice) => s.replaceAll('{g}', voice ? uv(st.who.n) : u(st.who.n));
const callRing = (i) => {
  const video = st.video; st = { video, who: CALL.people[i], line: -1, secs: 0, busy: false }; const W = st.who;
  st.say = () => sayQ(gName(uv(video ? CALL.video : CALL.ring), true));
  box().innerHTML = `<div class="kcall${video ? ' vid' : ''} ring"><p class="kcalltop">${video ? '📹' : '📞'} ${esc(gName(u(video ? CALL.video : CALL.ring)))}</p><div class="kcallav"><span>${W.e}</span></div><b class="kcallname">${esc(u(W.n))}</b>
    <button class="kcallpick" data-k="callpick">${esc(u(CALL.pick))}</button></div>`;
  const ring = () => { note(880, 0.25, 'sine', 0.12); note(660, 0.25, 'sine', 0.12, 0.3); };
  ring(); ivals.push(setInterval(ring, 1600));
  later(() => sayQ(gName(uv(video ? CALL.video : CALL.ring), true)), 400);
};
const callPick = () => {
  ivals.forEach((x) => { clearInterval(x); clearTimeout(x); }); ivals = []; A.pop();
  const W = st.who; const video = st.video; const me = (A.profile() || {}).av || '🧒';
  box().innerHTML = `<div class="kcall on${video ? ' vid' : ''}"><div class="kcallhead"><span class="kcallsm">${W.e}</span><b>${esc(u(W.n))}</b><i id="kctime">00:00</i></div>
    ${video ? `<div class="kvidbox"><span class="kvidbig">${W.e}</span><span class="kvidme">${me}</span></div>` : ''}
    <div class="kchat" id="kchat"></div><div class="kcans" id="kcans"></div></div>`;
  ivals.push(setInterval(() => { st.secs++; const t = document.getElementById('kctime'); if (t) t.textContent = `${String(Math.floor(st.secs / 60)).padStart(2, '0')}:${String(st.secs % 60).padStart(2, '0')}`; }, 1000));
  voicePlay('hello').then(() => callLine(0));
};
const bubble = (who, text) => { const c = document.getElementById('kchat'); if (!c) return; c.insertAdjacentHTML('beforeend', `<p class="kcb ${who}">${esc(text)}</p>`); c.scrollTop = c.scrollHeight; };
const callLine = (i) => {
  if (!document.getElementById('kchat')) return;
  st.line = i; const L = CALL.lines[i]; const A0 = L[1].f ? L[1][st.who.s] : L[1]; st.ans = [A0, L[2]];
  st.say = () => sayQ(gName(uv(L[0]), true));
  bubble('them', gName(u(L[0]))); const box2 = document.getElementById('kcans'); box2.innerHTML = '';
  sayQ(gName(uv(L[0]), true), () => later(() => { const b = document.getElementById('kcans'); if (b && st.line === i) b.innerHTML = `<p class="ksmall2">${esc(u(CALL.tap))}</p>${st.ans.map((a, j) => `<button class="kca" data-ca="${j}">${esc(gName(u(a)))}</button>`).join('')}`; }, 200));
  later(() => { const b = document.getElementById('kcans'); if (b && st.line === i && !b.innerHTML) b.innerHTML = `<p class="ksmall2">${esc(u(CALL.tap))}</p>${st.ans.map((a, j) => `<button class="kca" data-ca="${j}">${esc(gName(u(a)))}</button>`).join('')}`; }, 6000);
};
const callAnswer = (j) => {
  const i = st.line; if (st.busy) return; st.busy = true; const a = st.ans[j];
  document.getElementById('kcans').innerHTML = ''; bubble('me', gName(u(a)));
  const next = () => { st.busy = false; if (i + 1 < CALL.lines.length) later(() => callLine(i + 1), 500); else later(callEnd, 800); };
  if (i === 3 && j === 0) { [523.25, 659.25, 783.99, 659.25, 523.25].forEach((f, k) => note(f, 0.3, 'triangle', 0.16, k * 0.3)); later(next, 1800); return; }
  A.say(gName(uv(a), true).replace(/[👋🎶]/gu, ''), { lang: vlang(), onend: next });
};
const callEnd = () => { ivals.forEach((x) => { clearInterval(x); clearTimeout(x); }); ivals = []; note(440, 0.2, 'sine', 0.1); note(330, 0.3, 'sine', 0.1, 0.22); finish(CALL.end); };

// ---------------- screen
const GAMES = {
  gayab: () => rounds(gayab), jigsaw, maze, teer: coding, loop: coding, raasta: coding, galti: coding,
  ghadi, sikke, naap, hindi: likho, abc: likho, bangla: likho, ginti: likho, certificate, bansuri, band,
  asan: () => cardsGame(YOGA.asan), chalo: () => cardsGame(YOGA.chalo), naacho: freeze, kehti: simon,
  bhavna, brush, haath: () => orderGame(MANN.haath), baantna: share, shukriya, raat: () => orderGame(MANN.sona), sadak,
  chumbak: () => sortGame(VIGYAN.chumbak), tairna: () => sortGame(VIGYAN.tairna), indradhanush: rainbow, titli: () => orderGame(VIGYAN.titli), dino: () => learn(VIGYAN.dino), antariksh: () => learn(VIGYAN.antariksh),
  jhande: () => learn(DUNIYA.jhande), hello, mausam, aasmaan: () => sortGame(DUNIYA.aasmaan), paudhe: () => orderGame(DUNIYA.paudhe), janwar, paani: () => sortGame(DUNIYA.paani),
  timer: sleepTimer, neend: taaraSleepy, kahani: bedStory, lori: loriSong,
  sone: bedStory, chitra: () => storyPlay(STORIES.meethu), naam: () => storyPlay(STORIES.beej), suno: listen,
  christmas: () => festPlay('christmas'), diwali: () => festPlay('diwali'), holi: () => festPlay('holi'), eid: () => festPlay('eid'), vaisakhi: () => festPlay('vaisakhi'),
  onam: () => festPlay('onam'), pongal: () => festPlay('pongal'), durga: () => festPlay('durga'), rakhi: () => festPlay('rakhi'), ganesh: () => festPlay('ganesh'), ulti,
  naani: () => learn(PARIVAAR.naani), rishte: () => learn(PARIVAAR.rishte), namaste: () => learn(PARIVAAR.namaste), khana: () => learn(PARIVAAR.khana), ghar: () => learn(PARIVAAR.ghar),
  phone: () => callGame(false), video: () => callGame(true), awaaz,
  kavita: () => songPlay(SONGS.kavita), baalgeet: () => songPlay(SONGS.baalgeet), gintigeet: () => songPlay(SONGS.gintigeet),
};
export const GAME_IDS = Object.keys(GAMES);
const bar = (title) => `<div class="bar"><button class="round" data-k="up" aria-label="${esc(u(UI.back))}">⬅️</button><h1>${esc(title)}</h1><button class="round" data-k="say" aria-label="${esc(u(UI.listen))}">🔊</button></div>`;
const finish = (title, note) => {
  const tl = Array.isArray(title) ? title : null; if (tl) title = u(tl);
  const P = A.store.get('nt-khel', {}); P[game] = (P[game] || 0) + 1; A.store.set('nt-khel', P);
  A.addStar(1);
  const b = document.getElementById('kdone');
  b.innerHTML = `<div class="donebox"><div class="burst">${['⭐', '✨', '🌟', '💛', '⭐', '✨', '🎉', '🌟'].map((e, i) => `<i style="--a:${i * 45}deg">${e}</i>`).join('')}</div>
    <img class="doneTaara" src="img/taara/taara-jump.svg" alt=""><h2>${esc(title || u(UI.done))}</h2>${note ? `<p class="kfact">${esc(u(note))}</p>` : ''}<p class="plus">+1 ⭐</p>
    <div class="wnav"><button class="btn" data-k="again">${esc(u(UI.again))}</button><button class="btn ghost" data-k="up">${esc(u(UI.more))}</button></div></div>`;
  b.hidden = false; A.chime(); sayQ(note ? uv(note) : tl ? uv(tl) : title || uv(UI.done), () => { if (!document.getElementById('kdone').hidden) voicePlay('shabash'); });
};
const start = () => { document.getElementById('kdone').hidden = true; taps = 0; starGiven = false; GAMES[game](); };
export const unmount = () => { recStop(); timers.forEach(clearTimeout); timers = []; ivals.forEach((x) => { clearInterval(x); clearTimeout(x); }); ivals = []; document.documentElement.classList.remove('nt-night'); fluteKill(); if (clip) { clip.pause(); clip = null; } if (A) A.stopSay(); };
export const mount = (api, el, sec, g, title) => {
  A = api; unmount(); root = el; section = sec; game = g;
  if (!GAMES[g]) { location.replace(`#${sec}`); return; }
  el.innerHTML = `${bar(title)}<div id="kbox"><p class="sub" style="margin-top:60px">⏳</p></div><div class="done" id="kdone" hidden></div>`;
  A.loadSeekho().then((d) => { D = d; if (root === el && el.isConnected) start(); }).catch(() => { el.querySelector('#kbox').innerHTML = '<p class="sub" style="margin-top:60px">📶</p>'; });
  el.onclick = (ev) => {
    const t = ev.target.closest('button, .cc'); if (!t) return;
    const d = t.dataset;
    if (d.cell != null) { pathTap(+d.cell); return; }
    if (d.pc != null) { tapPiece(+d.pc); return; }
    if (d.cb) { codeBtn(d.cb); return; }
    if (d.b != null) { fixBlock(+d.b); return; }
    if (d.ani != null) { bandToggle(+d.ani, t); return; }
    if (d.hole != null) return;
    if (d.st != null) { tapStep(t, +d.st); return; }
    if (d.tuck != null) { tuck(t, +d.tuck); return; }
    if (d.sleep != null) { A.pop(); sleepRun(+d.sleep); return; }
    if (d.rb != null) { tapRain(t, +d.rb); return; }
    if (d.fr != null) { giveTo(t, +d.fr); return; }
    if (d.hi != null) { tapHello(t, +d.hi); return; }
    if (d.ft != null) { festTap(t, +d.ft); return; }
    if (d.cw != null) { A.pop(); callRing(+d.cw); return; }
    if (d.ca != null) { callAnswer(+d.ca); return; }
    if (d.vplay) { voicePlay(d.vplay); return; }
    if (d.vrec) { voiceRec(d.vrec); return; }
    if (d.vdel) { vdel(d.vdel).then(voiceAdmin); return; }
    if (d.fw != null) { festWord(t, +d.fw); return; }
    if (d.fgo) { A.pop(); location.hash = `#tyohaar/${d.fgo}`; return; }
    A.pop();
    if (d.o != null) { answer(t, d.o); return; }
    if (d.k === 'up') { unmount(); A.up(section); return; }
    if (d.k === 'again') { start(); return; }
    if (d.k === 'wipe') { if (st.wipe) st.wipe(); return; }
    if (d.k === 'hearL') { if (st.cur) sayItem(st.cur.it); return; }
    if (d.k === 'skipL') { st.i = (st.i + 1) % st.list.length; traceOne(); return; }
    if (d.k === 'savecert') { (A.gate || ((f) => f()))(saveCert); return; }
    if (d.k === 'fdemo') { fluteDemo(); return; }
    if (d.k === 'sleepstop') { sleepEnd(); document.documentElement.classList.remove('nt-night'); unmount(); A.up(section); return; }
    if (d.listen != null) { const [, S, art] = st.list[+d.listen]; A.pop(); storyPlay(art ? Object.assign({ art }, S) : S, true, true); return; }
    if (d.k === 'festact') { festAct(); return; }
    if (d.k === 'callpick') { callPick(); return; }
    if (d.k === 'vparent') { A.pop(); (A.gate || ((f) => f()))(voiceAdmin); return; }
    if (d.k === 'vkid') { recStop(); awaaz(); return; }
    if (d.k === 'storyagain') { document.getElementById('kdone').hidden = true; storyPlay(st.S, st.auto, st.listen); return; }
    if (d.k === 'songplay') { songStart(); return; }
    if (d.k === 'songread') { songRead(); return; }
    if (d.k === 'reread') { readPage(); return; }
    if (d.k === 'pprev' && st.p > 0) { st.auto = false; st.p--; drawPage(); return; }
    if (d.k === 'pnext' && st.p < st.S.pages.length - 1) { st.p++; drawPage(); return; }
    if (d.k === 'pauto') { st.auto = true; drawPage(); return; }
    if (d.k === 'golori') { unmount(); location.replace('#sona/lori'); return; }
    if (d.k === 'loriplay') { loriPlay(); return; }
    if (d.k === 'loriread') { loriRead(); return; }
    if (d.k === 'cardnext') { st.cardId++; nextCard(); return; }
    if (d.k === 'dancego') { danceRun(); return; }
    if (d.k === 'simongo') { simonRound(); return; }
    if (d.k === 'sdid' || d.k === 'sdidnt') { simonAnswer(d.k === 'sdid'); return; }
    if (d.k === 'brushgo') { brushRun(); return; }
    if (d.k === 'lsay') { sayLearn(); return; }
    if (d.k === 'lprev') { st.i--; drawLearn(); return; }
    if (d.k === 'lnext') { st.i++; drawLearn(); return; }
    if (d.k === 'lquiz') { learnQuiz(); return; }
    if (d.k === 'hquiz') { helloQuiz(); return; }
    if (d.k === 'hagain') { if (st.R) st.R.speak(); return; }
    if (d.k === 'bandstop') { st.on.clear(); document.querySelectorAll('.kani').forEach((x) => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); if (st.iv) { clearInterval(st.iv); st.iv = null; } return; }
    if (d.k === 'say') {
      if (st.say) st.say();
      else if (st.S && st.S.pages) readPage();
      else if (st.S && st.S.lines) songRead();
      else if (game === 'lori') loriRead();
      else if (st.R) st.R.speak();
      else if (st.cur) sayItem(st.cur.it);
      else { const s = document.querySelector('#kbox .qhear, #kbox .sub'); if (s) sayQ(s.textContent.replace(/[👆🔴▶💛⭐🧱🔁]/gu, '')); }
    }
  };
};
