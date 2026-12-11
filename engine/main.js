// Page contract (Lemo-Opuscar): window.DUR, window.render(t), window.EV, window.TEXTS(t), window.READY
// + window.LAYOUT(t) for tools/layoutcheck.mjs: renders the frame with NO text drawn, returns every text box with the share of drawn
//   (non-paper) pixels underneath it — text must sit on empty paper, inside its box, inside the frame, clear of other text.
import { setCtx, S, C } from './draw.js';
import { frame, init, DUR, EV } from './film.js';
import { preload } from './fx.js';
const cv = document.getElementById('c'), ctx = cv.getContext('2d'); setCtx(ctx);
await Promise.all(['600 40px Jost', '500 20px Mono', '400 20px Mono', '600 40px Caveat'].map(f => document.fonts.load(f)));
await preload(); init();
window.DUR = DUR; window.EV = EV;
window.render = t => frame(t);
window.TEXTS = t => { S.TX = []; frame(t); const r = S.TX; S.TX = null; return r; };
const PAPER = [1, 3, 5].map(i => parseInt(C.paper.slice(i, i + 2), 16));
window.LAYOUT = t => {
  S.NOTEXT = true; S.TX = []; frame(t); const boxes = S.TX; S.TX = null; S.NOTEXT = false;
  for (const b of boxes) {
    const x0 = Math.max(0, b.x0 + 3), y0 = Math.max(0, b.y0 + 3), x1 = Math.min(cv.width, b.x1 - 3), y1 = Math.min(cv.height, b.y1 - 3);
    if (x1 <= x0 || y1 <= y0) { b.ink = 0; b.inkN = 0; continue; }
    const d = ctx.getImageData(x0, y0, x1 - x0, y1 - y0).data; let n = 0, BG = PAPER;
    // text that sits on its own plate (a pill, a card, a block: it reports that plate as `parent`) is measured against the plate's colour,
    // the most common colour under it; everything else must sit on bare paper
    if (b.parent) { const hist = new Map(); for (let i = 0; i < d.length; i += 16) { const k = (d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | (d[i + 2] >> 3); hist.set(k, (hist.get(k) || 0) + 1); }
      let best = -1, bk = 0; for (const [k, v] of hist) if (v > best) { best = v; bk = k; } BG = [((bk >> 10) & 31) * 8 + 4, ((bk >> 5) & 31) * 8 + 4, (bk & 31) * 8 + 4]; }
    for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - BG[0]) + Math.abs(d[i + 1] - BG[1]) + Math.abs(d[i + 2] - BG[2]) > 60) n++;
    b.ink = n / ((x1 - x0) * (y1 - y0)); b.inkN = n;
  }
  return boxes;
};
if (new URLSearchParams(location.search).has('poster')) { const { poster } = await import('./poster.js'); window.render = () => poster(); }
window.render(0); window.READY = true;
