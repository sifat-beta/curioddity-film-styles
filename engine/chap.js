// Chapter cards (no voiceover): a red chapter number, the title in two short lines, a drawn red rule. They sit in silent gaps in the
// voice (gaps.json); each gap first holds the question that ends the chapter, then the card takes the last CARD seconds.
import { W, H, C, JOST, MONO, seg, eo, eo4, eio, g, S, txt } from './draw.js';
import { vo2film, GAPS } from './time.js';
import { ln } from './cc.js';
export const CARD = 3.0;
// film time at which chapter k's card starts (k = 0 … GAPS.length − 1)
export const cardT = k => vo2film(GAPS[k][0] - .001) + .001 + GAPS[k][1] - CARD;
export function chapter(k, lines) {
  const t0 = cardT(k);
  return { t0, tr: 'slide', drift: .05, chapterStart: t0, draw(t) {
    const u = t - t0, num = String(k + 1).padStart(2, '0');
    txt('CHAPTER ' + num, W / 2, 380, { size: 30, w: 500, font: MONO, col: C.acc, align: 'center', track: 6, a: eo(seg(u, 0, .3)), id: 'chapn' + k });
    lines.forEach((l, i) => { const v = eo4(seg(u, .08 + i * .12, .5 + i * .12)); if (v <= 0) return;
      g.save(); g.translate(0, 26 * (1 - v)); txt(l, W / 2, 520 + i * 124, { size: 104, w: 800, align: 'center', track: -2, a: v, id: 'chapt' + k + i }); g.restore(); });
    const y = 520 + (lines.length - 1) * 124 + 70, p = eio(seg(u, .4, 1.1));
    ln([[W / 2 - 180, y], [W / 2 - 180 + 360 * p, y]], { lw: 8, col: C.acc });
  } };
}
