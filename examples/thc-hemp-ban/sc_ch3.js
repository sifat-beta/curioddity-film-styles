// CHAPTER 3 · THE UNLIKELY COALITION (cuts 38–47): the five plates fill (anti-drug, law enforcement, public health, licensed
// marijuana, and — under the cloth — alcohol); beer; Americans drinking less; the hand that switches to a seltzer; the lobbying
// push; BANNED on the seltzer shelf while the beer stays; two cases, one direction; the plates leave, the calendar turns.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, hash, g, S, txt, dot } from './draw.js';
import { spring, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, TEAL, can, beer, cooler, fbill } from './thc.js';
import { plate, label, ln, capitol } from './cc.js';
import { doc, folder, calendar } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';
import { plates5 } from './sc_ch2.js';

export const EV3 = [];
const E = (type, t, o = {}) => EV3.push({ t: +t.toFixed(3), type, ...o });

const tAnti = at('Anti', 157.2), tLaw = at('law', 159.6), tPub = at('public', 160.8), tLic = at('licensed', 162.8), tComp = at('competitor', 165.9), tDiff = at('different', 167.1),
  tAnd = at('And', 168), tAlc = at('alcohol', 169.2), tCl = at('did', 168.9) - .4;
const NAMES = (t) => [['ANTI-DRUG|GROUPS', tAnti], ['LAW|ENFORCEMENT', tLaw], ['PUBLIC HEALTH|ADVOCATES', tPub], ['LICENSED MARIJUANA|COMPANIES', tLic], ['ALCOHOL|INDUSTRY', tCl + .35]];
[tAnti, tLaw, tPub, tLic].forEach(x => E('clink', x + .05, { v: .22, f: 1.3 })); E('thud', tComp + .3, { v: .3, f: 90 }); E('thud', tDiff + .3, { v: .2, f: 140 });
E('whoosh', tCl, { d: .4, v: .3 }); E('boom', tCl + .3, { v: .45 });
// ---------------- cuts 38–40 · the plates fill; dispensary vs gas station; the cloth comes off ----------------
function book(x, gy, thick, col, lab, s) {
  if (s <= 0) return; g.save(); g.translate(x, gy); g.scale(s, s);
  for (let k = 0; k < thick; k++) { g.fillStyle = k % 2 ? '#F4F1EA' : '#EFEBE1'; g.strokeStyle = INK; g.lineWidth = 2; g.fillRect(-150, -18 - k * 9, 300, 9); g.strokeRect(-150, -18 - k * 9, 300, 9); }
  g.fillStyle = col; g.lineWidth = 4; g.fillRect(-160, -18 - thick * 9 - 16, 320, 16); g.strokeRect(-160, -18 - thick * 9 - 16, 320, 16); g.fillRect(-160, -18, 320, 18); g.strokeRect(-160, -18, 320, 18);
  g.restore();
}
function PLATES(t) {
  plates5(t, tAnti - 2, { names: NAMES(t), cloth: 1 - eio(seg(t, tCl, tCl + .35)), y: 200 });
  // licensed vs gas station: the split under the plates
  const sp = eo(seg(t, tLic + .2, tLic + .8)); if (sp > 0 && t < tAnd) {
    g.save(); g.globalAlpha = sp; ln([[W / 2, 360], [W / 2, 1040]], { lw: 4 });
    // dispensary: a clean counter and a jar wall
    g.fillStyle = '#E6EFE6'; g.fillRect(120, 420, 700, 420); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(120, 420, 700, 420);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,.8)'; rrect(160 + i * 105, 450 + r * 110, 70, 80, 10); g.fill(); g.lineWidth = 3; g.stroke(); dot(195 + i * 105, 500 + r * 110, 16, '#5E8C3A'); }
    // gas station: register and a cooler edge
    g.fillStyle = '#F1E2DA'; g.fillRect(1100, 420, 700, 420); g.strokeRect(1100, 420, 700, 420); g.fillStyle = '#3B3D43'; rrect(1180, 600, 220, 120, 10); g.fill(); g.stroke(); g.fillStyle = '#7CF0A2'; g.fillRect(1210, 620, 160, 40);
    g.fillStyle = '#DDE9EE'; g.fillRect(1500, 460, 260, 360); g.strokeRect(1500, 460, 260, 360);
    g.restore();
    book(470, 1000, 14, '#24366B', '', spring(t, tComp)); book(1450, 1000, 2, '#B4633A', '', spring(t, tDiff));
    if (t > tLic + .8) label('DISPENSARY', 470, 400, { size: 30, align: 'center', id: 'disp', a: sp });
    if (t > tLic + .8) label('GAS STATION', 1450, 400, { size: 30, align: 'center', id: 'gass', a: sp });
  }
  if (t > tCl) { capitol(960, 960, .7, 1, { a: eo(seg(t, tCl, tCl + .6)) }); }
}

// ---------------- cut 41 · what was happening to beer (a brewery line) ----------------
const tTo = at('To', 170.4), tBeer = at('beer', 172.7);
for (let i = 0; i < 6; i++) E('clink', tTo + i * .45, { v: .08, f: .8 + .15 * (i % 3) });
function BREW(t) {
  const gy = 760; g.fillStyle = '#3B3D43'; g.fillRect(0, gy, W, 30); for (let i = 0; i < 30; i++) dot(((i * 70 + t * 160) % (W + 70)) - 35, gy + 15, 8, '#9C978C');
  for (let i = 0; i < 14; i++) beer(((i * 150 + t * 160) % (W + 300)) - 150, gy, .9);
  g.fillStyle = '#C9CDD2'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(700, 200, 520, 220); g.strokeRect(700, 200, 520, 220);
  for (let i = 0; i < 4; i++) { const ph = (t * 2 + i / 4) % 1; ln([[760 + i * 130, 420], [760 + i * 130, 420 + 160 * ph]], { lw: 6, col: '#C9A13B' }); }
  ln([[0, 200], [700, 200]], { lw: 5 }); ln([[1220, 300], [W, 300]], { lw: 5 });
}

// ---------------- cut 42 · Americans had been drinking less ----------------
const tAm = at('Americans', 173.4), tLess = at('less', 174.7);
E('note', tAm, { inst: 'cellos', p: 'A2', d: 1.8, v: .18 }); E('note', tAm + .6, { inst: 'cellos', p: 'F2', d: 1.4, v: .16 });
function LESS(t) {
  ln([[200, 900], [1720, 900]], { lw: 4 }); ln([[200, 900], [200, 180]], { lw: 4 });
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([200 + 1480 * u, 300 + 440 * Math.pow(u, 1.3) + 12 * Math.sin(u * 17)]); }
  ln(pts, { lw: 10, col: RED, p: eio(seg(t, tAm - .2, tLess + .6)) });
  plate('ALCOHOL DRINKING', 600, 200, { sc: spring(t, tAm - .3), size: 40, id: 'alcd' });
  const p = seg(t, tAm - .2, tLess + .6); if (p > 0) { const q = pts[Math.min(40, Math.floor(p * 40))]; beer(q[0], q[1] - 10, .42); }
}

// ---------------- cut 43 · switching to THC seltzers in the same cooler ----------------
const tSome = at('some', 175.7), tSwitch = at('switching', 176.9), tSelt = at('seltzers', 178.2), tSame = at('same', 180.2);
E('whoosh', tSome, { d: .4, v: .15 }); E('clink', tSelt + .1, { v: .3 }); E('pop', tSame, { p: 'E5', v: .2 });
const COOL = []; for (let i = 0; i < 5; i++) { COOL.push(['beer', 0, i / 4]); COOL.push(['can', 1, i / 4]); }
function hand(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#E8C3A0'; g.strokeStyle = INK; g.lineWidth = 4; rrect(-40, -30, 120, 60, 26); g.fill(); g.stroke(); g.fillRect(70, -26, 400, 52); g.strokeRect(70, -26, 400, 52); g.fillStyle = '#5A5955'; g.fillRect(380, -30, 200, 60); g.restore(); }
function COOLER(t, banned = 0, vanish = 0) {
  const items = COOL.map(q => q[0] === 'can' ? [q[0], q[1], q[2], 1 - vanish] : q);
  cooler(360, 140, 760, 800, 2, { items, t });
  label('BEER', 330, 360, { size: 30, align: 'right', id: 'lbeer' }); label('THC SELTZER', 330, 760, { size: 30, align: 'right', col: TEAL, id: 'lselt' });
}
function SWITCH(t) {
  COOLER(t);
  // the hand: toward the beer, then down to a seltzer, and out
  const a = eio(seg(t, tSome - .2, tSwitch)), b = eio(seg(t, tSwitch + .2, tSelt + .2)), c = eio(seg(t, tSelt + .5, tSame + .2));
  const hx = lerp(lerp(2000, 900, a), 900, b) + 900 * c, hy = lerp(400, 790, b);
  hand(hx, hy, 1);
  if (c > 0) can(hx - 20, hy + 120, .5);
}

// ---------------- cut 44 · the lobbying push ----------------
const tAT = at('Alcohol', 181.3), tLob = at('lobbying', 183.3), tWhile = at('while', 184.1), tDeb = at('debated', 185);
E('whoosh', tLob, { d: .7, soft: 1 }); E('thud', tDeb + .2, { v: .2, f: 140 });
function LOBBY(t) {
  // a hallway in perspective
  g.fillStyle = '#ECE6D8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#B9B4A8'; g.lineWidth = 4;
  [[0, 0, 640, 300], [W, 0, 1280, 300], [0, H, 640, 700], [W, H, 1280, 700]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
  g.strokeRect(640, 300, 640, 400); for (let i = 0; i < 4; i++) { const x = 120 + i * 120; g.strokeRect(x, 260 - i * 50, 60, 420 + i * 80); }
  // the desk + the bill + the folder sliding toward it
  g.fillStyle = '#A88A5E'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(300, 820); g.lineTo(1620, 820); g.lineTo(1760, 1000); g.lineTo(160, 1000); g.closePath(); g.fill(); g.stroke();
  fbill(1260, 800, .55, { rot: -.08 });
  const d = eio(seg(t, tLob - .3, tDeb)); g.save(); g.translate(lerp(380, 1000, d), 860); g.rotate(-.04); folder(0, 0, 1, 0); g.restore();
  if (t > tAT - .1) plate('ALCOHOL TRADE GROUPS', 960, 160, { sc: spring(t, tAT - .1), size: 44, fill: '#7A4A1C', col: '#fff', id: 'atg' });
  if (t > tLob) plate('LOBBYING PUSH', 960, 260, { sc: spring(t, tLob), size: 34, id: 'lobp' });
}

// ---------------- cut 45 · BANNED: the seltzers vanish, the beer stays ----------------
const tWhen = at('When', 186.7), tPassed = at('passed', 187.3), tLosing = at('losing', 188.8), tAhead = at('ahead', 190.7);
E('stamp', tPassed + .2); for (let i = 0; i < 5; i++) E('pop', tPassed + .5 + i * .1, { p: 'A4', v: .1 });
function AHEAD(t) {
  COOLER(t, 1, seg(t, tPassed + .5, tPassed + 1));
  stamp('BANNED', 740, 760, t, tPassed + .2, { size: 90, rot: -.08 });
  if (t > tLosing - .5) { plate('CAME OUT AHEAD', 1450, 250, { sc: spring(t, tLosing - .5), size: 40, fill: GREEN, col: '#fff', id: 'ahead' }); arrow([1300, 300], [1120, 250], eo(seg(t, tLosing, tLosing + .4)), { col: GREEN, lw: 6 }); }
}

// ---------------- cut 46 · two cases, one direction ----------------
const tThe = at('The', 191.3), tPH = at('public', 191.5), tBus = at('business', 192.9), tPoint = at('pointed', 193.7);
E('whoosh', tPH, { d: .5 }); E('whoosh', tBus, { d: .5 }); E('clink', tPoint + .4, { v: .25 });
function CASES(t) {
  fbill(960, 560, .9);
  const a1 = eio(seg(t, tPH - .2, tPH + .4)), a2 = eio(seg(t, tBus - .6, tBus - .1)), turn = eio(seg(t, tPoint, tPoint + .6));
  const L = [lerp(-300, 380, a1), lerp(380, 520, turn) - 200 * (1 - turn)], R = [lerp(2200, 1540, a2), 0];
  arrow([L[0] - 260, 340 + 140 * turn], [L[0] + 60 + 220 * turn, 340 + 200 * turn], a1, { col: TEAL, lw: 12, head: 40 });
  arrow([R[0] + 260, 780 - 140 * turn], [R[0] - 60 - 220 * turn, 780 - 200 * turn], a2, { col: '#7A4A1C', lw: 12, head: 40 });
  if (a1 > .5) plate('PUBLIC HEALTH', L[0] - 120, 260, { size: 38, fill: TEAL, col: '#fff', id: 'phc' });
  if (a2 > .5) plate('BUSINESS', R[0] + 120, 870, { size: 38, fill: '#7A4A1C', col: '#fff', id: 'busc' });
}

// ---------------- cut 47 · after it passed: the plates leave, the calendar turns a month ----------------
const tBut = at('But', 195.3), tStr = at('strangest', 195.7), tPushed = at('pushed', 198.1), tHap = at('happened', 199.9), tAfter = at('after', 200.3);
E('whoosh', tPushed, { d: 1, soft: 1 }); E('tick', tAfter + .2, { v: .3 });
function TURN(t) {
  plates5(t, tBut - 3, { names: NAMES(t), cloth: 0, out: seg(t, tPushed, tPushed + 1.2), y: 560 });
  const fl = seg(t, tAfter, tAfter + .5), s = spring(t, tHap - .4);
  if (s > 0) calendar(960, 560, fl > 0 ? 'DEC' : 'NOV', fl > 0 ? '18' : '12', { sc: s * 1.5, flip: fl > 0 ? fl : 1, prev: fl > 0 ? ['NOV', '12'] : null });
  if (t > tAfter - .2) plate('DECEMBER 2025', 960, 860, { sc: spring(t, tAfter - .2), size: 44, fill: RED, col: '#fff', id: 'dec25' });
}

export const CH3 = [
  { t0: tAnti - .35, tr: 'slide', draw: PLATES, drift: .02 },
  { t0: at('look', 171.4) - .2, tr: 'push', draw: BREW, drift: .02 },
  { t0: tAm - .35, tr: 'slide', draw: LESS, drift: .02 },
  { t0: tSwitch - .5, tr: 'slide', draw: SWITCH, drift: .02 },
  { t0: tAT - .3, tr: 'push', draw: LOBBY, drift: .03 },
  { t0: tWhen - .3, tr: 'fade', draw: AHEAD, drift: .02 },
  { t0: tPH - .25, tr: 'slide', draw: CASES, drift: .03 },
  { t0: tBut - .25, tr: 'slide', draw: TURN, drift: .02 },
  chapter(3, ['THE U-TURN']),
];
export const CH3_KEYS = () => [{ level: 'line', words: phrase("It's what happened after it passed.", 199.3), key: 'after', lane: [124, 60, 1796, 200], t1: cardT(3) - .1 }];
