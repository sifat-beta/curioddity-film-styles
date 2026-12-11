// CHAPTER 5 · THE COST (cuts 57–61) and the ENDING (cuts 62–66): Whitney Economics ($28.3 B, 225,000 jobs), Texas 53,000+,
// Wisconsin farmers, the clearance week, the morning of Dec 11; two deadlines; supporters vs critics; the product and the science
// didn't change; the room where the line was written.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, hash, g, S, txt, dot } from './draw.js';
import { spring, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, TEAL, GUM, LEAF, can, pouch, gummy, shelf, plant, molecule, fbill, HEMPLINE, stateShape } from './thc.js';
import { plate, label, ln, counter, capitol } from './cc.js';
import { doc, calendar, person, POSE } from './props.js';
import { at, atE, phrase, LAST } from './time.js';
import { chapter, cardT } from './chap.js';
import { plate03 } from './sc_ch2.js';

export const EV5 = [];
const E = (type, t, o = {}) => EV5.push({ t: +t.toFixed(3), type, ...o });

// ---------------- cut 57 · Whitney Economics: $28.3 B in retail sales, 225,000 jobs ----------------
const tWhit = at('Whitney', 259.4), tEst = at('estimates', 262.3), tCut = at('cut', 263.5), t283 = at('$28.3', 263.7), tBil = at('billion', 265.3), tDisp = at('displace', 268), t225 = at('225', 268.4), tJobs = at('jobs', 270.5);
E('thud', tWhit + .1, { v: .4, f: 70 }); E('riser', tCut, { d: 1.6, v: .16 }); E('pop', tBil + .3, { p: 'C6', v: .3 }); E('riser', tDisp, { d: 2.2, v: .14 }); E('pop', tJobs + .1, { p: 'G5', v: .3 });
function REPORT(t) {
  const d = eo4(seg(t, tWhit - .4, tWhit + .05)); doc(420, lerp(-500, 560, d), 520, 680, { lines: 9, top: 190, rot: -.03 });
  if (d >= 1) { const box = [160, 220, 680, 900]; txt('WHITNEY', 420, 330, { size: 52, w: 800, align: 'center', parent: box, id: 'wh1' }); txt('ECONOMICS', 420, 380, { size: 30, w: 600, font: MONO, align: 'center', col: C.graph, parent: box, id: 'wh2' }); }
  const v1 = 28.3 * eo4(seg(t, tCut, tBil + .3)), v2 = 225000 * eo4(seg(t, tDisp, t225 + .5));
  if (t > tCut) { counter(v1, 1300, 420, { size: 150, pre: '$', post: ' B', fmt: n => n.toFixed(1), col: RED, pass: t < tBil + .3, id: 'w283' }); label('IN RETAIL SALES', 1300, 500, { size: 30, align: 'center', id: 'retail' }); }
  if (t > tDisp) { counter(v2, 1300, 760, { size: 150, col: INK, pass: t < t225 + .5, id: 'w225' }); label('JOBS', 1300, 840, { size: 30, align: 'center', id: 'wjobs' }); }
}

// ---------------- cut 58 · Texas: 53,000+ people ----------------
const tTX = at('Texas', 271.6), tEmp = at('employs', 273.5), t53 = at('53', 274.5), tPpl = at('people', 276);
E('write', tTX, { d: .8 }); for (let i = 0; i < 16; i++) E('pop', tEmp + i * .1, { p: ['C5', 'E5', 'G5'][i % 3], v: .07 });
function TX(t) {
  const P = stateShape('TX', [160, 120, 1080, 1000], { p: eo(seg(t, tTX - .3, tTX + .6)), fill: '#E6E0D3' });
  const pts = [[-101, 34.5], [-99, 33.2], [-97, 32.8], [-95.4, 32.2], [-102, 31.8], [-100, 31.4], [-98, 31], [-96, 30.6], [-104, 30.6], [-102, 30.3], [-100, 30], [-98, 29.7], [-96.2, 29.6], [-99, 28.6], [-98, 27.6], [-97.8, 26.5]];
  pts.forEach((q, i) => { const s = spring(t, tEmp + i * .1); if (s <= 0) return; const [x, y] = P(q); g.save(); g.translate(x, y); g.scale(s, s); dot(0, -22, 12, RED); g.fillStyle = RED; rrect(-14, -8, 28, 32, 10); g.fill(); g.restore(); });
  plate('TEXAS', 1500, 300, { sc: spring(t, tTX + .2), size: 50, id: 'tx' });
  if (t > tEmp) counter(53000 * eo4(seg(t, tEmp, t53 - .1)), 1500, 620, { size: 140, post: t > t53 - .1 ? '+' : '', pass: t < t53 - .1, id: 'tx53' });
  if (t > tEmp + .3) label('HEMP JOBS', 1500, 700, { size: 32, align: 'center', id: 'txjobs' });
}

// ---------------- cut 59 · Wisconsin: crops planned around a market that no longer exists (dusk field) ----------------
const tWI = at('Wisconsin', 276.9), tHund = at('hundreds', 277.9), tCrops = at('crops', 280.4), tNoL = at('longer', 282.2);
E('note', tWI, { inst: 'vibraphone_bowed', p: 'D5', d: 2.5, v: .14 }); E('crack', tNoL + .3, { v: .2 });
function WI(t) {
  const sky = g.createLinearGradient(0, 0, 0, 700); sky.addColorStop(0, '#E9C9A8'); sky.addColorStop(1, '#F4F1EA'); g.fillStyle = sky; g.fillRect(0, 0, W, 700);
  dot(1500, 560, 90, '#F2A65A');
  g.fillStyle = '#D9CBB0'; g.fillRect(0, 640, W, H - 640); ln([[0, 640], [W, 640]], { lw: 4 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) plant(80 + i * 200 + (r % 2) * 100, 720 + r * 110, .3 + r * .06, { t: t + i + r, dry: 0 });
  const wx = lerp(-80, 1100, seg(t, tWI - .3, tNoL + 1)); person(wx, 1000, 260, t, { seed: 5, pose: POSE.calm, k: .5 + .5 * Math.sin(t * 6) });
  plate('WISCONSIN', 360, 140, { sc: spring(t, tWI), size: 48, id: 'wi' });
  if (t > tHund) plate('HUNDREDS OF LICENSED FARMERS', 960, 260, { sc: spring(t, tHund), size: 36, id: 'farmers' });
  stamp('MARKET: GONE', 1500, 360, t, tNoL + .3, { size: 52, rot: -.08 });
}

// ---------------- cut 60 · the final week: clearance ----------------
const tFinal = at('final', 284), tShop = at('shoppers', 285.2), tClear = at('cleared', 287.1), tDisc = at('discount', 288.4);
for (let i = 0; i < 5; i++) E('blip', tShop + .3 + i * .5, { v: .14, f: 1760 }); E('stamp', tDisc + .1);
function CLEAR(t) {
  const items = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) items.push([(r + i) % 2 ? 'pouch' : 'can', r, i / 5, 1 - seg(t, tShop + (r * 6 + i) * .14, tShop + .2 + (r * 6 + i) * .14), 1, ['#F1E6D2', '#F4D6D6', '#DCE9D2'][(r + i) % 3]]);
  shelf(160, 140, 1080, 780, 3, { items });
  for (let r = 0; r < 3; r++) { const s = spring(t, tClear + r * .15); if (s <= 0) continue; g.save(); g.translate(260 + r * 380, 140 + 260 * (r + 1) - 6); g.rotate(.08); g.scale(s, s); g.fillStyle = '#FFD23F'; g.strokeStyle = INK; g.lineWidth = 3; rrect(-60, 0, 120, 50, 6); g.fill(); g.stroke(); g.fillStyle = RED; g.font = `800 26px ${JOST}`; g.textAlign = 'center'; if (!S.NOTEXT) g.fillText('-50%', 0, 36); g.restore(); }
  [[1420, 1], [1640, 2]].forEach(([x, sd], i) => person(x - 60 * Math.sin(t + i), 1000, 300, t, { seed: sd, pose: POSE.hold, k: .5 + .5 * Math.sin(t * 5 + i) }));
  stamp('CLEARANCE', 1540, 300, t, tClear + .1, { size: 64, rot: -.06 });
}

// ---------------- cut 61 · the morning of Dec 11: the shelf from cut 1, empty except the can ----------------
const tMorn = at('morning', 290.1), tD11 = at('December', 290.6), tDef = at('definition', 292.3), tTook = at('took', 292.9);
E('note', tMorn, { inst: 'vibraphone_bowed', p: 'A4', d: 2.5, v: .16 }); E('tick', tTook + .2, { v: .3, f: .9 });
function MORNING(t) {
  const SH = 720; g.fillStyle = '#E4DED2'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(560, 240, 800, SH - 240); g.strokeRect(560, 240, 800, SH - 240);
  g.fillStyle = '#B9B4A8'; g.fillRect(520, SH, 880, 26); g.strokeRect(520, SH, 880, 26);
  // morning light through a window
  g.save(); g.globalAlpha = .35 * eo(seg(t, tMorn - .5, tMorn + 1)); g.fillStyle = '#FFE3A3'; g.beginPath(); g.moveTo(1500, 0); g.lineTo(1800, 0); g.lineTo(1200, H); g.lineTo(700, H); g.closePath(); g.fill(); g.restore();
  can(960, SH, 1.45);
  calendar(330, 360, 'DEC', '11', { sc: spring(t, tD11 - .3) * 1.15 });
  if (t > tD11) plate('DECEMBER 11', 330, 640, { sc: spring(t, tD11), size: 38, fill: RED, col: '#fff', id: 'd11' });
  if (t > tD11 + .4) plate('NEW RULE: IN EFFECT', 1300, 900, { sc: spring(t, tD11 + .4), size: 34, id: 'ineffect' });
}

// ---------------- cut 62 · born in one shutdown deal; in effect on another funding deadline ----------------
const tBorn = at('born', 294.7), tShut = at('shutdown', 297.2), tIt = at('It', 298.2), tDead = at('deadline', 300.3);
E('thud', tBorn, { v: .3, f: 90 }); E('thud', tIt + .1, { v: .3, f: 90 });
function TWO(t) {
  calendar(560, 450, 'NOV', '12', { sc: spring(t, tBorn - .2) * 1.5 }); calendar(1360, 450, 'DEC', '11', { sc: spring(t, tIt - .1) * 1.5 });
  if (t > tBorn) { plate('NOVEMBER 12, 2025', 560, 740, { sc: spring(t, tBorn), size: 36, id: 'n12b' }); plate('SHUTDOWN ENDS', 560, 830, { sc: spring(t, tShut - .3), size: 36, fill: GREEN, col: '#fff', id: 'sends' }); }
  if (t > tIt - .1) { plate('DECEMBER 11, 2026', 1360, 740, { sc: spring(t, tIt), size: 36, id: 'd11b' }); plate('FUNDING DEADLINE', 1360, 830, { sc: spring(t, tIt - .1), size: 36, fill: RED, col: '#fff', id: 'fdead' }); }
  if (t > tIt + .3) arrow([780, 450], [1130, 450], eo(seg(t, tIt + .3, tIt + .8)), { lw: 6, dash: [14, 10] });
}

// ---------------- cuts 63–64 · supporters | critics ----------------
const tSup = at('Supporters', 301.5), tClos = at('closes', 302.3), tCrit = at('Critics', 305.6), tErased = at('erased', 306.3);
E('whoosh', tSup - .3, { d: .5 }); E('clink', tClos + .2, { v: .25 }); E('whoosh', tCrit - .3, { d: .5 });
function SIDES(t) {
  const L = eio(seg(t, tSup - .3, tSup + .3)), R = eio(seg(t, tCrit - .3, tCrit + .3));
  g.save(); g.fillStyle = '#E6E9E4'; g.fillRect(0, 0, W / 2 * L, H); g.fillStyle = '#F1E2DA'; g.fillRect(W - W / 2 * R, 0, W / 2 * R, H); g.restore();
  ln([[W / 2, 0], [W / 2, H * Math.max(L, R)]], { lw: 5 });
  if (L > 0) { g.save(); g.globalAlpha = L; plate03(480, 480, 1.3, 0); txt('0.3%', 480, 520, { size: 110, w: 800, col: RED, align: 'center', parent: [260, 390, 700, 570], id: 'p03c' }); g.restore();
    plate('SUPPORTERS', 480, 160, { sc: spring(t, tSup), size: 44, fill: GREEN, col: '#fff', id: 'supps' }); if (t > tClos) label('LOOPHOLE: CLOSED', 480, 760, { size: 32, align: 'center', id: 'lcl' }); }
  if (R > 0) { const items = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) items.push(['can', r, i / 3, 0]);
    g.save(); g.globalAlpha = R; shelf(1100, 260, 640, 640, 3, { items }); g.restore();
    plate('CRITICS', 1440, 160, { sc: spring(t, tCrit), size: 44, fill: RED, col: '#fff', id: 'crits' }); if (t > tErased) label('INDUSTRY: ERASED', 1440, 1000, { size: 32, align: 'center', id: 'ierased' }); }
}

// ---------------- cut 65 · the product didn't change; the science didn't change ----------------
const tProd = at('product', 309.6), tSci = at('science', 311.2);
E('note', tProd, { inst: 'vibraphone_bowed', p: 'E5', d: 1.5, v: .14 }); E('note', tSci, { inst: 'vibraphone_bowed', p: 'A4', d: 1.5, v: .14 });
function SAME(t) {
  const k = eio(seg(t, tSci - .3, tSci + .2));
  g.save(); g.globalAlpha = 1 - k; can(960, 900, 1.8, { xray: 1, t, fizz: 1 }); g.restore();
  if (k > 0) molecule(860, 520, 1.3, { a: k, p: seg(t, tSci - .2, tSci + .8), spin: .03 * Math.sin(t) });
}

// ---------------- cut 66 · who was in the room when the line was written ----------------
const tOnly = at('only', 313.1), tWho = at('who', 314.7), tRoom = at('room', 315.5), tLine = at('line', 316.3), tWrit = at('written', 316.8);
E('note', tOnly, { inst: 'cellos', p: 'D2', d: 5, v: .2 }); E('thud', tWrit + .4, { v: .4, f: 60 });
function ROOM(t) {
  const z = lerp(3.2, 1, ss(seg(t, tOnly - .2, tRoom + .6)));
  g.save(); g.translate(960, 600); g.scale(z, z); g.translate(-960, -600);
  // the empty committee room: back wall, a long table, empty chairs, a door on the right
  g.fillStyle = PAPER; g.fillRect(-200, 0, W + 400, 560); ln([[-200, 470], [W + 200, 470]], { lw: 3, col: '#C9BC9E' }); g.fillStyle = '#D6C7A5'; g.fillRect(-200, 560, W + 400, 600); ln([[-200, 560], [W + 200, 560]], { lw: 4 });
  const dc = eio(seg(t, tWrit, tWrit + .7)); g.fillStyle = '#7A5A3A'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(1700, 200, 200 * (0.25 + .75 * dc), 360); g.strokeRect(1700, 200, 200, 360);
  for (let i = 0; i < 6; i++) { const x = 420 + i * 200; g.fillStyle = '#5A4630'; rrect(x - 40, 520, 80, 120, 10); g.fill(); g.stroke(); }
  g.fillStyle = '#8A6A3E'; g.fillRect(300, 640, 1320, 60); g.strokeRect(300, 640, 1320, 60); g.fillRect(340, 700, 20, 220); g.fillRect(1560, 700, 20, 220);
  fbill(960, 640, .26, { open: 1, hi: 1, rot: 0 });
  g.restore();
  g.save(); g.globalAlpha = .4 * seg(t, tWrit + .6, tWrit + 1.6); g.fillStyle = INK; g.fillRect(0, 0, W, H); g.restore();
}

export const CH5 = [
  { t0: tWhit - .3, tr: 'slide', draw: REPORT, drift: .03 },
  { t0: tTX - .3, tr: 'push', draw: TX, drift: .02 },
  { t0: tWI - .1, tr: 'fade', draw: WI, drift: .03 },
  { t0: tFinal - .3, tr: 'slide', draw: CLEAR, drift: .03 },
  { t0: tMorn - .5, tr: 'fade', draw: MORNING, drift: .02 },
  { t0: tBorn - .7, tr: 'slide', draw: TWO, drift: .03 },
  { t0: tSup - .35, tr: 'slide', draw: SIDES, drift: .02 },
  { t0: tProd - .3, tr: 'fade', draw: SAME, drift: .02 },
  { t0: tOnly - .3, tr: 'fade', draw: ROOM, drift: 0 },
];
export const CH5_KEYS = () => [{ level: 'line', words: phrase('who was in the room', 314.7), key: 'room', lane: [124, 30, 1796, 150], t1: LAST + 1.4 }];
