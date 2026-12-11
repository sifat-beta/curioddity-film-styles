// Word clock: the film is cut to the voiceover. Every visual beat is anchored to a spoken word, found by text near an approximate time,
// so a re-transcription or a new cut never leaves a beat stranded. Times given to `at` are VO-recording times (as in plan/segments.txt);
// everything returned is FILM time (the recording minus CUTS).
const WORDS0 = await (await fetch('words.json')).json();
export const CUTS = await (await fetch('cuts.json')).json();          // [[a, b], …] spans of the recording removed from the film
export const GAPS = await (await fetch('gaps.json')).json();          // [[a, d], …] d seconds of silence inserted at recording time a (chapter cards)
const gapBefore = s => GAPS.reduce((acc, [a, d]) => acc + (s >= a ? d : 0), 0);
export const vo2film = s => { let d = 0; for (const [a, b] of CUTS) { if (s >= b) d += b - a; else if (s > a) return a - d + gapBefore(a); } return s - d + gapBefore(s); };
const norm = s => s.toLowerCase().replace(/[^a-z0-9$%.]/g, '').replace(/\.$/, '');
// whisper splits numbers ("$4" ".2", "13" "%") and hyphenated words ("post" "-quantum"): glue those pieces onto the word before
const GL = []; for (const w of WORDS0) { if (GL.length && ((/^[.,%]/.test(w.w) && /\d/.test(GL[GL.length - 1].w)) || /^-\w/.test(w.w))) { const p = GL[GL.length - 1]; p.w += w.w; p.e = w.e; } else GL.push({ ...w }); }
export const WORDS = GL.filter(w => !CUTS.some(([a, b]) => w.s >= a - .02 && w.e <= b + .02)).map(w => ({ w: w.w, n: norm(w.w), s: vo2film(w.s), e: vo2film(w.e), vs: w.s }));
// start (film time) of the word `word` (prefix match, case/punct-insensitive) nearest the VO time `near`; `end: true` gives its end
export function at(word, near, { end = false, tol = 6 } = {}) {
  const k = norm(word); let best = null;
  for (const w of WORDS) if (w.n.startsWith(k) && (!best || Math.abs(w.vs - near) < Math.abs(best.vs - near))) best = w;
  if (!best || Math.abs(best.vs - near) > tol) throw new Error(`word "${word}" not found near ${near}s`);
  return end ? best.e : best.s;
}
export const atE = (word, near) => at(word, near, { end: true });
// the words of a phrase, from the word nearest `near` (film times), for key lines and word-by-word reveals
export function phrase(text, near) {
  const ks = text.split(/\s+/).map(norm), first = at(ks[0], near), i0 = WORDS.findIndex(w => Math.abs(w.s - first) < 1e-6 && w.n.startsWith(ks[0]));
  const out = [];
  for (let i = 0, j = i0; i < ks.length; i++, j++) {
    const w = WORDS[j]; if (!w || !w.n.startsWith(ks[i].replace(/[^a-z0-9$%.]/g, '').slice(0, Math.max(1, ks[i].length - 1)))) throw new Error(`phrase "${text}" breaks at "${ks[i]}" (transcript has "${w && w.w}")`);
    out.push({ w: text.split(/\s+/)[i], s: w.s, e: w.e });
  }
  return out;
}
export const LAST = WORDS[WORDS.length - 1].e;
