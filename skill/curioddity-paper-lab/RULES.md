# Production rules (from the channel owner's feedback)

1. **Text never overlaps or overflows.** No text on art, on other text, outside its box or the frame.
   Size boxes from measured text and pass `parent: [x0,y0,x1,y1]`; reserve text lanes and compose art
   outside them. `tools/layoutcheck.mjs` must pass (deliberate exceptions only in `layout-allow.txt`).
   *Why:* overflowing and overlapping labels "look amateur".
2. **Enough time to read.** Every text stays on screen ≥ letters/15 + 1.5 s (`readcheck.mjs`, 0 BAD).
3. **Key lines as kinetic text.** Hook questions, chapter openers, reversals, the numbers the argument
   hinges on and the closing line appear word-synced, one accent word. Keep it rare enough to stay special.
4. **Never more than 3 s of stillness** (`motioncheck.mjs`).
5. **Word timings come from the audio** (local faster-whisper), never from a pasted transcript.
6. **The voice is always clearly audible.** Voice ≥ 18 dB over score + foley in speech; noisy SFX on their
   own bus (speech-band dip, −12 dB, extra duck under the voice). Listen to one noisy passage before delivery.
7. **The poster is a designed high-CTR thumbnail**, not a still from the film.
8. **Low-RAM rendering.** On an 8 GB machine render with `render.mjs` (one browser, one encoder, 10 s
   resumable chunks), never several workers. Check free disk first (~3 GB per film while rendering).
9. **Lean iterations.** One contact sheet per pass; fix only visible faults; don't re-render to polish taste.
10. **Facts.** Every claim the guide flags ("confirm before publishing") gets a source link in the delivery
    note; anything unverified is said plainly.
11. **Real people only as name/quote cards, products unbranded, no children.**
