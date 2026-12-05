// node tools/build-trips.mjs  → writes data/trips/<id>.json and img/trips/<id>/*.svg for trips 2–8
import fs from 'node:fs';
import { page, card, sticker } from './trip-art.mjs';
import { TRIPS } from './trips-data.mjs';
const root = new URL('..', import.meta.url).pathname;
for (const t of TRIPS) {
  const dir = `img/trips/${t.id}/`; fs.mkdirSync(root + dir, { recursive: true });
  t.pages.forEach((p, i) => fs.writeFileSync(`${root}${dir}p${i + 1}.svg`, page(p.bg, i + 1, p.items, p.label)));
  const words = {};
  for (const [k, w] of Object.entries(t.words)) {
    const o = { hi: w.hi, en: w.en, hinglish: w.hinglish };
    if (w.art) { fs.writeFileSync(`${root}${dir}w-${k}.svg`, card(k, w.en, w.art)); o.img = `w-${k}.svg`; }
    if (w.sound) o.sound = w.sound;
    words[k] = o;
  }
  const [se, ring, fill] = t.sticker; fs.writeFileSync(`${root}${dir}sticker.svg`, sticker(t.title.hinglish, se, ring, fill));
  const json = { id: t.id, v: 1, note: 'Story + song text approved by the user 5 Dec 2026 (MY-PLANS/kids-app/drafts/batch-c-trips.md). Made by tools/build-trips.mjs; edit there, not here. Bangla: later, with a native check.',
    title: t.title, dir, cover: 'p1.svg', sticker: 'sticker.svg', value: t.value,
    pages: t.pages.map((p, i) => ({ img: `p${i + 1}.svg`, face: p.face, text: p.text, short: p.short, ask: p.ask })),
    words, learn: t.learn, learnSmall: t.learnSmall, quiz: t.quiz, find: t.find.map(([pp, w]) => ({ page: `${pp}.svg`, word: w })), song: t.song, task: t.task, parents: { ask: t.parents } };
  // checks: every learn/quiz/find word exists and has a picture; every find word is a hotspot on its page
  for (const k of [...t.learn, ...t.learnSmall, ...t.quiz.flatMap((q) => q.opts)]) if (!words[k] || !words[k].img) throw new Error(`${t.id}: word ${k} missing or without picture`);
  for (const f of json.find) { const svg = fs.readFileSync(`${root}${dir}${f.page}`, 'utf8'); if (!svg.includes(`id="hs-${f.word}"`)) throw new Error(`${t.id}: ${f.word} not on ${f.page}`); }
  fs.writeFileSync(`${root}data/trips/${t.id}.json`, JSON.stringify(json));
  console.log(t.id, 'ok', fs.readdirSync(root + dir).length, 'files');
}
