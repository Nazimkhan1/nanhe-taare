// Taara character sheet (E1, KIDS-APP-PLAN §17.4): our own SVG art, no copied shapes.
// node scripts/gen-taara.mjs → img/taara/*.svg + img/taara/sheet.html (open the sheet in a browser to review).
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT = new URL('../img/taara/', import.meta.url);
mkdirSync(OUT, { recursive: true });

// Palette (also in img/STYLE.md)
const C = {
  ink: '#3B2A1A', star: '#FFC93C', starEdge: '#E89A0C', starLight: '#FFE7A3', cheek: '#FF8FA3',
  tongue: '#FF6B6B', tear: '#4DABF7', white: '#FFFFFF', night: '#2B2F6B', cap: '#4DABF7',
};
const LINE = 4; // face line width at 240 px

const starPts = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => {
  const a = (-90 + i * 36) * Math.PI / 180, d = i % 2 ? r : R;
  return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
}).join(' ');

const eyes = {
  open: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="9" fill="${C.ink}"/><circle cx="${x + 2.2}" cy="${y - 3.2}" r="2.4" fill="${C.white}"/>`,
  big: (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.ink}"/><circle cx="${x + 3}" cy="${y - 3.5}" r="3" fill="${C.white}"/>`,
  happyClosed: (x, y) => `<path d="M${x - 8} ${y + 3} Q${x} ${y - 9} ${x + 8} ${y + 3}" fill="none" stroke="${C.ink}" stroke-width="${LINE}" stroke-linecap="round"/>`,
  sleepClosed: (x, y) => `<path d="M${x - 8} ${y - 1} Q${x} ${y + 7} ${x + 8} ${y - 1}" fill="none" stroke="${C.ink}" stroke-width="${LINE}" stroke-linecap="round"/>`,
  squint: (x, y) => `<ellipse cx="${x}" cy="${y + 1}" rx="6.5" ry="5" fill="${C.ink}"/><circle cx="${x + 2}" cy="${y - 1}" r="1.8" fill="${C.white}"/>`,
};
const cheeks = (y = 148) => `<ellipse cx="86" cy="${y}" rx="9" ry="5.5" fill="${C.cheek}" opacity=".75"/><ellipse cx="154" cy="${y}" rx="9" ry="5.5" fill="${C.cheek}" opacity=".75"/>`;
const stroke = (d, w = LINE) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const FACES = {
  happy: { hi: 'ख़ुश', en: 'Happy', svg: eyes.open(104, 128) + eyes.open(136, 128) + cheeks() + stroke('M108 147 Q120 160 132 147') },
  laugh: { hi: 'हँसी', en: 'Laughing', svg: eyes.happyClosed(104, 129) + eyes.happyClosed(136, 129) + cheeks() +
    `<path d="M104 145 Q120 147 136 145 Q134 170 120 170 Q106 170 104 145 Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/><path d="M110 162 Q120 156 130 162 Q127 169 120 169 Q113 169 110 162 Z" fill="${C.tongue}"/>` },
  surprised: { hi: 'हैरान', en: 'Surprised', svg: eyes.big(104, 127) + eyes.big(136, 127) + stroke('M96 109 Q104 104 111 108', 3.5) + stroke('M129 108 Q136 104 144 109', 3.5) + cheeks(150) +
    `<ellipse cx="120" cy="155" rx="7" ry="9" fill="${C.ink}"/>` },
  sad: { hi: 'उदास', en: 'Sad', svg: eyes.open(104, 130) + eyes.open(136, 130) + stroke('M95 116 Q102 117 110 112', 3.5) + stroke('M130 112 Q138 117 145 116', 3.5) + cheeks(150) +
    stroke('M109 158 Q120 149 131 158') + `<path d="M96 141 Q92 149 96 152 Q100 149 96 141 Z" fill="${C.tear}"/>` },
  sleepy: { hi: 'नींद', en: 'Sleepy', svg: eyes.sleepClosed(104, 129) + eyes.sleepClosed(136, 129) + cheeks() +
    `<ellipse cx="120" cy="155" rx="9" ry="11" fill="${C.ink}"/><ellipse cx="120" cy="160" rx="5.5" ry="4.5" fill="${C.tongue}"/>` },
  curious: { hi: 'सोच में', en: 'Curious', svg: eyes.open(104, 129) + eyes.squint(136, 129) + stroke('M96 113 Q104 108 111 112', 3.5) + cheeks() +
    stroke('M110 152 Q121 156 131 148') },
};

// Body: a chubby five-point star with soft round tips (thick round strokes), light patch for depth.
const body = (inner) => `<g>
<polygon points="${starPts(120, 128, 86, 47)}" fill="${C.starEdge}" stroke="${C.starEdge}" stroke-width="24" stroke-linejoin="round"/>
<polygon points="${starPts(120, 128, 86, 47)}" fill="${C.star}" stroke="${C.star}" stroke-width="15" stroke-linejoin="round"/>
<ellipse cx="96" cy="98" rx="13" ry="8" fill="${C.starLight}" transform="rotate(-30 96 98)" opacity=".9"/>
${inner}
</g>`;

const svg = (inner, vb = '0 0 240 240', title = 'Taara') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;

const files = {};
for (const [k, f] of Object.entries(FACES)) files[`taara-${k}.svg`] = { label: `${f.hi} · ${f.en}`, group: 'face', svg: svg(body(f.svg), '0 0 240 240', `Taara — ${f.en}`) };

// Poses
const motion = (d) => `<path d="${d}" fill="none" stroke="${C.starEdge}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
files['taara-wave.svg'] = { label: 'हाथ हिलाना · Waving', group: 'pose', svg: svg(
  `<g transform="rotate(-12 120 128)">${body(FACES.happy.svg)}</g>` + motion('M198 40 Q212 52 208 70') + motion('M210 30 Q228 48 222 74'), '0 0 240 240', 'Taara waving') };
files['taara-jump.svg'] = { label: 'कूदना · Jumping', group: 'pose', svg: svg(
  `<ellipse cx="120" cy="250" rx="58" ry="8" fill="${C.ink}" opacity=".12"/><g transform="translate(0 -14)">${body(FACES.laugh.svg)}</g>` + motion('M84 236 L80 248') + motion('M120 240 L120 254') + motion('M156 236 L160 248'), '0 0 240 262', 'Taara jumping') };
files['taara-sleep.svg'] = { label: 'सोना · Sleeping', group: 'pose', svg: svg(
  `<g transform="rotate(14 120 128)">${body(eyes.sleepClosed(104, 129) + eyes.sleepClosed(136, 129) + cheeks() + stroke('M112 150 Q120 155 128 150'))}
<path d="M96 52 Q118 2 150 26 Q130 30 140 60 Q118 46 96 52 Z" fill="${C.cap}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><circle cx="152" cy="24" r="9" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/></g>
<text x="182" y="74" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="26" fill="${C.cap}">z</text><text x="200" y="50" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="34" fill="${C.cap}">Z</text>`, '0 0 240 240', 'Taara sleeping') };

// Friends: simple chibi children, same line weight and face style as Taara.
const kid = ({ skin, skinEdge, hair, shirt, pants, shoe, style, glasses, scale = 1, label, hairAcc }) => {
  const face = `<ellipse cx="86" cy="102" rx="4.5" ry="6" fill="${C.ink}"/><circle cx="87.5" cy="99.5" r="1.6" fill="${C.white}"/>
<ellipse cx="114" cy="102" rx="4.5" ry="6" fill="${C.ink}"/><circle cx="115.5" cy="99.5" r="1.6" fill="${C.white}"/>
<ellipse cx="76" cy="116" rx="7" ry="4" fill="${C.cheek}" opacity=".6"/><ellipse cx="124" cy="116" rx="7" ry="4" fill="${C.cheek}" opacity=".6"/>
${stroke('M91 119 Q100 127 109 119', 3.5)}`;
  const glassesSvg = glasses ? `<g fill="none" stroke="${C.ink}" stroke-width="3"><circle cx="86" cy="102" r="11"/><circle cx="114" cy="102" r="11"/><path d="M97 101 Q100 98 103 101"/></g>` : '';
  const legs = `<rect x="80" y="196" width="17" height="40" rx="8" fill="${pants}"/><rect x="103" y="196" width="17" height="40" rx="8" fill="${pants}"/>
<ellipse cx="86" cy="238" rx="13" ry="7" fill="${shoe}"/><ellipse cx="114" cy="238" rx="13" ry="7" fill="${shoe}"/>`;
  const arms = `<path d="M74 152 Q58 172 62 194" fill="none" stroke="${skin}" stroke-width="14" stroke-linecap="round"/><path d="M126 152 Q142 172 138 194" fill="none" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>`;
  const torso = `<rect x="68" y="138" width="64" height="70" rx="24" fill="${shirt}"/>`;
  const ears = `<circle cx="56" cy="104" r="8" fill="${skin}" stroke="${skinEdge}" stroke-width="2"/><circle cx="144" cy="104" r="8" fill="${skin}" stroke="${skinEdge}" stroke-width="2"/>`;
  const head = `<circle cx="100" cy="98" r="44" fill="${skin}" stroke="${skinEdge}" stroke-width="2"/>`;
  let hairBack = '', hairFront = '';
  if (style === 'short') hairFront = `<path d="M56 98 Q52 50 100 50 Q150 50 144 98 Q140 74 122 70 Q108 80 88 70 Q66 74 56 98 Z" fill="${hair}"/>`;
  if (style === 'pigtails') {
    hairBack = `<circle cx="48" cy="88" r="17" fill="${hair}"/><circle cx="152" cy="88" r="17" fill="${hair}"/>`;
    hairFront = `<path d="M56 96 Q54 52 100 52 Q146 52 144 96 Q130 70 100 72 Q70 70 56 96 Z" fill="${hair}"/>
<circle cx="62" cy="78" r="6" fill="${hairAcc}"/><circle cx="138" cy="78" r="6" fill="${hairAcc}"/>`;
  }
  if (style === 'curly') hairFront = [[62, 80], [72, 62], [90, 52], [110, 52], [128, 62], [138, 80], [80, 66], [100, 60], [120, 66], [54, 96], [146, 96]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${hair}"/>`).join('');
  let headBlock = `${hairBack}${ears}${head}${hairFront}${face}${glassesSvg}`;
  if (style === 'hijab') headBlock = `<path d="M48 104 Q46 44 100 44 Q154 44 152 104 Q156 150 136 160 L64 160 Q44 150 48 104 Z" fill="${hair}"/>
<ellipse cx="100" cy="104" rx="36" ry="40" fill="${skin}" stroke="${skinEdge}" stroke-width="2"/>
<path d="M64 76 Q100 58 136 76" fill="none" stroke="${hairAcc}" stroke-width="5" stroke-linecap="round" opacity=".9"/>${face}`;
  const s = scale, ty = (1 - s) * 248;
  return svg(`<g transform="translate(${(1 - s) * 100} ${ty}) scale(${s})">${legs}${arms}${torso}${headBlock}</g>`, '0 0 200 250', label);
};

const FRIENDS = [
  { id: 'aaru', name: 'आरु · Aaru', note: '5 साल, कहानियों का हीरो · age 5, the hero of the stories',
    p: { skin: '#C68B59', skinEdge: '#A8703F', hair: '#2B1B10', shirt: '#4DABF7', pants: '#3B5BA9', shoe: '#FF6B6B', style: 'short', label: 'Aaru' } },
  { id: 'gudiya', name: 'गुड़िया · Gudiya', note: '3 साल, आरु की ममेरी बहन · age 3, Aaru’s cousin',
    p: { skin: '#E0A878', skinEdge: '#C2895A', hair: '#3A2314', shirt: '#F783AC', pants: '#9775FA', shoe: '#FFC93C', style: 'pigtails', hairAcc: '#FFC93C', scale: 0.86, label: 'Gudiya' } },
  { id: 'zoya', name: 'ज़ोया · Zoya', note: '6 साल, आरु की दोस्त (दुबई) · age 6, Aaru’s friend (Dubai)',
    p: { skin: '#D9A27A', skinEdge: '#B9845E', hair: '#51CF66', shirt: '#FF922B', pants: '#2F9E44', shoe: '#3B2A1A', style: 'hijab', hairAcc: '#FFFFFF', label: 'Zoya' } },
  { id: 'sam', name: 'सैम · Sam', note: '6 साल, आरु का दोस्त (लंदन) · age 6, Aaru’s friend (London)',
    p: { skin: '#7A4A2A', skinEdge: '#5E3820', hair: '#1E120A', shirt: '#51CF66', pants: '#495057', shoe: '#4DABF7', style: 'curly', glasses: true, label: 'Sam' } },
];
for (const f of FRIENDS) files[`friend-${f.id}.svg`] = { label: f.name, note: f.note, group: 'friend', svg: kid(f.p) };

for (const [name, f] of Object.entries(files)) writeFileSync(new URL(name, OUT), f.svg);

// Review sheet (not part of the app)
const cards = (g) => Object.entries(files).filter(([, f]) => f.group === g).map(([n, f]) =>
  `<figure><img src="${n}" alt=""><figcaption><b>${f.label}</b>${f.note ? `<br><small>${f.note}</small>` : ''}</figcaption></figure>`).join('');
const sw = Object.entries({ 'Taara': C.star, 'Taara edge': C.starEdge, 'Ink (lines)': C.ink, 'Cheek': C.cheek, 'Sky': '#4DABF7', 'Coral': '#FF6B6B', 'Leaf': '#51CF66', 'Lavender': '#9775FA', 'Background': '#FFF7E6' })
  .map(([k, v]) => `<div class="sw"><span style="background:${v}"></span>${k}<br><code>${v}</code></div>`).join('');
writeFileSync(new URL('sheet.html', OUT), `<!DOCTYPE html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Taara character sheet — draft</title><style>
body{margin:0;font-family:system-ui,sans-serif;background:#FFF7E6;color:#3B2A1A}main{max-width:980px;margin:auto;padding:20px}
h1{margin:.2em 0}h2{margin-top:1.6em}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
figure{margin:0;background:#fff;border-radius:18px;padding:10px;text-align:center;box-shadow:0 2px 8px #0001}figure img{width:100%;height:150px;object-fit:contain}
figcaption{font-size:14px}.night figure{background:#2B2F6B;color:#fff}.sw{display:inline-block;width:120px;font-size:13px;margin:6px}.sw span{display:block;height:40px;border-radius:10px;border:1px solid #0002}
.note{background:#fff;border-radius:14px;padding:12px 16px}</style></head><body><main>
<h1>⭐ Taara — character sheet (draft for approval)</h1>
<p class="note">Our own drawing, made in code (SVG): small in size, sharp on every screen. Draft 1, 4 Dec 2026. Tell us what to change: shape, colour, faces, names, the friends.</p>
<h2>Taara: 6 expressions</h2><div class="grid">${cards('face')}</div>
<h2>Taara: 3 poses</h2><div class="grid">${cards('pose')}</div>
<h2>On the night sky (bedtime screens)</h2><div class="grid night">${cards('pose').split('</figure>').slice(2, 3).join('</figure>')}</figure>${cards('face').split('</figure>')[0]}</figure></div>
<h2>Taara's friends</h2><div class="grid">${cards('friend')}</div>
<h2>Colours</h2>${sw}
</main></body></html>\n`);
console.log(`wrote ${Object.keys(files).length} SVGs + sheet.html`);
