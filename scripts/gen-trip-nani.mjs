// Trip 1 "तारा चली नानी के घर": 8 story scenes, answer/word pictures and the sticker (our own art, scripts/art.mjs).
// node scripts/gen-trip-nani.mjs → img/trips/nani/*.svg + img/trips/nani/sheet.html (review page, not part of the app)
// Scenes are 400 × 300. Story words are tappable groups: id="hs-<word>" (see data/trips/nani.json).
import { mkdirSync, writeFileSync } from 'node:fs';
import { C, g, taara, nightcap, kid, KIDS, elder, cow, roti, laddoo, plate, kite, spool, moon, cloud, plane, house, tulsi, charpai, suitcase, heart, sparkle, rooster, crop, hs } from './art.mjs';

const OUT = new URL('../img/trips/nani/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const svg = (inner, title, vb = '0 0 400 300') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;

// ---- backgrounds
const daySky = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A5D8FF"/><stop offset="1" stop-color="#E7F5FF"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>`;
const nightSky = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B1F4B"/><stop offset="1" stop-color="#3B3F8C"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>
${[[30, 30], [80, 70], [140, 20], [200, 60], [60, 130], [370, 150], [180, 110], [110, 90], [330, 200], [20, 210]].map(([x, y], i) => sparkle(x, y, i % 3 ? 0.5 : 0.8, '#FFF3BF')).join('')}`;
const ground = (col = C.earth, y = 250) => `<path d="M0 ${y} Q200 ${y - 12} 400 ${y} L400 300 L0 300 Z" fill="${col}"/>`;
const sun = (x = 56, y = 46) => `<circle cx="${x}" cy="${y}" r="36" fill="#FFE066" opacity=".3"/><circle cx="${x}" cy="${y}" r="26" fill="#FFE066"/>`;
const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.18}" fill="${C.ink}" opacity=".12"/>`;

// ---- characters placed in scenes (scale: child .46, grown-up .5, Taara .24)
const T = (x, y, s, face = 'happy', rot = 0) => g(x, y, s, taara(face), rot);
const kidAt = (who, x, y, s, arms, mood) => g(x, y, s, kid({ ...KIDS[who], arms, mood }));
const elderAt = (who, x, y, s, arms, mood) => g(x, y, s, elder(who, arms, mood));

const scenes = {};
scenes.p1 = svg(`${daySky('s1')}${sun()}
${g(150, 30, 0.7, cloud(120))}${g(250, 120, 0.6, cloud(120))}${g(120, 200, 0.7, cloud(120))}
<path d="M0 262 Q60 236 120 258 Q190 232 260 256 Q330 236 400 252 L400 300 L0 300 Z" fill="${C.grass}"/><path d="M0 280 Q100 262 200 278 Q300 262 400 276 L400 300 L0 300 Z" fill="${C.grass2}"/>
${hs('plane', g(30, 92, 0.88, plane()))}
${crop(30 + 154 * 0.88 - 9, 92 + 66 * 0.88 - 9, 18, 18, '52 52 96 96', kid({ ...KIDS.aaru, mood: 'laugh' }))}
${sparkle(296, 96, 0.7)}${sparkle(316, 74, 0.5)}${sparkle(336, 98, 0.6)}
${hs('taara', T(316, 18, 0.27, 'laugh', -8))}`, 'Taara flies with Aaru in a plane to Nani’s house');

scenes.p2 = svg(`${daySky('s2')}${sun(30, 34)}${g(200, 6, 0.5, cloud(120))}
${ground()}
${hs('ghar', g(54, 36, 0.98, house))}
${g(20, 196, 0.62, tulsi)}
${shadow(160, 272, 46)}${shadow(282, 272, 30)}
${hs('hug', `${hs('nani', elderAt('nani', 104, 104, 0.5, 'hug', 'laugh'))}${hs('aaru', `<g transform="translate(${150 + 200 * 0.46} 156) scale(-0.46 0.46)">${kid({ ...KIDS.aaru, arms: 'hug', mood: 'laugh' })}</g>`)}${g(104, 104, 0.5, elder('nani', 'hug', 'laugh', 'arms'))}`)}
${hs('nana', elderAt('nana', 238, 106, 0.5, 'wave', 'smile'))}
${g(196, 128, 0.18, heart())}
${hs('taara', T(318, 10, 0.24, 'laugh'))}`, 'Nani hugs Aaru at the door; Nana waves');

scenes.p3 = svg(`${daySky('s3')}
<rect x="0" y="60" width="400" height="180" fill="#FFD8A8"/><rect x="0" y="50" width="400" height="16" fill="#E8590C"/>
<rect x="24" y="96" width="50" height="46" rx="6" fill="#74C0FC" stroke="${C.ink}" stroke-width="3"/><path d="M49 96 L49 142 M24 119 L74 119" stroke="${C.ink}" stroke-width="2"/>
${ground(C.earth, 232)}
${shadow(250, 272, 80)}${shadow(120, 272, 28)}
${hs('gaay', g(176, 126, 0.66, cow(true)))}
${hs('nana', elderAt('nana', 8, 104, 0.5, 'down', 'smile'))}
${hs('aaru', kidAt('aaru', 92, 158, 0.46, 'give', 'smile'))}
${hs('roti', g(162, 208, 0.27, roti))}
${g(330, 214, 0.48, rooster)}
${hs('taara', T(316, 4, 0.24, 'happy'))}`, 'Aaru gives a roti to the cow; Nana watches');

scenes.p4 = svg(`<rect width="400" height="300" fill="#FFE8CC"/>
<rect x="250" y="40" width="96" height="80" rx="8" fill="#A5D8FF" stroke="${C.wood2}" stroke-width="4"/><path d="M298 40 L298 120 M250 80 L346 80" stroke="${C.wood2}" stroke-width="3"/>
<path d="M0 236 L400 236 L400 300 L0 300 Z" fill="#F08C00" opacity=".25"/><rect x="40" y="246" width="320" height="40" rx="12" fill="#E64980" opacity=".35"/>
${hs('nani', elderAt('nani', 10, 100, 0.5, 'open', 'laugh'))}
<rect x="118" y="214" width="110" height="18" rx="6" fill="${C.wood}"/><rect x="128" y="230" width="10" height="30" fill="${C.wood2}"/><rect x="208" y="230" width="10" height="30" fill="${C.wood2}"/>
${hs('laddoo', g(113, 176, 0.6, plate(4)))}
${hs('aaru', kidAt('aaru', 182, 152, 0.46, 'give', 'smile'))}
${hs('laddoo', `<g>${laddoo(270, 214, 11)}</g>`)}
${hs('gudiya', kidAt('gudiya', 266, 174, 0.4, 'open', 'laugh'))}
${hs('taara', T(330, 4, 0.22, 'happy'))}`, 'Aaru shares a laddoo with little Gudiya; Nani smiles');

scenes.p5 = svg(`${daySky('s5')}${sun(46, 40)}${g(120, 46, 0.6, cloud(120))}${g(170, 26, 0.5, cloud(120))}
<path d="M60 70 Q66 64 72 70 Q78 64 84 70" fill="none" stroke="${C.ink}" stroke-width="2.5"/><path d="M110 94 Q115 89 120 94 Q125 89 130 94" fill="none" stroke="${C.ink}" stroke-width="2"/>
<path d="M195 168 Q250 110 282 58" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
${hs('patang', g(256, 6, 0.52, kite()))}
<rect x="0" y="250" width="400" height="50" fill="#E8590C"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 42}" y="250" width="40" height="18" fill="#D9480F" opacity=".5"/>`).join('')}
${hs('aaru', kidAt('aaru', 120, 140, 0.46, 'up', 'laugh'))}
${kidAt('gudiya', 40, 166, 0.4, 'hold', 'laugh')}${g(64, 228, 0.32, spool)}
${hs('nana', elderAt('nana', 250, 102, 0.5, 'open', 'laugh'))}
${hs('taara', T(330, 70, 0.22, 'happy', -12))}<path d="M378 80 Q388 88 386 100" fill="none" stroke="${C.starEdge}" stroke-width="3" stroke-linecap="round"/>`, 'On the roof Aaru and Gudiya fly a red-and-yellow kite with Nana');

scenes.p6 = svg(`${nightSky('s6')}
${hs('taara', T(326, 26, 0.26, 'laugh', 10))}
${hs('chaand', g(250, 30, 1, moon(52)))}
<rect x="0" y="236" width="400" height="64" fill="#5C4A8A"/>
<rect x="16" y="60" width="70" height="80" rx="8" fill="#FFD43B" opacity=".85" stroke="${C.wood2}" stroke-width="4"/><path d="M51 60 L51 140 M16 100 L86 100" stroke="${C.wood2}" stroke-width="3"/>
${g(30, 196, 1.12, charpai)}
${hs('nani', crop(70, 106, 100, 128, '0 0 200 256', elder('nani', 'open', 'smile')))}
${crop(178, 160, 88, 74, '0 40 200 168', kid({ ...KIDS.aaru, mood: 'laugh' }))}${crop(256, 170, 70, 64, '0 40 200 180', kid({ ...KIDS.gudiya, arms: 'hold', mood: 'laugh' }))}
<path d="M70 232 L330 232" stroke="${C.wood2}" stroke-width="5" stroke-linecap="round"/>`, 'At night Nani tells a story; Taara hides behind the moon — peekaboo!');

scenes.p7 = svg(`${daySky('s7')}<circle cx="60" cy="50" r="24" fill="#FFE066"/>${g(250, 30, 0.6, cloud(120))}
${ground()}
${hs('ghar', g(54, 36, 0.98, house))}
${shadow(160, 272, 40)}${shadow(250, 272, 26)}
${hs('nani', elderAt('nani', 112, 104, 0.5, 'bless', 'smile'))}
${hs('aaru', kidAt('aaru', 188, 162, 0.44, 'down', 'smile'))}
${g(112, 104, 0.5, elder('nani', 'bless', 'smile', 'arms'))}
${hs('nana', elderAt('nana', 22, 106, 0.5, 'wave', 'smile'))}
${g(296, 222, 0.5, suitcase)}
${hs('taara', T(318, 10, 0.22, 'happy'))}`, 'Nani blesses Aaru before he goes home');

scenes.p8 = svg(`${nightSky('s8')}
${hs('chaand', g(30, 24, 0.7, moon(40)))}
${g(20, 220, 0.6, '<g fill="#5C5FA8">' + cloud(160).replace(/<g fill="#FFFFFF">|<\/g>/g, '') + '</g>')}${g(250, 236, 0.5, '<g fill="#5C5FA8">' + cloud(160).replace(/<g fill="#FFFFFF">|<\/g>/g, '') + '</g>')}
${g(40, 120, 0.88, plane(true))}
<circle cx="168" cy="118" r="5" fill="#fff" opacity=".8"/><circle cx="176" cy="102" r="8" fill="#fff" opacity=".85"/>
<ellipse cx="200" cy="66" rx="54" ry="34" fill="#fff" opacity=".92"/>
${hs('laddoo', `${laddoo(186, 66, 16)}${laddoo(214, 66, 16)}`)}
${hs('taara', `<g transform="translate(296 58) scale(.28) rotate(14 120 128)">${taara('asleep')}${nightcap}</g>`)}
<text x="370" y="64" font-family="sans-serif" font-weight="800" font-size="20" fill="#A5D8FF">z</text><text x="382" y="44" font-family="sans-serif" font-weight="800" font-size="26" fill="#A5D8FF">Z</text>`, 'On the plane home, Taara and Aaru fall asleep dreaming of laddoos');

// ---- answer and word pictures (square, 120 × 120)
const sq = (inner, title) => svg(inner, title, '0 0 120 120');
const head = (who) => crop(0, 0, 120, 120, '46 40 108 108', kid({ ...KIDS[who], mood: 'smile' }));
const elderHead = (who) => crop(0, 0, 120, 120, '40 10 120 120', elder(who, 'down', 'smile'));
const pics = {
  roti: sq(g(10, 10, 1, roti), 'roti'),
  laddoo: sq(laddoo(60, 62, 40), 'laddoo'),
  patang: sq(g(32, 2, 0.68, kite()), 'kite'),
  gudiya: sq(head('gudiya'), 'Gudiya'),
  gaay: sq(crop(0, 0, 120, 120, '-2 18 170 170', cow(false)), 'cow'),
  taara: sq(g(0, -6, 0.5, taara('happy')), 'Taara'),
  chaand: sq(g(8, 8, 1, moon(52)), 'moon'),
  charpai: sq(g(4, 30, 0.4, charpai), 'bed'),
  nani: sq(elderHead('nani'), 'Nani'),
  nana: sq(elderHead('nana'), 'Nana'),
  ghar: sq(g(6, 14, 0.36, house), 'home'),
  hug: sq(`${crop(4, 22, 64, 64, '40 10 120 120', elder('nani', 'down', 'laugh'))}${crop(54, 34, 60, 60, '46 40 108 108', kid({ ...KIDS.aaru, mood: 'laugh' }))}${g(46, 4, 0.3, heart())}`, 'hug'),
};

const sticker = svg(`<circle cx="100" cy="100" r="94" fill="#FFF3BF" stroke="${C.starEdge}" stroke-width="8"/>
<circle cx="100" cy="100" r="80" fill="#FFE8CC"/>${g(40, 54, 0.4, house)}${g(108, 22, 0.24, taara('laugh'))}
<path d="M20 150 L180 150 L170 172 L180 194 L20 194 L30 172 Z" fill="#E64980"/>
<text x="100" y="180" text-anchor="middle" font-family="'Noto Sans Devanagari','Baloo 2',sans-serif" font-weight="800" font-size="22" fill="#fff">नानी का घर</text>`, 'Sticker: Nani ka ghar', '0 0 200 200');

for (const [k, v] of Object.entries(scenes)) writeFileSync(new URL(`${k}.svg`, OUT), v);
for (const [k, v] of Object.entries(pics)) writeFileSync(new URL(`w-${k}.svg`, OUT), v);
writeFileSync(new URL('sticker.svg', OUT), sticker);

writeFileSync(new URL('sheet.html', OUT), `<!DOCTYPE html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Trip 1 pictures — draft</title>
<style>body{margin:0;font-family:system-ui,sans-serif;background:#FFF7E6;color:#3B2A1A}main{max-width:1000px;margin:auto;padding:20px}.sc{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
figure{margin:0;background:#fff;border-radius:18px;padding:8px;box-shadow:0 2px 8px #0001}figure img{width:100%;border-radius:12px;display:block}figcaption{font-size:14px;padding:6px 4px}.w{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px}.w img{background:#FFF7E6}</style></head><body><main>
<h1>⭐ तारा चली नानी के घर — pictures (draft)</h1>
<div class="sc">${Object.keys(scenes).map((k, i) => `<figure><img src="${k}.svg" alt=""><figcaption>Page ${i + 1}</figcaption></figure>`).join('')}</div>
<h2>Answer and word pictures</h2><div class="w">${Object.keys(pics).map((k) => `<figure><img src="w-${k}.svg" alt=""><figcaption>${k}</figcaption></figure>`).join('')}</div>
<h2>Sticker</h2><div class="w"><figure><img src="sticker.svg" alt=""></figure></div></main></body></html>\n`);
console.log(`wrote ${Object.keys(scenes).length} scenes, ${Object.keys(pics).length} pictures, sticker, sheet.html`);
