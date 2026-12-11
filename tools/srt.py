import json, re
import sys
FILM = sys.argv[1] if len(sys.argv) > 1 else '.'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'film.srt'
W = json.load(open(FILM + '/words.json')); G = json.load(open(FILM + '/gaps.json'))
film = lambda s: s + sum(d for a, d in G if s >= a)
gapid = lambda s: sum(1 for a, d in G if s >= a)
T = []
for x in W:
    w = x['w']
    if T and (re.match(r'^[.,%]', w) or re.match(r'^-\w', w)): T[-1]['w'] += w; T[-1]['e'] = x['e']
    else: T.append(dict(w=w, s=x['s'], e=x['e']))
FIX = json.load(open(FILM + '/srt_fix.json')) if __import__('os').path.exists(FILM + '/srt_fix.json') else []   # [[["asr", "words"], ["fixed", "words"]], …]
for a, b in FIX:
    i = 0
    while i <= len(T) - len(a):
        if [t['w'] for t in T[i:i + len(a)]] == a:
            s, e = T[i]['s'], T[i + len(a) - 1]['e']; n = len(b)
            T[i:i + len(a)] = [dict(w=b[k], s=s + (e - s) * k / n, e=s + (e - s) * (k + 1) / n) for k in range(n)]
        i += 1
cues, cur = [], []
def flush():
    global cur
    if cur: cues.append(cur); cur = []
for t in T:
    if cur and gapid(t['s']) != gapid(cur[0]['s']): flush()
    txt = ' '.join(x['w'] for x in cur + [t])
    if cur and (len(txt) > 84 or t['e'] - cur[0]['s'] > 6.5): flush()
    cur.append(t)
    L = len(' '.join(x['w'] for x in cur)); w = t['w']
    if re.search(r'[.?!]["”]?$', w) or (w.endswith(',') and L > 48): flush()
flush()
def lines(s):
    if len(s) <= 42: return s
    ws = s.split(); best = None
    for k in range(1, len(ws)):
        a, b = ' '.join(ws[:k]), ' '.join(ws[k:]); sc = max(len(a), len(b))
        if best is None or sc < best[0]: best = (sc, a + '\n' + b)
    return best[1]
def ts(x):
    ms = int(round(x * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
out = []
for k, c in enumerate(cues):
    s = film(c[0]['s']); e = film(c[-1]['e']) + .25
    if k + 1 < len(cues): e = min(e, film(cues[k + 1][0]['s']) - .05)
    e = max(e, s + 1.0)
    out.append(f"{k+1}\n{ts(s)} --> {ts(e)}\n{lines(' '.join(x['w'] for x in c))}\n")
open(OUT, 'w').write('\n'.join(out))
print(len(cues), 'cues; longest line', max(len(l) for o in out for l in o.split('\n')[2:]))
