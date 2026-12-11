"""Score for «The Chinese car ban» → score.json (events for core/audio/sampler.render; mix.py ducks it under the voice).
D minor, 90 bpm. Each chapter has a mood: the hook and the crash get a tense spiccato pulse with timpani, the warning and the old coins a
mysterious bowed-vibraphone/harp bed, the fallout a curious pizzicato walk, the real selling a pulse that tightens into the crash, and the
lifeline turns to F major and lifts — ending on an unresolved suspended chord under the closing question.
Run: python gen_score.py  (times are FILM times; chapter starts come from the word clock, see scenes.js CHAPTERS)."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
BPM = 90; BEAT = 60 / BPM; BAR = 4 * BEAT
# film-time chapter starts (VO time − the 3.45 s cut), the crash hit and the end
# film times: chapter-card starts and the first word after each card (gaps.json + chap.js CARD = 2.3)
_G = json.load(open(os.path.join(HERE, 'gaps.json'))); _W = json.load(open(os.path.join(HERE, 'words.json')))
_f = lambda s: s + sum(d for a, d in _G if s >= a)
CARDS = [_f(a - .001) + .001 + d - 3.0 for a, d in _G]; STARTS = [_f(next(w['s'] for w in _W if w['s'] > a)) for a, d in _G]; END = _f(_W[-1]['e']) + 1.6
_end_lift = _f(307.0)

N = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def m(name, octv): return 12 * (octv + 1) + N[name]
CHORDS = {
    'Dm': ['D', 'F', 'A'], 'Bb': ['Bb', 'D', 'F'], 'Gm': ['G', 'Bb', 'D'], 'A': ['A', 'C#', 'E'], 'Asus': ['A', 'D', 'E'],
    'C': ['C', 'E', 'G'], 'F': ['F', 'A', 'C'], 'Csus': ['C', 'F', 'G'], 'Bbmaj7': ['Bb', 'D', 'A'], 'Dm9': ['D', 'E', 'A'],
}
PROG = {
    'tense':   ['Dm', 'Bb', 'Gm', 'A'],
    'mystery': ['Dm9', 'Bbmaj7', 'Dm9', 'C'],
    'curious': ['Dm', 'Gm', 'C', 'F'],
    'build':   ['Dm', 'Dm', 'Bb', 'A'],
    'lift':    ['F', 'C', 'Dm', 'Bb'],
}
ev = []
def note(t, inst, pitch, dur, vel, pan=0.0, gain=1.0, **kw):   # gain is linear (sampler.render)
    if t < 0 or t > END + 2: return
    d = dict(t=round(t, 3), inst=inst, pitch=pitch, dur=round(dur, 3), vel=round(vel, 3), pan=pan, gain=gain); d.update(kw); ev.append(d)

def section(t0, t1, mood, layers, vel=1.0):
    """bars from t0 to t1 in a mood; layers ⊂ {pad, ost, pizz, arp, bell, timp, walk, trem}"""
    prog = PROG[mood]; nb = int((t1 - t0) // BAR)
    for b in range(nb):
        tb = t0 + b * BAR; ch = CHORDS[prog[b % 4]]; root = ch[0]; first = b % 4 == 0
        if 'pad' in layers:
            note(tb, 'cellos', m(root, 2), BAR * .98, .32 * vel, -.2, attack=.6, release=1.2)
            note(tb, 'violas', m(ch[2], 3), BAR * .98, .26 * vel, .2, attack=.8, release=1.2)
        if 'trem' in layers:
            note(tb, 'violins_trem', m(ch[1], 4), BAR * .98, .22 * vel, .3, attack=.5, release=1.0)
        if 'ost' in layers:                       # spiccato eighths: root, root, octave, root …
            for k in range(8):
                p = m(root, 2) + (12 if k % 4 == 2 else 0)
                note(tb + k * BEAT / 2, 'cellos_spic', p, BEAT * .4, (.42 if k % 2 == 0 else .3) * vel, -.1)
        if 'pizz' in layers:
            note(tb, 'contrabass_pizz', m(root, 1), BEAT, .5 * vel); note(tb + 2 * BEAT, 'contrabass_pizz', m(ch[2], 1), BEAT, .4 * vel)
        if 'walk' in layers:                      # a curious pizzicato walk through the chord
            seq = [m(ch[0], 3), m(ch[1], 3), m(ch[2], 3), m(ch[1], 3)]
            for k, p in enumerate(seq): note(tb + k * BEAT, 'cellos_pizz', p, BEAT * .8, .42 * vel, -.25)
        if 'arp' in layers:                       # harp arpeggio, up an octave and back
            seq = [m(ch[0], 4), m(ch[1], 4), m(ch[2], 4), m(ch[0], 5), m(ch[2], 4), m(ch[1], 4), m(ch[2], 4), m(ch[0], 5)]
            for k, p in enumerate(seq): note(tb + k * BEAT / 2, 'harp', p, BEAT, .3 * vel, .3)
        if 'bell' in layers and first:
            note(tb, 'vibraphone_bowed', m(ch[2], 5), BAR * 1.5, .3 * vel, .35, release=2.0)
        if 'timp' in layers and first:
            note(tb, 'timpani', m(root, 2), BEAT * 2, .45 * vel, 0.0)


def sting(t):                                   # a chapter card: timpani + a bowed bell + a harp roll, then quiet
    note(t, 'timpani', m('D', 2), BEAT * 2, .5); note(t, 'vibraphone_bowed', m('A', 5), BAR, .3, .3, release=2.0)
    for k, p in enumerate([m('D', 4), m('F', 4), m('A', 4), m('D', 5)]): note(t + .1 + k * .09, 'harp', p, 1.2, .28, .3)
# COLD OPEN: a tense pulse from frame 1
section(0.0, CARDS[0] - .2, 'tense', {'pad', 'ost', 'timp'})
sting(CARDS[0])
# 01 the cheapest car: curious pizzicato walk
section(STARTS[0], CARDS[1] - .2, 'curious', {'walk', 'pad', 'bell'}, .85)
sting(CARDS[1])
# 02 a computer with wheels: mystery (harp arpeggio, bowed bell)
section(STARTS[1], CARDS[2] - .2, 'mystery', {'pad', 'arp', 'bell', 'pizz'}, .85)
sting(CARDS[2])
# 03 the law in Beijing: tense, low
section(STARTS[2], CARDS[3] - .2, 'tense', {'pad', 'trem', 'pizz'}, .8)
sting(CARDS[3])
# 04 the door already shut: the build (pulse returns)
section(STARTS[3], CARDS[4] - .2, 'build', {'pad', 'ost', 'pizz'}, .8)
sting(CARDS[4])
# 05 when a German car becomes Chinese: curious
section(STARTS[4], CARDS[5] - .2, 'curious', {'walk', 'pad', 'bell'}, .8)
sting(CARDS[5])
# 06 the clock: the pulse with timpani; the ending (from "If it passes", ≈ 328.1) lifts, then hangs on a suspended chord
section(STARTS[5], _end_lift, 'tense', {'pad', 'ost', 'timp', 'trem'}, .9)
section(_end_lift, END - 6.5, 'lift', {'pad', 'arp', 'bell'}, .8)
tq = END - 6.3
for p, inst, v in [(m('D', 3), 'cellos', .3), (m('G', 4), 'violins', .24), (m('A', 4), 'violins', .2), (m('D', 5), 'vibraphone_bowed', .26)]:
    note(tq, inst, p, END - tq + 1.5, v, attack=1.0, release=2.5)

ev.sort(key=lambda e: e['t'])
json.dump({'gain': -4, 'events': ev}, open(os.path.join(HERE, 'score.json'), 'w'), indent=0)
print(len(ev), 'score events →', os.path.join(HERE, 'score.json'))
