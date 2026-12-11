// CHAPTER 2 · A COMPUTER WITH WHEELS (cuts 19–27): x-ray car, GPS every second, cameras, the modem and overnight updates,
// a driver's weeks, a country's live map, "roving data collectors", the server reaching in, "so who controls the server?"
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, dot, polyGrow } from './draw.js';
import { UP, DOWN, spring, inOut, shake, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, STEEL, GLASS, hatch, carTop, plate, label, flag, drawGeo, pin, ln, counter, rack, quoteCard } from './cc.js';
import { warnTri, calendar } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV2 = [];
const E = (type, t, o = {}) => EV2.push({ t: +t.toFixed(3), type, ...o });
const NIGHT = '#1E2433';

// ---------------- cut 19 · a computer that moves ----------------
const tBec = at('Because', 89), tComp = at('computer', 90.6), tMoves = at('moves', 91.4);
E('blip', tComp + .1, { v: .18, f: 660 }); E('blip', tComp + .25, { v: .14, f: 990 }); E('whoosh', tMoves, { d: 1.0 });
function XRAY(t) {
  const gy = 820, go = eio(seg(t, tMoves - .1, tMoves + 1.4));
  ln([[0, gy], [W, gy]], { lw: 4, col: '#B9B4A8' });
  for (let i = 0; i < 12; i++) { const x = ((i * 180 - go * 600) % 2160 + 2160) % 2160 - 120; ln([[x, gy + 46], [x + 90, gy + 46]], { lw: 6, col: '#CFC9BC' }); }
  const xr = eio(seg(t, tComp - .2, tComp + .5));
  hatch(960 + 240 * go, gy, 1.75, { xray: xr, roll: go * 14 });
  if (xr > .5) { for (let i = 0; i < 6; i++) { const ph = (t * 1.2 + i / 6) % 1; g.save(); g.globalAlpha = (1 - ph) * .5 * xr; g.strokeStyle = GREEN; g.lineWidth = 3; g.beginPath(); g.arc(960 + 240 * go, gy - 160, 60 + ph * 220, -2.6, -.5); g.stroke(); g.restore(); } }
}

// ---------------- cut 20 · location, every second ----------------
const tTrack = at('tracks', 92.6), tLoc = at('location', 93.3), tEvery = at('every', 93.9);
for (let k = 0; k < 4; k++) E('blip', tTrack + .2 + k, { v: .13, f: 1760 });
function GPS(t) {
  // the dashboard: a dark bezel, a map with streets, a pin crawling along a route; the clock ticks each second
  const cx = 960, cy = 520, w = 1240, h = 680, sc = spring(t, tTrack - .3);
  card(cx, cy, w + 40, h + 40, { sc, fill: '#2A2B30', r: 34, sh: 10 }); if (sc < .98) return;
  g.save(); rrect(cx - w / 2, cy - h / 2, w, h, 20); g.clip(); g.fillStyle = '#EDE7D8'; g.fillRect(cx - w / 2, cy - h / 2, w, h);
  const drift = (t - tTrack) * 30;
  g.save(); g.translate(-drift * .5, drift * .2); g.strokeStyle = '#FFFFFF'; g.lineWidth = 16;
  for (let i = -2; i < 14; i++) { g.beginPath(); g.moveTo(cx - w / 2 + i * 120, cy - h); g.lineTo(cx - w / 2 + i * 120 + 80, cy + h); g.stroke(); }
  for (let j = -2; j < 10; j++) { g.beginPath(); g.moveTo(cx - w, cy - h / 2 + j * 110); g.lineTo(cx + w, cy - h / 2 + j * 110 - 60); g.stroke(); }
  g.fillStyle = '#CFE0C4'; rrect(cx - 300, cy + 60, 220, 160, 16); g.fill(); g.fillStyle = '#BFD3DA'; rrect(cx + 260, cy - 260, 260, 140, 30); g.fill();
  g.restore();
  const route = [[cx - 520, cy + 200], [cx - 300, cy + 20], [cx - 60, cy - 10], [cx + 120, cy - 150], [cx + 420, cy - 180]];
  ln(route, { lw: 12, col: '#4A7BD1' });
  const k = clamp((t - tTrack) / 4), seg_ = k * (route.length - 1), i = Math.min(route.length - 2, Math.floor(seg_)), f = seg_ - i, P = [lerp(route[i][0], route[i + 1][0], f), lerp(route[i][1], route[i + 1][1], f)];
  for (let r = 0; r < 3; r++) { const ph = ((t * 1.0 + r / 3) % 1); g.save(); g.globalAlpha = (1 - ph) * .6; g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.arc(P[0], P[1], 14 + ph * 70, 0, 7); g.stroke(); g.restore(); }
  pin(P[0], P[1] + 6, 1.4);
  g.restore();
  const sec = Math.max(1, 1 + Math.floor(t - tTrack));
  plate('14:02:' + String(sec).padStart(2, '0'), cx + w / 2 - 150, cy - h / 2 + 60, { size: 34, font: MONO, w: 500, fill: '#2A2B30', col: '#fff', sh: 0, lw: 0, pass: true, id: 'clock' });
  if (t > tTrack - .2) plate('LOGGED EVERY SECOND', cx, cy + h / 2 + 110, { sc: spring(t, tTrack - .2), size: 40, fill: RED, col: '#fff', id: 'every' });
}

// ---------------- cut 21 · cameras in every direction ----------------
const tCam = at('cameras', 95.4), tFacing = at('facing', 96), tDir = at('direction', 97.1);
const CAMT = [tCam, tCam + .4, tFacing + .2, tDir];
CAMT.forEach((x, i) => E('tick', x + .02, { v: .22, f: 1.4 + i * .1 }));
function CAMS(t) {
  const cx = 960, cy = 540;
  g.save(); g.fillStyle = '#DAD4C6'; g.fillRect(cx - 220, 0, 440, H); g.restore();
  for (let y = -100; y < H; y += 140) ln([[cx, ((y + (t * 220) % 140))], [cx, ((y + (t * 220) % 140)) + 70]], { lw: 8, col: '#FBF9F4' });
  // cones first, then the car, then the camera dots
  const dirs = [[0, -1, 0], [0, 1, Math.PI], [-1, 0, -Math.PI / 2], [1, 0, Math.PI / 2]], anchor = [[0, -230], [0, 230], [-105, 0], [105, 0]];
  dirs.forEach(([dx, dy, ang], i) => { const p = eo(seg(t, CAMT[i] + .1, CAMT[i] + .7)); if (p <= 0) return; const [ax, ay] = anchor[i];
    g.save(); g.translate(cx + ax, cy + ay); g.rotate(ang); g.globalAlpha = .28 + .08 * Math.sin(t * 3 + i); g.fillStyle = '#F4C542'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-260 * p, -520 * p); g.lineTo(260 * p, -520 * p); g.closePath(); g.fill(); g.restore(); });
  carTop(cx, cy, 2.05, { rot: 0 });
  anchor.forEach(([ax, ay], i) => { const s = spring(t, CAMT[i]); if (s <= 0) return; g.save(); g.translate(cx + ax, cy + ay); g.scale(s, s); g.fillStyle = INK; rrect(-22, -16, 44, 32, 6); g.fill(); g.fillStyle = RED; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); g.restore(); });
}

// ---------------- cut 22 · modem → server, a software push overnight ----------------
const tModem = at('modem', 98.6), tServer = at('server', 99.9), tPush = at('push', 101.7), tSoft = at('software', 102.3), tNight = at('overnight', 102.9);
E('blip', tModem + .1, { v: .16, f: 880 }); for (let k = 0; k < 5; k++) E('blip', tServer + .1 + k * .14, { v: .1, f: 1200 + k * 120 }); for (let k = 0; k < 8; k++) E('tick', tPush + .2 + k * .2, { v: .1, f: 1.6 });
E('note', tNight + .3, { inst: 'vibraphone', p: 'D5', d: 1.4, v: .25 });
function MODEM(t) {
  const night = eio(seg(t, tNight - .4, tNight + .5));
  if (night > 0) { g.save(); g.globalAlpha = night * .9; g.fillStyle = NIGHT; g.fillRect(0, 0, W, H); g.restore();
    for (let i = 0; i < 40; i++) dot(hash(i, 1) * W, hash(i, 2) * 420, 1.5 + 2 * hash(i, 3), `rgba(255,255,255,${.6 * night * (.6 + .4 * Math.sin(t * 2 + i))})`);
    g.save(); g.globalAlpha = night; g.fillStyle = '#F2EBD3'; g.beginPath(); g.arc(1700, 150, 54, 0, 7); g.fill(); g.fillStyle = NIGHT; g.beginPath(); g.arc(1724, 134, 50, 0, 7); g.fill(); g.restore(); }
  const gy = 860; ln([[0, gy], [W, gy]], { lw: 4, col: night > .5 ? '#5A6072' : '#B9B4A8' });
  hatch(560, gy, 1.35, { xray: .35 });
  // the modem: a chip in the car, glowing
  const mx = 560 + 20, my = gy - 175, ms = spring(t, tModem - .1);
  if (ms > 0) { g.save(); g.translate(mx, my); g.scale(ms, ms); g.fillStyle = INK; rrect(-38, -24, 76, 48, 6); g.fill(); g.fillStyle = GREEN; g.beginPath(); g.arc(22, 0, 7 + 2 * Math.sin(t * 9), 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, -24); g.lineTo(-20, -60); g.stroke(); g.restore(); }
  rack(1440, gy, 1.1, t, { sc: spring(t, tServer - .2) });
  // the signal: a dashed line up to the server with packets travelling along it
  const L = [[mx - 20, my - 60], [mx + 200, 210], [1300, 210], [1440, 330]], lp = seg(t, tServer - .3, tServer + .3);
  ln(L, { lw: 4, col: night > .5 ? '#9FB0B6' : INK, dash: [12, 10], p: eo(lp) });
  if (lp >= 1) for (let k = 0; k < 4; k++) { const u = ((t * .7 + k / 4) % 1), dn = t > tPush, q = dn ? 1 - u : u; const p = along(L, q); dot(p[0], p[1], 9, dn ? RED : GREEN); }
  // the update: a progress bar under the car fills
  if (t > tPush) {
    const pr = eio(seg(t, tPush + .1, tNight + .9)), bx = 560 - 260, by = gy + 90;
    card(560, by + 22, 560, 60, { fill: PAPER, r: 10, sh: 5 }); g.fillStyle = RED; rrect(bx + 8, by + 8, 504 * pr, 28, 6); g.fill();
    plate('SOFTWARE UPDATE ' + Math.round(pr * 100) + '%', 1080, by + 22, { size: 30, font: MONO, w: 500, pass: pr < 1, id: 'upd', fill: PAPER });
  }
}
function along(L, u) { let tot = 0; const d = []; for (let i = 0; i < L.length - 1; i++) { d.push(Math.hypot(L[i + 1][0] - L[i][0], L[i + 1][1] - L[i][1])); tot += d[i]; } let r = u * tot; for (let i = 0; i < d.length; i++) { if (r <= d[i]) { const f = r / d[i]; return [lerp(L[i][0], L[i + 1][0], f), lerp(L[i][1], L[i + 1][1], f)]; } r -= d[i]; } return L[L.length - 1]; }

// ---------------- cut 23 · weeks of trips become a record ----------------
const tWeeks = at('weeks', 104.3), tRec = at('record', 105.8), tLives = at('lives', 107.1), tWorks = at('works', 108.1), tTrav = at('travels', 108.8);
E('whoosh', tWeeks - .5, { d: .6, soft: 1 }); [tWeeks + .2, tWeeks + 1.3, tWeeks + 2.4].forEach(x => E('write', x, { d: .25 })); [tLives, tWorks, tTrav].forEach((x, i) => E('pop', x + .1, { p: ['C5', 'E5', 'G5'][i], v: .25 }));
function CITY(t) {
  // street grid with blocks
  for (let i = 0; i < 16; i++) for (let j = 0; j < 9; j++) { const x = 80 + i * 110, y = 70 + j * 110; g.fillStyle = (i * 7 + j * 3) % 11 === 0 ? '#CFE0C4' : '#E6E0D3'; rrect(x, y, 90, 90, 8); g.fill(); }
  const HOME = [380, 820], WORK = [1180, 300], TRIP = [1560, 780], mid = [800, 520];
  const tr1 = seg(t, tLives - .3, tWorks), tr2 = seg(t, tWorks, tTrav + .4);
  for (let wk = 0; wk < 3; wk++) { const a = seg(t, tWeeks + wk * 1.1, tWeeks + wk * 1.1 + .8); if (a <= 0) continue; ln([HOME, [380, 520], [800, 520], [1180, 520], WORK], { lw: 6, col: `rgba(235,74,42,${.18 + .1 * wk})`, p: a, dash: null }); }
  ln([HOME, [380, 520], mid, [1180, 520], WORK], { lw: 10, col: RED, p: eo(tr1) });
  ln([WORK, [1180, 520], [1560, 520], TRIP], { lw: 10, col: RED, p: eo(tr2) });
  [[HOME, 'HOME', tLives], [WORK, 'WORK', tWorks], [TRIP, 'TRIPS', tTrav]].forEach(([p, n, t0]) => { const s = spring(t, t0); if (s <= 0) return; pin(p[0], p[1], 1.6 * s); plate(n, p[0], p[1] + 70, { sc: s, size: 36, id: 'pin' + n }); });
  const wk = t < tWeeks + 1.1 ? 0 : t < tWeeks + 2.2 ? 1 : 2, fl = seg(t, tWeeks + wk * 1.1, tWeeks + wk * 1.1 + .4);
  calendar(1690, 230, 'WEEK', String(wk + 1), { sc: spring(t, tWeeks - .3) * .9, flip: wk ? fl : 1, prev: wk ? ['WEEK', String(wk)] : null });
}

// ---------------- cut 24 · millions of cars: a live map of the country ----------------
const tMil = at('millions', 110.1), tLive = at('live', 112.5), tBase = at('military', 114.9), tPow = at('power', 116.5), tBri = at('bridges', 117.6);
E('riser', tMil - .1, { d: 2.4, v: .2 }); [tBase, tPow, tBri].forEach((x, i) => E('blip', x + .1, { v: .22, f: 880 * (1 + i * .25) }));
import { proj as proj2 } from './cc.js';
const USV = [-125, 24, -66, 50];
function LIVE(t) {
  const P = proj2([140, 150, 1780, 980], USV);
  drawGeo(P, ['US', 'MX', 'CA'], { fills: { US: '#2B2F3A', MX: '#E6E0D3', CA: '#E6E0D3' }, lw: 3 });
  // trails: short random polylines inside the US box, lighting up over time
  const n = Math.floor(260 * eio(seg(t, tMil - .2, tLive + .8)));
  g.save(); g.beginPath(); GEOclip(P); g.clip();
  for (let i = 0; i < n; i++) { const lo = -122 + 50 * hash(i, 1), la = 27 + 21 * hash(i, 2), p0 = P([lo, la]); const pts = [p0]; let a = hash(i, 3) * 6; for (let k = 0; k < 4; k++) { a += (hash(i * 7 + k, 4) - .5) * 1.4; const q = pts[pts.length - 1]; pts.push([q[0] + Math.cos(a) * 34, q[1] + Math.sin(a) * 34]); }
    const fl = .35 + .45 * (.5 + .5 * Math.sin(t * 3 + i)); ln(pts, { lw: 2.5, col: `rgba(255,${120 + Math.floor(100 * hash(i, 5))},70,${fl})` }); }
  g.restore();
  [['MILITARY BASE', [-76.3, 36.9], tBase, 1], ['POWER PLANT', [-112.9, 33.4], tPow, -1], ['BRIDGE', [-122.5, 37.8], tBri, -1]].forEach(([n, ll, t0, side]) => {
    const p = P(ll), s = spring(t, t0); if (s <= 0) return;
    for (let r = 0; r < 2; r++) { const ph = (t * .8 + r / 2) % 1; g.save(); g.globalAlpha = (1 - ph) * .8; g.strokeStyle = '#FFD45A'; g.lineWidth = 4; g.beginPath(); g.arc(p[0], p[1] - 20, 20 + ph * 60, 0, 7); g.stroke(); g.restore(); }
    pin(p[0], p[1], 1.5 * s, '#FFD45A');
  });
  [['MILITARY BASE', 1560, 900, tBase], ['POWER PLANT', 520, 900, tPow], ['BRIDGE', 260, 230, tBri - .75]].forEach(([n, x, y, t0]) => plate(n, x, y, { sc: spring(t, t0 + .1), size: 34, id: 'lm' + n }));
}
function GEOclip(P) { const pts = GEO_US.map(P); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); }
import { GEO } from './cc.js';
const GEO_US = GEO.US;

// ---------------- cut 25 · "roving data collectors" ----------------
const tLawm = at('Lawmakers', 118.4), tRov = at('roving', 119.8), tColl = at('collectors', 121.2);
E('whoosh', tLawm - .3, { d: 1.6 }); E('thud', tRov + .3, { v: .25, f: 90 });
function ROVE(t) {
  const gy = 900, x = lerp(-300, 2200, (t - (tLawm - .3)) / 6.4);
  ln([[0, gy], [W, gy]], { lw: 4, col: '#B9B4A8' });
  for (let i = 0; i < 70; i++) { const age = hash(i, 1) * 3, px = x - 260 - age * 380 - hash(i, 2) * 60, py = gy - 70 - hash(i, 3) * 170 + Math.sin(t * 3 + i) * 10; if (px < -20 || px > x - 200) continue; g.save(); g.globalAlpha = .75 * (1 - age / 3); g.fillStyle = i % 3 ? GREEN : RED; g.fillRect(px, py, 14, 14); g.restore(); }
  hatch(x, gy, 1.1, { roll: x / 40 });
  quoteCard(['ROVING DATA', 'COLLECTORS'], 'US LAWMAKERS', 960, 360, { sc: spring(t, tRov - .2), size: 76, w: 980, reveal: seg(t, tRov - .3, tColl - .6), id: 'rove' });
}

// ---------------- cut 26 · the server reaches in ----------------
const tFear = at('fear', 122.8), tWho = at('whoever', 123.8), tReach = at('reach', 125.7), tChange = at('change', 126.5), tBeh = at('behaves', 127.6);
E('note', tFear, { inst: 'cellos', p: 'D2', d: 2.5, v: .2 }); E('blip', tReach + .1, { v: .2, f: 440 }); E('blip', tReach + .3, { v: .2, f: 440 }); E('tick', tChange + .3, { v: .25, f: .7 });
function REACH(t) {
  const gy = 880; ln([[0, gy], [W, gy]], { lw: 4, col: '#B9B4A8' });
  rack(340, gy, 1.15, t, { alarm: seg(t, tReach, tReach + .2) });
  const swerve = tChange < t ? .04 * Math.sin((t - tChange) * 7) * Math.exp(-(t - tChange) * .8) : 0;
  g.save(); g.translate(1260, gy); g.rotate(swerve); hatch(0, 0, 1.2, { roll: t * 4 }); g.restore();
  // the command: a red line down from the rack into the car
  const L = [[340, 360], [780, 180], [1180, 180], [1260, 700]], p = seg(t, tReach - .3, tReach + .5);
  ln(L, { lw: 7, col: RED, p: eo(p) }); if (p >= 1) { const q = along(L, (t * .8) % 1); dot(q[0], q[1], 11, RED); }
  // the dashboard inset flashes a warning
  if (t > tChange - .5) { const s = spring(t, tChange - .5), on = Math.sin(t * 10) > -.3;
    card(1260, 440, 600, 220, { sc: s, fill: '#2A2B30', r: 18, sh: 8 });
    if (s > .98) { warnTri(1040, 440, 54, 1, on ? '#F4C542' : '#8C7A3A'); txt('SETTINGS CHANGED', 1300, 424, { size: 40, w: 800, col: '#fff', align: 'center', parent: [960, 330, 1560, 550], id: 'set1' }); txt('REMOTELY', 1300, 480, { size: 40, w: 800, col: '#F4C542', align: 'center', parent: [960, 330, 1560, 550], id: 'set2' }); } }
}

// ---------------- cut 27 · so who controls the server? ----------------
const tSoWho = at('So', 128.6), tCtrlS = at('controls', 129.1);
E('note', tSoWho + .1, { inst: 'cellos', p: 'A1', d: 2.4, v: .22 });
function OWNER(t) {
  const gy = 900; ln([[880, gy], [1800, gy]], { lw: 4, col: '#B9B4A8' });
  g.save(); g.globalAlpha = .12 + .05 * Math.sin(t * 2); g.fillStyle = '#F4C542'; g.beginPath(); g.moveTo(1340, 0); g.lineTo(1060, gy); g.lineTo(1620, gy); g.closePath(); g.fill(); g.restore();
  rack(1340, gy, 1.35, t);
  const s = spring(t, tCtrlS);
  plate('OWNER: ?', 1340, 520, { sc: s, size: 48, fill: PAPER, id: 'owner' });
  if (t > tCtrlS + .3) { const b = Math.sin(t * 3) * 10; txt('?', 1560, 300 + b, { size: 160, w: 800, col: RED, align: 'center', id: 'qq', a: eo(seg(t, tCtrlS + .3, tCtrlS + .7)) }); }
}

export const CH2 = [
  { t0: tBec - .2, tr: 'slide', draw: XRAY, drift: .04 },
  { t0: tTrack - .4, tr: 'push', draw: GPS, drift: .04 },
  { t0: tCam + .1, tr: 'slide', draw: CAMS, drift: .03 },
  { t0: tModem - .55, tr: 'slide', draw: MODEM, drift: .03 },
  { t0: tWeeks - .5, tr: 'push', draw: CITY, drift: .05 },
  { t0: tMil + .9, tr: 'punch', draw: LIVE, drift: .05 },
  { t0: tLawm + .9, tr: 'slide', draw: ROVE, drift: .02 },
  { t0: tFear - .3, tr: 'fade', draw: REACH, drift: .03 },
  { t0: tSoWho + .2, tr: 'punch', draw: OWNER, drift: .04 },
  chapter(2, ['THE LAW', 'IN BEIJING']),
];
export const CH2_KEYS = () => [{ level: 'line', words: phrase('So who controls the server?', 128.6), key: 'server?', lane: [124, 300, 860, 760], t1: cardT(2) - .1 }];
