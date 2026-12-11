// CHAPTER 5 · WHEN A GERMAN CAR BECOMES CHINESE (cuts 50–60): the 20 % line and its drop to 15 %, Mercedes-Benz's two Chinese
// shareholders (9.98 % + 9.69 % = 19.67 %), under today and over in 2030, the waiver, Volvo approved, Polestar denied,
// "a percentage and a permission slip".
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, dot } from './draw.js';
import { UP, DOWN, spring, inOut, shake, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, STEEL, plate, plateW, label, flag, ln, counter, ownBar, mbStar, volvoMark, polestarMark, showroom, hatch } from './cc.js';
import { doc, calendar, check } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV5 = [];
const E = (type, t, o = {}) => EV5.push({ t: +t.toFixed(3), type, ...o });
const DRED = '#A8321C';
const BX = 260, BY = 520, BW = 1400, X = v => BX + BW * v / 100;
// a threshold label above the line
const lineLab = (s, v, t, t0, id, col = RED) => { const s0 = spring(t, t0); if (s0 > 0) plate(s, X(v), BY - 150, { sc: s0, size: 32, fill: col, col: '#fff', id }); };

// ---------------- cuts 50–51 · the 20 % line, then 15 % from 2030 ----------------
const tUnder = at('Under', 225.3), tCounts = at('counts', 226.9), tInv = at('investors', 228.8), t20 = at('20', 230.2), t2030 = at('2030', 231.8), t15 = at('15', 233.9);
E('whoosh', tUnder - .3, { d: .6, soft: 1 }); E('thud', t20 + .2, { v: .35, f: 70 }); E('whoosh', t2030 + .2, { d: .5 }); E('tick', t15 + .1, { v: .25 });
function LINE(t) {
  const sl = eio(seg(t, t2030 + .1, t15 + .2)), lv = lerp(20, 15, sl), fill = 26 * eio(seg(t, tInv, tInv + .9)) * (1 - eio(seg(t, t2030 - .4, t2030)));
  ownBar(BX, BY, BW, { p: eo(seg(t, tUnder - .2, tUnder + .6)), segs: [{ v: fill, col: RED }], line: t > t20 - .3 ? { v: lv, drop: seg(t, t20 - .2, t20 + .3) } : null });
  if (t > tCounts) plate('COUNTS AS CHINESE', 960, 820, { sc: spring(t, tCounts) * (1 - seg(t, t2030 - .3, t2030)), size: 40, fill: PAPER, id: 'counts' });
  if (t < t2030 + .2) lineLab('20% LINE', 20, t, t20 - .6, 'l20'); else lineLab('15% FROM 2030', lv, t, t2030 + .2, 'l15');
  label('CHINESE OWNERSHIP', BX + BW, BY - 30, { size: 26, align: 'right', col: C.graph, a: eo(seg(t, tUnder, tUnder + .4)), id: 'cown' });
}

// ---------------- cut 52 · which brings in Mercedes-Benz ----------------
const tWhich = at('Which', 234.9), tMerc = at('Mercedes', 235.5);
E('whoosh', tWhich - .2, { d: .5 }); E('thud', tMerc + .3, { v: .25, f: 110 });
function MERC(t) {
  showroom(560, 860, 1.5, { t });
  mbStar(1300, 470, 170, { sc: spring(t, tWhich) , col: INK });
  plate('MERCEDES-BENZ', 1300, 760, { sc: spring(t, tWhich - .2), size: 56, id: 'merc' });
}

// ---------------- cuts 53–56 · BAIC 9.98 % + Li Shufu 9.69 % = 19.67 %: under today, over in 2030 ----------------
const tChinaS = at("China's", 236.96), tBaic = at('Bayic', 238), tTen = at('10%', 239.5), tGee = at('Gilees', 240.5), tLee = at('Lee', 242.1), tMore = at('more', 244.3);
const tTog = at('Together', 245.2), t1967 = at('19.67%', 246), tToday = at('Today', 248.4), tUnd = at('under', 249.8), tIn30 = at('2030', 250.8), tOver = at('over', 252);
E('whoosh', tChinaS - .2, { d: .5, soft: 1 }); E('tick', tBaic + .4, { v: .25 }); E('tick', tLee + .4, { v: .25, f: 1.2 }); E('clink', tTog + .3, { v: .2 }); E('pop', t1967 + .3, { p: 'A5', v: .3 });
E('whoosh', tIn30 + .2, { d: .5 }); E('thud', tOver + .1, { v: .4, f: 60 });
function SHARE(t) {
  mbStar(BX + 50, 250, 54, { sc: spring(t, tChinaS - .2) }); txt('MERCEDES-BENZ', BX + 130, 266, { size: 44, w: 800, id: 'mbh' });
  const b = eio(seg(t, tBaic, tTen + .3)), l = eio(seg(t, tLee, tMore + .2)), sl = eio(seg(t, tIn30, tIn30 + .7)), lv = lerp(20, 15, sl);
  ownBar(BX, BY, BW, { segs: [{ v: 9.98, col: RED, p: b }, { v: 9.69, col: DRED, p: l }], line: { v: lv }, merge: eio(seg(t, tTog, tTog + .5)) });
  // the shareholders, under the bar
  if (t > tBaic - .2 && t < tTog) { ln([[X(5), BY + 96], [X(5), BY + 150]], { lw: 3, col: RED }); plate('BAIC (STATE-OWNED) 9.98%', X(5) + 220, BY + 190, { sc: spring(t, tBaic - .2) * (1 - seg(t, tTog, tTog + .3)), size: 30, id: 'baic' }); }
  if (t > tGee && t < tTog) { ln([[X(14.8), BY - 30], [X(14.8), BY - 80], [X(30), BY - 80]], { lw: 3, col: DRED }); plate('LI SHUFU, GEELY CHAIRMAN 9.69%', X(30) + 280, BY - 80, { sc: spring(t, tGee) * (1 - seg(t, tTog, tTog + .3)), size: 30, id: 'lee' }); }
  // the total
  if (t > tTog) { const v = lerp(0, 19.67, eo4(seg(t, tTog, t1967 + .4))), done = t > t1967 + .4; counter(v, X(19.67), BY + 280, { size: 120, post: '%', fmt: n => n.toFixed(2), col: RED, pass: !done, id: 'tot' }); }
  // under the line today, over it in 2030
  if (t < tIn30 + .1) lineLab('20% LINE', lv, t, tChinaS, 'l20b'); else lineLab('15% LINE', lv, t, tIn30 + .1, 'l15b');
  if (t > tUnd - .25) { const over = t > tIn30 + .5; plate(over ? 'OVER' : 'UNDER', X(48), BY + 250, { sc: spring(t, over ? tIn30 + .5 : tUnd - .25), size: 48, fill: over ? RED : PAPER, col: over ? '#fff' : INK, id: over ? 'over' : 'under' }); }
  if (t > tToday) label(t > tIn30 ? 'IN 2030' : 'TODAY', X(48), BY + 170, { size: 30, align: 'center', col: t > tIn30 ? RED : C.graph, id: t > tIn30 ? 'w2030' : 'wtoday' });
}

// ---------------- cut 57 · Mercedes supports the bill: the waiver ----------------
const tYet = at('Yet', 252.6), tSupp = at('supports', 253.2), tLets = at('lets', 255.8), tWaiv = at('waivers', 257.6), tSpec = at('specific', 258.4);
E('tick', tSupp + .3, { v: .25, f: 1.3 }); E('whoosh', tLets, { d: .5 }); E('stamp', tWaiv + .3);
function WAIVE(t) {
  mbStar(BX + 50, 250, 54); txt('MERCEDES-BENZ', BX + 130, 266, { size: 44, w: 800, id: 'mbh' });
  ownBar(BX, BY, BW, { segs: [{ v: 19.67, col: RED }], line: { v: 15 }, merge: 1 });
  check(BX + 820, 270, 'SUPPORTS THE BILL', seg(t, tSupp - .3, tSupp + .5), { size: 40, col: GREEN });
  const d = eo4(seg(t, tLets - .1, tLets + .5)); if (d > 0) {
    const cx = lerp(2300, 960, d), cy = BY + 330, rot = lerp(.3, -.05, d);
    doc(cx, cy, 460, 300, { rot, lines: 4, top: 120 });
    if (d >= 1) { txt('WAIVER', cx, cy - 70, { size: 54, w: 800, align: 'center', parent: [cx - 230, cy - 150, cx + 230, cy + 150], id: 'waiver' }); }
    stamp('APPROVED', cx + 40, cy + 60, t, tWaiv + .3, { size: 56, col: GREEN, rot: -.1 });
  }
}

// ---------------- cut 58 · Volvo: majority-owned by Geely, approved ----------------
const tVolvo = at('Volvo', 260.1), tMaj = at('majority', 261.1), tGile = at('Gile', 262), tAppr = at('approval', 263.8);
E('thud', tVolvo + .1, { v: .3, f: 90 }); E('whoosh', tMaj, { d: .8 }); E('stamp', tAppr + .2);
function VOLVO(t) {
  const d = eo4(seg(t, tVolvo - .2, tVolvo + .2)), y = lerp(-200, 420, d);
  volvoMark(520, y - 120, 70); plate('VOLVO', 520, y + 60, { size: 60, id: 'volvo' });
  stamp('APPROVED', 520, y + 240, t, tAppr + .2, { size: 60, col: GREEN, rot: -.08 });
  const f = eio(seg(t, tMaj, tGile + .6));
  ownBar(900, 470, 860, { p: eo(seg(t, tMaj - .4, tMaj)), segs: [{ v: 79 * f, col: RED }], h: 80 });
  ln([[900 + 430, 440], [900 + 430, 580]], { lw: 3, dash: [8, 6] });
  if (t > tGile) plate('GEELY: MAJORITY OWNER', 1330, 330, { sc: spring(t, tGile), size: 34, fill: RED, col: '#fff', id: 'geelymaj' });
}

// ---------------- cut 59 · Polestar: denied; no new model years from 2027 ----------------
const tPole = at('Paul', 266.2), tNot = at('not', 268.7), tCant = at("can't", 269.4), tYears = at('years', 270.8), t2027 = at('2027', 272.1);
E('thud', tPole + .1, { v: .3, f: 90 }); E('stamp', tNot + .1); E('write', tYears + .2, { d: .5 });
function POLE(t) {
  const d = eo4(seg(t, tPole - .2, tPole + .2)), y = lerp(-200, 420, d);
  polestarMark(520, y - 130, 70); plate('POLESTAR', 520, y + 60, { size: 60, id: 'pole' });
  stamp('DENIED', 520, y + 240, t, tNot + .1, { size: 64, rot: -.1 });
  if (t > tCant - .2) { label('FROM', 1340, 330, { size: 30, align: 'center', col: C.graph, id: 'from27' }); plate('2027', 1340, 470, { sc: spring(t, tCant - .2), size: 120, id: 'y2027' }); }
  if (t > tYears - .3) { plate('NEW US MODEL YEARS', 1340, 800, { sc: spring(t, tYears - .3), size: 40, id: 'nmy' }); ln([[1090, 800], [1590, 800]], { lw: 10, col: RED, p: eo(seg(t, tYears + .3, tYears + .8)) }); }
}

// ---------------- cut 60 · a percentage, and a permission slip ----------------
const tSo = at('So', 273.4), tThreat = at('threat', 274.9), tPart = at('partner', 276.2), tPct = at('percentage', 277.8), tPerm = at('permission', 279);
E('whoosh', tSo - .2, { d: .5, soft: 1 }); E('thud', tPct + .1, { v: .4, f: 60 }); E('tick', tPerm + .2, { v: .25 });
function SLIP(t) {
  const y = 440;
  arrow([200, 760], [1720, 760], eio(seg(t, tSo, tPart)), { col: INK, lw: 5, head: 24 });
  if (t > tThreat - .2) plate('SECURITY THREAT', 330, 860, { sc: spring(t, tThreat - .2), size: 32, fill: RED, col: '#fff', id: 'threat' });
  if (t > tPart - .2) plate('APPROVED PARTNER', 1590, 860, { sc: spring(t, tPart - .2), size: 32, fill: GREEN, col: '#fff', id: 'partner' });
  polestarMark(330, y - 130, 40, { sc: spring(t, tSo) }); plate('POLESTAR', 330, y, { sc: spring(t, tSo), size: 40, id: 'p3' });
  mbStar(1330, y - 130, 44, { sc: spring(t, tSo + .2) }); plate('MERCEDES-BENZ', 1330, y, { sc: spring(t, tSo + .2), size: 40, id: 'm3' });
  volvoMark(1680, y - 130, 40, { sc: spring(t, tSo + .35) }); plate('VOLVO', 1680, y, { sc: spring(t, tSo + .35), size: 40, id: 'v3' });
  const d = eo4(seg(t, tPct - .25, tPct + .1)); if (d > 0) txt('%', 760, lerp(-100, 600, d), { size: 300, w: 800, col: RED, align: 'center', id: 'pct' });
  const s = seg(t, tPerm - .7, tPerm - .3); if (s > 0) { const cx = 1080, cy = lerp(-120, 640, eo4(s)); card(cx, cy, 200, 120, { rot: .1, fill: PAPER, sh: 6 }); if (s >= 1) { g.save(); txt('WAIVER', cx, cy + 12, { size: 34, w: 800, align: 'center', parent: [cx - 100, cy - 60, cx + 100, cy + 60], id: 'slip' }); g.restore(); } }
}

export const CH5 = [
  { t0: tUnder - .1, tr: 'slide', draw: LINE, drift: .03 },
  { t0: tWhich - .2, tr: 'punch', draw: MERC, drift: .04 },
  { t0: tChinaS + .5, tr: 'slide', draw: SHARE, drift: .02 },
  { t0: tSupp + .2, tr: 'fade', draw: WAIVE, drift: .02 },
  { t0: tVolvo - .3, tr: 'slide', draw: VOLVO, drift: .03 },
  { t0: tPole - .3, tr: 'slide', draw: POLE, drift: .03 },
  { t0: tSo - .05, tr: 'push', draw: SLIP, drift: .03 },
  chapter(5, ['THE CLOCK']),
];
export const CH5_KEYS = () => [];
