// CHAPTER 6 · THE CLOCK (cuts 62–66) and the ENDING (cuts 67–70): the Senate, Rand Paul blocks the fast track, his two reasons,
// the route around (the defense bill), the January 3 deadline; the barrier at 2042, supporters vs critics, the closing question.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, dot } from './draw.js';
import { UP, DOWN, spring, inOut, shake, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, STEEL, GLASS, hatch, suv, priceTag, barrier, bill, plate, label, flag, drawGeo, proj, GEO, pin, ln, counter, capitol, factory } from './cc.js';
import { calendar, clock, person, POSE } from './props.js';
import { at, atE, phrase, LAST } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV6 = [];
const E = (type, t, o = {}) => EV6.push({ t: +t.toFixed(3), type, ...o });

// ---------------- cut 62 · the Senate; one senator in the way ----------------
const tNow = at('Now', 280.4), tSen = at('Senate', 281.6), tOne = at('senator', 282.7), tWay = at('way', 284);
E('whoosh', tNow + .1, { d: .8 }); E('thud', tOne + .3, { v: .45, f: 60 });
function SENATE(t) {
  capitol(1400, 900, .9, seg(t, tNow - .3, tNow + 1.2));
  plate('SENATE', 1400, 220, { sc: spring(t, tSen), size: 48, id: 'senate' });
  const d = eo4(seg(t, tNow, tSen + .6)), stop = t > tOne + .3 ? 1 : 0;
  bill(lerp(-200, 420, d) + 20 * Math.sin(Math.min(t - tOne - .3, 2) * 6) * Math.exp(-Math.max(0, t - tOne - .3) * 3) * stop, 560, .9);
  const n = seg(t, tSen - .1, tSen + .25); if (n > 0) plate('SEN. RAND PAUL (R-KY)', 440, lerp(-100, 900, eo4(n)), { size: 40, fill: INK, col: '#fff', id: 'paul' });
}

// ---------------- cut 63 · the fast track, blocked ----------------
const tRand = at('Rand', 284.8), tVow = at('vowed', 285.7), tBlock = at('block', 286.1), tFast = at('Fast', 286.5);
E('whoosh', tRand - .3, { d: .5, soft: 1 }); E('clink', tBlock + .4, { v: .2, f: .55 }); E('thud', tBlock + .45, { v: .4, f: 70 }); E('stamp', tFast + .5);
function lane(t, p) {
  g.save(); g.fillStyle = '#E2DDD2'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(120, 620); g.lineTo(120 + 1240 * p, 620); g.lineTo(120 + 1240 * p + 60 * (p > .98), 680); g.lineTo(120 + 1240 * p, 740); g.lineTo(120, 740); g.closePath(); g.fill(); g.stroke(); g.restore();
  for (let i = 0; i < 8; i++) { const x = 160 + ((i * 160 + t * 260) % 1200); if (x < 120 + 1240 * p - 40) ln([[x, 680], [x + 60, 680]], { lw: 6, col: PAPER }); }
}
function FAST(t) {
  capitol(1660, 860, .36, 1); label('SENATE', 1660, 930, { size: 26, align: 'center', id: 'sen2' });
  lane(t, eo(seg(t, tRand - .3, tRand + .4)));
  if (t > tRand + .2) plate('FAST-TRACK', 520, 520, { sc: spring(t, tRand + .2), size: 40, id: 'fast' });
  barrier(1080, 760, .9, eio(seg(t, tBlock + .1, tBlock + .5)), { dir: -1, len: 380 });
  stamp('BLOCKED', 1200, 420, t, tFast + .5, { size: 76, rot: -.08 });
  plate('RAND PAUL', 1080, 860, { sc: spring(t, tRand), size: 34, fill: INK, col: '#fff', id: 'rp' });
}

// ---------------- cut 64 · his two reasons ----------------
const tHe = at('He', 288.2), tDoesnt = at("doesn't", 289), tTrade = at('trade', 289.9), tOpp = at('opposes', 290.9), tWaiv = at('waivers', 291.3), tPass = at('passive', 292.9), tInv = at('investors', 293.8);
E('whoosh', tHe - .3, { d: .5, soft: 1 }); E('thud', tDoesnt + .1, { v: .25, f: 100 }); E('thud', tOpp + .1, { v: .25, f: 100 }); E('write', tPass + .1, { d: .4 });
function REASONS(t) {
  plate('SEN. RAND PAUL (R-KY)', 960, 200, { size: 48, fill: INK, col: '#fff', sc: spring(t, tHe - .3), id: 'paul2' });
  const c1 = eo4(seg(t, tDoesnt - .1, tDoesnt + .3)), c2 = eo4(seg(t, tOpp - .1, tOpp + .3));
  if (c1 > 0) { const y = lerp(1200, 440, c1); card(960, y, 1300, 150, { fill: PAPER, sh: 8 }); if (c1 >= 1) txt("DOESN'T LIKE BANNING ANY TRADE", 960, y + 20, { size: 54, w: 800, align: 'center', parent: [310, y - 75, 1610, y + 75], id: 'r1' }); }
  if (c2 > 0) { const y = lerp(1300, 680, c2); card(960, y, 1300, 210, { fill: PAPER, sh: 8 }); if (c2 >= 1) { const box = [310, y - 105, 1610, y + 105]; txt('OPPOSES WAIVERS FOR', 860, y - 16, { size: 54, w: 800, align: 'center', parent: box, id: 'r2a' }); txt('PASSIVE CHINESE INVESTORS', 860, y + 56, { size: 54, w: 800, align: 'center', parent: box, id: 'r2b' });
    const s = spring(t, tWaiv); g.save(); g.translate(1470, y); g.rotate(.12); g.scale(s, s); card(0, 0, 160, 110, { fill: '#F2EEDF', sh: 5 }); ln([[-50, -20], [50, -20]], { lw: 5, col: '#CFC9BC' }); ln([[-50, 4], [50, 4]], { lw: 5, col: '#CFC9BC' }); ln([[-50, 28], [20, 28]], { lw: 5, col: '#CFC9BC' }); g.restore();
    ln([[1380, y + 50], [1560, y - 50]], { lw: 12, col: RED, p: eo(seg(t, tPass + .1, tPass + .4)) }); } }
}

// ---------------- cut 65 · another route: folded into the defense bill ----------------
const tSupp = at('supporters', 295.7), tRoute = at('route', 296.3), tFold = at('folded', 298), tDef = at('defense', 299.7), tNever = at('never', 302), tFail = at('fail', 302.6);
E('whoosh', tRoute - .2, { d: .8 }); E('write', tFold + .1, { d: .4 }); E('thud', tDef + .2, { v: .4, f: 80 }); E('tick', tFail + .2, { v: .2 });
function ROUTE(t) {
  capitol(1660, 860, .36, 1); label('SENATE', 1660, 930, { size: 26, align: 'center', id: 'sen3' });
  const out = eio(seg(t, tFold - .4, tFold));
  g.save(); g.globalAlpha = 1 - .6 * out; lane(t, 1); barrier(1080, 760, .9, 1, { dir: -1, len: 380 }); g.restore();
  // the detour: a dashed arrow arcing over the barrier
  const L = []; for (let i = 0; i <= 30; i++) { const u = i / 30; L.push([lerp(700, 1500, u), 600 - Math.sin(Math.PI * u) * 360]); }
  if (t > tRoute - .3) { ln(L, { lw: 8, col: GREEN, p: eio(seg(t, tRoute - .3, tRoute + .7)), dash: [18, 12] }); }
  // the bill folds and slides into a thick binder
  const f = eio(seg(t, tFold, tFold + .6)), into = eio(seg(t, tFold + .6, tDef + .3)), bx = lerp(520, 900, into), by = lerp(420, 430, into);
  if (into < 1) bill(bx, by, .6, { fold: f, sc: 1 - .3 * into, title: f < .1 });
  const bs = spring(t, tFold + .2); if (bs > 0) {
    card(900, 430, 460, 300, { sc: bs, fill: '#2F4A6B', sh: 10, r: 10 }); g.save(); g.translate(900, 430); g.scale(bs, bs); g.fillStyle = '#C9CDD2'; for (let k = 0; k < 3; k++) { rrect(-190, -110 + k * 90, 20, 40, 4); g.fill(); } g.restore();
    if (bs > .98) { const box = [670, 280, 1130, 580]; txt('NATIONAL DEFENSE', 910, 400, { size: 32, w: 800, col: '#fff', align: 'center', parent: box, id: 'nd1' }); txt('AUTHORIZATION ACT', 910, 444, { size: 32, w: 800, col: '#fff', align: 'center', parent: box, id: 'nd2' }); txt('FY2027', 910, 500, { size: 30, w: 500, font: MONO, col: '#F4C542', align: 'center', parent: box, id: 'nd3', track: 3 }); }
  }
  if (t > tDef + .3) plate('ALMOST NEVER FAILS', 900, 680, { sc: spring(t, tDef + .3), size: 36, fill: GREEN, col: '#fff', id: 'never' });
}

// ---------------- cut 66 · the deadline: January 3 ----------------
const tDead = at('deadline', 303.5), tJan = at('January', 304.2), tEnds = at('ends', 306.1);
for (let k = 0; k < 8; k++) E('tick', tDead - .2 + k * .5, { v: .14 + k * .015, f: .9 }); E('write', tJan + .6, { d: .5 });
function DEAD(t) {
  calendar(760, 540, 'JAN', '3', { sc: spring(t, tDead - .3) * 1.8 });
  const c = eio(seg(t, tJan + .5, tJan + 1.1)); if (c > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.ellipse(760, 600, 160, 130, -.1, -1.4, -1.4 + 6.4 * c); g.stroke(); g.restore(); }
  clock(1400, 400, 150, 9 + (t - tDead) * 1.5, spring(t, tDead));
  if (t > tJan - .3) plate('JANUARY 3, 2027', 1400, 680, { sc: spring(t, tJan - .3), size: 44, fill: RED, col: '#fff', id: 'jan3' });
  if (t > tJan + .05) plate('CONGRESS ENDS', 1400, 800, { sc: spring(t, tJan + .05), size: 38, id: 'cends' });
}

// ---------------- cut 67 · the barrier, 2042, pulling back ----------------
const tIf = at('If', 307), tCheap = at('cheapest', 308.4), tStay = at('stay', 311), t42 = at('2042', 312.6);
E('note', tIf + .1, { inst: 'cellos', p: 'D2', d: 3, v: .2 }); E('stamp', t42 + .15); E('whoosh', tIf, { d: 2.5, soft: 1 });
function BORDER(t) {
  const z = lerp(1.18, .9, ss(seg(t, tIf - .3, t42 + 1.5)));
  g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2);
  const gy = 800; ln([[-400, gy], [W + 400, gy]], { lw: 4, col: '#B9B4A8' });
  ln([[1560, gy], [1560, 380]], { lw: 6 }); flag('US', 1650, 440, 170);
  barrier(1380, gy, 1, 1, { dir: -1, len: 600 });
  hatch(600, gy, 1, { roll: 0 });
  for (let i = 0; i < 4; i++) { const ph = ((t * .25 + i / 4) % 1); g.save(); g.globalAlpha = .3 * Math.sin(Math.PI * ph); ln([[lerp(-100, W, ph), 300 + i * 90], [lerp(-100, W, ph) + 160, 300 + i * 90]], { lw: 3, col: '#9C978C' }); g.restore(); }
  stamp('UNTIL 2042', 1060, 470, t, t42 + .15, { size: 96, rot: -.08 });
  g.restore();
  if (t > tCheap) plate("THE WORLD'S CHEAPEST EVs", 600, 960, { sc: spring(t, tCheap), size: 36, id: 'cheapest' });
}

// ---------------- cuts 68–70 · supporters | critics; the bill between them; the closing question ----------------
const tSup = at('Supporters', 314.3), tData = at('data', 316), tJobs = at('jobs', 317.3), tCrit = at('Critics', 318.2), tDet = at('Detroit', 319.6), tComp = at('competition', 320.2), tPay = at('paying', 322.7), tBoth = at('Both', 324), tQ = at('question', 325.5);
E('whoosh', tSup - .3, { d: .6 }); E('whoosh', tCrit - .3, { d: .6 }); E('note', tBoth, { inst: 'cellos', p: 'D2', d: 4, v: .2 }); E('riser', tBoth + .3, { d: 1.6, v: .14 });
function SIDES(t) {
  const L = eio(seg(t, tSup - .3, tSup + .3)), R = eio(seg(t, tCrit - .3, tCrit + .3));
  if (L > 0) { g.save(); g.globalAlpha = L; g.fillStyle = '#E6E9E4'; g.fillRect(0, 0, W / 2, H); g.restore(); }
  if (R > 0) { g.save(); g.globalAlpha = R; g.fillStyle = '#F1E2DA'; g.fillRect(W / 2, 0, W / 2, H); g.restore(); }
  ln([[W / 2, 0], [W / 2, H * L]], { lw: 5 });
  // left: the data map and the workers
  if (L > 0) {
    const P = proj([90, 230, 860, 640], [-125, 24, -66, 50]); drawGeo(P, ['US'], { fills: { US: '#2B2F3A' }, lw: 3, p: L });
    for (let i = 0; i < 50 * seg(t, tData - .5, tData + .5); i++) { const p0 = P([-120 + 46 * hash(i, 1), 30 + 16 * hash(i, 2)]); ln([p0, [p0[0] + 30 * Math.cos(i), p0[1] + 20 * Math.sin(i * 1.7)]], { lw: 2.5, col: `rgba(255,170,70,${.5 + .4 * Math.sin(t * 3 + i)})` }); }
    if (t > tJobs - .3) { [150, 320, 490, 660].forEach((x, i) => person(x, 830, 170, t, { seed: i + 1, pose: POSE.hold, k: .5 + .5 * Math.sin(t * 3 + i), sc: spring(t, tJobs - .3 + i * .08) })); }
    plate('SUPPORTERS: DATA AND JOBS', 480, 980, { sc: spring(t, tSup), size: 32, fill: GREEN, col: '#fff', id: 'supp' });
  }
  // right: Detroit, then the SUV and its tall price tag
  if (R > 0) {
    const sky = seg(t, tDet - .3, tDet + .5);
    [[1060, 130, 300], [1180, 90, 420], [1300, 120, 520], [1440, 80, 360], [1560, 140, 460], [1700, 100, 300], [1820, 90, 380]].forEach(([x, w, h], i) => { const hh = h * eo(seg(sky, i * .08, i * .08 + .5)); if (hh <= 0) return; g.fillStyle = i === 2 ? '#C9CDD2' : PAPER; g.strokeStyle = INK; g.lineWidth = 4; g.fillRect(x - w / 2, 760 - hh, w, hh); g.strokeRect(x - w / 2, 760 - hh, w, hh); for (let r = 0; r < hh / 50 - 1; r++) for (let c = 0; c < w / 40 - 1; c++) { g.fillStyle = '#B9B4A8'; g.fillRect(x - w / 2 + 14 + c * 40, 760 - hh + 20 + r * 50, 16, 22); } });
    if (t > tDet) plate('DETROIT', 1720, 260, { sc: spring(t, tDet), size: 36, id: 'detroit' });
    const sv = eo4(seg(t, tPay - .8, tPay)); if (sv > 0) { suv(lerp(2400, 1440, sv), 820, .7, { flip: true, roll: -sv * 20 }); priceTag(1640, 410, '$51,109', { h: 220, size: 44, len: 40, sub: 'AND RISING', sc: spring(t, tPay), id: 'suvtag' }); }
    plate('CRITICS: LESS COMPETITION, HIGHER PRICES', 1440, 980, { sc: spring(t, tCrit), size: 26, fill: RED, col: '#fff', id: 'crit' });
  }
  // both may be true: the bill rises into the middle and holds
  const b = eo4(seg(t, tBoth - .1, tBoth + .8)); if (b > 0) bill(W / 2, lerp(1500, 560, b), .95);
}

export const CH6 = [
  { t0: tNow - .2, tr: 'slide', draw: SENATE, drift: .03 },
  { t0: tRand - .3, tr: 'slide', draw: FAST, drift: .03 },
  { t0: tHe - .3, tr: 'push', draw: REASONS, drift: .02 },
  { t0: tSupp - .3, tr: 'slide', draw: ROUTE, drift: .02 },
  { t0: tDead - .35, tr: 'push', draw: DEAD, drift: .04 },
  { t0: tIf - .1, tr: 'fade', draw: BORDER, drift: 0 },
  { t0: tSup - .35, tr: 'slide', draw: SIDES, drift: .02 },
];
export const CH6_KEYS = () => [{ level: 'line', words: phrase('The question is which one this law was really written for.', 325.4), key: 'really', lane: [124, 40, 1680, 200], t1: LAST + 1.4 }];
