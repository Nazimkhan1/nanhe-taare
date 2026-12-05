// Recorded voice for Taara's trips: every Hindi line in macOS "Lekha" (same voice as the Hindi lessons), every English line in "Samantha".
// Writes audio/trips/<trip>/<hi|en>-<hash>.mp3 and audio/trips/<trip>/index.json (the list of hashes trip.js may play).
// Whole strings and their sentences (the page reader speaks one sentence at a time). Only missing clips are recorded.
// Usage: node tools/build-trip-audio.mjs [trip ...]      (needs macOS `say` and `lame`)
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const R = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
export const clipHash = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
const sentences = (s) => s.split(/(?<=[।!?.…”])\s+(?=\S)/u).filter(Boolean); // same as trip.js
const VOICE = { hi: ['Lekha', '135'], en: ['Samantha', '128'] };
const want = (process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(R, 'data/trips')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)));
let made = 0;
for (const id of want) {
  const trip = JSON.parse(fs.readFileSync(path.join(R, `data/trips/${id}.json`), 'utf8'));
  const lines = { hi: new Set(), en: new Set() };
  const walk = (o, key) => {
    if (!o || typeof o !== 'object' || key === 'note') return;
    // a line with several sentences is recorded sentence by sentence; trip.js plays them one after another
    for (const v of ['hi', 'en']) if (typeof o[v] === 'string' && o[v].trim()) sentences(o[v].trim()).forEach((x) => lines[v].add(x.trim()));
    for (const [k, x] of Object.entries(o)) walk(x, k);
  };
  walk(trip);
  const dir = path.join(R, 'audio/trips', id); fs.mkdirSync(dir, { recursive: true });
  const index = { hi: [], en: [] };
  for (const v of ['hi', 'en']) for (const text of lines[v]) {
    const h = clipHash(text); index[v].push(h);
    const mp3 = path.join(dir, `${v}-${h}.mp3`); if (fs.existsSync(mp3)) continue;
    const aiff = `/tmp/nt-trip-${id}.aiff`;
    execFileSync('say', ['-v', VOICE[v][0], '-r', VOICE[v][1], '-o', aiff, text]);
    execFileSync('lame', ['--quiet', '-m', 'm', '--resample', '22.05', '-b', '32', aiff, mp3]);
    made++;
  }
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(index));
  console.log(id, 'hi', index.hi.length, 'en', index.en.length);
}
console.log('recorded', made);
