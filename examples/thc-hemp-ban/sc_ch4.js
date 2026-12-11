// CHAPTER 4 · THE U-TURN (cuts 48–56): EO 14370 (research into hemp-derived CBD), rewrite the very law, April's post (1 in 5
// adults, protect access), the ban also hits CBD (trace THC), the Kentucky company, the Medicare pilot, the same government pulling
// the same products, a full year to fix it.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, hash, g, S, txt, dot } from './draw.js';
import { spring, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, TEAL, GUM, gummy, pouch, can, shelf, bottle, tube, fbill, HEMPLINE, stateShape } from './thc.js';
import { plate, label, ln, capitol } from './cc.js';
import { doc, magnifier, calendar, person, POSE } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV4 = [];
const E = (type, t, o = {}) => EV4.push({ t: +t.toFixed(3), type, ...o });

// ---------------- cuts 48–49 · the executive order; rewrite the very law ----------------
const tOne = at('One', 202), tSign = at('signing', 202.7), tPres = at('President', 204), tExec = at('executive', 205.1), tRes = at('research', 207.1), tCBD = at('CBD', 208.8),
  tDir = at('directed', 210.3), tRew = at('rewrite', 213.1), tVery = at('very', 214), tJust = at('just', 215.2);
E('thud', tExec + .1, { v: .35, f: 80 }); E('write', tRes, { d: .6 }); E('whoosh', tDir, { d: .7 }); E('write', tRew + .1, { d: .6 });
function EO(t) {
  g.fillStyle = '#C9B48E'; g.fillRect(0, 800, W, 280); ln([[0, 800], [W, 800]], { lw: 5 });
  fbill(1380, 520, .95, { open: 1, mark: seg(t, tRew + .1, tRew + .7) });
  const d = eo4(seg(t, tExec - .4, tExec + .05)), cx = 560, cy = lerp(-500, 500, d);
  doc(cx, cy, 640, 720, { lines: 10, top: 200, rot: -.03 * (1 - d) });
  if (d >= 1) { const box = [cx - 320, cy - 360, cx + 320, cy + 360]; txt('EXECUTIVE ORDER', cx, cy - 270, { size: 44, w: 800, align: 'center', parent: box, id: 'eo1' }); txt('14370', cx, cy - 210, { size: 40, w: 600, font: MONO, col: RED, align: 'center', parent: box, id: 'eo2' });
    const hp = eio(seg(t, tRes - .6, tRes - .2)); g.fillStyle = 'rgba(255,214,90,.9)'; g.fillRect(cx - 280, cy - 20, 560 * hp, 54);
    if (t > tRes - .2) txt('RESEARCH: HEMP-DERIVED CBD', cx, cy + 18, { size: 30, w: 800, align: 'center', parent: box, id: 'eo3' }); }
  if (t > tDir) { arrow([880, 520], [1150, 600], eio(seg(t, tDir, tDir + .5)), { col: RED, lw: 8, head: 30 }); }
  if (t > tRew) plate('REWRITE', 1380, 160, { sc: spring(t, tRew), size: 56, fill: RED, col: '#fff', id: 'rewrite' });
  if (t > tOne - .1 && t < tDir) plate('ONE MONTH LATER', 1380, 160, { sc: spring(t, tOne - .1), size: 40, id: 'onemonth' });
}

// ---------------- cut 50 · April: 1 in 5 adults used CBD; protect access ----------------
const tApr = at('April', 216.3), tWrote = at('wrote', 218.4), tOneIn = at('one', 218.8), tFive = at('five', 219.3), tUsed = at('used', 220.3), tProt = at('protect', 224), tCall = at('called', 222.8), tAccess = at('access', 224.4);
E('whoosh', tApr - .3, { d: .6, soft: 1 }); E('note', tFive + .1, { inst: 'vibraphone_bowed', p: 'E5', d: 1.2, v: .2 }); E('pop', tProt + .1, { p: 'G5', v: .25 });
function POST(t) {
  const s = spring(t, tApr - .2); if (s > 0) {
    card(960, 300, 1100, 380, { sc: s, fill: '#FBF9F4', sh: 10 });
    if (s > .95) { const box = [410, 110, 1510, 490]; txt('APRIL 2026', 520, 190, { size: 30, w: 600, font: MONO, col: C.graph, parent: box, id: 'apr' }); txt('POST · DONALD TRUMP', 1400, 190, { size: 26, w: 600, font: MONO, col: C.graph, align: 'right', parent: box, id: 'postby' });
      if (t > tOneIn - .1) txt('1 IN 5 ADULTS USED CBD', 960, 300, { size: 60, w: 800, align: 'center', parent: box, id: 'oneinfive', a: eo(seg(t, tOneIn - .1, tOneIn + .2)) });
      if (t > tCall - .3) txt('PROTECT ACCESS', 960, 400, { size: 60, w: 800, col: GREEN, align: 'center', parent: box, id: 'protect', a: eo(seg(t, tCall - .3, tCall - .1)) }); }
  }
  for (let i = 0; i < 5; i++) { const x = 560 + i * 200, lit = i === 2 && t > tFive; const sc = spring(t, tWrote - .2 + i * .08);
    if (lit) { g.save(); g.globalAlpha = .5; g.fillStyle = '#FFD86B'; g.beginPath(); g.arc(x, 820, 120, 0, 7); g.fill(); g.restore(); }
    person(x, 960, 230, t, { seed: i + 2, pose: POSE.calm, sc, col: lit ? RED : '#7A766D' }); }
}

// ---------------- cuts 51–52 · the ban doesn't only hit gummies: CBD oils and lotions with trace THC ----------------
const tBec = at('Because', 225.5), tOnly = at('only', 226.5), tMany = at('many', 228.6), tOils = at('oils', 229.4), tLot = at('lotions', 230.1), tTrace = at('trace', 231);
E('whoosh', tOnly, { d: 1.2, soft: 1 }); E('whoosh', tTrace - .3, { d: .8, v: .15 }); E('blip', tTrace + .4, { v: .25, f: 1320 });
const ROW = []; for (let i = 0; i < 10; i++) ROW.push([i < 5 ? 'pouch' : (i % 2 ? 'bottle' : 'tube'), 0, i / 9, 1, 1.1, ['#F1E6D2', '#F4D6D6', '#DCE9D2'][i % 3]]);
function SLIDE(t) {
  const pan = eio(seg(t, tOnly - .2, tMany + .2));
  g.save(); g.translate(-1200 * pan, 0); shelf(160, 300, 2800, 520, 1, { items: ROW }); g.restore();
  if (t > tMany - .7) plate('CBD', 960, 160, { sc: spring(t, tMany - .7), size: 56, fill: TEAL, col: '#fff', id: 'cbdsec' });
}
function TRACE(t) {
  bottle(700, 860, 2.4, { sc: spring(t, tOils - .3) }); tube(1220, 860, 2.2, { sc: spring(t, tLot - .2) });
  const p = seg(t, tTrace - .4, tTrace + 1.2), mx = lerp(500, 1400, eio(p)); if (p > 0) { magnifier(mx, 520, 110, 1, .7);
    g.save(); g.beginPath(); g.arc(mx, 520, 100, 0, 7); g.clip(); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(mx - 100, 420, 200, 200); g.restore(); }
  if (t > tTrace - .5) { plate('TRACE THC', 960, 160, { sc: spring(t, tTrace - .5), size: 52, fill: RED, col: '#fff', id: 'trace' }); label('0.3% OR LESS', 960, 240, { size: 26, align: 'center', col: C.graph, id: 'tr03' }); }
}

// ---------------- cut 53 · a Kentucky company: every product illegal, including its CBD ----------------
const tKY = at('Kentucky', 233.2), tCust = at('customers', 234.6), tEvery = at('every', 236.3), tIll = at('illegal', 237.9), tInc = at('including', 238.9), tCBD2 = at('CBD', 239.7);
E('write', tKY, { d: .8 }); for (let i = 0; i < 5; i++) E('stamp', tEvery + .2 + i * .42, { v: .5 });
const KY = [['pouch', '#F1E6D2'], ['can'], ['pouch', '#DCE9D2'], ['tube'], ['bottle']];
function KENT(t) {
  stateShape('KY', [120, 140, 900, 500], { p: eo(seg(t, tKY - .3, tKY + .6)), fill: '#E6E0D3' });
  plate('KENTUCKY', 510, 600, { sc: spring(t, tKY + .2), size: 44, id: 'ky' });
  KY.forEach(([k, col], i) => { const x = 1060 + (i % 3) * 270, gy = i < 3 ? 520 : 960, s = spring(t, tCust - .3 + i * .08); if (s <= 0) return;
    if (k === 'pouch') pouch(x, gy, .78, { sc: s, col, band: col === '#DCE9D2' ? '#8BB86A' : '#8BB86A' }); else if (k === 'can') can(x, gy, .95, { sc: s }); else if (k === 'tube') tube(x, gy, .95, { sc: s }); else bottle(x, gy, 1.2, { sc: s });
    stamp('ILLEGAL', x, gy - 120, t, tEvery + .2 + i * .42, { size: 38, rot: -.12 + .05 * i }); });
  if (t > tIll - .3) plate('INCLUDING CBD', 510, 780, { sc: spring(t, tIll - .3), size: 40, fill: TEAL, col: '#fff', id: 'inccbd' });
}

// ---------------- cuts 54–55 · the Medicare pilot; the same government pulling them off shelves ----------------
const tMean = at('Meanwhile', 240.7), tMed = at('Medicare', 241.6), tPilot = at('pilot', 242.9), tBen = at('beneficiaries', 244.5), tCBD3 = at('CBD', 247.2), tTHC3 = at('THC', 248.3),
  tSo = at('So', 250.1), tPil2 = at('piloting', 251.2), tPulled = at('pulled', 253.8), tStore = at('store', 255);
E('whoosh', tMean, { d: .6, soft: 1 }); E('clink', tCBD3 + .1, { v: .3 }); E('clink', tTHC3 + .1, { v: .3, f: 1.2 }); E('whoosh', tSo, { d: .5 }); for (let i = 0; i < 6; i++) E('pop', tPulled + i * .12, { p: 'A4', v: .1 });
function medCard(cx, cy, s, t, { cbd = 1, thc = 1 } = {}) {
  card(cx, cy, 620, 380, { sc: s, fill: '#EAF1F8', sh: 10 }); if (s < .95) return;
  const box = [cx - 310, cy - 190, cx + 310, cy + 190];
  txt('MEDICARE', cx, cy - 110, { size: 52, w: 800, col: '#24366B', align: 'center', parent: box, id: 'med1' + cx });
  txt('PILOT PROGRAM', cx, cy - 60, { size: 30, w: 600, font: MONO, col: C.graph, align: 'center', parent: box, id: 'med2' + cx });
  if (cbd > 0) { bottle(cx - 110, cy + 150, .9, { sc: cbd }); }
  if (thc > 0) { pouch(cx + 110, cy + 160, .5, { sc: thc }); }
}
function MEDI(t) {
  const s = spring(t, tMed - .2); medCard(960, 540, s, t, { cbd: spring(t, tCBD3), thc: spring(t, tCBD3 + .2) });
  if (t > tCBD3 + .2) label('CBD', 850, 900, { size: 32, align: 'center', id: 'mcbd' });
  if (t > tCBD3 + .3) label('THC', 1070, 900, { size: 32, align: 'center', id: 'mthc' });
  if (t > tBen - .2) plate('SOME BENEFICIARIES', 960, 160, { sc: spring(t, tBen - .2), size: 38, id: 'benef' });
}
function SPLIT(t) {
  const sp = eio(seg(t, tSo - .2, tSo + .4));
  g.save(); g.fillStyle = '#EAF1F8'; g.fillRect(0, 0, W / 2 * sp, H); g.fillStyle = '#F1E2DA'; g.fillRect(W - W / 2 * sp, 0, W / 2 * sp, H); g.restore(); ln([[W / 2, 0], [W / 2, H * sp]], { lw: 5 });
  medCard(480, 520, sp, t);
  const items = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) items.push([['bottle', 'pouch', 'tube', 'pouch'][i], r, i / 3, 1 - seg(t, tPulled + (r * 4 + i) * .12, tPulled + .2 + (r * 4 + i) * .12), 1, ['#F1E6D2', '#DCE9D2'][r]]);
  shelf(1060, 200, 720, 640, 2, { items, a: sp });
  if (sp > .9) { plate('PILOT PROGRAM', 480, 900, { size: 38, fill: '#24366B', col: '#fff', id: 'pp' }); plate('STORE SHELF', 1420, 940, { size: 38, fill: RED, col: '#fff', id: 'ssh' }); }
}

// ---------------- cut 56 · a full year to fix it ----------------
const tCong = at('Congress', 256.4), tYear = at('year', 257.4), tFix = at('fix', 257.9), tDidnt = at("didn't", 258.6);
for (let i = 0; i < 13; i++) E('tick', tCong + i * .13, { v: .1, f: 1.5 }); E('blip', tDidnt + .1, { v: .3, f: 220 });
const MON = ['NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
function FIX(t) {
  capitol(1300, 960, .85, 1);
  const k = Math.min(13, Math.max(0, Math.floor(seg(t, tCong, tFix) * 13.99))), yr = k >= 2 ? '2026' : '2025';
  calendar(420, 430, MON[k], k === 13 ? '11' : '12', { sc: 1.3 }); plate('NOV 2025 → DEC 2026', 420, 680, { sc: spring(t, tCong - .2), size: 34, id: 'fixyr' });
  const s = spring(t, tFix - .1); if (s > 0) { g.save(); g.translate(1300, 230); g.scale(s, s); g.fillStyle = '#FBF9F4'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-170, -40, 80, 80); g.strokeRect(-170, -40, 80, 80); g.restore(); if (s > .9) txt('FIX IT', 1290, 252, { size: 64, w: 800, id: 'fixit' }); }
}

export const CH4 = [
  { t0: tOne - .3, tr: 'slide', draw: EO, drift: .02 },
  { t0: tApr - .4, tr: 'push', draw: POST, drift: .02 },
  { t0: tBec - .2, tr: 'slide', draw: SLIDE, drift: 0 },
  { t0: tMany + 1.5, tr: 'slide', draw: TRACE, drift: .03 },
  { t0: tKY - .25, tr: 'push', draw: KENT, drift: .02 },
  { t0: tMean - .3, tr: 'slide', draw: MEDI, drift: .03 },
  { t0: tSo - .25, tr: 'none', draw: SPLIT, drift: .02 },
  { t0: tCong - .3, tr: 'slide', draw: FIX, drift: .03 },
  chapter(4, ['THE COST']),
];
export const CH4_KEYS = () => [{ level: 'line', words: phrase("It didn't.", 258.5), key: "didn't.", lane: [124, 800, 1000, 960], t1: cardT(4) - .1 }];
