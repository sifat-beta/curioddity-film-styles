"""CuriOddity Paper Lab mix — voice + score + foley → out/mix.wav (48 kHz stereo).
Voice: audio/vo.wav, with the cut list applied (CUTS: spans of the recording removed from the film; film time = vo time − cut before it).
Score: score.json from gen_score.py (moods per chapter); ducked ~11 dB under the voice.
Foley: procedural, from out/events.json; noisy sounds sit on their own bus (speech-band dip, −12 dB, extra duck under the voice).
"""
import os, sys, json, numpy as np, soundfile as sf
from math import gcd
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ.get('LIB') or next((p for p in [os.environ.get('CURIODDITY_LIB'), os.path.expanduser('~/lemo-opuscar-curioddity'), os.path.expanduser('~/lemo-opuscar')] if p and os.path.isdir(p)), ''); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, whoosh, compress
from core.audio import sampler as SM

EVJ = json.load(open(os.path.join(HERE, 'events.json'))); EV, DUR = EVJ['ev'], EVJ['dur']
CUTS = json.load(open(os.path.join(HERE, 'cuts.json'))); GAPS = json.load(open(os.path.join(HERE, 'gaps.json')))
N = int(round(DUR * SR)); rng = np.random.default_rng(7)
tt = lambda d: np.arange(int(round(d * SR))) / SR
def buf(): return np.zeros((N, 2), np.float32)
def db(x): return 10 ** (x / 20)
def nz(d): return rng.standard_normal(int(round(d * SR)))
def put(dst, x, t, g=1.0, pan=0.0):
    i = int(round(t * SR)); x = np.asarray(x, np.float32)
    if i < 0: x = x[-i:]; i = 0
    if i >= N or len(x) == 0: return
    n = min(len(x), N - i); l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    if x.ndim == 1: dst[i:i + n, 0] += x[:n] * g * l * 1.414; dst[i:i + n, 1] += x[:n] * g * r * 1.414
    else: dst[i:i + n] += x[:n] * g

# ---------- voice (with cuts) ----------
y, sr = sf.read(os.path.join(HERE, 'audio', 'vo.wav')); y = y.mean(1) if y.ndim > 1 else y
if sr != SR: k = gcd(sr, SR); y = resample_poly(y.astype(np.float32), SR // k, sr // k)
keep, last = [], 0.0
for a, b in CUTS:
    seg_ = y[int(last * SR):int(a * SR)]; keep.append(seg_)
    last = b
keep.append(y[int(last * SR):])
fade = int(.012 * SR)
for k in range(len(keep)):                                         # tiny fades at every cut point
    s = keep[k]
    if len(s) > 2 * fade:
        if k > 0: s[:fade] *= np.linspace(0, 1, fade)
        if k < len(keep) - 1: s[-fade:] *= np.linspace(1, 0, fade)
v = np.concatenate(keep).astype(np.float32)
# chapter cards: silence inserted at recording times (no cuts in this film, so recording time = film time before the first gap)
assert not CUTS or not GAPS, 'cuts and gaps together are not supported'
if GAPS:
    parts, last = [], 0
    for a, d in sorted(GAPS):
        i = int(round(a * SR)); parts += [v[last:i], np.zeros(int(round(d * SR)), np.float32)]; last = i
    parts.append(v[last:]); v = np.concatenate(parts)
vox = buf(); put(vox, v, 0.0)
# voice envelope (for ducking)
env = np.abs(v); blk = 480; e = np.array([env[i:i + blk].max() if i < len(env) else 0 for i in range(0, N, blk)])
e = np.convolve(e, np.ones(12) / 12, 'same'); e = e / (np.percentile(e[e > 0], 95) + 1e-9); speech = np.clip(e * 2.2, 0, 1)
speech = np.repeat(speech, blk)[:N]; speech = np.pad(speech, (0, max(0, N - len(speech))))
def smooth(m, att=.05, rel=.35):
    o = np.zeros(len(m) // 480 + 1); v_ = 0.0; a, r = np.exp(-480 / (att * SR)), np.exp(-480 / (rel * SR))
    for i in range(len(o)):
        x = m[i * 480:(i + 1) * 480].max() if i * 480 < len(m) else 0; c = a if x > v_ else r; v_ = x + (v_ - x) * c; o[i] = v_
    return np.repeat(o, 480)[:len(m)]
duck = smooth(speech)

# ---------- foley ----------
fol, noisy = buf(), buf()
def tick(v=1.0, f=1.0):
    d = .03; t = tt(d); return (np.sin(2 * np.pi * 3200 * f * t) * np.exp(-t / .004) + hp(nz(d), 4000) * np.exp(-t / .0015) * .4) * v
def thud(v=1.0, f=60):
    d = .5; t = tt(d); return (np.sin(2 * np.pi * f * t * (1 + .6 * np.exp(-t / .03))) * np.exp(-t / .12) + lp(nz(d), 300) * np.exp(-t / .03) * .5) * v
def boom(v=1.0):
    d = 2.2; t = tt(d); x = np.sin(2 * np.pi * 42 * t * (1 + .9 * np.exp(-t / .05))) * np.exp(-t / .5) + lp(nz(d), 200) * np.exp(-t / .35) * .6
    return x * v
def crack(v=1.0):
    d = .4; t = tt(d); x = hp(nz(d), 1800) * np.exp(-t / .006) * 1.3
    for k in range(7):
        s = int((.01 + k * .03) * SR); c = hp(nz(.01), 2500) * np.exp(-tt(.01) / .002) * (.6 - k * .07); x[s:s + len(c)] += c
    return x * v
def clink(v=1.0, f=1.0):
    d = .6; t = tt(d); return sum(a * np.sin(2 * np.pi * fr * f * t) * np.exp(-t / tau) for fr, a, tau in [(2300, .6, .12), (3650, .45, .08), (5200, .3, .05), (1180, .3, .15)]) * v
def riser(d=1.2, v=1.0):
    t = tt(d); n = nz(d); out = np.zeros_like(n)
    for i in range(0, len(n), 480):
        hi = min(len(n), i + 480); f = 400 + 4000 * (i / len(n)) ** 2; out[i:hi] = bp(n[max(0, i - 2000):hi], f * .8, f * 1.25)[-(hi - i):]
    return out * (t / d) ** 2 * v
def blip(v=1.0, f=880):
    d = .12; t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-t / .03) * v
def keys(n, v=1.0):                                   # typing: n soft key clicks
    d = n * .07 + .1; x = np.zeros(int(d * SR))
    for k in range(n):
        s = int((k * .07 + rng.random() * .02) * SR); c = (bp(nz(.025), 1500, 5000) * np.exp(-tt(.025) / .004)) * (.6 + .4 * rng.random()); x[s:s + len(c)] += c[:len(x) - s]
    return x * v
NOTE = lambda p: SM.note('glockenspiel', p, .4, vel=.5)
for ev in sorted(EV, key=lambda e: e['t']):
    ty, t0, pan = ev['type'], ev['t'], ev.get('pan', 0)
    if ty == 'whoosh': put(noisy, whoosh(ev.get('d', .35), 1.0), t0 - ev.get('d', .35) * .5, .22 if ev.get('soft') else .35, pan)
    elif ty == 'pop': put(fol, SM.note('marimba', ev.get('p', 'E5'), .5, vel=.6), t0, ev.get('v', .3), pan)
    elif ty == 'write': put(noisy, bp(nz(ev.get('d', .3)), 2000, 6000) * np.sin(np.pi * tt(ev.get('d', .3)) / ev.get('d', .3)) * .3, t0, .25, pan)
    elif ty == 'hush': pass
    elif ty == 'tick': put(fol, tick(1.0, ev.get('f', 1.0)), t0, ev.get('v', .12), pan)
    elif ty == 'thud': put(fol, thud(1.0, ev.get('f', 60)), t0, ev.get('v', .5), pan)
    elif ty == 'boom': put(fol, boom(1.0), t0, ev.get('v', .55), pan)
    elif ty == 'crack': put(noisy, crack(1.0), t0, ev.get('v', .5), pan)
    elif ty == 'clink': put(fol, clink(1.0, ev.get('f', 1.0)), t0, ev.get('v', .14), pan)
    elif ty == 'riser': put(noisy, riser(ev.get('d', 1.2)), t0, ev.get('v', .3), pan)
    elif ty == 'blip': put(fol, blip(1.0, ev.get('f', 880)), t0, ev.get('v', .16), pan)
    elif ty == 'keys': put(noisy, keys(ev.get('n', 8)), t0, ev.get('v', .3), pan)
    elif ty == 'note': put(fol, SM.note(ev.get('inst', 'vibraphone'), ev['p'], ev.get('d', .8), vel=ev.get('vel', .55)), t0, ev.get('v', .3), pan)
    elif ty == 'stamp': put(fol, thud(1.0, 90), t0, .5, pan); put(noisy, hp(nz(.05), 1500) * np.exp(-tt(.05) / .01), t0, .3, pan)
# the noisy bus: speech-band dip, −12 dB, and an extra −16 dB duck under the voice
def dip(x):
    out = x.copy()
    for c in range(2): out[:, c] = x[:, c] - .7 * bp(x[:, c], 1000, 4000)
    return out
noisy = dip(noisy) * db(-6)
noisy *= (1 - duck * (1 - db(-10)))[:, None]
fol *= (1 - duck * (1 - db(-4)))[:, None]

# ---------- score ----------
SCORE = json.load(open(os.path.join(HERE, 'score.json')))
music = SM.render([tuple(x) if isinstance(x, list) else x for x in SCORE['events']], dur=DUR + 4)[:N]
if len(music) < N: music = np.pad(music, ((0, N - len(music)), (0, 0)))
music = SM.room(music, size=.4, mix=.14)
music *= (1 - duck * (1 - db(-11)))[:, None] * db(SCORE.get('gain', -6))

mix = vox * db(2) + music + fol + noisy
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
pk = np.abs(mix).max(); mix = mix / pk * db(-1)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
def rms(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
sp = speech > .4; bg = (music + fol + noisy)[sp].mean(1); vv = vox[sp].mean(1)
print('mix peak −1 dBFS; voice vs everything else in speech:', round(rms(bp(vv, 300, 4000)) - rms(bp(bg, 300, 4000)), 1), 'dB')
ns = ~sp
print('levels (dB, broadband): voice', round(rms(vox[sp].mean(1)), 1), '| score in speech', round(rms(music[sp].mean(1)), 1), 'between lines', round(rms(music[ns].mean(1)), 1),
      '| foley', round(rms(fol.mean(1)), 1), '| noisy bus', round(rms(noisy.mean(1)), 1))
