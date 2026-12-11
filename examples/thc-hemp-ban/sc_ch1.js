// CHAPTER 1 · THE ACCIDENTAL INDUSTRY (cuts 10–25): 2018 hemp legal, rope/fabric/seed/oil, same plant, the 0.3 % line,
// dry weight, the flaw (share not amount), 5 g × 0.3 % = 15 mg, delta-8, gas stations, states where marijuana was illegal,
// $28 billion with no federal rules, Washington wants it gone.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, hash, g, S, txt, dot } from './draw.js';
import { spring, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, TEAL, LEAF, GUM, plant, gummy, pouch, can, shelf, cooler, bottle, molecule, scale, tileMap, tileXY, vbar } from './thc.js';
import { plate, label, ln, counter, capitol, quoteCard } from './cc.js';
import { doc, magnifier, calendar } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV1 = [];
const E = (type, t, o = {}) => EV1.push({ t: +t.toFixed(3), type, ...o });

// ---------------- cut 10 · 2018: hemp legal (a field of plants) ----------------
const t2018 = at('2018', 31), tLegH = at('legalized', 32.5);
E('whoosh', t2018 - .3, { d: .8, soft: 1 }); E('stamp', tLegH + .3);
function FIELD(t) {
  const gy = 900; g.fillStyle = '#E3DACB'; g.fillRect(0, gy - 10, W, H - gy + 10); ln([[0, gy - 10], [W, gy - 10]], { lw: 4 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = 120 + i * 210 + (r % 2) * 100, s = .42 + r * .08, d = seg(t, t2018 - .4 + i * .05 + r * .1, t2018 + .1 + i * .05 + r * .1);
    plant(x, gy - 80 + r * 40, s, { t: t + i, grow: eo(d), sc: d > 0 ? 1 : 0 }); }
  plate('2018', 960, 190, { sc: spring(t, t2018), size: 80, id: 'y2018' });
  stamp('HEMP: LEGAL', 960, 380, t, tLegH + .3, { size: 72, col: GREEN, rot: -.06 });
}

// ---------------- cut 11 · the goal was farming: rope, fabric, seed, oil ----------------
const tGoal = at('goal', 35.2), tRope = at('rope', 36.6), tFab = at('fabric', 37.3), tSeed = at('seed', 38.2), tOil = at('oil', 38.7);
[tRope, tFab, tSeed, tOil].forEach((x, i) => E('pop', x + .05, { p: ['C5', 'E5', 'G5', 'C6'][i], v: .25 }));
function USES(t) {
  plant(960, 520, .55, { t });
  plate('FARMING', 960, 160, { sc: spring(t, tGoal), size: 48, id: 'farming' });
  const X = [300, 740, 1180, 1620], Y = 800;
  [[tRope, 'ROPE'], [tFab, 'FABRIC'], [tSeed, 'SEED'], [tOil, 'OIL']].forEach(([t0, n], i) => {
    const x = X[i]; if (t > tGoal + .4 + i * .12) label(n, x, Y + 60, { size: 34, align: 'center', id: 'use' + n });
    const s = spring(t, t0); if (s <= 0) return;
    g.save(); g.translate(x, Y - 90); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5;
    if (i === 0) { g.strokeStyle = '#B08A4E'; g.lineWidth = 14; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(0, 0, 90 - k * 18, 46 - k * 9, 0, 0, 7); g.stroke(); } g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 100, 54, 0, 0, 7); g.stroke(); }
    else if (i === 1) { g.fillStyle = '#D9CFB4'; rrect(-110, -50, 200, 100, 10); g.fill(); g.stroke(); g.beginPath(); g.ellipse(90, 0, 26, 50, 0, 0, 7); g.fillStyle = '#C8BD9F'; g.fill(); g.stroke(); for (let k = 0; k < 5; k++) ln([[-100, -38 + k * 19], [86, -38 + k * 19]], { lw: 2, col: '#A99C7C' }); }
    else if (i === 2) { g.fillStyle = '#E6D9B8'; g.beginPath(); g.ellipse(0, 20, 110, 40, 0, 0, Math.PI); g.fill(); g.stroke(); for (let k = 0; k < 26; k++) { g.fillStyle = '#7A6A44'; g.beginPath(); g.ellipse(-80 + 160 * hash(k, 1), -10 + 30 * hash(k, 2), 9, 6, hash(k, 3) * 3, 0, 7); g.fill(); } }
    else { g.fillStyle = '#D8B04A'; g.beginPath(); g.moveTo(-40, 70); g.lineTo(-40, -20); g.quadraticCurveTo(-40, -50, -16, -60); g.lineTo(-16, -100); g.lineTo(16, -100); g.lineTo(16, -60); g.quadraticCurveTo(40, -50, 40, -20); g.lineTo(40, 70); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.fillRect(-20, -118, 40, 20); }
    g.restore();
    ln([[960, 560], [x, Y - 170]], { lw: 3, dash: [8, 8], col: '#B9B4A8', p: eo(seg(t, t0 - .2, t0 + .2)) });
  });
}

// ---------------- cuts 12–16 · same plant; the only line was a number; 0.3 % THC; dry weight; the flaw ----------------
const tBut = at('But', 39.6), tMar = at('marijuana', 40.2), tSame = at('same', 41.1), tOnly = at('only', 42.4), tNum = at('number', 44.1), tHemp2 = at('Hemp', 45.1),
  t03 = at('0.3', 47), tTHC = at('THC', 48.6), tComp = at('compound', 50), tHigh = at('high', 51.1), tMeas = at('measured', 51.9), tDry = at('dry', 52.3), tFlaw = at('flaw', 54.4);
E('whoosh', tBut - .2, { d: .5, soft: 1 }); E('clink', tSame + .4, { v: .2 }); E('write', tOnly + .2, { d: .7 }); E('tick', t03 + .1, { v: .3 }); E('pop', tComp, { p: 'E5', v: .25 });
E('blip', tDry + .1, { v: .25, f: 1568 }); E('crack', tFlaw + .05, { v: .45 });
function SAME(t) {
  const m = eio(seg(t, tSame + .3, tSame + .9)) * (1 - eio(seg(t, tOnly - .2, tOnly + .4))), gy = 900;
  const xl = lerp(560, 960, m), xr = lerp(1360, 960, m);
  plant(xl, gy, .9, { t, a: 1 }); plant(xr, gy, .9, { t: t + 2, a: m > .97 ? 0 : 1 });
  const pa = 1 - seg(t, tSame - .3, tSame); plate('HEMP', xl, gy + 60 - 10, { sc: spring(t, tBut - .1) * (m < .5 ? 1 : 0), size: 40, id: 'pHemp' }); plate('MARIJUANA', xr, gy + 50, { sc: spring(t, tBut) * (m < .5 ? 1 : 0), size: 40, id: 'pMar' });
  if (t > tSame - 1) plate('SAME PLANT', 960, 200, { sc: spring(t, tSame - 1), size: 56, fill: RED, col: '#fff', id: 'sameplant' });
}
function LINE(t) {
  const gy = 900; plant(520, gy, .85, { t }); plant(1400, gy, .85, { t: t + 2 });
  if (t < tHemp2 + .4) { plate('HEMP', 520, gy + 50, { size: 38, id: 'pHemp2' }); plate('MARIJUANA', 1400, gy + 50, { size: 38, id: 'pMar2' }); }
  ln([[960, 240], [960, 980]], { lw: 8, col: RED, p: eio(seg(t, tOnly - .2, tNum + .1)), dash: [26, 14] });
  // the number plate on top of the line
  const s = spring(t, tNum - .2); if (s > 0) {
    const crack = eio(seg(t, tFlaw + .05, tFlaw + .3));
    g.save(); g.translate(960, 170); g.scale(s, s);
    g.fillStyle = INK; rrect(-170 + 8, -70 + 8, 340, 140, 18); g.fill(); g.fillStyle = PAPER; rrect(-170, -70, 340, 140, 18); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    if (crack > 0) { g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); [[10, -70], [-14, -30], [16, 4], [-10, 36], [8, 70]].forEach((q, i) => i ? g.lineTo(q[0], q[1] * crack + (1 - crack) * -70) : g.moveTo(...q)); g.stroke(); }
    g.restore();
    if (t > t03 - .1 && s > .9) txt('0.3%', 960 + (crack > 0 ? 0 : 0), 200, { size: 92, w: 800, col: RED, align: 'center', parent: [790, 100, 1130, 240], id: 'p03' });
  }
  if (t > tTHC - .2) { molecule(1540, 150, .5, { p: seg(t, tTHC - .2, tTHC + .8) }); label('THC', 1540, 290, { size: 40, align: 'center', id: 'thclab' }); }
  if (t > tHigh - .2) label('THE COMPOUND THAT GETS PEOPLE HIGH', 1500, 335, { size: 22, align: 'center', col: C.graph, id: 'high', a: eo(seg(t, tHigh - .2, tHigh + .2)) });
  // dry weight: a scale with dried hemp, under the hemp plant
  const sd = spring(t, tMeas); if (sd > 0) { g.save(); g.translate(520, 560); g.scale(sd, sd); g.translate(-520, -560); scale(520, 620, .9, { read: t > tDry + .1 ? '1.000 G' : '', on: t > tDry }); for (let k = 0; k < 9; k++) { g.fillStyle = '#A99A5B'; g.beginPath(); g.ellipse(470 + 100 * hash(k, 1), 520 - 20 * hash(k, 2), 22, 8, hash(k, 3) * 3, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); } g.restore(); }
  if (t > tDry) plate('DRY WEIGHT', 520, 700, { sc: spring(t, tDry), size: 36, id: 'dryw' });
  if (t > tFlaw) plate('A FLAW', 960, 330, { sc: spring(t, tFlaw + .1), size: 40, fill: RED, col: '#fff', id: 'flaw' });
}

// ---------------- cut 17 · share of weight, not an amount ----------------
const tIt = at('It', 55.3), tShare = at('share', 57), tNot = at('not', 58.2), tAmt = at('amount', 58.7);
E('tick', tShare + .1, { v: .3 }); E('clink', tAmt + .1, { v: .25 });
function SHARE(t) {
  const cx = 600, cy = 500, r = 230, p = eo(seg(t, tIt - .2, tIt + .5));
  g.save(); g.fillStyle = '#E6E0D3'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r * p, 0, 7); g.fill(); g.stroke();
  const sl = .003 * 2 * Math.PI * 6 * eo(seg(t, tShare - .2, tShare + .3)); g.fillStyle = RED; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r * p, -Math.PI / 2, -Math.PI / 2 + sl); g.closePath(); g.fill(); g.restore();
  if (t > tShare) { arrow([cx + 160, cy - 330], [cx + 18, cy - r + 10], eo(seg(t, tShare, tShare + .4)), { col: RED, lw: 5 }); plate('0.3% THC', cx + 250, cy - 350, { sc: spring(t, tShare), size: 34, fill: RED, col: '#fff', id: 'sl03' }); }
  plate('SHARE OF WEIGHT', cx, cy + r + 90, { sc: spring(t, tIt + .4), size: 38, id: 'sow' });
  // the spoon: empty, nothing written on it
  const s = spring(t, tNot - .1); if (s > 0) { g.save(); g.translate(1360, 500); g.scale(s, s); g.rotate(-.25); g.fillStyle = '#D8DCE0'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(-120, 0, 120, 70, 0, 0, 7); g.fill(); g.stroke(); rrect(0, -18, 300, 36, 18); g.fill(); g.stroke(); g.restore(); }
  if (t > tNot - .8) { plate('NO LIMIT', 1360, 760, { sc: spring(t, tNot - .8), size: 38, fill: INK, col: '#fff', id: 'nolimit' }); }
}

// ---------------- cut 18 · 5 g × 0.3 % = 15 mg ----------------
const tA = at('A', 59.6), tG5 = at('5', 59.8), tGum = at('gummy', 60.3), tAt3 = at('0.3', 61), t15 = at('15', 62.8), tMg = at('milligrams', 63.6);
E('blip', tGum + .1, { v: .25, f: 1568 }); [tG5 + .2, tAt3 + .1, t15 + .1].forEach(x => E('write', x, { d: .35 })); E('pop', tMg + .3, { p: 'G5', v: .3 });
function MATH(t) {
  const d = eo4(seg(t, tA - .1, tGum)); scale(560, 820, 1.4, { read: t > tGum + .1 ? '5.000 G' : '', on: 1 });
  gummy(560, lerp(-120, 640, d), 1.6, { rot: (1 - d) * .8 });
  const L = [['5 G', tG5 + .1, INK], ['× 0.3%', tAt3, INK], ['= 15 MG THC', t15, RED]];
  L.forEach(([s, t0, col], i) => { if (t < t0) return; const y = 360 + i * 170; txt(s, 1080, y, { size: i === 2 ? 110 : 96, w: 800, col, a: eo(seg(t, t0, t0 + .25)), id: 'calc' + i }); if (i === 1) ln([[1080, y + 50], [1080 + 520 * eo(seg(t, t0 + .3, t0 + .7)), y + 50]], { lw: 6 }); });
}

// ---------------- cut 19 · a full dose, sold legally as hemp ----------------
const tFull = at('full', 65.7), tDose = at('dose', 67.1), tSold = at('sold', 67.5), tLegally = at('legally', 68.3);
E('thud', tSold, { v: .25, f: 110 }); E('clink', tLegally + .3, { v: .25, f: 1.4 });
function DOSE(t) {
  const gy = 900, dr = seg(t, tFull - .2, tSold);
  pouch(960, gy, 1.7, { tag: spring(t, tLegally + .2) });
  if (dr < 1) gummy(960, lerp(180, 520, eio(dr)), 1.2, { rot: dr * 2, sc: 1 - .5 * seg(dr, .8, 1) });
  if (t > tDose - 1.2) plate('FULL INTOXICATING DOSE', 960, 150, { sc: spring(t, tDose - 1.2), size: 46, id: 'fulldose' });
  if (t > tLegally - 1.1) plate('SOLD AS HEMP', 1460, 600, { sc: spring(t, tLegally - 1.1), size: 40, id: 'soldhemp' });
}

// ---------------- cut 20 · CBD → lab → delta-8 ----------------
const tComp2 = at('Companies', 70.1), tSecond = at('second', 70.8), tCBD = at('CBD', 73), tConv = at('converted', 74.5), tLab = at('lab', 75.5), tD8 = at('Delta', 76.3);
E('whoosh', tComp2 - .3, { d: .6, soft: 1 }); E('pop', tCBD + .1, { p: 'C5', v: .25 }); E('riser', tConv, { d: 1.6, v: .14 }); E('pop', tD8 + .3, { p: 'G5', v: .3 });
function flask(x, gy, s, fill, lab, lvl, t, id) {
  g.save(); g.translate(x, gy); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5;
  const P = () => { g.beginPath(); g.moveTo(-26, -220); g.lineTo(-26, -140); g.lineTo(-110, 0); g.lineTo(110, 0); g.lineTo(26, -140); g.lineTo(26, -220); g.closePath(); };
  P(); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(); g.save(); P(); g.clip(); g.fillStyle = fill; g.fillRect(-120, -140 * lvl, 240, 140 * lvl + 2);
  for (let k = 0; k < 8; k++) { const ph = (t * .6 + hash(k, 1)) % 1; dot(-70 + 140 * hash(k, 2), -ph * 130 * lvl, 5, 'rgba(255,255,255,.75)'); } g.restore(); P(); g.stroke(); g.restore();
  plate(lab, x, gy + 60 * s, { size: 34, id });
}
function LAB(t) {
  const gy = 800; g.fillStyle = '#D8D2C4'; g.fillRect(80, gy, 1760, 26); ln([[80, gy], [1840, gy]], { lw: 5 });
  const pour = seg(t, tConv - .2, tLab + .3), fill2 = seg(t, tLab, tD8 + .5);
  flask(360, gy, 1.2, 'rgba(120,170,90,.7)', 'CBD', 1 - .7 * pour, t, 'fCBD');
  // reaction vessel in the middle
  g.save(); g.translate(960, gy); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(0, -150, 120, 0, 7); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.arc(0, -150, 120, 0, 7); g.clip(); g.fillStyle = 'rgba(210,150,80,.7)'; g.fillRect(-130, -150 + 120 - 240 * .5 * pour * (1 - .6 * fill2), 260, 260); g.restore();
  g.fillStyle = '#8A8F96'; g.fillRect(-90, -30, 180, 30); g.strokeRect(-90, -30, 180, 30); g.restore();
  if (pour > 0 && pour < 1) ln([[440, gy - 270], [620, gy - 330], [860, gy - 260]], { lw: 10, col: 'rgba(120,170,90,.8)' });
  for (let k = 0; k < 10 * (pour > 0); k++) { const ph = (t * 1.2 + k / 10) % 1; dot(900 + 120 * hash(k, 5), gy - 150 - ph * 160, 6 * (1 - ph), 'rgba(80,80,80,.35)'); }
  flask(1560, gy, 1.2, 'rgba(233,162,59,.85)', 'DELTA-8', fill2, t, 'fD8');
  if (fill2 > 0) ln([[1080, gy - 200], [1300, gy - 330], [1480, gy - 270]], { lw: 10, col: 'rgba(233,162,59,.85)', p: eo(seg(t, tLab, tLab + .4)) });
  if (t > tSecond - .2) plate('ROUTE 2', 960, 160, { sc: spring(t, tSecond - .2), size: 46, fill: RED, col: '#fff', id: 'route2' });
}

// ---------------- cut 21 · a form of THC the law never mentioned: search → 0 results ----------------
const tForm = at('form', 77.4), tLaw = at('law', 79), tNever = at('never', 79.3);
for (let i = 0; i < 7; i++) E('keys', tForm + .1 + i * .12, { n: 1, v: .12 }); E('blip', tNever + .2, { v: .3, f: 220 });
function SEARCH(t) {
  const cx = 760, cy = 560; doc(cx, cy, 760, 820, { lines: 14, top: 170 });
  const box = [cx - 380, cy - 410, cx + 380, cy + 410]; txt('2018 FARM BILL', cx, cy - 300, { size: 46, w: 800, align: 'center', parent: box, id: 'farmbill' });
  label('HEMP DEFINITION', cx, cy - 250, { size: 24, align: 'center', col: C.graph, id: 'hdef' });
  const s = spring(t, tForm - .3); if (s > 0) {
    card(1340, 420, 640, 130, { sc: s, fill: '#FBF9F4', sh: 8 });
    if (s > .9) { const q = 'delta-8'.slice(0, Math.floor(7 * seg(t, tForm - .1, tForm + .1))); txt('SEARCH: ' + q.toUpperCase(), 1060, 438, { size: 40, w: 600, font: MONO, parent: [1020, 355, 1660, 485], id: 'srch', pass: t < tForm + .1 }); }
    magnifier(1620, 420, 30, s, .7);
  }
  if (t > tForm + .3) plate('0 RESULTS', 1340, 600, { sc: spring(t, tForm + .3), size: 52, fill: RED, col: '#fff', id: 'zero' });
}

// ---------------- cut 22 · gummies and seltzers in gas stations and corner stores ----------------
const tWithin = at('Within', 80.5), tGums = at('gummies', 82.3), tSelt = at('seltzers', 83), tGas = at('gas', 84.3), tCorner = at('corner', 85.5);
E('note', tWithin, { inst: 'vibraphone_bowed', p: 'E5', d: 1, v: .14 }); E('tick', tGas, { v: .2 }); E('clink', tSelt + .2, { v: .15 });
function STORE(t) {
  const gy = 900; g.fillStyle = '#E3DACB'; g.fillRect(0, gy, W, H - gy); ln([[0, gy], [W, gy]], { lw: 4 });
  // the counter + register
  g.fillStyle = '#CFC6B4'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(140, 640, 760, 260); g.strokeRect(140, 640, 760, 260);
  g.fillStyle = '#3B3D43'; rrect(620, 520, 220, 120, 10); g.fill(); g.stroke(); g.fillStyle = '#7CF0A2'; g.fillRect(650, 540, 160, 40);
  // pouches by the register
  [[230, tGums - .2], [350, tGums], [470, tGums + .2]].forEach(([x, t0], i) => pouch(x, 640, .5, { sc: spring(t, t0), col: ['#F1E6D2', '#F4D6D6', '#DCE9D2'][i] }));
  // the cooler, filling with cans
  const items = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) items.push(['can', r, i / 4, seg(t, tSelt - .2 + (r * 5 + i) * .06, tSelt + .2 + (r * 5 + i) * .06)]);
  cooler(1060, 160, 640, 720, 3, { items, t });
  if (t > tSelt) plate('GAS STATIONS', 520, 200, { sc: spring(t, tSelt), size: 40, id: 'gas' });
  if (t > tGas - .1) plate('CORNER STORES', 520, 300, { sc: spring(t, tGas - .1), size: 40, id: 'corner' });
}

// ---------------- cut 23 · even where marijuana was illegal (tile map) ----------------
const tEven = at('even', 86.8), tStates = at('states', 87.2), tIll = at('illegal', 89);
const ILL = ['ID', 'WY', 'NE', 'KS', 'WI', 'IN', 'TN', 'NC', 'SC'];
ILL.forEach((k, i) => E('pop', tIll + .1 + i * .07, { p: ['C5', 'D5', 'E5', 'G5', 'A5'][i % 5], v: .14 }));
function MAP(t) {
  const x0 = 220, y0 = 120, c = 104, sh = seg(t, tStates, tStates + 1.2), fills = {};
  ILL.forEach((k, i) => { if (seg(sh, i / ILL.length, 1) > 0) fills[k] = '#6E6A63'; });
  tileMap(x0, y0, c, { p: seg(t, tEven - .5, tEven + .6), fills });
  ILL.forEach((k, i) => { const s = spring(t, tIll + .1 + i * .07); if (s <= 0) return; const [x, y] = tileXY(x0, y0, c, k); i % 2 ? gummy(x + 22, y - 22, .34, { sc: s }) : can(x + 24, y - 4, .16, { sc: s }); });
  if (t > tStates - .3) plate('MARIJUANA ILLEGAL', 1580, 960, { sc: spring(t, tStates - .3), size: 38, fill: '#6E6A63', col: '#fff', id: 'mjill' });
}

// ---------------- cut 24 · $28 billion, almost no federal rules ----------------
const tInd = at('industry', 89.9), tEst = at('estimated', 91), t28 = at('28', 91.6), tBil = at('billion', 92.5), tNoR = at('almost', 94.1), tRules = at('rules', 95.3);
E('riser', tEst - .2, { d: 1.6, v: .18 }); E('pop', tBil + .4, { p: 'C6', v: .3 }); E('whoosh', tNoR, { d: .5, soft: 1 });
export function bigCounter(t, x, y, size = 200) {
  const v = 28 * eo4(seg(t, tEst, tBil + .4)), done = t > tBil + .4;
  counter(v, x, y, { size, pre: '$', post: ' BILLION', fmt: n => Math.round(n), col: GREEN, pass: !done, id: 'c28' });
}
function MONEY(t) {
  bigCounter(t, 960, 420, 180);
  for (let i = 0; i < 9; i++) { const ph = ((t - tEst) * .5 + i / 9) % 1; if (t < tEst) break; g.save(); g.globalAlpha = .4 * Math.sin(Math.PI * ph); g.translate(200 + i * 190, 760 - 160 * ph); g.rotate(ph * 3 + i); g.fillStyle = '#9FC79A'; g.strokeStyle = INK; g.lineWidth = 2; rrect(-50, -22, 100, 44, 4); g.fill(); g.stroke(); g.restore(); }
  // the rulebook opens to blank pages
  const s = spring(t, tNoR - .8), op = eio(seg(t, tNoR - .6, tNoR - .1)); if (s > 0) {
    g.save(); g.translate(960, 820); g.scale(s, s);
    g.fillStyle = INK; rrect(-300 + 8, -120 + 8, 600, 240, 10); g.fill();
    g.fillStyle = '#FBF9F4'; g.strokeStyle = INK; g.lineWidth = 4; rrect(-300 * op, -120, 300 * op, 240, 6); g.fill(); g.stroke(); rrect(0, -120, 300, 240, 6); g.fill(); g.stroke();
    if (op < .5) { g.fillStyle = '#6B2E2E'; rrect(0, -120, 300, 240, 6); g.fill(); g.stroke(); }
    g.restore();
    if (op >= .5) label('FEDERAL RULES', 960 + 150, 760, { size: 26, align: 'center', col: C.graph, id: 'fedrules' });
    if (op >= 1) { label('(BLANK)', 960 - 150, 840, { size: 26, align: 'center', col: '#B9B4A8', id: 'blank1' }); }
  }
}

// ---------------- cut 25 · Washington wants it gone ----------------
const tBig = at('bigger', 96.6), tWash = at('Washington', 98.6), tGone = at('gone', 99.8);
E('whoosh', tBig - .3, { d: .8, soft: 1 }); E('write', tWash + .2, { d: .6 });
function GONE(t) {
  capitol(960, 960, 1.05, seg(t, tBig - .3, tBig + 1));
  const c = 1 - eo(seg(t, tBig - .1, tBig + .5));
  g.save(); g.translate(lerp(1560, 960, c), lerp(170, 420, c)); g.scale(lerp(.42, 1, c), lerp(.42, 1, c)); bigCounter(t, 0, 0, 180); g.restore();
  const p = eio(seg(t, tWash + .2, tWash + .8)); if (p > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.ellipse(1560, 140, 300, 80, -.05, -1.6, -1.6 + 6.5 * p); g.stroke(); g.restore(); }
}

export const CH1 = [
  { t0: t2018 - .4, tr: 'slide', draw: FIELD, drift: .04 },
  { t0: tGoal - .3, tr: 'push', draw: USES, drift: .03 },
  { t0: tBut - .25, tr: 'slide', draw: SAME, drift: .02 },
  { t0: at('between', 43) - .1, tr: 'none', draw: LINE, drift: .02 },
  { t0: tIt - .25, tr: 'slide', draw: SHARE, drift: .03 },
  { t0: at('gram', 60.1) - .25, tr: 'push', draw: MATH, drift: .03 },
  { t0: tFull - .3, tr: 'slide', draw: DOSE, drift: .04 },
  { t0: tComp2 - .15, tr: 'slide', draw: LAB, drift: .03 },
  { t0: tForm - .3, tr: 'push', draw: SEARCH, drift: .03 },
  { t0: tWithin, tr: 'slide', draw: STORE, drift: .04 },
  { t0: tStates - .3, tr: 'punch', draw: MAP, drift: .02 },
  { t0: at('grew', 90.3) - .1, tr: 'slide', draw: MONEY, drift: .03 },
  { t0: tBig - .1, tr: 'fade', draw: GONE, drift: .04 },
  chapter(1, ['THE LINE IN THE', 'SPENDING BILL']),
];
export const CH1_KEYS = () => [];
