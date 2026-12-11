// CHAPTER 3 · THE LAW IN BEIJING (cuts 29–35): the cable to Beijing, the law that says "on demand", Washington's line,
// today vs tomorrow, the January 2025 rule, the door already shut, "so why is Congress locking it again?"
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, dot, polyGrow } from './draw.js';
import { UP, DOWN, spring, inOut, shake, card, pill, stamp, arrow, rrect, padlock } from './fx.js';
import { INK, PAPER, RED, GREEN, STEEL, GLASS, hatch, carTop, plate, label, flag, drawGeo, proj, WORLD_VIEW, CITY, pin, ln, rack, capitol, whiteHouse, factory, showroom } from './cc.js';
import { doc } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV3 = [];
const E = (type, t, o = {}) => EV3.push({ t: +t.toFixed(3), type, ...o });

// a closed (or opening) law book; open 0..1 swings the cover
function book(x, y, s, open = 0, { sc = 1 } = {}) {
  if (sc <= 0) return; g.save(); g.translate(x, y); g.scale(s * sc, s * sc);
  g.fillStyle = INK; rrect(-120 + 8, -80 + 8, 240, 160, 10); g.fill();
  g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 4; rrect(-120, -80, 240, 160, 8); g.fill(); g.stroke();
  for (let i = 0; i < 5; i++) ln([[-100, -50 + i * 24], [-12, -50 + i * 24]], { lw: 4, col: '#CFC9BC' }), ln([[12, -50 + i * 24], [100, -50 + i * 24]], { lw: 4, col: '#CFC9BC' });
  ln([[0, -80], [0, 80]], { lw: 3 });
  const c = Math.cos(open * Math.PI);                                   // the cover: from over the right page to flat on the left
  g.fillStyle = '#8E2A1E'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(Math.min(0, 120 * c), -84, Math.abs(120 * c), 168); g.fill(); g.stroke();
  if (open < .5) { g.fillStyle = '#E8C46A'; g.fillRect(30 * c + 10 * c, -8, 50 * c, 16); }
  g.restore();
}

// ---------------- cut 29 · the cable to Beijing; the law book lands ----------------
const tFor = at('For', 130.6), tAns = at('answer', 132.3), tLaw = at('law', 134), tWhich = at('which', 134.7);
E('whoosh', tFor - .3, { d: .6, soft: 1 }); E('riser', tAns - .3, { d: 1.4, v: .16 }); E('thud', tLaw + .15, { v: .4, f: 60 });
function CABLE(t) {
  const P = proj([60, 140, 1860, 1000], WORLD_VIEW);
  drawGeo(P, ['CA', 'US', 'AK', 'MX', 'CAM', 'GL', 'SA', 'EU', 'UK', 'AF', 'AS', 'AU', 'CN'], { fills: { CN: '#F3B9A8' }, lw: 2.5 });
  const dc = P(CITY.washington), bj = P(CITY.beijing);
  rack(dc[0] - 40, dc[1] + 60, .32, t, { sc: spring(t, tFor - .2) });
  const L = []; for (let i = 0; i <= 40; i++) { const u = i / 40; L.push([lerp(dc[0], bj[0], u), lerp(dc[1] - 40, bj[1], u) - Math.sin(Math.PI * u) * 260]); }
  ln(L, { lw: 6, col: RED, p: eio(seg(t, tFor + .1, tAns + .6)) });
  const drop = seg(t, tLaw - .25, tLaw + .15); if (drop > 0) book(bj[0], lerp(bj[1] - 400, bj[1] - 40, eo4(drop)), .7, 0);
  if (t > tAns) plate('BEIJING', bj[0], bj[1] + 70, { sc: spring(t, tAns), size: 38, id: 'bj' });
  plate('CHINESE LAW', 960, 950, { sc: spring(t, tAns - .2), size: 44, fill: RED, col: '#fff', id: 'cnlaw' });
}

// ---------------- cuts 30–31 · the law opens; its summary pins over the Capitol ----------------
const tReq = at('requires', 135), tCoop = at('cooperate', 136.2), tSec = at('security', 137.4), tInt = at('intelligence', 138.3), tDem = at('demand', 139.7), tThat = at("That's", 140.6), tWash = at('Washington', 141.3);
E('clink', tWhich + .3, { v: .12, f: .9 }); E('write', tDem + .1, { d: .5 }); E('whoosh', tThat - .1, { d: .7, soft: 1 }); E('tick', tWash + .6, { v: .25, f: .8 });
const LINES = [['COMPANIES MUST', tReq], ['COOPERATE WITH STATE', tCoop], ['SECURITY AND', tSec], ['INTELLIGENCE,', tInt], ['ON DEMAND', tDem]];
function LAW(t) {
  const cap = seg(t, tThat - .3, tThat + 1.4), slide = eio(seg(t, tThat - .2, tThat + .5));
  if (cap > 0) { capitol(1300, 900, .95, cap); }
  book(lerp(960, 360, slide), lerp(780, 820, slide), 1.2, eio(seg(t, tWhich, tWhich + .6)), { sc: 1 - .4 * slide });
  // the summary card rises out of the book, then slides left and is pinned
  const rise = eo4(seg(t, tWhich + .3, tWhich + 1)), cx = lerp(960, 560, slide), cy = lerp(lerp(700, 430, rise), 420, slide), w = 760, h = 470;
  if (rise <= 0) return;
  card(cx, cy, w, h, { sc: 1, fill: PAPER, sh: 10 });
  const box = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
  txt('CHINESE LAW', cx - w / 2 + 46, cy - h / 2 + 70, { size: 30, w: 500, font: MONO, col: RED, track: 3, parent: box, id: 'lawh' });
  LINES.forEach(([s, t0], i) => { const a = eo(seg(t, t0 - .1, t0 + .25)); if (a <= 0) return; const y = cy - h / 2 + 150 + i * 66;
    if (i === 4) { const hp = eio(seg(t, tDem + .2, tDem + .8)); g.fillStyle = 'rgba(255,214,90,.85)'; g.fillRect(cx - w / 2 + 40, y - 46, 330 * hp, 58); }
    txt(s, cx - w / 2 + 46, y, { size: 48, w: 800, a, col: i === 4 ? RED : INK, parent: box, id: 'law' + i }); });
  if (slide > .9) { const s = spring(t, tThat + .4); g.save(); g.translate(cx, cy - h / 2 + 4); g.scale(s, s); g.fillStyle = RED; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.restore(); }
  if (t > tThat) plate('WASHINGTON', 1300, 980, { sc: spring(t, tThat), size: 36, id: 'wash' });
}

// ---------------- cut 32 · today vs tomorrow ----------------
const tNot = at('Not', 143.4), tToday = at('today', 144.6), tBut = at('but', 145.5), tTold = at('told', 146.5), tTom = at('tomorrow', 147.2);
E('whoosh', tNot - .1, { d: .5 }); E('blip', tTold + .1, { v: .2, f: 440 }); E('blip', tTom + .1, { v: .22, f: 330 });
function SPLIT2(t) {
  const sp = eio(seg(t, tNot - .05, tNot + .5));
  g.save(); g.fillStyle = '#ECE6D8'; g.globalAlpha = sp; g.fillRect(W / 2, 0, W / 2 * sp, H); g.restore();
  ln([[W / 2, 0], [W / 2, H * sp]], { lw: 5 });
  const gy = 820; ln([[0, gy], [W, gy]], { lw: 4, col: '#B9B4A8' });
  const r = t * 10; hatch(480 + 20 * Math.sin(t * .8), gy, 1.0, { roll: r });
  const cmd = seg(t, tTold - .1, tTold + .4), sw = t > tTold + .4 ? .05 * Math.sin((t - tTold) * 6) : 0;
  g.save(); g.translate(1440, gy); g.rotate(sw); hatch(0, 0, 1.0, { roll: r, glow: bell(t, tTom, tTom + 1.5) }); g.restore();
  if (cmd > 0) { const pts = [[1440, -20], [1400, 140], [1480, 260], [1410, 400], [1460, gy - 190]]; ln(pts, { lw: 8, col: RED, p: eo(cmd) }); if (cmd >= 1) { const ph = (t * 2) % 1; g.save(); g.globalAlpha = 1 - ph; g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.arc(1460, gy - 190, 20 + ph * 80, 0, 7); g.stroke(); g.restore(); } }
  if (t > tToday - .05) txt('TODAY', 480, 340, { size: 110, w: 800, align: 'center', a: eo(seg(t, tToday - .05, tToday + .3)), id: 'today' });
  if (t > tBut) txt('TOMORROW', 1440, 340, { size: 110, w: 800, align: 'center', col: RED, a: eo(seg(t, tBut, tBut + .3)), id: 'tomorrow' });
}

// ---------------- cut 33 · January 2025, the White House ----------------
const tJan = at('January', 148.3), tBiden = at('Biden', 150.3), tFear = at('fear', 152.3);
E('whoosh', tJan - .3, { d: .6, soft: 1 }); E('thud', tJan + .3, { v: .25, f: 90 });
function WH(t) {
  whiteHouse(960, 900, 1.1, seg(t, tJan - .3, tJan + 1.4), { t });
  plate('JANUARY 2025', 960, 220, { sc: spring(t, tJan), size: 56, fill: RED, col: '#fff', id: 'jan' });
  if (t > tJan + .5) plate('BIDEN ADMINISTRATION', 960, 990, { sc: spring(t, tJan + .5), size: 34, id: 'biden' });
}

// ---------------- cut 34 · the Commerce rule bars selling and building ----------------
const tComm = at('Commerce', 153.2), tRule = at('rule', 154.2), tBarred = at('barred', 155.3), tSell = at('selling', 157.6), tBuild = at('building', 158.4), tAm = at('America', 160.2);
E('thud', tComm + .2, { v: .3, f: 80 }); E('stamp', tSell + .15); E('stamp', tBuild + .15);
function RULE(t) {
  const gy = 860; ln([[120, gy], [1800, gy]], { lw: 6 });
  const d = eo4(seg(t, tComm - .2, tComm + .3));
  doc(460, lerp(-300, 540, d), 520, 600, { lineP: seg(t, tComm + .2, tComm + 1.4), lines: 9, top: 210 });
  if (d >= 1) { const box = [200, 240, 720, 840]; txt('COMMERCE DEPARTMENT RULE', 460, 320, { size: 30, w: 800, align: 'center', parent: box, id: 'r1' }); txt('CONNECTED VEHICLES', 460, 366, { size: 26, w: 500, font: MONO, col: RED, align: 'center', track: 2, parent: box, id: 'r2' }); }
  showroom(1150, gy, 1.0, { p: seg(t, tBarred - .4, tBarred + .1), t });
  factory(1590, gy, .95, { p: seg(t, tBarred - .2, tBarred + .3), t });
  if (t > tBarred) { label('SELLING', 1150, gy + 60, { size: 30, align: 'center', id: 'sell' }); label('BUILDING', 1590, gy + 60, { size: 30, align: 'center', id: 'build' }); }
  stamp('BARRED', 1150, 560, t, tSell + .15, { size: 64, rot: -.1 }); stamp('BARRED', 1590, 560, t, tBuild + .15, { size: 64, rot: .08 });
}

// ---------------- cut 35 · the door was already shut; Congress padlocks it ----------------
const tDoor = at('door', 161.1), tShut = at('shut', 161.9), tCong = at('Congress', 163.3), tLock = at('locking', 163.6);
E('whoosh', tDoor - .3, { d: .5, soft: 1 }); E('thud', tShut + .1, { v: .5, f: 55 }); E('clink', tLock + .25, { v: .25, f: .7 }); E('tick', tLock + .3, { v: .3, f: .6 });
function DOOR(t) {
  const fx = 960, fy = 360, fw = 520, fh = 600, sk = shake(t, tShut + .1, 9, .35);
  g.save(); g.translate(sk[0], sk[1]);
  g.fillStyle = PAPER; g.fillRect(fx - fw / 2 - 260, fy - 60, fw + 520, fh + 140); ln([[fx - fw / 2 - 260, fy + fh + 80], [fx + fw / 2 + 260, fy + fh + 80]], { lw: 6 });
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(fx - fw / 2 - 14, fy - 14, fw + 28, fh + 28);
  // the opening shows the street (hatchback outside)
  g.fillStyle = '#E2DDD2'; g.fillRect(fx - fw / 2, fy, fw, fh); hatch(fx, fy + fh - 40, .8);
  // the door swings shut (hinged on the left)
  const sh = eio(seg(t, tDoor - .2, tShut + .1)), ww = fw * lerp(.12, 1, sh);
  g.fillStyle = 'rgba(205,213,218,.92)'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(fx - fw / 2, fy); g.lineTo(fx - fw / 2 + ww, fy + 20 * (1 - sh)); g.lineTo(fx - fw / 2 + ww, fy + fh - 20 * (1 - sh)); g.lineTo(fx - fw / 2, fy + fh); g.closePath(); g.fill(); g.stroke();
  if (sh >= 1) {
    ln([[fx + fw / 2 - 70, fy + fh / 2 - 60], [fx + fw / 2 - 70, fy + fh / 2 + 60]], { lw: 14 });
    // the sign hangs on the glass
    const sy = fy + 150 + 6 * Math.sin((t - tShut) * 6) * Math.exp(-(t - tShut) * 2); ln([[fx - 80, fy + 40], [fx - 20, sy - 50], [fx + 40, fy + 40]], { lw: 3 });
    card(fx - 20, sy, 400, 120, { fill: RED, sh: 6 }); const box = [fx - 220, sy - 60, fx + 180, sy + 60];
    txt('CLOSED', fx - 20, sy - 4, { size: 50, w: 800, col: '#fff', align: 'center', parent: box, id: 'closed' }); txt('CHINESE AUTOMAKERS', fx - 20, sy + 38, { size: 22, w: 500, font: MONO, col: '#fff', align: 'center', track: 2, parent: box, id: 'closed2' });
  }
  const ps = spring(t, tLock + .2); if (ps > 0) { padlock(fx + fw / 2 - 70, fy + fh / 2 + 120, .9, { sc: ps }); plate('CONGRESS', fx + fw / 2 + 200, fy + fh / 2 + 150, { sc: spring(t, tCong + .1), size: 38, id: 'cong' }); }
  g.restore();
}

export const CH3 = [
  { t0: tFor - .3, tr: 'slide', draw: CABLE, drift: .04 },
  { t0: tWhich + .05, tr: 'push', draw: LAW, drift: .03 },
  { t0: tNot - .1, tr: 'slide', draw: SPLIT2, drift: .02 },
  { t0: tJan - .35, tr: 'fade', draw: WH, drift: .05 },
  { t0: tComm - .35, tr: 'slide', draw: RULE, drift: .03 },
  { t0: tDoor - .35, tr: 'push', draw: DOOR, drift: .04 },
  chapter(3, ['THE DOOR THAT WAS', 'ALREADY SHUT']),
];
export const CH3_KEYS = () => [{ level: 'line', words: phrase('So why is Congress locking it again?', 162.6), key: 'locking', lane: [124, 90, 1796, 250], t1: cardT(3) - .1 }];
