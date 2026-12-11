// COLD OPEN (cuts 1–5): the cheap car, Mexico, Canada, the US barrier, "bad car or too good?"
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, dot } from './draw.js';
import { UP, DOWN, spring, inOut, shake, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, TINT, hatch, suv, priceTag, barrier, plate, label, flag, bydMark, carTop, drawGeo, pin, ln, counter } from './cc.js';
import { at, atE } from './time.js';
import { chapter, cardT } from './chap.js';

export const EVO = [];
const E = (type, t, o = {}) => EVO.push({ t: +t.toFixed(3), type, ...o });

// ---------------- cut 1 · the price gap ----------------
const tFrac = at('fraction', 2), tTyp = at('typical', 3.1), tCost = at('costs', 4.1), tMex = at('Mexico', 5.7);
const HX = 600, SX = 1360, GY = 860;
E('whoosh', 0.02, { d: 1.1 }); E('thud', .72, { v: .3, f: 70 }); E('tick', 1.0, { v: .2 }); E('tick', 1.25, { v: .14 });
E('whoosh', tTyp - .55, { d: .9 }); E('thud', tTyp + .2, { v: .35, f: 55 }); E('tick', tTyp + .55, { v: .2 }); E('riser', tCost - .2, { d: 1.0, v: .22 }); E('pop', tCost + .85, { p: 'A5', v: .3 });
function C1(t) {
  const a1 = eo4(seg(t, -.1, .72)), hx = lerp(-320, HX, a1) + 6 * Math.sin(t * 1.3) * seg(t, 1, 2), bob = 3 * Math.sin(t * 9) * (1 - a1);
  for (let i = 0; i < 4; i++) { const k = (1 - a1) * (t < .8 ? 1 : 0); if (k > .02) ln([[hx - 300 - i * 60, GY - 60 - i * 34], [hx - 300 - i * 60 - 220 * k, GY - 60 - i * 34]], { lw: 5, col: '#B9B4A8' }); }
  hatch(hx, GY + bob, 1.3, { roll: hx / 46 });
  const b1 = eo4(seg(t, tTyp - .55, tTyp + .25)), sx = lerp(2350, SX, b1);
  suv(sx, GY, 1.15, { roll: -sx / 56, flip: true });
  // the hatchback's tag drops onto its string and sways
  const d1 = seg(t, .85, 1.3), sw1 = 22 * Math.sin((t - .85) * 7) * Math.exp(-(t - .85) * 2.2) * (d1 > 0 ? 1 : 0);
  priceTag(HX - 20, lerp(-260, 450, eo4(d1)), '$9,800', { h: 120, size: 56, len: 44, sway: sw1, sub: 'BYD SEAGULL', sc: d1 > 0 ? 1 : 0, id: 'tagA' });
  // the SUV's tag drops, then stretches taller (its bottom stays on the roof)
  const d2 = seg(t, tTyp + .3, tTyp + .75), grow = eio(seg(t, tCost - .15, tCost + .75)), h2 = lerp(120, 560, grow), bottom = 568;
  const sw2 = 16 * Math.sin((t - tTyp) * 6) * Math.exp(-(t - tTyp - .3) * 2.4) * (d2 > 0 ? 1 : 0);
  priceTag(SX, lerp(-300, bottom - h2 - 44, eo4(d2)), '$51,109', { h: h2, size: 56, len: 44, sway: sw2, sub: 'AVG NEW US CAR', sc: d2 > 0 ? 1 : 0, id: 'tagB' });
  bydMark(HX + 330, 470, 1.2, { sc: spring(t, .5) });
  if (t > tCost - .1) pill('5×', 1000, 300, { size: 80, fill: RED, col: '#fff', sc: spring(t, tCost - .1), w: 800, id: 'x5' });
}

// ---------------- cuts 2–4a · North America: Mexico → Canada → the US ----------------
const tCan = at('Canada', 11.1), t49 = at('49', 13.2), tTar = at('tariff', 17.6), t61 = at('6', 18.3), tUS = at('United', 20.2), tKeep = at('keep', 22.6), tOut = at('out', 23), t2042 = at('2042', 23.9);
const MX0 = [-125, 14, -60, 72];
const MP = ([lo, la]) => [(lo + 100) * 20, (45 - la) * 26];           // map space
const KEYS = [[tMex - .4, [-100, 45], .62], [tMex + .9, [-96, 25], 1.45], [tCan - .2, [-96, 25], 1.45], [tCan + .9, [-96, 58], .72], [tUS - .3, [-96, 58], .72], [tUS + .8, [-97, 40], 1.0]];
function camAt(t) {
  let k = 0; while (k < KEYS.length - 2 && t > KEYS[k + 1][0]) k++;
  const A = KEYS[k], B = KEYS[k + 1], u = eio(seg(t, A[0], B[0]));
  return { c: [lerp(A[1][0], B[1][0], u), lerp(A[1][1], B[1][1], u)], z: lerp(A[2], B[2], u) };
}
const OFF = [-300, 20];   // where the camera target sits on screen, from centre
function screen(cam, ll) { const p = MP(ll), c = MP(cam.c); return [W / 2 + OFF[0] + (p[0] - c[0]) * cam.z, H / 2 + OFF[1] + (p[1] - c[1]) * cam.z]; }
E('whoosh', tMex - .45, { d: .7, soft: 1 }); E('riser', tMex + 1.6, { d: 1.6, v: .16 });
E('whoosh', tCan - .2, { d: .9, soft: 1 }); E('stamp', t49 + .05); E('thud', tTar + .05, { v: .3, f: 90 }); E('tick', tTar + .3, { v: .16 });
E('whoosh', tUS - .3, { d: .9, soft: 1 }); E('pop', tUS + .9, { p: 'E5', v: .25 });
function MAP(t) {
  const cam = camAt(t), P = ll => screen(cam, ll);
  const onMX = inOut(t, tMex + .5, tCan + .6, .5, .5), onCA = inOut(t, tCan + .5, tUS + .4, .5, .5), onUS = seg(t, tUS + .2, tUS + .9);
  const fills = { MX: lerpCol('#E6E0D3', '#F3B9A8', onMX), CA: lerpCol('#E6E0D3', '#F3B9A8', onCA), US: lerpCol('#E6E0D3', '#F3B9A8', onUS), AK: lerpCol('#E6E0D3', '#F3B9A8', onUS) };
  drawGeo(P, ['CA', 'US', 'AK', 'MX', 'CAM'], { fills, p: seg(t, tMex - .5, tMex + .9), lw: 3 });
  // Mexico: the hatchback parks on it; the share donut fills to 15 %
  const mx = P([-102, 23]);
  if (t < tCan + .4) { const k = eo4(seg(t, tMex + .6, tMex + 1.4)) * (1 - eio(seg(t, tCan - .1, tCan + .3))); hatch(mx[0], mx[1] + 30, .42, { sc: k, roll: t * 2 }); flag('MX', mx[0] - 130, mx[1] - 120, 84, { sc: spring(t, tMex + 1.2) * (1 - eio(seg(t, tCan - .1, tCan + .3))) }); }
  const dA = inOut(t, tMex + 1.3, tCan + .2, .4, .4);
  if (dA > 0) {
    const cx = 1500, cy = 470, r = 150, f = .15 * eio(seg(t, at('hold', 8.4), atE('15', 9) - .15));
    g.save(); g.globalAlpha *= dA; g.lineWidth = 46; g.strokeStyle = '#E2DDD2'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
    g.strokeStyle = RED; g.lineCap = 'butt'; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + f * 2 * Math.PI); g.stroke(); g.restore();
    const done = t > atE('15', 9) - .15; counter(f * 100, cx, cy + 32, { size: 84, post: '%', a: dA, pass: !done, id: 'mx15' });
    label("OF MEXICO'S CAR MARKET", cx, cy + r + 84, { size: 30, align: 'center', a: dA, id: 'mxlab' });
    label('CHINESE BRANDS', cx, cy - r - 52, { size: 30, align: 'center', a: dA, col: RED, id: 'mxlab0' });
  }
  // Canada: a stamp lands, a tariff tag drops beneath it
  const ca = P([-104, 56]);
  if (t > tCan && t < tUS + .3) {
    const out = eio(seg(t, tUS - .3, tUS + .2));
    flag('CA', 1620, 300, 150, { sc: spring(t, tCan + .5) * (1 - out) });
    if (out < .05) { stamp('49,000 / YEAR', 1620, 500, t, t49 + .05, { size: 62, rot: -.06 }); }
    for (let i = 0; i < 10; i++) { const k = seg(t, t49 + .3 + i * .4, t49 + .75 + i * .4); if (k > 0 && out < 1) carTop(lerp(2050, 1390 + (i % 5) * 120, eo4(k)), 830 + Math.floor(i / 5) * 120, .62, { rot: -Math.PI / 2, a: 1 - out }); }
    const d = seg(t, tTar, tTar + .35);
    if (d > 0 && out < .05) priceTag(1620, lerp(300, 580, eo4(d)), '6.1%', { h: 150, size: 76, len: 40, sub: 'TARIFF', sway: 14 * Math.sin((t - tTar) * 7) * Math.exp(-(t - tTar) * 2.5), id: 'catag' });
    pin(ca[0], ca[1], spring(t, tCan + .7) * (1 - out));
  }
  // the US: lights up; a pin on Washington
  if (t > tUS) { const dc = P([-77, 38.9]); pin(dc[0], dc[1], spring(t, tUS + .9)); plate('CONGRESS', 1640, 640, { sc: spring(t, at('Congress', 21.6) - 2.3), size: 44, id: 'congress' }); flag('US', 1640, 480, 150, { sc: spring(t, tUS + .5) }); }
}
function lerpCol(a, b, u) { const A = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(u)))).join(',')})`; }

// ---------------- cut 4b · the barrier swings down ----------------
const tUntil = at('until', 23.2);
E('whoosh', tKeep - .5, { d: 1.0 }); E('clink', tOut + .25, { v: .2, f: .55 }); E('thud', tOut + .3, { v: .45, f: 70 }); E('stamp', t2042 + .1);
function BAR(t) {
  const gy = 800, drive = eo(seg(t, tKeep - .45, tOut + .45)), brake = bell(t, tOut + .3, tOut + .9);
  ln([[0, gy], [W, gy]], { lw: 4, col: '#B9B4A8' });
  for (let i = 0; i < 12; i++) { const x = ((i * 180 - drive * 400) % 2160 + 2160) % 2160 - 120; ln([[x, gy + 46], [x + 90, gy + 46]], { lw: 6, col: '#CFC9BC' }); }
  const sk = shake(t, tOut + .3, 8, .4);
  g.save(); g.translate(sk[0], sk[1]);
  // a US flag on a pole behind the barrier
  ln([[1560, gy], [1560, 380]], { lw: 6 }); flag('US', 1650, 440, 170, { sc: 1 });
  barrier(1380, gy, 1, eio(seg(t, tOut - .1, tOut + .35)), { dir: -1, len: 600 });
  g.save(); g.translate(lerp(-260, 600, drive), gy); g.rotate(.03 * brake); hatch(0, 0, 1, { roll: drive * 22 }); g.restore();
  stamp('UNTIL 2042', 1060, 470, t, t2042 + .1, { size: 96, rot: -.08 });
  g.restore();
}

// ---------------- cut 5 · bad car, or too good? ----------------
const tSo = at('So', 25.3), tBad = at('bad', 26.2), tToo = at('too', 27.7);
E('whoosh', tSo + .1, { d: .5 }); E('tick', tBad + .05, { v: .2 }); E('tick', tToo + .05, { v: .2, f: 1.3 }); E('pop', tToo + .1, { p: 'C6', v: .25 });
function SPLIT(t) {
  const sp = eio(seg(t, tSo + .05, tSo + .6));
  g.save(); g.fillStyle = '#E2DDD2'; g.globalAlpha = sp; g.fillRect(0, 0, W / 2 * sp, H); g.restore();
  ln([[W / 2, 0], [W / 2, H * sp]], { lw: 5 });
  const x1 = lerp(W / 2, 480, sp), x2 = lerp(W / 2, 1440, sp), b = Math.sin(t * 3);
  hatch(x1, 760 + 2 * b, .85, { body: '#D8D3C8' });
  hatch(x2, 760 - 2 * b, .85, { glow: bell(t, tToo + .2, tToo + 1.4) });
  // a grey cloud over the "bad" car, sparkles round the "too good" one
  const k1 = seg(t, tBad, tBad + .4);
  if (k1 > 0) for (let i = 0; i < 4; i++) { const ph = (t * .4 + i / 4) % 1; g.save(); g.globalAlpha = .35 * k1 * Math.sin(Math.PI * ph); g.fillStyle = '#9C978C'; g.beginPath(); g.arc(380 + i * 60, 560 - ph * 40, 34, 0, 7); g.fill(); g.restore(); }
  const k2 = seg(t, tToo, tToo + .4);
  if (k2 > 0) for (let i = 0; i < 6; i++) { const ph = (t * .7 + i / 6) % 1, x = 1200 + 480 * hash(i, 3), y = 560 + 160 * hash(i, 4), r = 14 * Math.sin(Math.PI * ph) * k2; g.save(); g.translate(x, y); g.rotate(t); g.fillStyle = '#F4C542'; g.beginPath(); for (let k = 0; k < 8; k++) { const an = k * Math.PI / 4, rr = k % 2 ? r * .35 : r; g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } g.closePath(); g.fill(); g.restore(); }
  if (t > tBad - .05) { const v = eo4(seg(t, tBad - .05, tBad + .3)); g.save(); g.translate(0, 20 * (1 - v)); txt('BAD CAR?', 480, 360, { size: 104, w: 800, align: 'center', a: v, parent: [0, 0, 960, 1080], id: 'bad' }); g.restore(); }
  if (t > tToo - .35) { const v = eo4(seg(t, tToo - .35, tToo)); g.save(); g.translate(0, 20 * (1 - v)); txt('TOO GOOD?', 1440, 360, { size: 104, w: 800, align: 'center', col: RED, a: v, id: 'good' }); g.restore(); }
}

export const OPEN = [
  { t0: 0, tr: 'none', draw: C1, drift: .04 },
  { t0: tMex + .45, tr: 'push', draw: MAP, drift: 0 },
  { t0: tKeep - .15, tr: 'punch', draw: BAR, drift: .03 },
  { t0: tSo, tr: 'fade', draw: SPLIT, drift: .03 },
  chapter(0, ['THE CHEAPEST', 'CAR ON EARTH']),
];
export const OPEN_KEYS = () => [];
