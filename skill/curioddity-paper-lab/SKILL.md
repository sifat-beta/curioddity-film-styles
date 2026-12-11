---
name: curioddity-paper-lab
description: Make a CuriOddity "Paper Lab" explainer film (16:9, 1080p60, illustrated, word-synced key text, procedural score and foley) from a voiceover and a script or production guide. Use when someone hands over a VO recording plus a script/guide for a CuriOddity video, asks for "the same style as the Chinese car / THC / Bitcoin video", or asks to make, fix, re-render, score, subtitle or thumbnail one of these films.
---

# CuriOddity Paper Lab film

One style, one pipeline. Every film in this channel looks and sounds the same because they share one engine
(`engine/` in this repo) and the rules in `STYLE.md` and `RULES.md` next to this file. Read both before
writing any scene. Two finished films are in `examples/`: read one in full before your first film.

The repo root is the folder that holds `engine/`, `examples/` and `setup.sh` (this skill lives in
`skill/curioddity-paper-lab/` there; if it was linked into `~/.claude/skills`, follow the link back).

## 0. Ready?
- `sh <repo>/setup.sh` has been run on this machine (it pins the Lemo-Opuscar library in
  `~/lemo-opuscar-curioddity`, installs packages, speech-to-text, instruments). If `~/lemo-opuscar-curioddity`
  is missing, run it first.
- Inputs: the voiceover (`.mp3`/`.wav`), the script, and usually a production guide (cut list, recurring
  objects, rules such as "no faces of real people", "no brands", "no children").

## 1. Start the folder
```sh
sh <repo>/new-film.sh "<Video>/full"            # engine + the THC film as a working skeleton
ffmpeg -i VO.mp3 -ac 1 -ar 48000 "<Video>/full/audio/vo.wav"
```
`cuts.json` stays `[]` unless you remove stretches of the recording.

## 2. Word timings (never trust a pasted transcript)
```sh
~/lemo-opuscar-curioddity/.venv/bin/python tools/asr.py audio/vo.wav words.json "names, numbers, terms from the script"
```
Compare `words.json` with the script. Note ASR slips (missing words, split numbers like `0` `.3`, `$28` `.3`)
for the subtitles' `srt_fix.json`. `time.js` already glues split numbers for `at()`.

## 3. Chapters and gaps
Chapter cards sit in silence inserted into the VO. `gaps.json` = `[[vo_time, seconds], …]`, one per chapter
card, placed between the last word of a chapter and the first word of the next (CARD is 3.0 s; use
3.8–4.6 s gaps). `chap.js` turns them into film times (`cardT(k)`), and `mix.py` inserts the silence.

## 4. Plan before code
Write a beat table: every cut of the guide → scene name, the VO words that start it, the on-screen
objects, the labels (with the word each lands on), the key lines, and SFX. Mark **key lines** (hook, the
turn of each chapter, the numbers the argument hinges on, the last line) — they become kinetic text.

## 5. Write the scenes
- One file per part: `sc_open.js`, `sc_ch1.js` … Each exports its scenes (an array of `{ t0, tr, draw, drift }`,
  `tr` = slide | push | punch | fade | none, the last item `chapter(k, [lines])`), a `*_KEYS()` list of key lines
  and an `EV*` sound list; `scenes.js` imports the parts and sets `CHAPTERS`.
- Film-specific recurring objects go in one kit file (`thc.js` is the model: can, pouch, shelf, bill, map,
  state outlines, all procedural). Generic props: `cc.js` (plates, labels, counters, Capitol, flags),
  `props.js` (documents, calendars, people, magnifier), `fx.js` (cards, stamps, arrows, springs).
- Time everything from words: `at('word', approxVOtime)`, never hard-coded seconds. Scenes start ~0.25 s
  before their first word; labels land on their word.
- Live-action cuts in a guide become illustrations in this style.

## 6. Checks (all three must pass before any render)
```sh
export LIB=~/lemo-opuscar-curioddity
node $LIB/core/render/readcheck.mjs . --step 0.1   # every text on screen ≥ letters/15 + 1.5 s → 0 BAD
node tools/layoutcheck.mjs . --step 0.25           # no text on art, on text, out of its box or frame
node tools/motioncheck.mjs .                       # never more than 3 s without motion
```
Fixing readcheck: show labels earlier (on an earlier word), move the next scene's `t0` later, finish
counters sooner, shorten the label. Springs overshoot: gate text by time, not by `scale > .98`.
Deliberate layout flags (a strike through a word, a crack through a number) go in `layout-allow.txt`.

## 7. One contact sheet, then fix only what you see
Render ~75 stills across the film (`node $LIB/core/render/still.mjs . t1 t2 … --prefix f --out <dir>`),
tile them 4×5 with ffmpeg, look once, fix visible faults only (overlaps, overflow, empty frames, wrong
numbers). Don't iterate on taste; it burns time for little gain.

## 8. Score, sound, mix
Edit the chapter sections and moods at the bottom of `gen_score.py` (moods: tense, curious, mystery,
build, lift; one `sting()` per card; `_end_lift` = where the ending lifts). Then:
```sh
node $LIB/core/render/events.mjs . && $LIB/.venv/bin/python gen_score.py && $LIB/.venv/bin/python mix.py
```
`mix.py` must report the voice ≥ 18 dB over everything else in speech, peak −1 dBFS.

## 9. Render
`sh build.sh` (NAME=<file name>) runs the checks, sound and a single-browser chunked render (~16 min for
5–6 min of film on an 8 GB M1), then masters to −14 LUFS. Verify: `ffmpeg … -vf blackdetect -af ebur128`
(no black, −14 LUFS, true peak < −1), and one sampled frame sheet from the mp4.

## 10. Poster, subtitles, delivery
- `poster.js` → `node $LIB/core/render/still.mjs . 0 --prefix poster --out . --q poster=1`, save as
  `poster.jpg`. One big subject, a 2–3 line hook in the right lane with one red plate; check it at ~320 px.
- `python3 <repo>/tools/srt.py . <Name>.srt` (with `srt_fix.json` for the ASR slips).
- Report: duration, loudness, the checks, and a **fact-check list** with sources for every claim the guide
  asks to confirm. Say plainly what you could not verify.
