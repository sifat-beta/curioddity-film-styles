// CHAPTER 1 · THE CHEAPEST CAR ON EARTH (cuts 7–17): the port, the EV lead, three reasons (chemistry, control, state money),
// undercutting, flooding markets, the tariff that already exists, "so why go further?"
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, dot } from './draw.js';
import { UP, DOWN, spring, inOut, shake, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, STEEL, GLASS, TINT, hatch, suv, carTop, priceTag, barrier, plate, label, flag, bydMark, drawGeo, proj, WORLD_VIEW, GEO, CITY, pin, ln, counter, cell, refinery, factory, capitol } from './cc.js';
import { at, atE } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV1 = [];
const E = (type, t, o = {}) => EV1.push({ t: +t.toFixed(3), type, ...o });
const CARS = ['#FBF9F4', '#D9DEE2', '#3B3D43', '#B9B4A8', '#EB4A2A', '#FBF9F4', '#8C949B'];
// a small red kicker in the top-left: "REASON 1 · CHEMISTRY"
export function kicker(s, t, t0, t1) { const a = inOut(t, t0, t1, .3, .3); if (a <= 0) return; ln([[124, 112], [124 + 60 * eo(seg(t, t0, t0 + .4)), 112]], { lw: 5, col: RED }); label(s, 200, 122, { size: 28, col: RED, a, track: 4, id: 'kick:' + s }); }

// ---------------- cut 7 · the port ----------------
const tChina = at('China', 28.8), tBuilds = at('builds', 29.3), tBuys = at('buys', 30.3), tExp = at('exports', 31.1);
E('whoosh', tChina - .2, { d: .8, soft: 1 }); E('note', tChina + .4, { inst: 'contrabass_pizz', p: 'D2', d: 1, v: .0 });
[tBuilds, tBuys, tExp].forEach((x, i) => E('tick', x + .05, { v: .2, f: 1 + i * .15 })); E('boom', tChina + 3.2, { v: .12 });
function PORT(t) {
  const u = t - tChina;
  g.fillStyle = '#CBD5D8'; g.fillRect(0, 0, W, 250); ln([[0, 250], [W, 250]], { lw: 6 });
  for (let k = 0; k < 6; k++) { g.save(); g.globalAlpha = .4; g.strokeStyle = '#9FB0B6'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= W; x += 30) g.lineTo(x, 40 + k * 36 + Math.sin(x * .02 + t * 1.5 + k) * 5); g.stroke(); g.restore(); }
  // the car carrier, from above, easing along the quay
  const sx = lerp(820, 940, ss(seg(t, tChina - .5, tChina + 8)));
  g.save(); g.translate(sx, 140); g.fillStyle = '#2E3036'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-560, -70); g.lineTo(480, -70); g.quadraticCurveTo(600, 0, 480, 70); g.lineTo(-560, 70); g.closePath(); g.fill(); g.stroke();
  for (let i = 0; i < 24; i++) for (let j = 0; j < 3; j++) { g.fillStyle = CARS[(i * 3 + j) % CARS.length]; rrect(-530 + i * 40, -52 + j * 36, 30, 22, 5); g.fill(); }
  g.fillStyle = PAPER; rrect(380, -40, 70, 80, 6); g.fill(); g.stroke(); g.restore();
  // the lot: rows of new cars fill in, row by row
  for (let r = 0; r < 9; r++) for (let c = 0; c < 26; c++) {
    const x = 90 + c * 68 + (r % 2) * 10, y = 320 + r * 58, k = eo(seg(u, r * .22 + c * .012, r * .22 + c * .012 + .35)); if (k <= 0) continue;
    g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(k, k); g.fillStyle = CARS[Math.floor(hash(r * 31 + c, 2) * CARS.length)]; g.strokeStyle = INK; g.lineWidth = 2.5; rrect(-26, -15, 52, 30, 8); g.fill(); g.stroke(); g.fillStyle = GLASS; g.fillRect(4, -11, 10, 22); g.restore();
  }
  flag('CN', 1700, 330, 150, { sc: spring(t, tChina + .15) });
  [['BUILDS #1', tBuilds, 520], ['BUYS #1', tBuys, 960], ['EXPORTS #1', tExp, 1400]].forEach(([s, t0, x]) => plate(s, x, 930, { sc: spring(t, t0), size: 52, fill: s === 'EXPORTS #1' ? RED : PAPER, col: s === 'EXPORTS #1' ? '#fff' : INK, id: 'p' + s }));
}

// ---------------- cut 8 · the EV lead: one long bar, two short ones ----------------
const tElec = at('electric', 34.6), tWider = at('wider', 36.6);
E('whoosh', tElec + .1, { d: 1.4 }); E('pop', tWider + .1, { p: 'G5', v: .25 });
function LEAD(t) {
  const u = eio(seg(t, tElec + .05, tWider + .4)), v = eio(seg(t, tElec + .5, tElec + 1.4));
  label('EV SALES', 124, 240, { size: 28, col: C.graph, a: eo(seg(t, tElec, tElec + .4)), id: 'evs' });
  const bars = [['CHINA', 1420 * u, RED, 430], ['EUROPE', 360 * v, STEEL, 620], ['N. AMERICA', 340 * v, '#8C949B', 790]];
  bars.forEach(([n, w, col, y], i) => {
    label(n, 124, y + 14, { size: 30, w: 500, a: eo(seg(t, tElec + i * .1, tElec + .3 + i * .1)), id: 'bar' + n });
    if (w > 2) { g.fillStyle = INK; rrect(380 + 7, y - 50 + 7, w, 100, 10); g.fill(); g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 4; rrect(380, y - 50, w, 100, 10); g.fill(); g.stroke(); }
  });
  if (u > .2) { const x = 380 + 1420 * u; carTop(Math.min(x - 70, 1720), 430, .38, { rot: Math.PI / 2 }); }
}

// ---------------- cut 9 · the globe and its ring: 60 / 15 / 15 ----------------
const t2025 = at('2025', 37.5), t60 = at('60', 40.5), tEuro = at('European', 43.8), t15 = at('15', 46.4), tEach = at('each', 47.4);
E('whoosh', t2025 - .1, { d: .6, soft: 1 }); E('riser', t60 - .9, { d: .9, v: .16 }); E('pop', t60 + .3, { p: 'C6', v: .3 }); E('pop', tEuro + .2, { p: 'E5', v: .22 }); E('pop', t15 + .2, { p: 'G5', v: .22 });
function RING(t) {
  const cx = 600, cy = 580, R = 230;
  // the globe: continents from a world projection, clipped to the disc; it turns slowly
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fillStyle = '#DCE4E6'; g.fill(); g.clip();
  const P0 = proj([cx - 700, cy - 300, cx + 700, cy + 260], WORLD_VIEW), sh = (t * 26) % 1400;
  for (const off of [0, -1400]) drawGeo(ll => { const p = P0(ll); return [p[0] + sh + off - 380, p[1]]; }, ['AS', 'EU', 'AF', 'AU', 'CN', 'SA', 'US', 'CA', 'MX'], { fills: { CN: RED }, lw: 2.5 });
  g.restore(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  // the ring
  const rr = R + 70, segs = [[.60, RED, seg(t, t60 - .4, t60 + .7)], [.15, STEEL, seg(t, tEuro, tEuro + .7)], [.15, '#8C949B', seg(t, t15 - .3, t15 + .5)]];
  g.save(); g.lineWidth = 56; g.strokeStyle = '#E2DDD2'; g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.stroke();
  let a0 = -Math.PI / 2; for (const [v, col, p] of segs) { if (p > 0) { g.strokeStyle = col; g.lineCap = 'butt'; g.beginPath(); g.arc(cx, cy, rr, a0, a0 + v * 2 * Math.PI * eio(p)); g.stroke(); } a0 += v * 2 * Math.PI; }
  g.restore();
  // legend
  label('GLOBAL EV SALES, 2025', 1100, 250, { size: 30, a: eo(seg(t, t2025, t2025 + .4)), id: 'glob' });
  const rows = [['CHINESE AUTOMAKERS', 60, RED, t60 - .2, 420], ['EUROPEAN', 15, STEEL, tEuro, 600], ['NORTH AMERICAN', 15, '#8C949B', t15 - .3, 760]];
  rows.forEach(([n, v, col, t0, y]) => {
    const a = eo(seg(t, t0, t0 + .35)); if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.fillStyle = col; rrect(1100, y - 40, 40, 40, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.restore();
    label(n, 1168, y - 8, { size: 28, a, id: 'leg' + n });
    const r = eo4(seg(t, t0, t0 + .55)); counter(v * r, 1168, y + 84, { size: 88, post: '%', align: 'left', col, a, pass: r < 1, id: 'legv' + n });
  });
}

// ---------------- cut 10 · chemistry: an LFP cell opens; nickel and cobalt are crossed out ----------------
const tChem = at('chemistry', 49), tRun = at('run', 51.2), tSkip = at('skip', 54.3), tNick = at('nickel', 55.3), tCob = at('cobalt', 55.8);
E('whoosh', tChem - .6, { d: .6 }); E('clink', tRun + .4, { v: .16, f: .8 }); E('write', tNick + .1, { d: .3 }); E('write', tCob + .2, { d: .3 });
function CHEM(t) {
  kicker('REASON 1 · CHEMISTRY', t, tChem - .5, 1e9);
  const rise = eo4(seg(t, tChem - .4, tChem + .4));
  cell(600, lerp(900, 600, rise), 1.05, { open: seg(t, tRun + .3, tRun + 1.1), a: rise });
  if (t > tRun + .9) plate('LITHIUM IRON PHOSPHATE (LFP)', 600, 880, { sc: spring(t, tRun + .9), size: 34, id: 'lfp' });
  [['NICKEL', 1240, tNick, '#A8B0A2'], ['COBALT', 1600, tCob, '#4D6CA8']].forEach(([n, x, t0, col], i) => {
    const s = spring(t, tChem + .6 + i * .25); if (s <= 0) return;
    g.save(); g.translate(x, 540 + 6 * Math.sin(t * 2 + i)); g.scale(s, s); g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 5;
    g.beginPath(); [[-110, 20], [-70, -80], [10, -110], [100, -60], [120, 30], [50, 100], [-60, 90]].forEach(([a, b], k) => k ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(-60, -50); g.lineTo(0, -80); g.lineTo(-20, -20); g.closePath(); g.fill(); g.restore();
    plate(n, x, 740, { sc: s, size: 36, id: 'min' + n });
    const x1 = seg(t, t0, t0 + .3), x2 = seg(t, t0 + .12, t0 + .42);
    ln([[x - 140, 400], [x + 140, 680]], { lw: 14, col: RED, p: eo(x1) }); ln([[x + 140, 400], [x - 140, 680]], { lw: 14, col: RED, p: eo(x2) });
  });
  if (t > tSkip) plate('SKIPPED', 1420, 260, { sc: spring(t, tSkip), size: 34, fill: RED, col: '#fff', id: 'skip' });
}

// ---------------- cut 11 · control: refinery → battery plant → assembly, chained ----------------
const tCtrl = at('control', 57.4), tChain = at('chain', 60.1), tRef = at('refining', 61), tBat = at('batteries', 62.6), tAss = at('assembling', 63.6), tCar = at('car', 64.3);
E('whoosh', tCtrl - .6, { d: .6 }); [tRef, tBat, tAss].forEach(x => { E('thud', x + .05, { v: .22, f: 80 }); E('clink', x + .35, { v: .14, f: 1.2 }); }); E('stamp', tCar + .2);
function CHAIN(t) {
  kicker('REASON 2 · CONTROL', t, tCtrl - .4, 1e9);
  const gy = 700, X = [380, 960, 1540], T = [tRef, tBat, tAss];
  ln([[100, gy], [1820, gy]], { lw: 4, col: '#B9B4A8' });
  // before each station is named: its ghost outline, pulsing; a Chinese flag over the whole chain
  X.forEach((x, i) => { const k = 1 - seg(t, T[i] - .3, T[i]); if (k <= 0) return; g.save(); g.globalAlpha = k * (.22 + .1 * Math.sin(t * 4 + i)); g.setLineDash([12, 10]); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 160, gy - 200, 320, 200); g.restore(); if (k > .6) label('?', x, gy - 80, { size: 60, w: 800, font: JOST, align: 'center', a: .5 * (k - .6) / .4, id: 'q' + i, pass: true }); });
  const tCh = at('Chinese', 58.4); flag('CN', 960, 190, 150, { sc: spring(t, tCh) * (1 - seg(t, tCar - .2, tCar + .1)) });
  refinery(X[0], gy, 1.1, { p: seg(t, T[0] - .3, T[0] + .3), t });
  factory(X[1], gy, 1.05, { p: seg(t, T[1] - .3, T[1] + .3), t, smoke: 0 });
  if (t > T[1]) { g.save(); g.translate(X[1] + 10, gy - 200); g.scale(spring(t, T[1] + .2), spring(t, T[1] + .2)); g.fillStyle = GREEN; g.strokeStyle = INK; g.lineWidth = 4; rrect(-60, -30, 110, 60, 8); g.fill(); g.stroke(); g.fillStyle = INK; g.fillRect(50, -12, 12, 24); g.fillStyle = '#fff'; g.fillRect(-46, -16, 26, 32); g.fillRect(-14, -16, 26, 32); g.restore(); }
  factory(X[2], gy, 1.05, { p: seg(t, T[2] - .3, T[2] + .3), t, smoke: 0 });
  if (t > T[2] + .2) hatch(X[2] + lerp(-60, 260, eo(seg(t, T[2] + .3, T[2] + 1.6))), gy, .45, { roll: t * 6 });
  ['REFINING', 'BATTERIES', 'ASSEMBLY'].forEach((s, i) => label(s, X[i], gy + 60, { size: 30, align: 'center', a: eo(seg(t, T[i] - .6, T[i] - .25)), id: 'st' + s }));
  // chain links between the stations
  for (let i = 0; i < 2; i++) { const p = seg(t, T[i + 1] - .2, T[i + 1] + .4), x0 = X[i] + 150, x1 = X[i + 1] - 170, n = 6;
    for (let k = 0; k < n; k++) { if (p * n < k + 1) break; const x = lerp(x0, x1, (k + .5) / n); g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(x, gy - 110, 30, k % 2 ? 6 : 16, 0, 0, 7); g.stroke(); g.restore(); } }
  if (t > tBat + .3) { const p = eo(seg(t, tBat + .3, tBat + .8)); ln([[160, 330], [160, 300], [1760, 300], [1760, 330]], { lw: 5, col: RED, p }); plate('CHINESE-OWNED', 960, 240, { sc: spring(t, tBat + .5), size: 44, fill: RED, col: '#fff', id: 'cnown' }); }
}

// ---------------- cut 12 · state money: the Capitol, then cash sliding under a factory ----------------
const tAnd = at('And', 65), tLaw = at('lawmakers', 66.5), tState = at('state', 67.9), tSay = at('They', 69), tBeij = at('Beijing', 69.5), tSub = at('subsidizes', 69.9);
E('whoosh', tAnd - .2, { d: .7, soft: 1 }); E('keys', tState + .2, { n: 10, v: .2 }); E('pop', tSub + .2, { p: 'E5', v: .22 });
function CAP(t) {
  kicker('REASON 3 · STATE MONEY', t, tAnd, 1e9);
  capitol(960, 860, 1.05, seg(t, tAnd - .2, tAnd + 1.6), { a: 1 });
  plate('US LAWMAKERS', 960, 210, { sc: spring(t, tAnd + .6), size: 44, id: 'uslaw' });
  flag('US', 1600, 300, 150, { sc: spring(t, tAnd + .5) });
}
function CASH(t) {
  kicker('REASON 3 · STATE MONEY', t, tState - .4, 1e9);
  const gy = 760;
  factory(1000, gy, 1.5, { t, p: 1 });
  flag('CN', 1240, gy - 420, 130, { sc: spring(t, tState) });
  ln([[60, gy], [1860, gy]], { lw: 4, col: '#B9B4A8' });
  // stacks of notes slide in from the left, one after another, and pile up under the factory floor
  for (let i = 0; i < 6; i++) {
    const t0 = tState - .1 + i * .32, p = eo4(seg(t, t0, t0 + .6)); if (p <= 0) continue;
    const x = lerp(-320, 560 + (i % 3) * 190, p), y = gy + 50 + Math.floor(i / 3) * -40 + 50;
    g.save(); g.translate(x, y); g.scale(1.5, 1.5); g.rotate(-.04 + .03 * (i % 2)); for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? '#B7D3A8' : '#9FC79A'; g.strokeStyle = INK; g.lineWidth = 3; rrect(-80, -k * 8 - 20, 160, 20, 3); g.fill(); g.stroke(); }
    g.fillStyle = '#5E8F57'; g.beginPath(); g.arc(0, -34, 10, 0, 7); g.fill(); g.restore();
  }
  plate('STATE SUBSIDIES', 960, 240, { sc: spring(t, tState + .3), size: 52, fill: RED, col: '#fff', id: 'subs' });
  if (t > tBeij) plate('BEIJING', 1560, 900, { sc: spring(t, tBeij), size: 36, id: 'beij' });
}

// ---------------- cut 13 · undercut: scissors cut the Chinese EV's tag short ----------------
const tUnder = at('undercut', 73.2), tRiv = at('rivals', 73.8);
E('whoosh', tUnder - .9, { d: .6, soft: 1 }); E('crack', tUnder + .35, { v: .25 }); E('thud', tUnder + .95, { v: .25, f: 70 });
function CUT(t) {
  ln([[300, 200], [1620, 200]], { lw: 6 });
  const T = [['RIVAL', 520, 470], ['RIVAL', 960, 440], ['CHINESE EV', 1400, 460]];
  const snip = seg(t, tUnder + .2, tUnder + .5), fall = seg(t, tUnder + .45, tUnder + 1.4), cutY = 200 + 60 + 170;
  T.forEach(([n, x, h], i) => {
    const d = seg(t, tUnder - 1.2 + i * .15, tUnder - .8 + i * .15); if (d <= 0) return;
    const hh = i === 2 && snip >= 1 ? cutY - 260 : h;
    priceTag(x, lerp(-500, 200, eo4(d)), n === 'CHINESE EV' ? '$' : '$$$', { h: hh, size: 56, len: 60, sub: n, fill: i === 2 ? RED : PAPER, col: i === 2 ? '#fff' : INK, id: 'cut' + i });
    if (i === 2 && snip >= 1 && fall < 1) { const ph = h - (cutY - 260); g.save(); g.globalAlpha = 1 - fall; g.translate(x, cutY + ph / 2 + 700 * fall * fall); g.rotate(.5 * fall); card(0, 0, 250, ph, { fill: RED, sh: 6 }); g.restore(); }
  });
  // the scissors
  const sa = inOut(t, tUnder - .3, tUnder + 1.1, .3, .3); if (sa > 0) {
    g.save(); g.globalAlpha = sa; g.translate(lerp(1760, 1460, eo(seg(t, tUnder - .3, tUnder + .2))), cutY); const o = .35 * (1 - snip) + .02;
    for (const s of [-1, 1]) { g.save(); g.rotate(Math.PI + s * o); g.fillStyle = '#C9CDD2'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(220, -10 * s); g.lineTo(220, 4 * s); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = RED; g.lineWidth = 10; g.beginPath(); g.ellipse(-70, 30 * s, 42, 26, 0, 0, 7); g.stroke(); g.restore(); }
    g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill(); g.restore();
  }
}

// ---------------- cut 14 · flooding Europe and South America ----------------
const tFlood = at('flood', 74.7), tEurope = at('Europe', 77.2), tSA = at('South', 77.8);
E('whoosh', tFlood - .3, { d: .6, soft: 1 }); for (let i = 0; i < 14; i++) E('pop', tFlood + .2 + i * .22, { p: ['C5', 'E5', 'G5', 'C6'][i % 4], v: .12 });
function FLOOD(t) {
  const P = proj([60, 130, 1860, 1000], WORLD_VIEW);
  drawGeo(P, ['CA', 'US', 'AK', 'MX', 'CAM', 'GL', 'SA', 'EU', 'UK', 'AF', 'AS', 'AU', 'CN'], { fills: { EU: '#F3B9A8', UK: '#F3B9A8', SA: '#F3B9A8', CN: RED }, lw: 2.5, p: 1 });
  const bj = P(CITY.beijing), eu = P([10, 50]), sa = P([-58, -15]);
  arrow(bj, [eu[0] + 60, eu[1] - 10], seg(t, tFlood - .1, tFlood + .7), { col: RED, lw: 6, head: 22, dash: [14, 10] });
  arrow(bj, [sa[0] + 70, sa[1] - 20], seg(t, tFlood + .2, tFlood + 1.1), { col: RED, lw: 6, head: 22, dash: [14, 10] });
  const pts = [[2, 48], [12, 52], [20, 47], [-3, 40], [8, 45], [16, 56], [26, 52], [-5, 43], [14, 42], [24, 44], [-60, -10], [-50, -20], [-65, -25], [-70, -35], [-45, -5], [-55, -30], [-62, -18], [-75, -10], [-48, -14], [-66, -40]];
  pts.forEach(([lo, la], i) => { const t0 = tFlood + .2 + i * .16, s = spring(t, t0); if (s <= 0) return; const p = P([lo, la]); carTop(p[0], p[1], .17, { sc: s, rot: hash(i, 4) * 6 }); });
  plate('EUROPE', 860, 200, { sc: spring(t, tEurope - .9), size: 38, id: 'eu' });
  plate('SOUTH AMERICA', 760, 960, { sc: spring(t, tEurope - .7), size: 38, id: 'sa' });
}

// ---------------- cuts 15–16 · a tariff stamps the price up; America's is above 100 % ----------------
const tBut = at('But', 78.9), tPrice = at('price', 80.3), tTariff = at('tariff', 81.5), tAlr = at('America', 82.8), tOn = at('On', 84.4), t100 = at('100%', 86.2);
E('whoosh', tBut - .2, { d: .6, soft: 1 }); E('stamp', tTariff + .1); E('riser', tOn - .2, { d: 1.6, v: .18 }); E('blip', t100 + .7, { v: .2, f: 1320 }); E('pop', t100 + .9, { p: 'A5', v: .3 });
function TARIFF(t) {
  hatch(620, 880, 1.15, { roll: 0 });
  const up = eio(seg(t, tTariff + .2, tTariff + 1.2)), dbl = eio(seg(t, t100 - .3, t100 + .6)), price = lerp(9800, 19800, up), h = lerp(130, 300, dbl);
  const rolling = up > 0 && up < 1;
  priceTag(620, 640 - h - 54, '$' + (Math.round(price / 100) * 100).toLocaleString('en-US'), { h, size: 64, len: 54, sub: up >= 1 ? 'WITH THE TARIFF' : 'BYD SEAGULL', id: 'ttag', pass: rolling, fill: PAPER });
  stamp('TARIFF', 960, 640 - h / 2 - 54, t, tTariff + .1, { size: 64, rot: -.1 });
  if (t > tTariff + .2 && t < t100) arrow([880, 640 - h / 2 - 20], [760, 640 - h / 2 - 20], seg(t, tTariff + .2, tTariff + .5), { col: RED, lw: 6, head: 22 });
  // the US tariff, counting up past 100 %
  const ca = eo(seg(t, tAlr, tAlr + .4));
  if (ca > 0) {
    flag('US', 1420, 280, 160, { sc: spring(t, tAlr) });
    label('US TARIFF ON CHINESE EVs', 1420, 420, { size: 30, align: 'center', a: ca, id: 'ustar' });
    const v = 100 * eo4(seg(t, tOn, t100 - .15)), done = v >= 99.5;
    counter(v, 1420, 620, { size: 170, post: '%', col: RED, a: ca, pass: !done, id: 'us100' });
    if (t > t100 + .8) { const s = spring(t, t100 + .8); g.save(); g.translate(1720, 520); g.scale(s, s); g.fillStyle = RED; g.fillRect(-40, -12, 80, 24); g.fillRect(-12, -40, 24, 80); g.restore(); }
  }
}

// ---------------- cut 17 · so why go further? the wall, then the barrier ----------------
const tSoWhy = at('So', 87.7), tFurther = at('further', 88.3);
E('thud', tSoWhy + .25, { v: .3, f: 60 }); E('clink', tFurther + .5, { v: .18, f: .55 }); E('thud', tFurther + .55, { v: .35, f: 70 });
function WALL(t) {
  const gy = 880; ln([[0, gy], [W, gy]], { lw: 4, col: '#B9B4A8' });
  hatch(520, gy, 1.05, { roll: 0 });
  const wr = eo4(seg(t, tSoWhy - .75, tSoWhy - .25));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const y = gy - (r + 1) * 56 * wr, x = 920 + c * 90 - (r % 2) * 45; if (wr <= 0) continue; g.fillStyle = r % 2 ? '#D9C3B3' : '#E2CBBB'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.rect(Math.max(880, x), y, Math.min(90, 1250 - x), 56); g.fill(); g.stroke(); }
  if (wr >= 1) plate('100%+ TARIFF', 1065, gy - 400, { sc: spring(t, tSoWhy - .25), size: 32, fill: RED, col: '#fff', id: 'wall' });
  barrier(1520, gy, 1.05, eio(seg(t, tFurther + .2, tFurther + .6)), { dir: -1, len: 640 });
}

export const CH1 = [
  { t0: tChina - .25, tr: 'push', draw: PORT, drift: .05 },
  { t0: tElec - .2, tr: 'slide', draw: LEAD, drift: .03 },
  { t0: t2025 - .2, tr: 'push', draw: RING, drift: .03 },
  { t0: tChem - .2, tr: 'slide', draw: CHEM, drift: .03 },
  { t0: tCtrl - .6, tr: 'slide', draw: CHAIN, drift: .03 },
  { t0: tAnd + .8, tr: 'fade', draw: CAP, drift: .05 },
  { t0: tState + .65, tr: 'punch', draw: CASH, drift: .03 },
  { t0: tUnder - 1.1, tr: 'slide', draw: CUT, drift: .03 },
  { t0: tFlood + .1, tr: 'push', draw: FLOOD, drift: .04 },
  { t0: tBut + .3, tr: 'slide', draw: TARIFF, drift: .03 },
  { t0: tSoWhy - .25, tr: 'punch', draw: WALL, drift: .03 },
  chapter(1, ['A COMPUTER', 'WITH WHEELS']),
];
export const CH1_KEYS = () => [{ level: 'line', words: phraseW('So why go further?', 87.7), key: 'further?', lane: [124, 120, 1796, 300], t1: cardT(1) - .1 }];
import { phrase } from './time.js';
const phraseW = (s, n) => phrase(s, n);
