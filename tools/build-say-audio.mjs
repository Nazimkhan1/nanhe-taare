// Recorded voice for what the app says: gyaan.js content (festival stories, Meethu, bedtime, songs, family, yoga, feelings,
// science, world, ...), the section/tile names and Taara's lines in app.js (N(...) and *Say), and the game lines in khel*.js/ghar.js (L4(...)).
// Any A.say(text) whose exact text has a clip plays the clip (app.js looks it up in audio/say/index.json); else the phone voice.
// Stories with the child's name ({n}) are left out on purpose: one voice for the whole story is better than two.
// Voices: hi Lekha, en Samantha, bn Piya (slowed with ffmpeg like tools/build-lang.mjs).  Usage: node tools/build-say-audio.mjs
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const R = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const G = await import(path.join(R, 'gyaan.js'));
export const clipHash = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
const sentences = (s) => s.split(/(?<=[।.!?…])\s+(?=[^\s])/u); // same as khel2.js
export const norm = (s) => s.trim().replace(/[.।]+$/u, '').trim(); // app.js hashes the same way (a closing full stop does not matter)
const { STORY, STORIES, ...rest } = G; // the bedtime story and "story with my name" carry the child's name: they stay on the phone voice
const PICK = Object.assign({ MEETHU: STORIES.meethu }, rest);
// 4-language tuples written in the app's own files
const q = "'((?:[^'\\\\]|\\\\.)*)'"; const unq = (x) => x.replace(/\\(.)/g, '$1');
const tuples = (file, fn) => [...fs.readFileSync(path.join(R, file), 'utf8').matchAll(new RegExp(`${fn}\\(${q}, ${q}, ${q}, ${q}\\)`, 'g'))].map((m) => m.slice(1, 5).map(unq));
const appSrc = fs.readFileSync(path.join(R, 'app.js'), 'utf8');
const sayKeys = [...appSrc.matchAll(new RegExp(`^\\s+[a-zA-Z]+Say: \\[${q}, ${q}, ${q}, ${q}\\]`, 'gm'))].map((m) => m.slice(1, 5).map(unq));
PICK.APP = [...tuples('app.js', 'N'), ...sayKeys];
PICK.GAMES = ['khel.js', 'khel2.js', 'ghar.js'].flatMap((f) => tuples(f, 'L4'));
const lines = { hi: new Set(), en: new Set(), bn: new Set() };
const add = (v, s) => { if (typeof s !== 'string') return; const x = norm(s); if (!x || /[{}$<>]/.test(x) || !/[\p{L}\p{N}]/u.test(x)) return; lines[v].add(x); const p = sentences(x); if (p.length > 1) p.forEach((y) => norm(y) && lines[v].add(norm(y))); };
const walk = (o) => {
  if (Array.isArray(o) && o.length === 4 && o.every((x) => typeof x === 'string')) { add('hi', o[0]); add('en', o[1]); add('bn', o[3]); return; }
  if (o && typeof o === 'object') Object.values(o).forEach(walk);
};
Object.values(PICK).forEach(walk);
const VOICE = { hi: ['Lekha', '135'], en: ['Samantha', '128'], bn: ['Piya', '118'] };
const dir = path.join(R, 'audio/say'); fs.mkdirSync(dir, { recursive: true });
const index = { hi: [], en: [], bn: [] }; let made = 0;
for (const v of ['hi', 'en', 'bn']) for (const text of lines[v]) {
  const h = clipHash(text); index[v].push(h);
  const mp3 = path.join(dir, `${v}-${h}.mp3`); if (fs.existsSync(mp3)) continue;
  for (const old of [`${text}.`, `${text}।`]) { const f = path.join(dir, `${v}-${clipHash(old)}.mp3`); if (fs.existsSync(f)) { fs.renameSync(f, mp3); break; } } // first version hashed with the full stop
  if (fs.existsSync(mp3)) continue;
  const aiff = '/tmp/nt-say.aiff'; const wav = '/tmp/nt-say.wav';
  execFileSync('say', ['-v', VOICE[v][0], '-r', VOICE[v][1], '-o', aiff, v === 'bn' ? text.replace(/([।!?])\s+/g, '$1 [[slnc 300]] ') : text]);
  let src = aiff;
  if (v === 'bn') { execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', aiff, '-filter:a', 'atempo=0.8', wav]); src = wav; }
  execFileSync('lame', ['--quiet', '-m', 'm', '--resample', '22.05', '-b', '32', src, mp3]);
  made++;
}
fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(index));
console.log({ hi: index.hi.length, en: index.en.length, bn: index.bn.length, recorded: made });
