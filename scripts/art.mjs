// Shared drawing kit for Nanhe Taare (our own SVG art, one style): Taara, children, grown-ups, animals, things.
// Every function returns SVG markup in its own box; place it with g(x, y, scale, markup).
export const C = {
  ink: '#3B2A1A', star: '#FFC93C', starEdge: '#E89A0C', starLight: '#FFE7A3', cheek: '#FF8FA3',
  tongue: '#FF6B6B', tear: '#4DABF7', white: '#FFFFFF', night: '#2B2F6B', cap: '#4DABF7',
  sky: '#BDE6FF', sky2: '#E8F6FF', grass: '#8FD694', grass2: '#6CC070', earth: '#E9C48E', wood: '#B7793F', wood2: '#8A5426',
};
export const LINE = 4;
export const g = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) scale(${s})${rot ? ` rotate(${rot})` : ''}">${inner}</g>`;
export const stroke = (d, w = LINE, col = C.ink) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---------- Taara (240 × 240 box, centre 120,128)
const starPts = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => {
  const a = (-90 + i * 36) * Math.PI / 180, d = i % 2 ? r : R;
  return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
}).join(' ');
const eyes = {
  open: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="9" fill="${C.ink}"/><circle cx="${x + 2.2}" cy="${y - 3.2}" r="2.4" fill="${C.white}"/>`,
  big: (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.ink}"/><circle cx="${x + 3}" cy="${y - 3.5}" r="3" fill="${C.white}"/>`,
  happyClosed: (x, y) => stroke(`M${x - 8} ${y + 3} Q${x} ${y - 9} ${x + 8} ${y + 3}`),
  sleepClosed: (x, y) => stroke(`M${x - 8} ${y - 1} Q${x} ${y + 7} ${x + 8} ${y - 1}`),
  squint: (x, y) => `<ellipse cx="${x}" cy="${y + 1}" rx="6.5" ry="5" fill="${C.ink}"/><circle cx="${x + 2}" cy="${y - 1}" r="1.8" fill="${C.white}"/>`,
};
const cheeks = (y = 148) => `<ellipse cx="86" cy="${y}" rx="9" ry="5.5" fill="${C.cheek}" opacity=".75"/><ellipse cx="154" cy="${y}" rx="9" ry="5.5" fill="${C.cheek}" opacity=".75"/>`;
export const FACES = {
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
  asleep: { svg: eyes.sleepClosed(104, 129) + eyes.sleepClosed(136, 129) + cheeks() + stroke('M112 150 Q120 155 128 150') },
};
export const taara = (face = 'happy') => `<polygon points="${starPts(120, 128, 86, 47)}" fill="${C.starEdge}" stroke="${C.starEdge}" stroke-width="24" stroke-linejoin="round"/>
<polygon points="${starPts(120, 128, 86, 47)}" fill="${C.star}" stroke="${C.star}" stroke-width="15" stroke-linejoin="round"/>
<ellipse cx="96" cy="98" rx="13" ry="8" fill="${C.starLight}" transform="rotate(-30 96 98)" opacity=".9"/>${FACES[face].svg}`;
export const nightcap = `<path d="M96 52 Q118 2 150 26 Q130 30 140 60 Q118 46 96 52 Z" fill="${C.cap}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><circle cx="152" cy="24" r="9" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/>`;

// ---------- children (200 × 250 box, feet at y≈245)
// arms: down | up (right arm waves) | give (right arm held out to the right) | hold (both hands together in front) | open (both out)
const ARMS = {
  down: [['M74 152 Q58 172 62 194', [62, 196]], ['M126 152 Q142 172 138 194', [138, 196]]],
  up: [['M74 152 Q58 172 62 194', [62, 196]], ['M126 150 Q152 130 152 100', [152, 96]]],
  give: [['M74 152 Q58 172 62 194', [62, 196]], ['M126 152 Q150 160 172 150', [176, 148]]],
  hold: [['M74 152 Q72 178 92 184', [94, 184]], ['M126 152 Q128 178 108 184', [106, 184]]],
  open: [['M74 152 Q50 150 34 134', [31, 131]], ['M126 152 Q150 150 166 134', [169, 131]]],
  hug: [['M74 152 Q56 166 60 180', [62, 182]], ['M126 152 Q160 150 178 168', [180, 170]]],
};
const kidFace = (mood = 'smile') => {
  const e = mood === 'closed'
    ? stroke('M80 103 Q86 97 92 103', 3) + stroke('M108 103 Q114 97 120 103', 3)
    : `<ellipse cx="86" cy="102" rx="4.5" ry="6" fill="${C.ink}"/><circle cx="87.5" cy="99.5" r="1.6" fill="${C.white}"/><ellipse cx="114" cy="102" rx="4.5" ry="6" fill="${C.ink}"/><circle cx="115.5" cy="99.5" r="1.6" fill="${C.white}"/>`;
  const m = mood === 'laugh'
    ? `<path d="M90 117 Q100 118 110 117 Q108 130 100 130 Q92 130 90 117 Z" fill="${C.ink}"/><path d="M94 125 Q100 121 106 125 Q104 129 100 129 Q96 129 94 125 Z" fill="${C.tongue}"/>`
    : mood === 'o' ? `<ellipse cx="100" cy="121" rx="4" ry="5" fill="${C.ink}"/>`
      : mood === 'closed' ? stroke('M94 120 Q100 124 106 120', 3) : stroke('M91 119 Q100 127 109 119', 3.5);
  return `${e}<ellipse cx="76" cy="116" rx="7" ry="4" fill="${C.cheek}" opacity=".6"/><ellipse cx="124" cy="116" rx="7" ry="4" fill="${C.cheek}" opacity=".6"/>${m}`;
};
export const kid = ({ skin, skinEdge, hair, shirt, pants, shoe, style, glasses, hairAcc, arms = 'down', mood = 'smile', sleeveColor }) => {
  const sl = sleeveColor || skin;
  const legs = `<rect x="80" y="196" width="17" height="40" rx="8" fill="${pants}"/><rect x="103" y="196" width="17" height="40" rx="8" fill="${pants}"/>
<ellipse cx="86" cy="238" rx="13" ry="7" fill="${shoe}"/><ellipse cx="114" cy="238" rx="13" ry="7" fill="${shoe}"/>`;
  const armSvg = ARMS[arms].map(([d, [hx, hy]]) => `<path d="${d}" fill="none" stroke="${sl}" stroke-width="14" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.5" fill="${skin}"/>`).join('');
  const torso = `<rect x="68" y="138" width="64" height="70" rx="24" fill="${shirt}"/>`;
  const ears = `<circle cx="56" cy="104" r="8" fill="${skin}" stroke="${skinEdge}" stroke-width="2"/><circle cx="144" cy="104" r="8" fill="${skin}" stroke="${skinEdge}" stroke-width="2"/>`;
  const head = `<circle cx="100" cy="98" r="44" fill="${skin}" stroke="${skinEdge}" stroke-width="2"/>`;
  let hairBack = '', hairFront = '';
  if (style === 'short') hairFront = `<path d="M56 98 Q52 50 100 50 Q150 50 144 98 Q140 74 122 70 Q108 80 88 70 Q66 74 56 98 Z" fill="${hair}"/>`;
  if (style === 'pigtails') {
    hairBack = `<circle cx="48" cy="88" r="17" fill="${hair}"/><circle cx="152" cy="88" r="17" fill="${hair}"/>`;
    hairFront = `<path d="M56 96 Q54 52 100 52 Q146 52 144 96 Q130 70 100 72 Q70 70 56 96 Z" fill="${hair}"/><circle cx="62" cy="78" r="6" fill="${hairAcc}"/><circle cx="138" cy="78" r="6" fill="${hairAcc}"/>`;
  }
  if (style === 'curly') hairFront = [[62, 80], [72, 62], [90, 52], [110, 52], [128, 62], [138, 80], [80, 66], [100, 60], [120, 66], [54, 96], [146, 96]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${hair}"/>`).join('');
  const glassesSvg = glasses ? `<g fill="none" stroke="${C.ink}" stroke-width="3"><circle cx="86" cy="102" r="11"/><circle cx="114" cy="102" r="11"/><path d="M97 101 Q100 98 103 101"/></g>` : '';
  let headBlock = `${hairBack}${ears}${head}${hairFront}${kidFace(mood)}${glassesSvg}`;
  if (style === 'hijab') headBlock = `<path d="M48 104 Q46 44 100 44 Q154 44 152 104 Q156 150 136 160 L64 160 Q44 150 48 104 Z" fill="${hair}"/>
<ellipse cx="100" cy="104" rx="36" ry="40" fill="${skin}" stroke="${skinEdge}" stroke-width="2"/><path d="M64 76 Q100 58 136 76" fill="none" stroke="${hairAcc}" stroke-width="5" stroke-linecap="round" opacity=".9"/>${kidFace(mood)}`;
  return `${legs}${torso}${armSvg}${headBlock}`;
};
export const KIDS = {
  aaru: { skin: '#C68B59', skinEdge: '#A8703F', hair: '#2B1B10', shirt: '#4DABF7', pants: '#3B5BA9', shoe: '#FF6B6B', style: 'short' },
  gudiya: { skin: '#E0A878', skinEdge: '#C2895A', hair: '#3A2314', shirt: '#F783AC', pants: '#9775FA', shoe: '#FFC93C', style: 'pigtails', hairAcc: '#FFC93C' },
  zoya: { skin: '#D9A27A', skinEdge: '#B9845E', hair: '#51CF66', shirt: '#FF922B', pants: '#2F9E44', shoe: '#3B2A1A', style: 'hijab', hairAcc: '#FFFFFF' },
  sam: { skin: '#7A4A2A', skinEdge: '#5E3820', hair: '#1E120A', shirt: '#51CF66', pants: '#495057', shoe: '#4DABF7', style: 'curly', glasses: true },
};

// ---------- grown-ups (200 × 330 box, feet at y≈325). who: nani | nana. arms: down | bless | hug | wave | open
export const elder = (who, arms = 'down', mood = 'smile', only = '') => {
  const skin = who === 'nani' ? '#C98E62' : '#B97F55', edge = who === 'nani' ? '#A9714A' : '#99653F';
  const A = {
    down: [['M66 150 Q50 190 56 228', [56, 232]], ['M134 150 Q150 190 144 228', [144, 232]]],
    bless: [['M66 150 Q50 190 56 228', [56, 232]], ['M134 150 Q172 150 190 128', [194, 124]]],
    hug: [['M66 150 Q70 200 120 214', [124, 214]], ['M134 150 Q168 186 150 214', [146, 216]]],
    wave: [['M66 150 Q50 190 56 228', [56, 232]], ['M134 148 Q164 120 160 84', [160, 80]]],
    open: [['M66 150 Q40 160 26 140', [22, 136]], ['M134 150 Q160 160 174 140', [178, 136]]],
  }[arms];
  const sleeve = who === 'nani' ? '#E8590C' : '#F4E9D8';
  const armSvg = A.map(([d, [hx, hy]]) => `<path d="${d}" fill="none" stroke="${sleeve}" stroke-width="17" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="9" fill="${skin}"/>`).join('');
  if (only === 'arms') return armSvg; // drawn again on top when hugging a child
  const face = `<g transform="translate(0 -18)">${kidFace(mood)}</g>`;
  const glasses = `<g fill="none" stroke="${C.ink}" stroke-width="3"><circle cx="86" cy="84" r="11"/><circle cx="114" cy="84" r="11"/><path d="M97 83 Q100 80 103 83"/></g>`;
  if (who === 'nani') {
    return `<path d="M60 150 Q100 128 140 150 L160 318 L40 318 Z" fill="#FF922B"/>
<path d="M52 300 L148 300 L152 318 L48 318 Z" fill="#C2255C"/>
<path d="M64 150 Q104 170 146 300 L126 304 Q96 196 60 168 Z" fill="#C2255C"/>
<ellipse cx="78" cy="322" rx="15" ry="6" fill="${C.wood2}"/><ellipse cx="122" cy="322" rx="15" ry="6" fill="${C.wood2}"/>
${armSvg}
<circle cx="100" cy="36" r="20" fill="#D9D9D9" stroke="#BDBDBD" stroke-width="2"/>
<circle cx="56" cy="86" r="8" fill="${skin}" stroke="${edge}" stroke-width="2"/><circle cx="144" cy="86" r="8" fill="${skin}" stroke="${edge}" stroke-width="2"/>
<circle cx="100" cy="80" r="44" fill="${skin}" stroke="${edge}" stroke-width="2"/>
<path d="M56 82 Q54 38 100 38 Q146 38 144 82 Q134 56 100 56 Q66 56 56 82 Z" fill="#E6E6E6" stroke="#C7C7C7" stroke-width="2"/>
<path d="M98 40 L102 40 L101 58 L99 58 Z" fill="#C7C7C7"/>
${face}<circle cx="100" cy="64" r="4" fill="#E03131"/>${glasses}
<path d="M54 120 Q60 72 74 52 Q58 60 48 90 Q44 112 54 120 Z" fill="#C2255C" opacity=".95"/>`;
  }
  return `<rect x="80" y="250" width="18" height="66" rx="8" fill="#F8F9FA" stroke="#DEE2E6" stroke-width="2"/><rect x="102" y="250" width="18" height="66" rx="8" fill="#F8F9FA" stroke="#DEE2E6" stroke-width="2"/>
<ellipse cx="86" cy="320" rx="15" ry="7" fill="${C.wood2}"/><ellipse cx="114" cy="320" rx="15" ry="7" fill="${C.wood2}"/>
<path d="M62 136 Q100 124 138 136 L146 270 L54 270 Z" fill="#F4E9D8" stroke="#E2D3BD" stroke-width="2"/>
<path d="M100 132 L100 176" stroke="#C9B79C" stroke-width="3"/><circle cx="100" cy="148" r="2.5" fill="#C9B79C"/><circle cx="100" cy="162" r="2.5" fill="#C9B79C"/>
<path d="M54 140 Q100 158 146 140 L146 160 Q100 178 54 160 Z" fill="#74C0FC" opacity=".9"/>
${armSvg}
<circle cx="56" cy="86" r="8" fill="${skin}" stroke="${edge}" stroke-width="2"/><circle cx="144" cy="86" r="8" fill="${skin}" stroke="${edge}" stroke-width="2"/>
<circle cx="100" cy="80" r="44" fill="${skin}" stroke="${edge}" stroke-width="2"/>
<path d="M57 86 Q52 54 72 46 Q66 64 70 80 Z" fill="#E6E6E6"/><path d="M143 86 Q148 54 128 46 Q134 64 130 80 Z" fill="#E6E6E6"/>
${face}${glasses}
<path d="M84 98 Q92 92 100 97 Q108 92 116 98 Q110 104 100 101 Q90 104 84 98 Z" fill="#F1F3F5" stroke="#CED4DA" stroke-width="1.5"/>`;
};

// ---------- animals and things
export const cow = (eating = false) => `<g>
<path d="M250 112 Q262 140 252 170" fill="none" stroke="#F1F3F5" stroke-width="6" stroke-linecap="round"/><circle cx="252" cy="172" r="7" fill="${C.wood2}"/>
<rect x="88" y="150" width="20" height="58" rx="8" fill="#F8F9FA" stroke="#CED4DA" stroke-width="2"/><rect x="118" y="150" width="20" height="58" rx="8" fill="#F8F9FA" stroke="#CED4DA" stroke-width="2"/>
<rect x="196" y="150" width="20" height="58" rx="8" fill="#F8F9FA" stroke="#CED4DA" stroke-width="2"/><rect x="226" y="150" width="20" height="58" rx="8" fill="#F8F9FA" stroke="#CED4DA" stroke-width="2"/>
<rect x="86" y="200" width="24" height="12" rx="5" fill="${C.ink}"/><rect x="116" y="200" width="24" height="12" rx="5" fill="${C.ink}"/><rect x="194" y="200" width="24" height="12" rx="5" fill="${C.ink}"/><rect x="224" y="200" width="24" height="12" rx="5" fill="${C.ink}"/>
<ellipse cx="168" cy="130" rx="92" ry="52" fill="#F8F9FA" stroke="#CED4DA" stroke-width="2"/>
<path d="M150 86 Q176 78 196 96 Q192 122 168 122 Q146 116 150 86 Z" fill="#C08552"/><path d="M212 136 Q236 132 240 154 Q222 170 206 158 Z" fill="#C08552"/>
<ellipse cx="160" cy="170" rx="16" ry="9" fill="#FFC9D6"/>
<g transform="translate(0 ${eating ? 26 : 0})">
<path d="M58 50 Q46 32 56 22" fill="none" stroke="#E9C48E" stroke-width="7" stroke-linecap="round"/><path d="M108 50 Q120 32 110 22" fill="none" stroke="#E9C48E" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="38" cy="70" rx="20" ry="10" fill="#F8F9FA" stroke="#CED4DA" stroke-width="2" transform="rotate(-20 38 70)"/><ellipse cx="128" cy="70" rx="20" ry="10" fill="#F8F9FA" stroke="#CED4DA" stroke-width="2" transform="rotate(20 128 70)"/>
<ellipse cx="83" cy="86" rx="42" ry="44" fill="#F8F9FA" stroke="#CED4DA" stroke-width="2"/>
<path d="M70 50 Q84 40 98 52 Q92 70 80 66 Z" fill="#C08552"/>
<ellipse cx="83" cy="118" rx="32" ry="20" fill="#FFC9D6"/><ellipse cx="72" cy="118" rx="4" ry="5" fill="#C2255C"/><ellipse cx="94" cy="118" rx="4" ry="5" fill="#C2255C"/>
<ellipse cx="68" cy="88" rx="5" ry="7" fill="${C.ink}"/><circle cx="70" cy="85" r="2" fill="#fff"/><ellipse cx="98" cy="88" rx="5" ry="7" fill="${C.ink}"/><circle cx="100" cy="85" r="2" fill="#fff"/>
</g></g>`; // box ≈ 0..270 × 0..215, head on the left

export const roti = `<circle cx="50" cy="50" r="40" fill="#F3D9A4" stroke="#D9A85B" stroke-width="3"/>
<circle cx="36" cy="40" r="5" fill="#C98A3D" opacity=".7"/><circle cx="60" cy="34" r="4" fill="#C98A3D" opacity=".6"/><circle cx="64" cy="60" r="6" fill="#C98A3D" opacity=".6"/><circle cx="40" cy="64" r="3.5" fill="#C98A3D" opacity=".7"/>`; // 100 box
export const laddoo = (x = 50, y = 50, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFA94D" stroke="#E8590C" stroke-width="2.5"/>
${[[-8, -6], [6, -9], [9, 5], [-4, 8], [0, -1], [-11, 3]].map(([a, b]) => `<circle cx="${x + a * r / 22}" cy="${y + b * r / 22}" r="${1.8 * r / 22}" fill="#E8590C" opacity=".7"/>`).join('')}
<ellipse cx="${x - 8 * r / 22}" cy="${y - 9 * r / 22}" rx="${5 * r / 22}" ry="${3 * r / 22}" fill="#FFE3C2" opacity=".8"/>`;
export const plate = (n = 5) => `<ellipse cx="100" cy="70" rx="90" ry="26" fill="#DEE2E6" stroke="#ADB5BD" stroke-width="3"/><ellipse cx="100" cy="66" rx="72" ry="18" fill="#F1F3F5"/>
${[[62, 52], [92, 48], [122, 52], [77, 34], [107, 34]].slice(0, n).map(([x, y]) => laddoo(x, y, 20)).join('')}`; // 200 × 100
export const kite = (c1 = '#FF6B6B', c2 = '#FFC93C') => `<path d="M50 4 L92 50 L50 104 L8 50 Z" fill="${c1}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
<path d="M50 4 L92 50 L50 50 Z" fill="${c2}"/><path d="M8 50 L50 50 L50 104 Z" fill="${c2}"/><path d="M50 4 L50 104 M8 50 L92 50" stroke="${C.ink}" stroke-width="2"/>
<path d="M50 104 Q42 122 54 136 Q64 150 52 164" fill="none" stroke="${C.ink}" stroke-width="2"/><path d="M44 126 L56 120 L54 132 Z" fill="${c1}"/><path d="M48 154 L60 148 L58 160 Z" fill="${c2}"/>`; // 100 × 170, string from 50,50
export const spool = `<rect x="10" y="20" width="60" height="40" rx="6" fill="#FFD8A8" stroke="${C.wood2}" stroke-width="3"/><rect x="4" y="12" width="72" height="10" rx="4" fill="${C.wood}"/><rect x="4" y="58" width="72" height="10" rx="4" fill="${C.wood}"/>
<path d="M14 30 L66 30 M14 38 L66 38 M14 46 L66 46" stroke="#E03131" stroke-width="2.5"/>`; // 80 × 80
export const moon = (r = 60) => `<circle cx="${r}" cy="${r}" r="${r}" fill="#FFF3BF" stroke="#FCC419" stroke-width="3"/>
<circle cx="${r * 0.65}" cy="${r * 0.7}" r="${r * 0.14}" fill="#FFE066"/><circle cx="${r * 1.3}" cy="${r * 1.2}" r="${r * 0.18}" fill="#FFE066"/><circle cx="${r * 1.15}" cy="${r * 0.55}" r="${r * 0.09}" fill="#FFE066"/>`;
export const cloud = (w = 120) => `<g fill="#FFFFFF"><ellipse cx="${w * 0.5}" cy="34" rx="${w * 0.5}" ry="20"/><circle cx="${w * 0.33}" cy="24" r="${w * 0.2}"/><circle cx="${w * 0.6}" cy="18" r="${w * 0.24}"/></g>`;
export const plane = (night = false) => `<path d="M30 70 Q30 46 70 44 L250 44 Q300 46 310 70 Q300 94 250 96 L70 96 Q30 94 30 70 Z" fill="${night ? '#E9ECEF' : '#FFFFFF'}" stroke="#ADB5BD" stroke-width="3"/>
<path d="M250 44 Q300 46 310 70 L276 70 Q270 52 250 50 Z" fill="#74C0FC"/>
<path d="M40 50 L22 8 L56 8 L84 46 Z" fill="${C.tongue}" stroke="${C.ink}" stroke-width="2"/>
<path d="M150 82 L120 140 L160 140 L200 84 Z" fill="${C.tongue}" stroke="${C.ink}" stroke-width="2"/>
${[90, 122, 154, 186, 218].map((x) => `<circle cx="${x}" cy="66" r="10" fill="${night ? '#FFE066' : '#D0EBFF'}" stroke="#495057" stroke-width="2"/>`).join('')}
<path d="M34 76 L310 76" stroke="${C.tongue}" stroke-width="5"/>`; // 320 × 150, nose to the right
export const house = `<rect x="20" y="70" width="260" height="160" fill="#FFD8A8" stroke="${C.wood2}" stroke-width="3"/>
<rect x="10" y="58" width="280" height="18" rx="4" fill="#E8590C"/><g fill="#FF922B">${[20, 60, 100, 140, 180, 220, 260].map((x) => `<rect x="${x}" y="44" width="22" height="16" rx="3"/>`).join('')}</g>
<path d="M120 230 L120 150 Q150 120 180 150 L180 230 Z" fill="#339AF0" stroke="${C.ink}" stroke-width="3"/><path d="M150 132 L150 230" stroke="${C.ink}" stroke-width="2"/><circle cx="142" cy="190" r="3" fill="#FFC93C"/><circle cx="158" cy="190" r="3" fill="#FFC93C"/>
<rect x="44" y="110" width="50" height="46" rx="6" fill="#74C0FC" stroke="${C.ink}" stroke-width="3"/><path d="M69 110 L69 156 M44 133 L94 133" stroke="${C.ink}" stroke-width="2"/>
<rect x="206" y="110" width="50" height="46" rx="6" fill="#74C0FC" stroke="${C.ink}" stroke-width="3"/><path d="M231 110 L231 156 M206 133 L256 133" stroke="${C.ink}" stroke-width="2"/>
<path d="M120 150 Q150 120 180 150" fill="none" stroke="#FFC93C" stroke-width="5"/>
<g fill="#40C057">${[124, 134, 144, 154, 164, 174].map((x, i) => `<path d="M${x} 150 L${x + 5} 140 L${x + 10} 150 Z" transform="translate(0 ${i % 2 ? -4 : 0})"/>`).join('')}</g>`; // 300 × 230 (toran over the door)
export const tulsi = `<path d="M10 60 L70 60 L62 100 L18 100 Z" fill="#E8590C" stroke="${C.wood2}" stroke-width="3"/><rect x="6" y="54" width="68" height="10" rx="3" fill="#FF922B"/>
<g fill="#40C057">${[[40, 20], [26, 34], [54, 34], [32, 48], [48, 48], [40, 4]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 10}" rx="9" ry="6"/>`).join('')}</g><path d="M40 60 L40 12" stroke="#2F9E44" stroke-width="3"/>`; // 80 × 100
export const charpai = `<rect x="10" y="20" width="260" height="56" rx="6" fill="#FFE8CC" stroke="${C.wood2}" stroke-width="4"/>
<path d="${Array.from({ length: 12 }, (_, i) => `M${24 + i * 21} 22 L${10 + i * 21} 74`).join(' ')}" stroke="#E9C48E" stroke-width="3"/>
<rect x="14" y="70" width="14" height="44" rx="4" fill="${C.wood}"/><rect x="252" y="70" width="14" height="44" rx="4" fill="${C.wood}"/>`; // 280 × 120
export const suitcase = `<rect x="6" y="22" width="88" height="66" rx="10" fill="#FF922B" stroke="${C.ink}" stroke-width="3"/><path d="M36 22 L36 10 L64 10 L64 22" fill="none" stroke="${C.ink}" stroke-width="5"/>
<path d="M30 22 L30 88 M70 22 L70 88" stroke="#E8590C" stroke-width="5"/><circle cx="22" cy="80" r="0"/>`; // 100 × 92
export const heart = (c = '#FF6B6B') => `<path d="M50 88 Q10 60 12 34 Q14 12 34 12 Q46 12 50 26 Q54 12 66 12 Q86 12 88 34 Q90 60 50 88 Z" fill="${c}" stroke="${C.ink}" stroke-width="3"/>`; // 100 box
export const sparkle = (x, y, s = 1, c = '#FFC93C') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10 Q2 -2 10 0 Q2 2 0 10 Q-2 2 -10 0 Q-2 -2 0 -10 Z" fill="${c}"/>`;
export const rooster = `<path d="M70 60 Q100 40 104 80 Q100 110 70 110 Q44 106 44 84 Q46 64 70 60 Z" fill="#FFF4E6" stroke="${C.ink}" stroke-width="2"/>
<path d="M44 86 Q20 60 30 40 Q40 66 52 70 Z" fill="#2F9E44"/><path d="M40 80 Q14 70 18 50 Q34 72 48 78 Z" fill="#1971C2"/>
<circle cx="96" cy="50" r="18" fill="#FFF4E6" stroke="${C.ink}" stroke-width="2"/><path d="M86 34 Q90 22 96 32 Q100 20 106 32 Q110 24 112 38 Z" fill="#E03131"/>
<path d="M112 50 L124 54 L112 58 Z" fill="#FCC419"/><path d="M104 62 Q108 72 102 74 Q98 68 104 62 Z" fill="#E03131"/><circle cx="100" cy="47" r="3" fill="${C.ink}"/>
<path d="M66 110 L64 128 M80 110 L80 128" stroke="#FCC419" stroke-width="4" stroke-linecap="round"/>`; // 130 × 130

// crop part of a drawing: place the box `vb` (x y w h in the drawing) at x,y with size w×h
export const crop = (x, y, w, h, vb, inner) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" overflow="hidden">${inner}</svg>`;
export const hs = (id, inner) => `<g id="hs-${id}" class="hs">${inner}</g>`; // a tappable story word in a scene
