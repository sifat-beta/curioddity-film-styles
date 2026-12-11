// COLD OPEN (cuts 1–9): Dec 10 legal → Dec 11 banned; nothing in the can changed (same recipe, label, shelf); one line in a
// bill about nothing to do with drinks; one number, 0.4 mg; cans hold 10×+ that; an industry vanished overnight; back to 2018.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, hash, g, S, txt, dot } from './draw.js';
import { spring, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, TEAL, GUM, can, pouch, shelf, cooler, fbill, HEMPLINE, vbar, fig04 } from './thc.js';
import { plate, label, ln, capitol } from './cc.js';
import { calendar } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';

export const EVO = [];
const E = (type, t, o = {}) => EVO.push({ t: +t.toFixed(3), type, ...o });

// ---------------- cuts 1–4 · Dec 10 legal, Dec 11 banned; nothing inside changed ----------------
const tD10 = at('December', .3), tLegal = at('legal', 2.2), tD11 = at('December', 4.3), tWasnt = at("wasn't", 5.4), tNothing = at('Nothing', 6.4),
  tRecipe = at('recipe', 8.7), tLabel = at('label', 9.9), tShelf = at('shelf', 10.8), tWhat = at('What', 11.6), tWritten = at('written', 13.8);
E('note', 0, { inst: 'vibraphone_bowed', p: 'A4', d: 2, v: .14 }); E('stamp', tLegal + .2); E('crack', tD11 - .1, { v: .25 }); E('stamp', tWasnt + .05);
E('whoosh', tNothing - .2, { d: .6, soft: 1 }); [tRecipe, tLabel, tShelf].forEach((x, i) => E('tick', x + .05, { v: .3, f: 1 + .15 * i }));
function C1(t) {
  // a slow push-in on the can on its shelf
  const z = lerp(1, 1.12, ss(seg(t, 0, tWritten)));
  g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2);
  const SH = 720; g.fillStyle = '#E4DED2'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(560, 240, 800, SH - 240); g.strokeRect(560, 240, 800, SH - 240);
  g.fillStyle = '#B9B4A8'; g.fillRect(520, SH, 880, 26); g.strokeRect(520, SH, 880, 26);
  // a hum of the cooler glow on the right edge
  g.fillStyle = `rgba(160,210,230,${.25 + .05 * Math.sin(t * 6)})`; g.fillRect(1420, 120, 380, 820); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(1420, 120, 380, 820);
  const xr = eio(seg(t, tNothing - .1, tNothing + .6));
  can(960, SH, 1.45, { xray: xr, t, fizz: 1 });
  g.restore();
  // the calendar (DEC 10 → DEC 11)
  const fl = seg(t, tD11 - .15, tD11 + .35);
  calendar(330, 360, 'DEC', fl > 0 ? '11' : '10', { sc: spring(t, tD10 - .3) * 1.15, flip: fl > 0 ? fl : 1, prev: fl > 0 ? ['DEC', '10'] : null });
  stamp(t < tD11 - .1 ? 'LEGAL (FEDERAL)' : 'BANNED', 960, 240, t, t < tD11 - .1 ? tLegal + .2 : tWasnt + .05, { size: 64, col: t < tD11 - .1 ? GREEN : RED, rot: -.08 });
  if (t > tNothing + .2) plate('SAME CONTENTS', 330, 640, { sc: spring(t, tNothing + .2), size: 36, id: 'samec' });
  // three callouts
  [[tRecipe, 'SAME RECIPE', 330, 820, [700, 560]], [tLabel, 'SAME LABEL', 1580, 330, [1040, 430]], [tShelf, 'SAME SHELF', 1580, 820, [1250, 760]]].forEach(([t0, s, x, y, to], i) => {
    if (t < t0 - .1) return; arrow([x + (i ? -150 : 150), y - 10], to, eo(seg(t, t0 - .1, t0 + .25)), { col: RED, lw: 5 });
    plate(s, x, y, { sc: spring(t, t0 - .1), size: 34, fill: i ? PAPER : PAPER, id: 'same' + i });
    if (i === 0) { const s2 = spring(t, t0 - .1); if (s2 > 0) { card(330, 930, 300, 110, { sc: s2, fill: '#FBF9F4', sh: 5, rot: -.03 }); for (let k = 0; k < 3; k++) ln([[220, 905 + k * 22], [440 - 40 * k, 905 + k * 22]], { lw: 4, col: '#CFC9BC' }); } }
  });
}

// ---------------- cuts 5–6 · one line in a bill about nothing to do with drinks; one number ----------------
const tBill = at('bill', 14.5), tNoth = at('nothing', 15), tDrinks = at('drinks', 16), tNum = at('number', 17.3), t04 = at('0.4', 18.2), tMg = at('milligrams', 18.6);
E('thud', tBill + .05, { v: .5, f: 60 }); for (let i = 0; i < 8; i++) E('tick', tNoth + i * .08, { v: .08, f: 1.6 }); E('write', tDrinks, { d: .5 }); E('boom', t04 + .05, { v: .45 });
function BILL(t) {
  // the desk
  g.fillStyle = '#C9B48E'; g.fillRect(0, 760, W, 320); ln([[0, 760], [W, 760]], { lw: 5 });
  const d = eo4(seg(t, tBill - .35, tBill + .05)), open = seg(t, tNoth - .1, tNoth + .6), lift = eio(seg(t, tNum - .2, t04 - .3));
  const bx = 960, by = lerp(-500, 520, d) + 8 * Math.sin(Math.min(1, Math.max(0, t - tBill)) * 20) * Math.exp(-Math.max(0, t - tBill) * 6);
  g.save(); g.globalAlpha = 1 - .85 * lift; fbill(bx, by, 1.3, { open: open > .2 ? 1 : 0, flip: open, hi: seg(t, tDrinks - .2, tDrinks + .4) }); g.restore();
  if (t < tNum) plate('FUNDING BILL', 960, 120, { sc: spring(t, tBill), size: 44, id: 'fbill0' });
  // the highlighted line lifts off and the number grows to fill the frame
  if (lift > 0) { const [hx, hy] = HEMPLINE(bx, by, 1.3); const y = lerp(hy, 470, lift); g.save(); g.fillStyle = 'rgba(255,214,90,.9)'; const w = lerp(440, 1500, lift), h = lerp(34, 360, lift); g.fillRect(960 - w / 2, y - h / 2, w, h); g.restore();
    if (t > t04 - .3) txt('0.4 MG', 960, y + 115, { size: 300, w: 800, col: RED, align: 'center', track: -2, id: 'fig04', a: eo(seg(t, t04 - .3, t04 - .15)), parent: [960 - w / 2, y - h / 2, 960 + w / 2, y + h / 2] }); }
}

// ---------------- cut 7 · most cans hold more than ten times that ----------------
const tCont = at('contain', 21.5), tMost = at('Most', 20.3), tCans = at('cans', 20.6), tTen = at('ten', 22.4), tTimes = at('times', 22.6);
E('whoosh', tMost - .2, { d: .5 }); E('riser', tCans, { d: 1.4, v: .16 }); E('pop', tTen + .1, { p: 'G5', v: .3 });
function BARS(t) {
  const gy = 900; ln([[200, gy], [1720, gy]], { lw: 4 });
  can(400, gy, 1.5, { sc: spring(t, tMost - .2) });
  const h1 = vbar(900, gy, 240, 620, seg(t, tCans, tCans + .9), { col: TEAL }), h2 = vbar(1400, gy, 240, 620 * .4 / 5, seg(t, tCans + .5, tCans + .9), { col: RED });
  if (h1 > 560) txt('5 MG', 900, gy - h1 - 34, { size: 64, w: 800, align: 'center', id: 'b5mg' });
  if (h2 > 30) { fig04(1400, gy - h2 - 80, 80, { id: 'b04' }); label('LIMIT', 1400, gy - h2 - 30, { size: 28, align: 'center', col: RED, id: 'blim' }); }
  if (t > tCont) { txt('10×+', 1400, 460, { size: 160, w: 800, align: 'center', a: eo(seg(t, tCont, tCont + .15)), id: 'x10' }); }
}

// ---------------- cut 8 · an entire industry vanished overnight (the aisle empties) ----------------
const tTo = at('To', 23.9), tVan = at('vanished', 26.4), tOver = at('overnight', 27);
for (let i = 0; i < 12; i++) E('pop', tVan + i * .1, { p: ['C5', 'A4', 'F4'][i % 3], v: .08 }); E('whoosh', tOver + .3, { d: .8, soft: 1 });
const AISLE = []; for (let s = 0; s < 3; s++) for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) AISLE.push([s, r, i]);
function AIS(t) {
  // three shelf sections receding a little
  [[120, 'L'], [700, 'C'], [1280, 'R']].forEach(([x], s) => {
    const items = AISLE.filter(q => q[0] === s).map(([, r, i]) => { const out = seg(t, tVan + (2 - s) * .35 + (r * 6 + i) * .015, tVan + (2 - s) * .35 + (r * 6 + i) * .015 + .2);
      return [(r + i) % 2 ? 'pouch' : 'can', r, i / 5, 1 - out, .85, ['#F1E6D2', '#F4D6D6', '#DCE9D2'][(r + i + s) % 3]]; });
    shelf(x, 140, 520, 800, 4, { items });
  });
  g.fillStyle = '#E3DACB'; g.fillRect(0, 960, W, 120); ln([[0, 960], [W, 960]], { lw: 4 });
}

// ---------------- cut 9 · a mistake Congress made eight years ago: the calendar flips back to 2018 ----------------
const tYou = at('you', 27.5), tMist = at('mistake', 28.8), tEight = at('eight', 30.2), tAgo = at('ago', 30.9);
for (let i = 0; i < 9; i++) E('tick', tMist + i * .16, { v: .12, f: 1.4 }); E('clink', tEight + .5, { v: .3, f: .8 });
function BACK(t) {
  capitol(960, 980, .95, seg(t, tYou - .2, tYou + 1.1));
  const k = seg(t, tMist, tEight + .4), yr = Math.round(lerp(2026, 2018, eio(k)));
  const s = spring(t, tYou); if (s > 0) {
    g.save(); g.translate(960, 380); g.scale(s, s);
    g.fillStyle = INK; rrect(-230 + 10, -150 + 10, 460, 300, 18); g.fill(); g.fillStyle = '#FBF9F4'; rrect(-230, -150, 460, 300, 18); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
    g.fillStyle = RED; g.save(); rrect(-230, -150, 460, 70, 18); g.clip(); g.fillRect(-230, -150, 460, 70); g.restore();
    const fl = (t * 6) % 1; if (k > 0 && k < 1) { g.save(); g.scale(1, Math.abs(Math.cos(fl * Math.PI))); g.restore(); }
    g.restore();
    txt(String(yr), 960, 470, { size: 140, w: 800, align: 'center', col: yr === 2018 ? RED : INK, parent: [730, 300, 1190, 530], id: 'yr' + (yr === 2018 ? 'f' : ''), pass: yr !== 2018 });
  }
}

export const OPEN = [
  { t0: 0, tr: 'none', draw: C1, drift: .02 },
  { t0: tWritten - .2, tr: 'slide', draw: BILL, drift: .02 },
  { t0: tMost - .05, tr: 'push', draw: BARS, drift: .03 },
  { t0: tTo - .25, tr: 'slide', draw: AIS, drift: .03 },
  { t0: tYou - .25, tr: 'fade', draw: BACK, drift: .03 },
  chapter(0, ['THE ACCIDENTAL', 'INDUSTRY']),
];
export const OPEN_KEYS = () => [{ level: 'line', words: phrase("On December 11th, it wasn't.", 4.2), key: "wasn't.", lane: [124, 40, 1796, 150], t1: tNothing + 1.4 }];
