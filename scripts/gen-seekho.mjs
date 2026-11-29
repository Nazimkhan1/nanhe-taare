// Seekho data from nextgrade-site's kids sets (re-use, not rebuild): node scripts/gen-seekho.mjs [path-to-nextgrade-site]
// Writes data/seekho.json — per set, per language: big text, small text, words to speak, recorded clip URL on nextgrade.in.
import { writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
const SITE = resolve(process.argv[2] || '../nextgrade-site');
const NG = 'https://nextgrade.in';
const { KIDS_SETS } = await import(join(SITE, 'src/kids.mjs'));
// sets for ages 2–7, in the order the tiles show them; [slug, max items]
const PICK = [['abc'], ['hindi-varnamala'], ['bangla-bornomala'], ['ginti', 20], ['colours'], ['shapes'], ['fruits'], ['vegetables'], ['animals'], ['birds'], ['flowers'], ['body-parts'], ['vehicles'], ['week-days'], ['months']];
const SPK = { hi: { say: 'hi', sub: 'en', al: 'hi' }, hinglish: { say: 'hi', sub: 'en', al: 'hi' }, bn: { say: 'bn', sub: 'en', al: 'bn' }, en: { say: 'en', sub: 'hi', al: 'en' } };
const kslug = (x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Small children recognise an animal from its whole body, not a face-only emoji: use the full-body emoji, or our own
// full-body picture (img/kids/*.svg, drawn for this app) where no full-body emoji exists.
const FULL = { '🐶': '🐕', '🐱': '🐈', '🐯': '🐅', '🐰': '🐇', '🐭': '🐁', '🐴': '🐎', '🐵': '🐒', '🦁': { img: 'img/kids/lion.svg' }, '🐻': { img: 'img/kids/bear.svg' }, '🦊': { img: 'img/kids/fox.svg' }, '🐸': { img: 'img/kids/frog.svg' }, '🦓': { img: 'img/kids/zebra.svg' } };
const full = (e) => { const f = FULL[e]; return f === undefined ? { e } : typeof f === 'string' ? { e: f } : { ...f }; };
const pic = (e) => { const m = /src="([^"]+)"/.exec(e || ''); return m ? { img: NG + m[1] } : full(e); };
let missing = 0;
const clip = (rel) => { if (!existsSync(join(SITE, 'src', rel))) missing++; return NG + rel; };
const out = PICK.map(([slug, max]) => {
  const s = KIDS_SETS.find((x) => x.slug === slug);
  if (!s) throw new Error(`no kids set ${slug}`);
  const items = s.items.slice(0, max || s.items.length).map((it, i) => {
    if (s.fixedLang) { // letters: same card in every language, spoken in the set's own language
      const one = { big: it.letter, sub: it.word || '', say: it.speak || it.letter, audio: clip(`/assets/kids-audio/${s.fixedLang}/${slug}-${i}.mp3`), vl: s.fixedLang };
      return { ...pic(it.emoji), hi: one, en: one, hinglish: one, bn: one };
    }
    const per = {};
    for (const [code, k] of Object.entries(SPK)) per[code] = { big: it[k.say], sub: it[k.sub] || '', say: it[k.say], audio: clip(`/assets/kids-audio/${k.al}/${slug}-${kslug(it.en)}.mp3`), vl: k.al };
    if (it.emojiBn) { const f = full(it.emojiBn); if (f.img) per.bn.img = f.img; else per.bn.e = f.e; }
    return { ...pic(it.emoji), ...per };
  });
  return { slug, emoji: s.emoji, name: s.name, items };
});
writeFileSync('data/seekho.json', JSON.stringify(out));
console.log(`${out.length} sets, ${out.reduce((n, s) => n + s.items.length, 0)} cards, ${missing} clips missing`);
