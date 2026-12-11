# Paper Lab: the look

A hybrid of three Lemo-Opuscar styles: **stick-explainer** for people, **dataviz without the pencil** for
numbers, **hardcore-info line-art cutaways** for how things work. Everything is drawn in code, in 2D canvas.

## Frame
- 16:9, 1920×1080, 60 fps. No channel branding, no burned-in captions (subtitles ship as .srt).
- Paper `#F4F1EA` with a faint grid; ink `#1C1C1F`; graphite `#5A5955` for small labels; mute `#9C978C`.
- **One accent:** red-orange `#EB4A2A` for the thing that matters (a number, a stamp, the key word).
  Green only for "legal / closed / came out ahead", teal for a product family, never decoration.
- Type: **Jost** (800 for plates and headlines), **IBM Plex Mono** for small data labels, **Caveat** rarely
  for handwriting. Fonts are in `engine/fonts/` (OFL).

## Grammar
- Scenes are stages laid end to end. Transitions: `slide` (new idea), `push` (closer look), `punch` (a hit),
  `fade` (time passes, mood). Every scene drifts in slowly; nothing is still for more than 3 s.
- Objects are flat shapes with a 5–6 px ink outline and a soft offset shadow. Recurring objects keep the
  same drawing all film long (the can, the bill, the 0.4 MG numeral) and come back as callbacks at the end.
- Labels are **plates** (rounded box sized from its text) or bare mono labels on empty paper at the end of
  a leader line, never on the drawing.
- Numbers roll in as counters and land exactly on the spoken number.
- Chapter cards: "CHAPTER 0N" in red mono + a two-line title, in silence (gaps.json), with a timpani sting.
  A small chapter tracker sits top right.
- **Key lines** (hook, turns, closing line) appear as word-synced kinetic text in a reserved lane, the key
  word in red with an underline.

## People and things
- Real people appear only as **name or quote cards**, never as faces or caricatures.
- Products stay **unbranded**: no real brand names, logos or packaging.
- No children anywhere, even when the script talks about them.
- Maps: tile-grid US map (`tileMap` in the THC kit), hand-coded state outlines when one state matters.
- Live-action shots in a production guide become illustrations in this style.

## Sound
- Score from sampled instruments (`gen_score.py`): moods per chapter (tense pulse, curious pizzicato walk,
  mystery harp, build, lift for the ending), stings on chapter cards, ducked ~11 dB under the voice.
- Foley is procedural (whoosh, pop, tick, thud, stamp, clink, crack, riser, blip, keys, note, write, boom),
  placed on words in each scene file. Noisy sounds sit on their own bus below the voice.
- Master: −14 LUFS integrated, true peak ≤ −1 dBFS.

## Thumbnail (poster.jpg)
One huge recognisable subject on the left; a 2–3 line hook in the right lane, one line on a red plate,
optionally a struck-through word ("~~LEGAL~~ / BANNED / OVERNIGHT?"). It must read at ~320 px wide.
