// Taara character sheet (E1, KIDS-APP-PLAN §17.4): our own SVG art, no copied shapes.
// node scripts/gen-taara.mjs → img/taara/*.svg + img/taara/sheet.html (open the sheet in a browser to review).
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT = new URL('../img/taara/', import.meta.url);
mkdirSync(OUT, { recursive: true });

import { C, FACES as ALL_FACES, taara, nightcap, kid as kidArt, KIDS, stroke } from './art.mjs';

const FACES = Object.fromEntries(Object.entries(ALL_FACES).filter(([k]) => k !== 'asleep'));
const body = (inner) => `<g>${inner}</g>`;
const face = (k) => taara(k);
const svg = (inner, vb = '0 0 240 240', title = 'Taara') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;

const files = {};
for (const [k, f] of Object.entries(FACES)) files[`taara-${k}.svg`] = { label: `${f.hi} · ${f.en}`, group: 'face', svg: svg(face(k), '0 0 240 240', `Taara — ${f.en}`) };

// Poses
const motion = (d) => `<path d="${d}" fill="none" stroke="${C.starEdge}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
files['taara-wave.svg'] = { label: 'हाथ हिलाना · Waving', group: 'pose', svg: svg(
  `<g transform="rotate(-12 120 128)">${face('happy')}</g>` + motion('M198 40 Q212 52 208 70') + motion('M210 30 Q228 48 222 74'), '0 0 240 240', 'Taara waving') };
files['taara-jump.svg'] = { label: 'कूदना · Jumping', group: 'pose', svg: svg(
  `<ellipse cx="120" cy="250" rx="58" ry="8" fill="${C.ink}" opacity=".12"/><g transform="translate(0 -14)">${face('laugh')}</g>` + motion('M84 236 L80 248') + motion('M120 240 L120 254') + motion('M156 236 L160 248'), '0 0 240 262', 'Taara jumping') };
files['taara-sleep.svg'] = { label: 'सोना · Sleeping', group: 'pose', svg: svg(
  `<g transform="rotate(14 120 128)">${face('asleep')}${nightcap}</g>
<text x="182" y="74" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="26" fill="${C.cap}">z</text><text x="200" y="50" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="34" fill="${C.cap}">Z</text>`, '0 0 240 240', 'Taara sleeping') };

// Friends: from the shared art kit (scripts/art.mjs); Gudiya is drawn smaller (she is 3).
const kid = ({ scale = 1, label, ...p }) => { const ty = (1 - scale) * 248; return svg(`<g transform="translate(${(1 - scale) * 100} ${ty}) scale(${scale})">${kidArt(p)}</g>`, '0 0 200 250', label); };

const FRIENDS = [
  { id: 'aaru', name: 'आरु · Aaru', note: '5 साल, कहानियों का हीरो · age 5, the hero of the stories',
    p: { ...KIDS.aaru, label: 'Aaru' } },
  { id: 'gudiya', name: 'गुड़िया · Gudiya', note: '3 साल, आरु की ममेरी बहन · age 3, Aaru’s cousin',
    p: { ...KIDS.gudiya, scale: 0.86, label: 'Gudiya' } },
  { id: 'zoya', name: 'ज़ोया · Zoya', note: '6 साल, आरु की दोस्त (दुबई) · age 6, Aaru’s friend (Dubai)',
    p: { ...KIDS.zoya, label: 'Zoya' } },
  { id: 'sam', name: 'सैम · Sam', note: '6 साल, आरु का दोस्त (लंदन) · age 6, Aaru’s friend (London)',
    p: { ...KIDS.sam, label: 'Sam' } },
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
