// CuriOddity · KEY LINES: the voiceover's trigger lines as on-screen type, word-synced to the transcript.
//
//   level 'card'  — a title card: the hook question, scenario openers, the thesis, the closing question. The frame is given to it.
//   level 'line'  — a statement line: rule changes, turns ("Only the United States passes the cap."). Sits in a reserved lane while the scene plays.
//   level 'word'  — one emphasis word or number near its subject ("$19.2T").
//
// Rules this module enforces (CuriOddity feedback, Dec 2026):
//   · the text is laid out INSIDE its lane: wrapped and, if needed, shrunk down to a minimum size; a line that still doesn't fit throws at init,
//     so the build fails before anything renders. Lanes are screen rectangles reserved for type; compose the art outside them.
//   · words land on their spoken times (per-word slide + fade, never letter-by-letter); one key word, in the accent, with a drawn underline;
//   · it holds at least letters ÷ 15 + 1.5 s, then wipes off left → right before the next idea;
//   · every line reports its box and its lane to TEXTS, so tools/layoutcheck.mjs can prove nothing overlaps or overflows.
import { W, H, C, JOST, MONO, clamp, lerp, seg, eo, eo4, eio, g, S, capture } from './draw.js';

export const LANES = {
  card:   [200, 230, 1720, 850],      // title cards own the middle of the frame
  left:   [124, 140, 820, 940],       // statement lines beside the art (art keeps x > 880)
  right:  [1100, 140, 1796, 940],
  top:    [124, 60, 1796, 300],
  bottom: [124, 760, 1796, 1010],
};
const LEVEL = {
  card: { size: 92, min: 54, w: 600, lh: 1.14, track: -1.5, maxChars: 30, und: true },
  line: { size: 58, min: 34, w: 600, lh: 1.18, track: -1, maxChars: 34, und: true },
  word: { size: 120, min: 64, w: 600, lh: 1.08, track: -2, maxChars: 14, und: false },
};

// words between two times, from a faster-whisper words.json ({segments:[{words:[{w,s,e}]}]})
export function wordsBetween(transcript, a, b) {
  const out = []; for (const sg of transcript.segments) for (const w of sg.words) if (w.s >= a - .05 && w.e <= b + .05) out.push({ w: w.w.trim(), s: w.s, e: w.e });
  // whisper splits numbers ("$3" ",428", "$20" ".1"): glue pieces that start with , . % back onto the previous word
  const glued = []; for (const w of out) { if (glued.length && /^[,.%]/.test(w.w) && !/^\.\.\./.test(w.w)) { const p = glued[glued.length - 1]; p.w += w.w; p.e = w.e; } else glued.push({ ...w }); }
  return glued;
}

const font = (lv, size) => `${lv.w} ${size}px ${JOST}`;
function width(s, f, track) { g.save(); g.font = f; g.letterSpacing = track + 'px'; const w = g.measureText(s).width; g.restore(); return w; }

// prepare a key line (call at init, after fonts load). o: { level, words, key, lane, align, t1, keyColor, valign }
export function keyLine(o) {
  const lv = LEVEL[o.level || 'line'], lane = typeof o.lane === 'string' ? LANES[o.lane] : (o.lane || LANES[o.level === 'card' ? 'card' : 'left']);
  const words = o.words.map(w => ({ ...w })); if (!words.length) throw new Error('key line has no words');
  if (o.text) { const tw = o.text.split(/\s+/); if (tw.length !== words.length) throw new Error(`key line text "${o.text}" has ${tw.length} words, transcript has ${words.length}`); tw.forEach((w, i) => words[i].w = w); }
  const text = words.map(w => w.w).join(' ');
  const keyIdx = new Set((Array.isArray(o.key) ? o.key : o.key != null ? [o.key] : []).map(k => typeof k === 'number' ? k : words.findIndex(w => w.w.toLowerCase().replace(/[^\w$%.]/g, '') === String(k).toLowerCase().replace(/[^\w$%.]/g, ''))));
  if (keyIdx.has(-1)) throw new Error(`key word "${o.key}" is not in "${text}"`);
  const LW = lane[2] - lane[0], LH = lane[3] - lane[1];
  let size = lv.size, lines = null;
  for (; size >= lv.min; size -= 2) {                       // wrap at this size; shrink until it fits the lane
    const f = font(lv, size), sp = width(' ', f, lv.track), L = [[]]; let cur = 0, chars = 0;
    for (let i = 0; i < words.length; i++) {
      const ww = width(words[i].w, f, lv.track), add = (L[L.length - 1].length ? sp : 0) + ww;
      if (L[L.length - 1].length && (cur + add > LW || chars + words[i].w.length + 1 > lv.maxChars)) { L.push([]); cur = 0; chars = 0; }
      L[L.length - 1].push(i); cur += (L[L.length - 1].length > 1 ? sp : 0) + ww; chars += words[i].w.length + 1;
    }
    // typesetting: no line ends on a short function word, and no single-word last line (both move down a line)
    for (let r = 0; r < L.length - 1; r++) { const last = L[r][L[r].length - 1]; if (L[r].length > 1 && words[last].w.replace(/[^A-Za-z]/g, '').length <= 3 && !/[.,?!:]$/.test(words[last].w)) L[r + 1].unshift(L[r].pop()); }
    if (L.length > 1 && L[L.length - 1].length === 1 && L[L.length - 2].length > 2) L[L.length - 1].unshift(L[L.length - 2].pop());
    const tooWide = L.some(l => l.reduce((s, i, k) => s + width(words[i].w, f, lv.track) + (k ? sp : 0), 0) > LW);
    if (!tooWide && L.length * size * lv.lh <= LH) { lines = L; break; }
  }
  if (!lines) throw new Error(`key line "${text}" does not fit lane [${lane}] even at ${lv.min}px: shorten it or give it a bigger lane`);
  // positions
  const f = font(lv, size), sp = width(' ', f, lv.track), blockH = lines.length * size * lv.lh;
  const valign = o.valign || (o.level === 'card' ? 'middle' : 'top');
  const y0 = valign === 'middle' ? lane[1] + (LH - blockH) / 2 : valign === 'bottom' ? lane[3] - blockH : lane[1];
  const align = o.align || (o.level === 'card' ? 'center' : 'left');
  const rows = lines.map((l, r) => {
    const ws = l.map(i => width(words[i].w, f, lv.track)), tot = ws.reduce((a, b) => a + b, 0) + sp * (l.length - 1);
    let x = align === 'center' ? lane[0] + (LW - tot) / 2 : align === 'right' ? lane[2] - tot : lane[0];
    const base = y0 + size * (r + .82) * lv.lh;
    l.forEach((i, k) => { words[i].x = x; words[i].y = base; words[i].wd = ws[k]; x += ws[k] + sp; });
    return { x0: words[l[0]].x, x1: words[l[l.length - 1]].x + ws[ws.length - 1], base, text: l.map(i => words[i].w).join(' ') };
  });
  const letters = text.replace(/\s/g, '').length, t0 = words[0].s;
  const t1 = o.t1 ?? Math.max(words[words.length - 1].e + .7, t0 + .3 + letters / 15 + 1.5);
  return { level: o.level || 'line', lv, lane, words, rows, size, f, keyIdx, t0, t1, text, keyColor: o.keyColor || C.acc, id: 'key:' + text };
}

// draw it at time t (screen space)
export function drawKey(k, t) {
  if (t < k.t0 - .1 || t > k.t1 + .5) return;
  const out = eio(seg(t, k.t1, k.t1 + .45)), { lv, size } = k;
  const xs = Math.min(...k.rows.map(r => r.x0)) - 10, xe = Math.max(...k.rows.map(r => r.x1)) + 10;
  // report every row's full box from the first visible frame (readcheck and layoutcheck read these)
  if (out <= 0) k.rows.forEach((r, i) => capture(`${k.id}#${i}`, r.text, r.x0, r.base - size * .8, r.x1, r.base + size * .24, false, k.lane));
  if (S.NOTEXT) return;
  g.save();
  if (out > 0) { g.beginPath(); g.rect(lerp(xs, xe, out), 0, W, H); g.clip(); }
  g.font = k.f; g.letterSpacing = lv.track + 'px'; g.textBaseline = 'alphabetic';
  k.words.forEach((w, i) => {
    const a = seg(t, w.s - .05, w.s + .22); if (a <= 0) return;
    const isKey = k.keyIdx.has(i), dy = 18 * (1 - eo4(a)), sc = isKey ? lerp(1.07, 1, eo(seg(t, w.s, w.s + .32))) : 1;
    g.save(); g.globalAlpha = eo(a); g.fillStyle = isKey ? k.keyColor : C.ink;
    g.translate(w.x + w.wd / 2, w.y + dy); g.scale(sc, sc); g.fillText(w.w, -w.wd / 2, 0); g.restore();
    if (isKey && lv.und) {                                  // a drawn ink underline under the key word
      const u = eo(seg(t, w.s + .15, w.s + .5)); if (u > 0) { g.save(); g.strokeStyle = C.ink; g.lineWidth = Math.max(3, size * .055); g.lineCap = 'round'; const y = w.y + size * .16;
        g.beginPath(); g.moveTo(w.x, y); g.quadraticCurveTo(w.x + w.wd * .5 * u, y + size * .035, w.x + w.wd * u, y - size * .01); g.stroke(); g.restore(); }
    }
  });
  g.restore();
}

// its sounds, in the mixer's event vocabulary: cards get a near-silence before them and land with a soft whoosh
export function keyEvents(k) {
  const key = [...k.keyIdx].map(i => k.words[i]).filter(Boolean)[0], ev = [];
  if (k.level === 'card') { ev.push({ t: k.t0 - .75, type: 'hush', d: .7 }, { t: k.t0 - .02, type: 'whoosh', d: .45, soft: 1 }); }
  else ev.push({ t: k.t0, type: 'write', d: .3 });
  if (key) ev.push({ t: key.s + .02, type: 'pop', p: k.level === 'card' ? 'A5' : 'E5', v: .32 });
  ev.push({ t: k.t1, type: 'whoosh', d: .35, soft: 1 });
  return ev.map(e => ({ ...e, t: +e.t.toFixed(3) }));
}

// a small chapter tracker (top right): 01 02 03 04, the current one in ink and underlined; shows viewers how far along they are
export function tracker(t, chapters, { x = 1796, y = 64, show = [0, 1e9] } = {}) {
  if (t < show[0] || t > show[1] + .4) return;
  const a = eo(seg(t, show[0], show[0] + .4)) * (1 - seg(t, show[1], show[1] + .4)); if (a <= 0) return;
  let cur = -1; chapters.forEach((c, i) => { if (t >= c) cur = i; });
  const f = `500 20px ${MONO}`, gap = 18, labels = chapters.map((_, i) => String(i + 1).padStart(2, '0'));
  const ws = labels.map(l => width(l, f, 2)), tot = ws.reduce((s, w) => s + w, 0) + gap * (labels.length - 1);
  let xx = x - tot;
  g.save(); g.globalAlpha *= a; g.fillStyle = C.paper; g.beginPath(); g.roundRect(xx - 14, y - 26, tot + 28, 40, 10); g.fill(); g.restore();
  labels.forEach((l, i) => {
    capture('tracker' + i, l, xx, y - 16, xx + ws[i], y + 5, true);
    if (!S.NOTEXT) { g.save(); g.globalAlpha = a; g.font = f; g.letterSpacing = '2px'; g.fillStyle = i === cur ? C.ink : C.mute; g.fillText(l, xx, y);
      if (i === cur) { const u = eo(seg(t, chapters[i], chapters[i] + .4)); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(xx, y + 9); g.lineTo(xx + ws[i] * u, y + 9); g.stroke(); } g.restore(); }
    xx += ws[i] + gap;
  });
}
