# Builds data/offline.json: every file the parents' "Download for offline" button should fetch.
# Run again after adding pictures, voices, trips or lessons:  python3 tools/build-offline.py
import json, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rel = lambda p: os.path.relpath(p, R).replace(os.sep, '/')
files = lambda d, ext: sorted(rel(os.path.join(a, f)) for a, _, fs in os.walk(os.path.join(R, d)) for f in fs if f.endswith(ext))
src = ''.join(open(os.path.join(R, f)).read() for f in ('app.js', 'trip.js'))
mods = sorted(set(re.findall(r"import\('\./([a-z0-9]+\.js\?v=\d+)'\)", src)))
css = sorted(set(re.findall(r"['\"]\.?/?([a-z]+\.css\?v=\d+)['\"]", open(os.path.join(R, 'sw.js')).read())))
tv = re.search(r"data/\$\{k\}\.json\?v=(\d+)", src).group(1)
trv = re.search(r"data/trips/\$\{id\}\.json\?v=(\d+)", src).group(1)
data = [f'data/{t}.json?v={tv}' for t in ('hindi', 'bangla', 'english', 'spanish', 'french')]
data += [f'data/trips/{os.path.basename(f)[:-5]}.json?v={trv}' for f in files('data/trips', '.json')]
data += ['data/seekho.json', 'data/gharpar.json?v=1']
data += files('audio/trips', 'index.json') + ['audio/say/index.json']
audio = {}
for f in files('audio', '.mp3'):
    audio.setdefault(f.split('/')[1], []).append(f)
out = {'app': mods + css + data + files('img', '.svg') + files('img', '.png') + files('icons', '.svg') + files('icons', '.png'), 'audio': audio}
json.dump(out, open(os.path.join(R, 'data', 'offline.json'), 'w'), separators=(',', ':'))
print(len(out['app']), {k: len(v) for k, v in audio.items()})
