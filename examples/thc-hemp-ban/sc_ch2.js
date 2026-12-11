// CHAPTER 2 · THE LINE IN THE SPENDING BILL (cuts 26–37): no oversight, "marketing to children", the loophole closed, not a hemp law
// but the shutdown-ending funding bill, signed Nov 12, every form of THC, 0.4 mg per container, not per serving, Minnesota's 5 mg,
// 12×, 95 % of the market, and the supporters nobody expected.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, hash, g, S, txt, dot } from './draw.js';
import { spring, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, TEAL, GUM, gummy, pouch, can, shelf, bottle, molecule, fbill, HEMPLINE, stateShape, vbar, fig04 } from './thc.js';
import { plate, label, ln, counter, capitol, quoteCard } from './cc.js';
import { doc, folder, check } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV2 = [];
const E = (type, t, o = {}) => EV2.push({ t: +t.toFixed(3), type, ...o });

// ---------------- cut 26 · little federal oversight: an empty checklist ----------------
const tCrit = at('Critics', 100.6), tInt = at('intoxicating', 101.5), tOver = at('oversight', 104.5);
E('whoosh', tCrit - .3, { d: .6, soft: 1 }); E('thud', tOver + .1, { v: .25, f: 140 });
const SH = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) SH.push([(r + i) % 3 ? 'pouch' : 'can', r, i / 5, 1, 1, ['#F1E6D2', '#F4D6D6', '#DCE9D2', '#E3E0F3'][(r * 6 + i) % 4]]);
function OVERSIGHT(t) {
  shelf(120, 140, 1080, 820, 3, { items: SH.map(q => { const k = q.slice(); k[3] = seg(t, tCrit - .3 + (q[1] * 6 + q[2] * 5) * .03, tCrit + (q[1] * 6 + q[2] * 5) * .03); return k; }) });
  const s = spring(t, tInt); if (s > 0) {
    g.save(); g.translate(1540, 520); g.rotate(.04 * Math.sin(t * 1.5)); g.scale(s, s);
    g.fillStyle = '#8A6A3E'; g.strokeStyle = INK; g.lineWidth = 5; rrect(-210, -300, 420, 600, 16); g.fill(); g.stroke();
    g.fillStyle = '#FBF9F4'; rrect(-180, -250, 360, 520, 8); g.fill(); g.stroke(); g.fillStyle = '#C9CDD2'; rrect(-70, -320, 140, 60, 10); g.fill(); g.stroke();
    for (let i = 0; i < 6; i++) { g.strokeRect(-150, -170 + i * 70, 40, 40); ln([[-90, -150 + i * 70], [130 - 50 * (i % 3), -150 + i * 70]], { lw: 5, col: '#CFC9BC' }); }
    g.restore();
    if (s > .9) txt('INSPECTION', 1540, 320, { size: 34, w: 800, align: 'center', parent: [1360, 270, 1720, 790], id: 'insp' });
  }
  if (t > tOver - 2) plate('FEDERAL OVERSIGHT', 1540, 900, { sc: spring(t, tOver - 2), size: 38, fill: RED, col: '#fff', id: 'fedo' });
}

// ---------------- cut 27 · "marketing to children" (no children shown) ----------------
const tSome = at('Some', 105.8), tAcc = at('accused', 106.4), tMark = at('marketing', 107.8);
E('thud', tAcc + .2, { v: .25, f: 110 });
function KIDS(t) {
  const cols = ['#FF7AA8', '#7AD3FF', '#FFD23F', '#9BE564', '#C69CFF', '#FF9F45'];
  for (let i = 0; i < 6; i++) { const x = 190 + (i % 3) * 260, gy = i < 3 ? 520 : 940; pouch(x, gy, .78, { col: cols[i], band: '#fff', rot: .04 * Math.sin(t * 2 + i), sc: spring(t, tSome - .3 + i * .06) });
    for (let k = 0; k < 3; k++) { const ph = (t * .7 + k / 3 + i * .17) % 1; g.save(); g.globalAlpha = .7 * Math.sin(Math.PI * ph); g.fillStyle = cols[(i + k + 1) % 6]; g.translate(x - 90 + 180 * hash(i, k), gy - 300 - 120 * ph); g.rotate(ph * 4); g.fillRect(-7, -7, 14, 14); g.restore(); } }
  quoteCard(['MARKETING', 'TO CHILDREN'], 'SOME OFFICIALS', 1380, 520, { sc: spring(t, tAcc), size: 66, w: 760, reveal: seg(t, tAcc + .1, tMark - .2), id: 'kids' });
}

// ---------------- cut 28 · Nov 2025: the loophole closed (the cracked 0.3 % plate seals) ----------------
const tSo = at('So', 109.4), tNov = at('November', 109.8), tCong = at('Congress', 111.9), tClosed = at('closed', 112.2);
E('whoosh', tSo - .2, { d: .5 }); E('clink', tClosed + .3, { v: .3, f: .8 }); E('thud', tClosed + .35, { v: .3, f: 80 });
export function plate03(x, y, s, crack, { sc = 1 } = {}) {
  if (sc <= 0) return; g.save(); g.translate(x, y); g.scale(s * sc, s * sc);
  g.fillStyle = INK; rrect(-170 + 8, -70 + 8, 340, 140, 18); g.fill(); g.fillStyle = PAPER; rrect(-170, -70, 340, 140, 18); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  if (crack > 0) { g.strokeStyle = INK; g.lineWidth = 5; g.globalAlpha = crack; g.beginPath(); [[10, -70], [-14, -30], [16, 4], [-10, 36], [8, 70]].forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.stroke(); }
  g.restore();
}
function SEAL(t) {
  const seal = eio(seg(t, tClosed, tClosed + .4)); plate03(960, 440, 2, 1 - seal);
  if (seal > 0) { g.save(); g.strokeStyle = GREEN; g.lineWidth = 10; g.globalAlpha = bell(t, tClosed + .2, tClosed + 1.2); g.strokeRect(960 - 360, 440 - 160, 720, 320); g.restore(); }
  txt('0.3%', 960, 500, { size: 170, w: 800, col: RED, align: 'center', parent: [620, 300, 1300, 580], id: 'p03b' });
  plate('NOVEMBER 2025', 960, 140, { sc: spring(t, tNov), size: 48, fill: INK, col: '#fff', id: 'nov25' });
  if (t > tCong - .4) plate('LOOPHOLE CLOSED', 960, 780, { sc: spring(t, tCong - .4), size: 52, fill: GREEN, col: '#fff', id: 'lclosed' });
}

// ---------------- cut 29 · not a hemp law, but the funding bill that ended the longest shutdown ----------------
const tNotW = at('Not', 114.1), tHL = at('hemp', 114.6), tBut = at('but', 115.6), tSpend = at('spending', 116.5), tLong = at('longest', 118), tHist = at('history', 120.3);
E('write', tHL + .3, { d: .4 }); E('thud', tSpend, { v: .35, f: 70 }); E('stamp', tHist);
function SPEND(t) {
  const fs = spring(t, tNotW - .2); if (fs > 0) { g.save(); g.translate(420, 520); g.scale(fs, fs); folder(0, 0, 1.3, 0); g.restore(); if (fs > .9) txt('HEMP LAW', 420, 470, { size: 42, w: 800, align: 'center', id: 'hlaw', parent: [250, 400, 590, 640] }); }
  ln([[230, 440], [610, 560]], { lw: 12, col: RED, p: eo(seg(t, tHL + .3, tHL + .7)) });
  const d = eo4(seg(t, tBut, tSpend + .1)); fbill(lerp(1900, 1240, d), lerp(-400, 520, d), 1.05);
  if (t > tLong - .5) plate('LONGEST SHUTDOWN IN US HISTORY', 1240, 140, { sc: spring(t, tLong - .5), size: 34, id: 'longest' });
  stamp('ENDED', 1240, 900, t, tHist, { size: 80, rot: -.08 });
}

// ---------------- cut 30 · signed Nov 12 ----------------
const tPres = at('President', 121.4), tSigned = at('signed', 122.1), tN12 = at('November', 123);
E('write', tSigned, { d: 1 });
function SIGN(t) {
  const cx = 760, cy = 540; doc(cx, cy, 760, 840, { lines: 9, top: 120 });
  ln([[cx - 260, cy + 250], [cx + 260, cy + 250]], { lw: 4 });
  const p = seg(t, tSigned, tSigned + 1.1), pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push([cx - 240 + 470 * u, cy + 230 - 40 * Math.abs(Math.sin(u * 11)) * (1 - u * .5) - (k % 9 === 0 ? 30 : 0)]); }
  ln(pts, { lw: 5, col: '#24366B', p: eo(p) });
  if (p > 0 && p < 1) { const [x, y] = pts[Math.floor(p * 40)]; g.save(); g.translate(x, y); g.rotate(-.7); g.fillStyle = INK; rrect(-9, -170, 18, 160, 6); g.fill(); g.restore(); }
  const s = spring(t, tPres - .45); if (s > 0) { card(1440, 460, 620, 220, { sc: s, fill: INK, sh: 0 }); if (s > .9) { txt('PRESIDENT', 1440, 420, { size: 34, w: 600, font: MONO, col: '#B9B4A8', align: 'center', track: 4, parent: [1130, 350, 1750, 570], id: 'presl' }); txt('DONALD TRUMP', 1440, 500, { size: 62, w: 800, col: '#fff', align: 'center', parent: [1130, 350, 1750, 570], id: 'dtrump' }); } }
  if (t > tPres - .6) plate('NOVEMBER 12, 2025', 1440, 700, { sc: spring(t, tPres - .6), size: 44, fill: RED, col: '#fff', id: 'n12' });
}

// ---------------- cut 31 · every form of THC ----------------
const tNew = at('new', 124.3), tEvery = at('every', 125.2), tForm = at('form', 125.6), tTHC = at('THC', 126.2);
[tNew, tEvery, tForm].forEach((x, i) => E('pop', x + .1, { p: ['C5', 'E5', 'G5'][i], v: .25 })); E('clink', tTHC + .3, { v: .25 });
function FORMS(t) {
  const X = [440, 960, 1480];
  ['DELTA-9', 'DELTA-8', 'THCA'].forEach((n, i) => { const t0 = [tNew - .1, tNew + .2, tNew + .5][i], s = spring(t, t0); if (s <= 0) return;
    molecule(X[i] - 60, 470, .62, { sc: s, p: seg(t, t0, t0 + .6), spin: .04 * Math.sin(t + i) }); label(n, X[i], 680, { size: 38, align: 'center', id: 'form' + i }); });
  const b = eio(seg(t, tForm - .8, tForm - .4)); if (b > 0) { ln([[160, 760], [160, 800], [1760, 800], [1760, 760]], { lw: 8, col: RED, p: b }); ln([[960, 800], [960, 850]], { lw: 8, col: RED, p: b }); }
  if (t > tForm - .5) plate('TOTAL THC', 960, 920, { sc: spring(t, tForm - .5), size: 52, fill: RED, col: '#fff', id: 'totthc' });
}

// ---------------- cuts 32–33 · 0.4 mg per container — not per serving ----------------
const tCaps = at('caps', 127.4), tFin = at('finished', 127.9), t04 = at('0.4', 129.3), tPer = at('per', 130.8), tCont = at('container', 131.3), tNot2 = at('Not', 132.3), tServ = at('serving', 132.8), tCont2 = at('container', 133.8);
E('thud', t04 + .2, { v: .5, f: 60 }); E('write', tServ + .1, { d: .4 }); E('write', tCont2 + .1, { d: .6 });
function CAP(t) {
  const gy = 900; pouch(760, gy, 2.1);
  const dl = eo4(seg(t, t04 - .3, t04 + .15)); if (dl > 0) { const y = lerp(-40, 260, dl); ln([[340, y], [1180, y]], { lw: 10, col: RED }); }
  if (t > t04 - .1) fig04(1500, 330, 150, { sc: spring(t, t04 - .1) });
  if (t > tPer - .2) plate('PER CONTAINER', 1500, 450, { sc: spring(t, tPer - .2), size: 44, fill: RED, col: '#fff', id: 'percont' });
  // not per serving: the single gummy (crossed), the whole pouch (circled)
  if (t > tNot2 - .3) { const s = spring(t, tNot2 - .3); gummy(1500, 700, 1.1, { sc: s }); if (s > .9) label('SERVING', 1500, 820, { size: 34, align: 'center', id: 'serv' });
    ln([[1400, 600], [1600, 800]], { lw: 12, col: RED, p: eo(seg(t, tServ + .1, tServ + .4)) }); ln([[1600, 600], [1400, 800]], { lw: 12, col: RED, p: eo(seg(t, tServ + .3, tServ + .6)) }); }
  if (t > tNot2 - .3) label('CONTAINER', 760, 1010, { size: 34, align: 'center', col: RED, id: 'contl' });
  if (t > tCont2) { const p = eio(seg(t, tCont2 + .1, tCont2 + .7)); g.save(); g.strokeStyle = RED; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.ellipse(760, gy - 320, 300, 380, -.05, -1.5, -1.5 + 6.5 * p); g.stroke(); g.restore(); }
}

// ---------------- cut 34 · Minnesota: a standard gummy holds 5 mg ----------------
const tMN = at('Minnesota', 135.1), tStd = at('standard', 136.1), t5 = at('five', 137.2);
E('write', tMN, { d: .8 }); E('pop', t5 + .1, { p: 'E5', v: .3 });
function MN(t) {
  stateShape('MN', [520, 120, 1400, 980], { p: eo(seg(t, tMN - .2, tMN + .6)), fill: '#E6E0D3' });
  gummy(960, 600, 1.6, { sc: spring(t, tStd) });
  plate('MINNESOTA', 1560, 250, { sc: spring(t, tMN + .2), size: 44, id: 'mn' });
  if (t > t5 - .7) txt('5 MG', 1560, 700, { size: 130, w: 800, col: INK, align: 'center', a: eo(seg(t, t5 - .7, t5 - .5)), id: 'mn5' });
}

// ---------------- cut 35 · one gummy = 12× a whole package ----------------
const tThat = at('That', 138.8), tSingle = at('single', 139.1), t12 = at('12', 141.1), tAllows = at('allows', 143.2), tPkg = at('package', 144.6);
E('riser', tSingle, { d: 1.6, v: .16 }); E('thud', t12 + .2, { v: .5, f: 60 }); E('tick', tPkg, { v: .25 });
function TWELVE(t) {
  const gy = 860; ln([[160, gy], [1760, gy]], { lw: 4 });
  gummy(560, gy + 90, .9); pouch(1360, gy + 170, .55);
  const h1 = vbar(560, gy, 220, 600, seg(t, tSingle - .1, tSingle + .7), { col: RED }), h2 = vbar(1360, gy, 220, 600 * .4 / 5, seg(t, at('what', 142.4) - .2, at('what', 142.4) + .3), { col: GUM });
  if (h1 > 560) label('5 MG (ONE GUMMY)', 560, gy - h1 - 30, { size: 32, align: 'center', id: 'b5' });
  if (h2 > 40) label('0.4 MG (WHOLE PACKAGE)', 1360, gy - h2 - 30, { size: 32, align: 'center', id: 'b04' });
  if (t > t12) txt('12×', 960, 520, { size: 220, w: 800, col: RED, align: 'center', a: eo(seg(t, t12, t12 + .2)), id: 'x12' });
}

// ---------------- cut 36 · 95 % of the market wiped out ----------------
const tGroups = at('groups', 146.1), tWipe = at('wipe', 147.8), t95 = at('95', 148.2), tMarket = at('market', 150);
for (let i = 0; i < 19; i++) E('pop', tWipe + .1 + i * .085, { p: ['C6', 'B5', 'A5', 'G5'][i % 4], v: .1 });
function WIPE(t) {
  const x0 = 240, y0 = 180, cw = 190, ch = 230, keep = 13;
  for (let i = 0; i < 20; i++) { const c = i % 5, r = Math.floor(i / 5), x = x0 + c * cw, y = y0 + r * ch, out = i === keep ? 0 : seg(t, tWipe + .1 + (i > keep ? i - 1 : i) * .085, tWipe + .25 + (i > keep ? i - 1 : i) * .085);
    const sc = spring(t, tGroups - .3 + i * .02) * (1 - eo(out)); if (sc <= 0) continue;
    i % 3 === 0 ? can(x + 80, y + 200, .55, { sc }) : pouch(x + 80, y + 200, .55, { sc, col: ['#F1E6D2', '#F4D6D6', '#DCE9D2'][i % 3] }); }
  if (t > t95) txt('95%', 1530, 560, { size: 260, w: 800, col: RED, align: 'center', a: eo(seg(t, t95, t95 + .2)), id: 'p95' });
  if (t > t95 - .3) label('OF THE MARKET', 1530, 660, { size: 34, align: 'center', id: 'ofmkt' });
}

// ---------------- cut 37 · powerful supporters — five blank plates, the last under a cloth ----------------
const tBan = at('ban', 151.2), tPow = at('powerful', 152.4), tLoud = at('loudest', 154.6), tExp = at('expected', 156.3);
for (let i = 0; i < 5; i++) E('whoosh', tPow + i * .18, { d: .3, v: .12 }); E('note', tExp, { inst: 'cellos', p: 'D2', d: 2.5, v: .18 });
export function plates5(t, t0, { names = [], cloth = 1, out = 0, y = 760 } = {}) {
  for (let i = 0; i < 5; i++) { const s = spring(t, t0 + i * .18); if (s <= 0) continue; const x = 230 + i * 365 + 2400 * eio(clamp(out - (4 - i) * .06, 0, 1)), w = 330, h = 130;
    card(x, y, w, h, { sc: s, fill: PAPER, sh: 8 });
    if (i === 4 && cloth > 0) { g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = 1; g.fillStyle = '#8C2A20'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-w / 2 - 14, -h / 2 - 20 - 300 * (1 - cloth)); for (let k = 0; k <= 6; k++) g.lineTo(-w / 2 - 14 + (w + 28) * k / 6, -h / 2 - 20 + 8 * Math.sin(k * 2 + t * 3) - 300 * (1 - cloth)); g.lineTo(w / 2 + 14, h / 2 + 30 - 300 * (1 - cloth) * 1.3); for (let k = 6; k >= 0; k--) g.lineTo(-w / 2 - 14 + (w + 28) * k / 6, h / 2 + 30 + 10 * Math.sin(k * 3) - 300 * (1 - cloth) * 1.3); g.closePath(); g.globalAlpha = cloth; g.fill(); g.stroke(); g.restore(); }
    const nm = names[i]; if (nm && s > .9 && (i < 4 || cloth < .05)) { const lines = nm[0].split('|'); lines.forEach((L, j) => txt(L, x, y + 12 + (j - (lines.length - 1) / 2) * 40, { size: lines.length > 1 ? (Math.max(...lines.map(l => l.length)) > 16 ? 24 : 30) : 36, w: 800, align: 'center', col: i === 4 ? RED : INK, parent: [x - w / 2, y - h / 2, x + w / 2, y + h / 2], id: 'pl' + i + j, a: eo(seg(t, nm[1], nm[1] + .25)) })); }
  }
}
function COAL(t) {
  capitol(960, 560, .8, seg(t, tBan - .3, tBan + 1));
  plates5(t, tPow - .1, {});
}

export const CH2 = [
  { t0: tCrit - .3, tr: 'slide', draw: OVERSIGHT, drift: .03 },
  { t0: tSome - .1, tr: 'push', draw: KIDS, drift: .03 },
  { t0: tSo - .1, tr: 'punch', draw: SEAL, drift: .03 },
  { t0: tHL - .35, tr: 'slide', draw: SPEND, drift: .03 },
  { t0: tPres - .3, tr: 'push', draw: SIGN, drift: .03 },
  { t0: tNew - .25, tr: 'slide', draw: FORMS, drift: .03 },
  { t0: at('finished', 128) - .3, tr: 'slide', draw: CAP, drift: .02 },
  { t0: tMN - .3, tr: 'push', draw: MN, drift: .03 },
  { t0: tSingle - .3, tr: 'slide', draw: TWELVE, drift: .02 },
  { t0: tGroups - .4, tr: 'slide', draw: WIPE, drift: .02 },
  { t0: tBan - .05, tr: 'fade', draw: COAL, drift: .03 },
  chapter(2, ['THE UNLIKELY', 'COALITION']),
];
export const CH2_KEYS = () => [{ level: 'line', words: phrase("And some of the loudest weren't the ones anyone expected.", 154), key: 'loudest', lane: [124, 60, 1796, 230], t1: cardT(2) - .1 }];
