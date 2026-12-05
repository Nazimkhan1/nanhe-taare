// Nanhe Taare, part 3: Taara's House (free play, no scores) + Letter run. Loaded only when one of these opens.
// khelghar/rasoi (kitchen), sajao (decorate the room), bagicha (garden), kapde (dress up), dost (hide and seek) · khelo/daud (letter run)
// Same rules as khel.js: big touch targets, every prompt spoken, never red, one ⭐ after real play.

const L4 = (hi, en, hinglish, bn) => [hi, en, hinglish, bn];
let A, root, section = '', game = '', st = {}, timers = [], audio = null;
const LI = () => ['hi', 'en', 'hinglish', 'bn'].indexOf(A.lang());
const u = (a) => a[LI()];
const uv = (a) => a[A.lang() === 'en' ? 1 : A.lang() === 'bn' ? 3 : 0];
const vlang = () => (A.lang() === 'en' ? 'en' : A.lang() === 'bn' ? 'bn' : 'hi');
const esc = (s) => A.esc(s);
const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
const say = (a, then) => { if (audio) audio.pause(); A.say(Array.isArray(a) ? uv(a) : a, { lang: vlang(), onend: then }); };
const rnd = (n) => Math.floor(Math.random() * n);
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const age = () => ((A.profile() || {}).age || '4–5');
const small = () => age() === '2–3';
const box = () => document.getElementById('kbox');
const note = (f, d = 0.12, type, vol, at = 0) => { if (at) later(() => A.tone([[f, d]]), at * 1000); else A.tone([[f, d]]); };

const UI = {
  back: L4('पीछे', 'Back', 'Peechhe', 'পিছনে'),
  listen: L4('सुनो', 'Listen', 'Suno', 'শোনো'),
  star: L4('वाह! +1 ⭐', 'Yay! +1 ⭐', 'Waah! +1 ⭐', 'বাহ! +1 ⭐'),
  again: L4('🔁 फिर से खेलो', '🔁 Play again', '🔁 Phir se khelo', '🔁 আবার খেলো'),
  more: L4('🎮 और खेल', '🎮 More games', '🎮 Aur khel', '🎮 আরও খেলা'),
  // kitchen
  kPick: L4('आज तारा के लिए क्या बनाएँ?', 'What shall we make for Taara today?', 'Aaj Taara ke liye kya banayein?', 'আজ তারার জন্য কী বানাবো?'),
  kAdd: L4('चीज़ें छूकर डालो!', 'Touch the things to put them in!', 'Cheezein chhookar daalo!', 'জিনিসগুলো ছুঁয়ে দাও!'),
  kReady: L4('तैयार है! तारा को खिलाओ!', 'It’s ready! Give it to Taara!', 'Taiyaar hai! Taara ko khilao!', 'তৈরি! তারাকে খাওয়াও!'),
  kServe: L4('🍽️ तारा को खिलाओ', '🍽️ Give it to Taara', '🍽️ Taara ko khilao', '🍽️ তারাকে খাওয়াও'),
  kYum: L4('यम यम! बहुत स्वाद है! थैंक यू!', 'Yum yum! So tasty! Thank you!', 'Yum yum! Bahut swaad hai! Thank you!', 'ইয়াম ইয়াম! খুব মজা! থ্যাংক ইউ!'),
  kMore: L4('🍳 और बनाओ', '🍳 Make more', '🍳 Aur banao', '🍳 আরও বানাও'),
  // room
  rHint: L4('➕ छूकर कमरा सजाओ! नीचे से दीवार का रंग चुनो।', 'Touch ➕ to decorate! Pick a wall colour below.', '➕ chhookar kamra sajao! Neeche se deewar ka rang chuno.', '➕ ছুঁয়ে ঘর সাজাও! নিচে দেয়ালের রং বাছো।'),
  rNice: L4('कितना सुंदर कमरा है!', 'What a lovely room!', 'Kitna sundar kamra hai!', 'কী সুন্দর ঘর!'),
  rClear: L4('🧹 खाली करो', '🧹 Empty it', '🧹 Khaali karo', '🧹 খালি করো'),
  // garden
  gHint: L4('बीज लगाओ, पानी दो, धूप दिखाओ। फूल खिलेंगे!', 'Plant a seed, give water, add sunshine. Flowers will grow!', 'Beej lagao, paani do, dhoop dikhao. Phool khilenge!', 'বীজ লাগাও, জল দাও, রোদ দাও। ফুল ফুটবে!'),
  gHintSmall: L4('मिट्टी छुओ, फूल उगाओ!', 'Touch the soil and grow flowers!', 'Mitti chhuo, phool ugao!', 'মাটি ছুঁয়ে ফুল ফোটাও!'),
  gSeed: L4('बीज', 'Seed', 'Beej', 'বীজ'), gWater: L4('पानी', 'Water', 'Paani', 'জল'), gSun: L4('धूप', 'Sun', 'Dhoop', 'রোদ'),
  gNeedSeed: L4('पहले बीज लगाओ 🌱', 'First plant a seed 🌱', 'Pehle beej lagao 🌱', 'আগে বীজ লাগাও 🌱'),
  gNeedWater: L4('अब पानी दो 💧', 'Now give it water 💧', 'Ab paani do 💧', 'এবার জল দাও 💧'),
  gNeedSun: L4('अब धूप दिखाओ ☀️', 'Now add sunshine ☀️', 'Ab dhoop dikhao ☀️', 'এবার রোদ দাও ☀️'),
  gBloom: L4('फूल खिल गया!', 'A flower bloomed!', 'Phool khil gaya!', 'ফুল ফুটেছে!'),
  gAll: L4('पूरा बगीचा खिल गया! तितली भी आ गई!', 'The whole garden is in bloom! A butterfly came too!', 'Poora bagicha khil gaya! Titli bhi aa gayi!', 'পুরো বাগানে ফুল! প্রজাপতিও এসেছে!'),
  gNew: L4('🌱 नया बगीचा', '🌱 New garden', '🌱 Naya bagicha', '🌱 নতুন বাগান'),
  // dress up
  dHint: L4('ऊपर से चुनो, फिर रंग छुओ!', 'Pick at the top, then touch a colour!', 'Upar se chuno, phir rang chhuo!', 'ওপর থেকে বাছো, তারপর রং ছোঁও!'),
  dPhoto: L4('📸 फ़ोटो', '📸 Photo', '📸 Photo', '📸 ছবি'),
  dNice: L4('वाह! कितने सुंदर लग रहे हो!', 'Wow! You look lovely!', 'Waah! Kitne sundar lag rahe ho!', 'বাহ! কী সুন্দর লাগছে!'),
  dTabs: [L4('बाल', 'Hair', 'Baal', 'চুল'), L4('कमीज़', 'Top', 'Kameez', 'জামা'), L4('पैंट', 'Bottom', 'Pant', 'প্যান্ট'), L4('जूते', 'Shoes', 'Joote', 'জুতো'), L4('टोपी', 'Hat', 'Topi', 'টুপি'), L4('चश्मा', 'Glasses', 'Chashma', 'চশমা')],
  // hide and seek
  sCount: L4('तारा आँखें बंद करती है… एक, दो, तीन, चार, पाँच! दोस्त छुप गए। ढूँढो!', 'Taara closes her eyes… one, two, three, four, five! The friends are hiding. Find them!', 'Taara aankhein band karti hai… ek, do, teen, chaar, paanch! Dost chhup gaye. Dhoondho!', 'তারা চোখ বন্ধ করে… এক, দুই, তিন, চার, পাঁচ! বন্ধুরা লুকিয়েছে। খোঁজো!'),
  sFind: L4('दोस्तों को ढूँढो!', 'Find the friends!', 'Doston ko dhoondho!', 'বন্ধুদের খোঁজো!'),
  sNo: L4('यहाँ कोई नहीं!', 'Nobody here!', 'Yahan koi nahin!', 'এখানে কেউ নেই!'),
  sGot: [(n) => `मिल गया ${n}!`, (n) => `Found ${n}!`, (n) => `मिल गया ${n}!`, (n) => `${n}কে পেয়েছি!`],
  sGotT: [(n) => `मिल गया ${n}!`, (n) => `Found ${n}!`, (n) => `Mil gaya ${n}!`, (n) => `${n}কে পেয়েছি!`],
  sAll: L4('सब मिल गए! अब फिर से खेलें?', 'Found everyone! Play again?', 'Sab mil gaye! Ab phir se khelein?', 'সবাইকে পেয়েছি! আবার খেলবে?'),
  // letter run
  lCatch: [(l) => `पकड़ो: ${l}`, (l) => `Catch: ${l}`, (l) => `Pakdo: ${l}`, (l) => `ধরো: ${l}`],
  lCatchSay: [(s) => `${s} पकड़ो!`, (s) => `Catch ${s}!`, (s) => `${s} पकड़ो!`, (s) => `${s} ধরো!`],
  lYes: L4('शाबाश!', 'Well done!', 'Shaabaash!', 'দারুণ!'),
  lNo: L4('यह नहीं, फिर देखो!', 'Not this one, look again!', 'Yeh nahin, phir dekho!', 'এটা না, আবার দেখো!'),
  lDone: L4('वाह! तारा ने सारे अक्षर पकड़ लिए!', 'Yay! Taara caught all the letters!', 'Waah! Taara ne saare akshar pakad liye!', 'বাহ! তারা সব অক্ষর ধরে ফেলেছে!'),
  lGo: L4('▶ दौड़ो!', '▶ Run!', '▶ Daudo!', '▶ দৌড়াও!'),
  lReady: L4('अक्षर उड़ते आएँगे। सही अक्षर छूकर पकड़ो!', 'Letters will fly by. Touch the right one to catch it!', 'Akshar udte aayenge. Sahi akshar chhookar pakdo!', 'অক্ষর উড়ে আসবে। ঠিক অক্ষর ছুঁয়ে ধরো!'),
};

// one ⭐ per visit after real play (free play has no score)
const played = (n) => {
  st.acts = (st.acts || 0) + 1;
  if (st.starred || st.acts < n) return;
  st.starred = true; A.addStar(1); A.chime();
  const P = A.store.get('nt-khel', {}); P[game] = (P[game] || 0) + 1; A.store.set('nt-khel', P);
  A.toast(u(UI.star));
};
const pop = (el) => { if (!el) return; el.classList.remove('gpop'); void el.getBoundingClientRect(); el.classList.add('gpop'); };
const wig = (el) => { if (!el) return; el.classList.remove('gwig'); void el.getBoundingClientRect(); el.classList.add('gwig'); };

// ---------------- 🍳 Kitchen
const DISH = [
  { id: 'chaat', e: '🥗', n: L4('फल चाट', 'Fruit salad', 'Phal chaat', 'ফলের চাট'), v: 'bowl', items: ['🍎', '🍌', '🍇', '🍊', '🍉'],
    act: ['🥄', L4('हिलाओ', 'Stir', 'Hilao', 'নাড়ো')] },
  { id: 'sandwich', e: '🥪', n: L4('सैंडविच', 'Sandwich', 'Sandwich', 'স্যান্ডউইচ'), v: 'plate', items: ['🍞', '🧀', '🥒', '🍅', '🍞'],
    act: ['🔥', L4('सेंको', 'Toast it', 'Senko', 'সেঁকো')] },
  { id: 'pizza', e: '🍕', n: L4('पिज़्ज़ा', 'Pizza', 'Pizza', 'পিৎজা'), v: 'pizza', items: ['🍅', '🧀', '🍄', '🌽', '🧅'],
    act: ['🔥', L4('ओवन में पकाओ', 'Bake it', 'Oven mein pakao', 'ওভেনে বেক করো')] },
  { id: 'shake', e: '🥤', n: L4('केला शेक', 'Banana shake', 'Kela shake', 'কলার শেক'), v: 'jar', items: ['🥛', '🍌', '🍓', '🧊'],
    act: ['⚡', L4('मिक्सी चलाओ', 'Blend it', 'Mixie chalao', 'মিক্সি চালাও')] },
];
const NAMES = {
  '🍎': L4('सेब', 'apple', 'seb', 'আপেল'), '🍌': L4('केला', 'banana', 'kela', 'কলা'), '🍇': L4('अंगूर', 'grapes', 'angoor', 'আঙুর'), '🍊': L4('संतरा', 'orange', 'santra', 'কমলা'),
  '🍉': L4('तरबूज़', 'watermelon', 'tarbooz', 'তরমুজ'), '🍞': L4('ब्रेड', 'bread', 'bread', 'পাউরুটি'), '🧀': L4('पनीर', 'cheese', 'cheese', 'চিজ'), '🥒': L4('खीरा', 'cucumber', 'kheera', 'শসা'),
  '🍅': L4('टमाटर', 'tomato', 'tamatar', 'টমেটো'), '🍄': L4('मशरूम', 'mushroom', 'mushroom', 'মাশরুম'), '🌽': L4('भुट्टा', 'corn', 'bhutta', 'ভুট্টা'), '🧅': L4('प्याज़', 'onion', 'pyaaz', 'পেঁয়াজ'),
  '🥛': L4('दूध', 'milk', 'doodh', 'দুধ'), '🍓': L4('स्ट्रॉबेरी', 'strawberry', 'strawberry', 'স্ট্রবেরি'), '🧊': L4('बर्फ़', 'ice', 'barf', 'বরফ'),
};
const VESSEL = {
  bowl: '<ellipse cx="150" cy="250" rx="120" ry="16" fill="#e9d8bf"/><path d="M40 160 Q150 330 260 160 Z" fill="#ff8fab"/><ellipse cx="150" cy="160" rx="110" ry="22" fill="#ffc2d1"/><ellipse cx="150" cy="160" rx="96" ry="15" fill="#fff0f3"/>',
  plate: '<ellipse cx="150" cy="230" rx="130" ry="34" fill="#dfe7ef"/><ellipse cx="150" cy="226" rx="104" ry="24" fill="#fff"/>',
  pizza: '<ellipse cx="150" cy="240" rx="132" ry="22" fill="#c9a27a"/><circle cx="150" cy="160" r="108" fill="#e8b96a"/><circle cx="150" cy="160" r="92" fill="#e2553b"/>',
  jar: '<rect x="96" y="250" width="108" height="28" rx="8" fill="#5c6b7a"/><circle cx="150" cy="264" r="7" fill="#9be15d"/><path d="M100 70 L200 70 L190 250 L110 250 Z" fill="#e6f4ff" stroke="#9cc7e8" stroke-width="5"/><path d="M200 100 C240 100 240 190 196 190" fill="none" stroke="#9cc7e8" stroke-width="8"/><rect x="96" y="58" width="108" height="16" rx="6" fill="#5c6b7a"/>',
};
const SPOT = {
  bowl: (i) => [80 + ((i * 47) % 130) + rnd(12), 118 + (i % 2) * 22 + rnd(10)],
  plate: (i) => [150, 205 - i * 22],
  pizza: (i) => [150 + Math.cos(i * 2.3 + rnd(3)) * (30 + rnd(45)), 160 + Math.sin(i * 2.3 + rnd(3)) * (25 + rnd(45))],
  jar: (i) => [125 + rnd(50), 225 - i * 34],
};
const rasoi = () => {
  st = { say: () => say(UI.kPick) };
  box().innerHTML = `<p class="sub gq">${esc(u(UI.kPick))}</p><div class="gdish">${DISH.map((d, i) => `<button class="gcard" data-dish="${i}"><span>${d.e}</span><b>${esc(u(d.n))}</b></button>`).join('')}</div>`;
  say(UI.kPick);
};
const cook = (i) => {
  const d = DISH[i];
  st = Object.assign(st, { dish: d, added: 0, phase: 'add', say: () => say(UI.kAdd) });
  box().innerHTML = `<p class="sub gq">${d.e} ${esc(u(d.n))}</p>
    <div class="gstage gkitch" id="gst"><svg viewBox="0 0 300 300" class="gsvg" aria-hidden="true"><rect width="300" height="300" fill="#fff6e8"/><rect y="262" width="300" height="38" fill="#e7c9a0"/>${VESSEL[d.v]}</svg><div class="glayer" id="glay"></div></div>
    <div class="grow" id="gitems">${d.items.map((e, k) => `<button class="gitem" data-ing="${k}" aria-label="${esc(u(NAMES[e]))}">${e}</button>`).join('')}</div>
    <div class="grow" id="gact"></div>`;
  say(UI.kAdd);
};
const addIng = (btn, k) => {
  const d = st.dish; if (st.phase !== 'add' || btn.disabled) return;
  btn.disabled = true; btn.classList.add('used');
  const [x, y] = SPOT[d.v](st.added);
  const s = document.createElement('span'); s.className = 'gdrop'; s.textContent = d.items[k];
  s.style.left = `${(x / 300) * 100}%`; s.style.top = `${(y / 300) * 100}%`;
  document.getElementById('glay').appendChild(s);
  st.added++; note(520 + st.added * 60, 0.12); say(NAMES[d.items[k]]);
  if (st.added === d.items.length) later(() => {
    st.phase = 'act';
    document.getElementById('gact').innerHTML = `<button class="btn gbig" data-gk="act">${d.act[0]} ${esc(u(d.act[1]))}</button>`;
    say(d.act[1]);
  }, 600);
};
const cookAct = () => {
  if (st.phase !== 'act') return;
  st.phase = 'busy';
  const g = document.getElementById('gst'); const d = st.dish;
  g.classList.add(d.v === 'jar' ? 'shake' : d.v === 'bowl' ? 'stir' : 'heat');
  if (d.v === 'bowl') { const sp = document.createElement('span'); sp.className = 'gspoon'; sp.textContent = '🥄'; document.getElementById('glay').appendChild(sp); }
  if (d.v !== 'bowl' && d.v !== 'jar') { const f = document.createElement('span'); f.className = 'gfire'; f.textContent = '🔥🔥🔥'; g.appendChild(f); }
  for (let j = 0; j < 8; j++) note(d.v === 'jar' ? 180 + (j % 2) * 40 : 300 + rnd(200), 0.12, d.v === 'jar' ? 'sawtooth' : 'sine', 0.06, j * 0.18);
  later(() => {
    g.classList.remove('shake', 'stir', 'heat'); g.classList.add('cooked');
    if (d.v === 'jar') document.getElementById('glay').innerHTML = '<span class="gshake"></span>';
    const f = g.querySelector('.gfire'); if (f) f.remove();
    const sp = g.querySelector('.gspoon'); if (sp) sp.remove();
    st.phase = 'ready'; A.chime();
    document.getElementById('gitems').innerHTML = '';
    document.getElementById('gact').innerHTML = `<button class="btn gbig" data-gk="serve">${esc(u(UI.kServe))}</button>`;
    say(UI.kReady);
  }, 1800);
};
const serve = () => {
  if (st.phase !== 'ready') return;
  st.phase = 'done';
  const g = document.getElementById('gst');
  const t = document.createElement('img'); t.className = 'geat'; t.src = 'img/taara/taara-laugh.svg'; t.alt = ''; g.appendChild(t);
  document.getElementById('gact').innerHTML = `<button class="btn gbig" data-gk="kmore">${esc(u(UI.kMore))}</button>`;
  later(() => { note(660, 0.1); note(880, 0.15, 'sine', 0.12, 0.12); say(UI.kYum); }, 500);
  st.acts = 99; played(1);
};

// ---------------- 🛋️ Decorate the room
const SLOTS = [
  { k: 'lamp', x: 50, y: 9, o: ['💡', '🏮', '⭐', '🎐'] },
  { k: 'frame', x: 20, y: 30, o: ['🖼️', '🌈', '🕰️', '🎨'] },
  { k: 'win', x: 78, y: 27, o: ['☀️', '🌙', '🌧️', '🌈'] },
  { k: 'shelf', x: 47, y: 38, o: ['📚', '🧸', '🎁', '🏆'] },
  { k: 'seat', x: 22, y: 66, o: ['🛋️', '🪑', '🛏️', '🎹'] },
  { k: 'plant', x: 80, y: 64, o: ['🌵', '🌻', '🌷', '🎄'] },
  { k: 'toy', x: 74, y: 84, o: ['⚽', '🚂', '🎈', '🐶'] },
];
const WALLS = ['#ffe8a3', '#ffd1dc', '#cdeccd', '#cfe3ff', '#e5d4ff', '#ffd8b5'];
const RUGS = ['#ff8fab', '#7cc6fe', '#9be15d', '#ffd166', '#b392f0'];
const sajao = () => {
  const R = A.store.get('nt-room', {});
  st = { R, say: () => say(UI.rHint) };
  const wall = WALLS[R.wall || 0];
  box().innerHTML = `<p class="sub gq">${esc(u(UI.rHint))}</p>
    <div class="gstage groom" id="gst"><svg viewBox="0 0 300 300" class="gsvg" aria-hidden="true"><rect width="300" height="210" fill="${wall}" id="gwall"/><rect y="200" width="300" height="100" fill="#d9a066"/>${Array.from({ length: 7 }, (_, i) => `<line x1="${i * 50}" y1="200" x2="${i * 50 - 30}" y2="300" stroke="#c48a52" stroke-width="3"/>`).join('')}<rect y="196" width="300" height="8" fill="#b9814a"/><rect x="200" y="40" width="76" height="80" rx="6" fill="#bfe6ff" stroke="#fff" stroke-width="8"/><line x1="238" y1="40" x2="238" y2="120" stroke="#fff" stroke-width="5"/><rect x="110" y="128" width="84" height="8" rx="3" fill="#9c6b3c"/><ellipse cx="155" cy="250" rx="${R.rug != null ? 86 : 0}" ry="24" fill="${RUGS[(R.rug || 0) % RUGS.length]}" id="grug"/><line x1="150" y1="0" x2="150" y2="14" stroke="#8a6a4a" stroke-width="3"/></svg>
      ${SLOTS.map((s, i) => `<button class="gslot${R[s.k] != null ? ' full' : ''}" data-slot="${i}" style="left:${s.x}%;top:${s.y}%">${R[s.k] != null ? s.o[R[s.k]] : '➕'}</button>`).join('')}
      <button class="gslot rug" data-slot="rug" style="left:44%;top:84%;opacity:${R.rug != null ? 0 : 1}">${R.rug != null ? '' : '➕'}</button></div>
    <div class="grow">${WALLS.map((c, i) => `<button class="gsw" data-wall="${i}" style="--c:${c}" aria-label="${i + 1}"></button>`).join('')}</div>
    <div class="grow"><button class="btn ghost" data-gk="rclear">${esc(u(UI.rClear))}</button></div>`;
  say(UI.rHint);
};
const slotTap = (btn, k) => {
  const R = st.R;
  if (k === 'rug') { R.rug = R.rug == null ? 0 : R.rug + 1; const r = document.getElementById('grug'); r.setAttribute('rx', 86); r.setAttribute('fill', RUGS[R.rug % RUGS.length]); btn.style.opacity = 0; btn.textContent = ''; }
  else {
    const s = SLOTS[+k]; R[s.k] = R[s.k] == null ? 0 : (R[s.k] + 1) % s.o.length;
    btn.textContent = s.o[R[s.k]]; btn.classList.add('full'); pop(btn);
  }
  A.store.set('nt-room', R); note(500 + rnd(400), 0.1);
  played(6);
  if (st.acts === 6) later(() => say(UI.rNice), 400);
};
const wallTap = (i) => { st.R.wall = i; A.store.set('nt-room', st.R); document.getElementById('gwall').setAttribute('fill', WALLS[i]); note(440, 0.1); played(6); };

// ---------------- 🌻 Garden
const FLOWERS = ['🌻', '🌷', '🌹', '🌼', '🌸', '🌺'];
const bagicha = () => {
  st = { tool: 0, plots: Array.from({ length: 6 }, () => ({ s: 0, f: FLOWERS[rnd(FLOWERS.length)] })), say: () => say(small() ? UI.gHintSmall : UI.gHint) };
  box().innerHTML = `<p class="sub gq">${esc(u(small() ? UI.gHintSmall : UI.gHint))}</p>
    <div class="gstage ggarden" id="gst"><svg viewBox="0 0 300 300" class="gsvg" aria-hidden="true"><defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#d8f3ff"/></linearGradient></defs><rect width="300" height="300" fill="url(#gsky)"/><circle cx="252" cy="44" r="26" fill="#ffd43b" id="gsun"/><ellipse cx="70" cy="50" rx="34" ry="14" fill="#fff"/><ellipse cx="160" cy="34" rx="26" ry="11" fill="#fff"/><path d="M0 120 Q75 95 150 118 T300 112 L300 300 L0 300 Z" fill="#7ccf5a"/><path d="M0 150 Q80 130 160 150 T300 145 L300 300 L0 300 Z" fill="#5fb845"/><rect x="0" y="118" width="300" height="10" fill="none"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 26}" y="108" width="12" height="40" rx="5" fill="#f5e1c0"/>`).join('')}<rect y="118" width="300" height="7" fill="#e8cfa5"/><rect y="134" width="300" height="7" fill="#e8cfa5"/></svg>
      <div class="gplots">${st.plots.map((p, i) => `<button class="gplot" data-plot="${i}" aria-label="${i + 1}"><span class="gpl"></span></button>`).join('')}</div><div class="glayer" id="glay"></div></div>
    ${small() ? '' : `<div class="grow gtools">${[['🌱', UI.gSeed], ['💧', UI.gWater], ['☀️', UI.gSun]].map(([e, n], i) => `<button class="gtool${i === 0 ? ' on' : ''}" data-tool="${i}"><span>${e}</span><b>${esc(u(n))}</b></button>`).join('')}</div>`}
    <div class="grow" id="gact"></div>`;
  st.say();
};
const toolTap = (i) => { st.tool = i; document.querySelectorAll('.gtool').forEach((b, j) => b.classList.toggle('on', j === i)); say([UI.gSeed, UI.gWater, UI.gSun][i]); };
const plotTap = (btn, i) => {
  const p = st.plots[i]; if (p.s >= 3) { pop(btn); note(880, 0.1); say(NAMES_F[p.f] || UI.gBloom); return; }
  const need = p.s; // 0 needs seed, 1 water, 2 sun
  if (!small() && st.tool !== need) {
    wig(btn); say([UI.gNeedSeed, UI.gNeedWater, UI.gNeedSun][need]);
    const t = document.querySelector(`.gtool[data-tool="${need}"]`); if (t) { t.classList.remove('gpulse'); void t.offsetWidth; t.classList.add('gpulse'); }
    return;
  }
  p.s++;
  const fx = document.createElement('span'); fx.className = 'gfx'; fx.textContent = ['🌱', '💧', '☀️'][need];
  fx.style.left = `${btn.offsetLeft + btn.offsetWidth / 2}px`; fx.style.top = `${btn.offsetTop}px`; document.getElementById('glay').appendChild(fx); later(() => fx.remove(), 900);
  const sp = btn.querySelector('.gpl');
  sp.textContent = p.s === 1 ? '•' : p.s === 2 ? '🌱' : p.f; sp.className = `gpl s${p.s}`; pop(btn);
  note([392, 494, 659][need], 0.14);
  if (p.s === 3) { A.chime(); say(NAMES_F[p.f] || UI.gBloom); played(2); }
  if (st.plots.every((x) => x.s === 3)) later(() => {
    const L = document.getElementById('glay');
    L.insertAdjacentHTML('beforeend', '<span class="gbug b1">🦋</span><span class="gbug b2">🐝</span><span class="gbug b3">🦋</span>');
    say(UI.gAll); A.chime();
    document.getElementById('gact').innerHTML = `<button class="btn gbig" data-gk="gnew">${esc(u(UI.gNew))}</button>`;
  }, 700);
};
const NAMES_F = { '🌻': L4('सूरजमुखी!', 'Sunflower!', 'Soorajmukhi!', 'সূর্যমুখী!'), '🌷': L4('ट्यूलिप!', 'Tulip!', 'Tulip!', 'টিউলিপ!'), '🌹': L4('गुलाब!', 'Rose!', 'Gulaab!', 'গোলাপ!'), '🌼': L4('पीला फूल!', 'A yellow flower!', 'Peela phool!', 'হলুদ ফুল!'), '🌸': L4('गुलाबी फूल!', 'A pink flower!', 'Gulaabi phool!', 'গোলাপি ফুল!'), '🌺': L4('गुड़हल!', 'Hibiscus!', 'Gudhal!', 'জবা!') };

// ---------------- 👗 Dress up (our own drawing, many skin tones)
const SKIN = ['#f6d3b3', '#e0ac7e', '#c68642', '#8d5524'];
const HAIRC = ['#2b1b12', '#5a3825', '#a0522d', '#d9a441'];
const COLS = ['#ff6b6b', '#ff922b', '#ffd43b', '#51cf66', '#4dabf7', '#845ef7', '#f783ac', '#ffffff', '#343a40'];
const DRESS = {
  hair: [['short', '✂️'], ['long', '💁'], ['bun', '🎀'], ['curly', '🌀']],
  top: [['tee', '👕'], ['kurta', '👚'], ['frock', '👗'], ['jacket', '🧥']],
  bottom: [['shorts', '🩳'], ['pants', '👖'], ['skirt', '🎀']],
  shoes: [['shoes', '👟'], ['boots', '👢'], ['sandals', '👡']],
  hat: [['none', '🚫'], ['cap', '🧢'], ['sun', '👒'], ['crown', '👑']],
  glass: [['none', '🚫'], ['round', '👓'], ['sun', '🕶️']],
};
const DKEYS = ['hair', 'top', 'bottom', 'shoes', 'hat', 'glass'];
const kidSvg = (D) => {
  const sk = SKIN[D.skin]; const hc = HAIRC[D.hairc]; const tc = COLS[D.topc]; const bc = COLS[D.botc]; const shc = COLS[D.shoec]; const hatc = COLS[D.hatc];
  const top = D.top; const bot = D.bottom;
  const pat = D.pat === 1 ? `<pattern id="gp" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${tc}"/><rect width="14" height="5" fill="#fff" opacity=".55"/></pattern>` : D.pat === 2 ? `<pattern id="gp" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${tc}"/><circle cx="8" cy="8" r="3" fill="#fff" opacity=".7"/></pattern>` : '';
  const tf = D.pat ? 'url(#gp)' : tc; const line = 'stroke="#3b2a1a" stroke-width="3" stroke-linejoin="round"';
  const legs = `<rect x="80" y="200" width="16" height="${bot === 'pants' ? 70 : 72}" rx="7" fill="${sk}" ${line}/><rect x="104" y="200" width="16" height="72" rx="7" fill="${sk}" ${line}/>`;
  const shoes = D.shoes === 'boots' ? `<path d="M76 250 h22 v28 h10 v10 h-32 Z" fill="${shc}" ${line}/><path d="M102 250 h22 v28 h10 v10 h-32 Z" fill="${shc}" ${line}/>`
    : D.shoes === 'sandals' ? `<rect x="74" y="280" width="30" height="8" rx="4" fill="${shc}" ${line}/><rect x="100" y="280" width="30" height="8" rx="4" fill="${shc}" ${line}/><path d="M82 280 L88 270 L94 280 M108 280 L114 270 L120 280" fill="none" stroke="${shc}" stroke-width="4"/>`
      : `<path d="M72 288 Q72 272 88 272 L100 276 L104 288 Z" fill="${shc}" ${line}/><path d="M100 288 Q100 272 116 272 L128 276 L132 288 Z" fill="${shc}" ${line}/>`;
  const bottom = top === 'frock' ? '' : bot === 'pants' ? `<path d="M76 180 H124 L124 274 H104 L100 210 L96 274 H76 Z" fill="${bc}" ${line}/>`
    : bot === 'skirt' ? `<path d="M80 180 H120 L134 226 H66 Z" fill="${bc}" ${line}/>` : `<path d="M76 180 H124 L126 222 H102 L100 205 L98 222 H74 Z" fill="${bc}" ${line}/>`;
  const body = top === 'frock' ? `<path d="M78 112 H122 L140 228 H60 Z" fill="${tf}" ${line}/><rect x="78" y="150" width="44" height="7" fill="#fff" opacity=".7"/>`
    : top === 'kurta' ? `<path d="M76 112 H124 L130 226 H70 Z" fill="${tf}" ${line}/><line x1="100" y1="114" x2="100" y2="150" stroke="#3b2a1a" stroke-width="2"/><circle cx="100" cy="128" r="2" fill="#3b2a1a"/><circle cx="100" cy="140" r="2" fill="#3b2a1a"/>`
      : top === 'jacket' ? `<path d="M74 112 H126 L128 190 H72 Z" fill="${tf}" ${line}/><path d="M96 112 L100 190 L104 112" fill="#fff" ${line}/><circle cx="92" cy="140" r="3" fill="#3b2a1a"/><circle cx="92" cy="162" r="3" fill="#3b2a1a"/>`
        : `<path d="M76 112 H124 L124 190 H76 Z" fill="${tf}" ${line}/>`;
  const sleeveLong = top === 'jacket' || top === 'kurta';
  const arms = `<rect x="52" y="${sleeveLong ? 116 : 130}" width="16" height="${sleeveLong ? 56 : 46}" rx="8" fill="${sk}" ${line} transform="rotate(12 60 120)"/><rect x="132" y="${sleeveLong ? 116 : 130}" width="16" height="${sleeveLong ? 56 : 46}" rx="8" fill="${sk}" ${line} transform="rotate(-12 140 120)"/>
    <path d="M76 114 L56 122 L${sleeveLong ? 58 : 60} ${sleeveLong ? 170 : 140} L74 ${sleeveLong ? 168 : 140} Z" fill="${tf}" ${line}/><path d="M124 114 L144 122 L${sleeveLong ? 142 : 140} ${sleeveLong ? 170 : 140} L126 ${sleeveLong ? 168 : 140} Z" fill="${tf}" ${line}/>`;
  const back = D.hair === 'long' ? `<path d="M62 60 Q60 130 74 140 L126 140 Q140 130 138 60 Z" fill="${hc}"/>` : D.hair === 'bun' ? `<circle cx="100" cy="20" r="16" fill="${hc}" ${line}/>` : '';
  const front = D.hair === 'curly' ? Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i / 8) * Math.PI; return `<circle cx="${(100 + Math.cos(a) * 36).toFixed(1)}" cy="${(64 + Math.sin(a) * 36).toFixed(1)}" r="13" fill="${hc}"/>`; }).join('')
    : `<path d="M62 66 Q62 26 100 26 Q138 26 138 66 Q124 46 100 48 Q76 46 62 66 Z" fill="${hc}" ${line}/>`;
  const face = `<circle cx="100" cy="68" r="36" fill="${sk}" ${line}/><circle cx="87" cy="68" r="4.5" fill="#3b2a1a"/><circle cx="113" cy="68" r="4.5" fill="#3b2a1a"/><circle cx="88.5" cy="66.5" r="1.5" fill="#fff"/><circle cx="114.5" cy="66.5" r="1.5" fill="#fff"/><path d="M88 82 Q100 94 112 82" fill="none" stroke="#3b2a1a" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="80" r="6" fill="#ff8fab" opacity=".55"/><circle cx="122" cy="80" r="6" fill="#ff8fab" opacity=".55"/>`;
  const glass = D.glass === 'round' ? '<circle cx="87" cy="68" r="10" fill="none" stroke="#3b2a1a" stroke-width="3"/><circle cx="113" cy="68" r="10" fill="none" stroke="#3b2a1a" stroke-width="3"/><line x1="97" y1="68" x2="103" y2="68" stroke="#3b2a1a" stroke-width="3"/>'
    : D.glass === 'sun' ? '<rect x="74" y="60" width="24" height="15" rx="6" fill="#222"/><rect x="102" y="60" width="24" height="15" rx="6" fill="#222"/><line x1="98" y1="66" x2="102" y2="66" stroke="#222" stroke-width="3"/>' : '';
  const hat = D.hat === 'cap' ? `<path d="M64 52 Q64 20 100 20 Q136 20 136 52 Z" fill="${hatc}" ${line}/><path d="M100 50 Q130 46 152 54 Q130 60 100 56 Z" fill="${hatc}" ${line}/>`
    : D.hat === 'sun' ? `<ellipse cx="100" cy="48" rx="62" ry="12" fill="${hatc}" ${line}/><path d="M70 48 Q70 16 100 16 Q130 16 130 48 Z" fill="${hatc}" ${line}/><rect x="70" y="38" width="60" height="7" fill="#fff" opacity=".7"/>`
      : D.hat === 'crown' ? `<path d="M70 44 L72 14 L86 30 L100 10 L114 30 L128 14 L130 44 Z" fill="#ffd43b" ${line}/><circle cx="100" cy="34" r="4" fill="#ff6b6b"/>` : '';
  return `<svg viewBox="0 0 200 300" class="gkid" role="img" aria-label="Aaru"><defs>${pat}</defs><ellipse cx="100" cy="292" rx="60" ry="7" fill="#000" opacity=".12"/>${back}${legs}${shoes}${bottom}${arms}${body}<rect x="92" y="98" width="16" height="16" fill="${sk}"/>${face}${front}${glass}${hat}</svg>`;
};
const kapde = () => {
  const D = Object.assign({ skin: 1, hairc: 0, topc: 4, botc: 8, shoec: 0, hatc: 0, pat: 0, hair: 'short', top: 'tee', bottom: 'shorts', shoes: 'shoes', hat: 'none', glass: 'none' }, A.store.get('nt-dress', {}));
  st = { D, tab: 1, say: () => say(UI.dHint) };
  box().innerHTML = `<p class="sub gq">${esc(u(UI.dHint))}</p><div class="gdress"><div class="gmirror" id="gkid">${kidSvg(D)}</div></div>
    <div class="grow gtabs" id="gtabs"></div><div class="grow" id="gopts"></div><div class="grow" id="gcols"></div>
    <div class="grow"><button class="btn gbig" data-gk="photo">${esc(u(UI.dPhoto))}</button></div>`;
  drawTabs(); say(UI.dHint);
};
const drawTabs = () => {
  const D = st.D; const k = DKEYS[st.tab];
  document.getElementById('gtabs').innerHTML = DKEYS.map((x, i) => `<button class="gtab${i === st.tab ? ' on' : ''}" data-dtab="${i}">${esc(u(UI.dTabs[i]))}</button>`).join('');
  document.getElementById('gopts').innerHTML = DRESS[k].map(([v, e], i) => `<button class="gopt${D[k] === v ? ' on' : ''}" data-dopt="${i}" aria-label="${v}">${e}</button>`).join('');
  const ck = { hair: 'hairc', top: 'topc', bottom: 'botc', shoes: 'shoec', hat: 'hatc' }[k];
  const pal = k === 'hair' ? HAIRC : COLS;
  document.getElementById('gcols').innerHTML = (ck ? pal.map((c, i) => `<button class="gsw${D[ck] === i ? ' on' : ''}" data-dcol="${i}" style="--c:${c}" aria-label="${i + 1}"></button>`).join('') : '')
    + (k === 'top' ? [0, 1, 2].map((i) => `<button class="gopt sm${D.pat === i ? ' on' : ''}" data-dpat="${i}" aria-label="${['plain', 'stripes', 'dots'][i]}"><svg viewBox="0 0 28 28" width="28" height="28"><rect width="28" height="28" rx="6" fill="${COLS[D.topc]}" stroke="#3b2a1a" stroke-width="2"/>${i === 1 ? '<rect y="6" width="28" height="5" fill="#fff" opacity=".7"/><rect y="17" width="28" height="5" fill="#fff" opacity=".7"/>' : i === 2 ? '<circle cx="8" cy="8" r="3" fill="#fff"/><circle cx="20" cy="14" r="3" fill="#fff"/><circle cx="9" cy="21" r="3" fill="#fff"/>' : ''}</svg></button>`).join('') : '')
    + (k === 'hair' ? SKIN.map((c, i) => `<button class="gsw skin${D.skin === i ? ' on' : ''}" data-dskin="${i}" style="--c:${c}" aria-label="skin ${i + 1}"></button>`).join('') : '');
};
const redraw = () => { A.store.set('nt-dress', st.D); const k = document.getElementById('gkid'); k.innerHTML = kidSvg(st.D); pop(k); note(500 + rnd(500), 0.08); played(5); drawTabs(); };
const photo = () => {
  const k = document.getElementById('gkid'); k.classList.remove('flash'); void k.offsetWidth; k.classList.add('flash');
  note(1200, 0.05, 'square', 0.08); note(900, 0.08, 'square', 0.06, 0.06);
  later(() => say(UI.dNice), 300); st.acts = 99; played(1);
};

// ---------------- 🧸 Hide and seek with friends
const FRIENDS = [['Aaru', 'friend-aaru'], ['Gudiya', 'friend-gudiya'], ['Sam', 'friend-sam'], ['Zoya', 'friend-zoya']];
const FN = { Aaru: L4('आरु', 'Aaru', 'Aaru', 'আরু'), Gudiya: L4('गुड़िया', 'Gudiya', 'Gudiya', 'গুড়িয়া'), Sam: L4('सैम', 'Sam', 'Sam', 'স্যাম'), Zoya: L4('ज़ोया', 'Zoya', 'Zoya', 'জোয়া') };
const HIDES = ['🛋️', '🚪', '📦', '🛏️', '🌳', '🧺'];
const dost = () => {
  const n = small() ? 2 : age() === '6–7' ? 4 : 3;
  const spots = shuffle([0, 1, 2, 3, 4, 5]).slice(0, n);
  st = { hid: Object.fromEntries(spots.map((s, i) => [s, FRIENDS[i]])), found: 0, n, open: {}, say: () => say(UI.sFind) };
  box().innerHTML = `<p class="sub gq" id="gsq">${esc(u(UI.sFind))}</p>
    <div class="gstage gseek" id="gst"><svg viewBox="0 0 300 300" class="gsvg" aria-hidden="true"><rect width="300" height="190" fill="#fff1c7"/><rect y="190" width="300" height="110" fill="#e6b980"/><rect y="186" width="300" height="8" fill="#c99a62"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${15 + i * 30}" cy="20" r="5" fill="${['#ff8fab', '#7cc6fe', '#ffd166'][i % 3]}"/>`).join('')}</svg>
      ${HIDES.map((e, i) => `<button class="ghide" data-hide="${i}" style="left:${[18, 50, 82, 18, 50, 82][i]}%;top:${i < 3 ? 34 : 72}%"><span class="gfur">${e}</span></button>`).join('')}
      <div class="gcount" id="gcount"><img src="img/taara/taara-sleep.svg" alt=""><b id="gnum">1</b></div></div>
    <div class="grow gfound" id="gfound">${Array.from({ length: n }, () => '<span class="gslotf">?</span>').join('')}</div><div class="grow" id="gact"></div>`;
  st.counting = true;
  say(UI.sCount, () => {});
  let k = 1; const tick = () => { const el = document.getElementById('gnum'); if (!el) return; el.textContent = A.lang() === 'bn' ? '০১২৩৪৫'[k] : k; pop(el); note(400 + k * 60, 0.1); if (k++ < 5) later(tick, 650); else later(() => { const c = document.getElementById('gcount'); if (c) c.remove(); st.counting = false; }, 700); };
  later(tick, 500);
};
const hideTap = (btn, i) => {
  if (st.counting || st.open[i]) return;
  st.open[i] = true; btn.classList.add('lift');
  const f = st.hid[i];
  if (f) {
    st.found++;
    btn.insertAdjacentHTML('beforeend', `<img class="gfriend" src="img/taara/${f[1]}.svg" alt="${esc(u(FN[f[0]]))}">`);
    note(660, 0.1); note(990, 0.14, 'sine', 0.12, 0.1);
    const slots = document.querySelectorAll('.gslotf'); const s = slots[st.found - 1]; if (s) { s.innerHTML = `<img src="img/taara/${f[1]}.svg" alt="">`; s.classList.add('on'); }
    document.getElementById('gsq').textContent = UI.sGotT[LI()](u(FN[f[0]]));
    say(UI.sGot[A.lang() === 'en' ? 1 : A.lang() === 'bn' ? 3 : 0](uv(FN[f[0]])));
    if (st.found === st.n) later(() => {
      A.chime(); say(UI.sAll); document.getElementById('gsq').textContent = u(UI.sAll);
      document.getElementById('gact').innerHTML = `<button class="btn gbig" data-gk="again">${esc(u(UI.again))}</button>`;
      st.acts = 99; played(1);
    }, 1300);
  } else {
    btn.insertAdjacentHTML('beforeend', '<span class="gnone">💨</span>'); wig(btn); note(260, 0.12, 'triangle');
    say(UI.sNo);
  }
};

// ---------------- 🏃 Letter run
const LSET = () => { const l = A.learnLangs()[0]; return l === 'hi' ? 'hindi-varnamala' : l === 'bn' ? 'bangla-bornomala' : 'abc'; };
const daud = () => {
  A.loadSeekho().then((d) => {
    if (!root || !root.isConnected) return;
    const S = (Array.isArray(d) ? d : d.sets).find((s) => s.slug === LSET());
    const cut = LSET() === 'abc' ? 26 : small() ? 11 : age() === '4–5' ? 13 : 30;
    const lang = A.lang();
    const pool = shuffle(S.items.slice(0, cut)).slice(0, small() ? 4 : 6).map((it) => it[lang] || it.hi);
    const N = small() ? 5 : 8;
    st = { pool, N, got: 0, tg: null, lanes: [0, 0, 0], speed: small() ? 7.5 : age() === '6–7' ? 4.6 : 6, say: () => st.tg && sayL(st.tg) };
    box().innerHTML = `<p class="sub gq" id="gsq">${esc(u(UI.lReady))}</p>
      <div class="gstage grun" id="gst"><div class="gsky"></div><div class="ghills"></div><div class="groad"></div><img class="grunner" id="grunner" src="img/taara/taara-happy.svg" alt=""><div class="glayer" id="glay"></div></div>
      <p class="hstep" id="gstars">${'☆'.repeat(N)}</p><div class="grow" id="gact"><button class="btn gbig" data-gk="rungo">${esc(u(UI.lGo))}</button></div>`;
    say(UI.lReady);
  });
};
const sayL = (it) => {
  if (!A.settings().sound) return;
  try { speechSynthesis.cancel(); } catch (e) { /* none */ }
  if (audio) audio.pause();
  const line = UI.lCatchSay[A.lang() === 'en' ? 1 : A.lang() === 'bn' ? 3 : 0](it.big);
  A.say(line, { lang: vlang(), onend: () => { if (it.audio && st.tg === it) { audio = new Audio(it.audio); audio.play().catch(() => {}); } } });
};
const runGo = () => {
  document.getElementById('gact').innerHTML = '';
  document.getElementById('gst').classList.add('on');
  nextTarget(); spawn();
};
const nextTarget = () => {
  const prev = st.tg; let t = st.pool[rnd(st.pool.length)]; if (prev && st.pool.length > 1) while (t === prev) t = st.pool[rnd(st.pool.length)];
  st.tg = t; st.since = 0;
  document.getElementById('gsq').innerHTML = `${esc(UI.lCatch[LI()](''))}<b class="gbigl">${esc(t.big)}</b> <button class="gear" data-gk="hearl" aria-label="${esc(u(UI.listen))}">🔊</button>`;
  sayL(t);
  const on = [...document.querySelectorAll('.gbub:not(.got)')].some((b) => +b.dataset.bub === st.pool.indexOf(t) && b.getBoundingClientRect().left > 60);
  if (!on && st.started) later(() => bubble(t), 500);
  st.started = true;
};
const spawn = () => {
  if (!document.getElementById('glay') || st.got >= st.N) return;
  st.since++;
  const it = st.since >= 2 || rnd(3) === 0 ? st.tg : st.pool[rnd(st.pool.length)];
  bubble(it);
  later(spawn, (st.speed * 1000) / (small() ? 2.6 : 3.4));
};
const bubble = (it) => {
  const L = document.getElementById('glay'); if (!L) return;
  if (it === st.tg) st.since = 0;
  const free = [0, 1, 2].filter((l) => Date.now() - st.lanes[l] > 1400); const lane = free.length ? free[rnd(free.length)] : rnd(3); st.lanes[lane] = Date.now();
  const b = document.createElement('button'); b.className = 'gbub'; b.dataset.bub = st.pool.indexOf(it); b.textContent = it.big;
  b.style.top = `${10 + lane * 22}%`; b.style.animationDuration = `${st.speed}s`; b.style.setProperty('--h', `${[200, 50, 140, 300, 20, 260][st.pool.indexOf(it) % 6]}`);
  b.addEventListener('animationend', () => b.remove());
  L.appendChild(b);
};
const bubTap = (b, k) => {
  if (b.classList.contains('got')) return;
  const it = st.pool[k];
  if (it === st.tg) {
    b.classList.add('got'); st.got++; A.pop && A.pop();
    note(660, 0.08); note(880, 0.1, 'sine', 0.12, 0.08);
    const r = document.getElementById('grunner'); r.classList.remove('jump'); void r.offsetWidth; r.classList.add('jump');
    later(() => b.remove(), 400);
    document.getElementById('gstars').textContent = '⭐'.repeat(st.got) + '☆'.repeat(st.N - st.got);
    if (st.got >= st.N) { later(runDone, 600); return; }
    say(UI.lYes, () => later(nextTarget, 200));
  } else { wig(b); note(240, 0.12, 'triangle'); say(UI.lNo, () => st.tg && sayL(st.tg)); }
};
const runDone = () => {
  document.getElementById('gst').classList.remove('on');
  const P = A.store.get('nt-khel', {}); P[game] = (P[game] || 0) + 1; A.store.set('nt-khel', P); A.addStar(1);
  const b = document.getElementById('kdone');
  b.innerHTML = `<div class="donebox"><div class="burst">${['⭐', '✨', '🌟', '💛', '⭐', '✨', '🎉', '🌟'].map((e, i) => `<i style="--a:${i * 45}deg">${e}</i>`).join('')}</div>
    <img class="doneTaara" src="img/taara/taara-jump.svg" alt=""><h2>${esc(u(UI.lDone))}</h2><p class="plus">+1 ⭐</p>
    <div class="wnav"><button class="btn" data-gk="again">${esc(u(UI.again))}</button><button class="btn ghost" data-gk="up">${esc(u(UI.more))}</button></div></div>`;
  b.hidden = false; A.chime(); say(UI.lDone);
};

// ---------------- screen
const GAMES = { rasoi, sajao, bagicha, kapde, dost, daud };
export const GAME_IDS = Object.keys(GAMES);
const bar = (title) => `<div class="bar"><button class="round" data-gk="up" aria-label="${esc(u(UI.back))}">⬅️</button><h1>${esc(title)}</h1><button class="round" data-gk="say" aria-label="${esc(u(UI.listen))}">🔊</button></div>`;
const start = () => { timers.forEach(clearTimeout); timers = []; document.getElementById('kdone').hidden = true; GAMES[game](); };
export const unmount = () => { timers.forEach(clearTimeout); timers = []; if (audio) { audio.pause(); audio = null; } if (A) A.stopSay(); st = {}; };
export const mount = (api, el, sec, g, title) => {
  A = api; unmount(); root = el; section = sec; game = g;
  if (!GAMES[g]) { location.replace(`#${sec}`); return; }
  el.innerHTML = `${bar(title)}<div id="kbox" class="gbox"></div><div class="done" id="kdone" hidden></div>`;
  start();
  el.onclick = (ev) => {
    const t = ev.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.bub != null) { bubTap(t, +d.bub); return; }
    if (d.ing != null) { addIng(t, +d.ing); return; }
    if (d.slot != null) { slotTap(t, d.slot); return; }
    if (d.wall != null) { wallTap(+d.wall); return; }
    if (d.plot != null) { plotTap(t, +d.plot); return; }
    if (d.tool != null) { toolTap(+d.tool); return; }
    if (d.hide != null) { hideTap(t, +d.hide); return; }
    if (d.dtab != null) { A.pop(); st.tab = +d.dtab; drawTabs(); say(UI.dTabs[st.tab]); return; }
    if (d.dopt != null) { const k = DKEYS[st.tab]; st.D[k] = DRESS[k][+d.dopt][0]; redraw(); return; }
    if (d.dcol != null) { const k = { hair: 'hairc', top: 'topc', bottom: 'botc', shoes: 'shoec', hat: 'hatc' }[DKEYS[st.tab]]; st.D[k] = +d.dcol; if (DKEYS[st.tab] === 'hat' && st.D.hat === 'none') st.D.hat = 'cap'; redraw(); return; }
    if (d.dpat != null) { st.D.pat = +d.dpat; redraw(); return; }
    if (d.dskin != null) { st.D.skin = +d.dskin; redraw(); return; }
    A.pop();
    if (d.dish != null) { cook(+d.dish); return; }
    const k = d.gk;
    if (k === 'up') { unmount(); A.up(section); return; }
    if (k === 'say') { if (st.say) st.say(); return; }
    if (k === 'again') { start(); return; }
    if (k === 'act') { cookAct(); return; }
    if (k === 'serve') { serve(); return; }
    if (k === 'kmore') { const s = st.starred; rasoi(); st.starred = s; return; }
    if (k === 'rclear') { A.store.set('nt-room', {}); const s = st.starred; const a = st.acts; sajao(); st.starred = s; st.acts = a; return; }
    if (k === 'gnew') { const s = st.starred; bagicha(); st.starred = s; return; }
    if (k === 'photo') { photo(); return; }
    if (k === 'rungo') { runGo(); return; }
    if (k === 'hearl') { if (st.tg) sayL(st.tg); return; }
  };
};
