// CHAPTER 4 · THE DOOR THAT WAS ALREADY SHUT (cuts 37–48): a rule can be undone, Trump's September remark, the industry letter,
// the UAW, the House vote, what the bill bans and when, the fines, 2042 + 5 + 5 + 5, and the line that matters: who owns it.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, dot, polyGrow } from './draw.js';
import { UP, DOWN, spring, inOut, shake, card, pill, stamp, arrow, rrect } from './fx.js';
import { INK, PAPER, RED, GREEN, STEEL, GLASS, hatch, plate, label, flag, drawGeo, proj, GEO, pin, ln, counter, capitol, factory, showroom, carrier, bill, ownBar, quoteCard } from './cc.js';
import { doc, person, POSE, gavel } from './props.js';
import { at, atE, phrase } from './time.js';
import { chapter, cardT } from './chap.js';

export const EV4 = [];
const E = (type, t, o = {}) => EV4.push({ t: +t.toFixed(3), type, ...o });

// ---------------- cut 37 · a rule can be undone by any president ----------------
const tBec = at('Because', 165), tRule = at('rule', 165.3), tUndone = at('undone', 166), tPres = at('president', 167.1);
E('write', tUndone + .1, { d: .5 }); E('crack', tPres + .3, { v: .3 }); E('thud', tPres + .8, { v: .2, f: 90 });
function seal(x, y, r, sc = 1) {
  if (sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.fillStyle = '#E9DFC2'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke();
  g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r * .8, 0, 7); g.stroke();
  for (let k = 0; k < 13; k++) { const an = -Math.PI / 2 + (k - 6) * .16; dot(Math.cos(an) * r * .62, Math.sin(an) * r * .62, 4, INK); }
  g.fillStyle = INK; g.beginPath(); g.moveTo(-r * .45, -r * .05); g.quadraticCurveTo(0, -r * .35, r * .45, -r * .05); g.lineTo(r * .15, r * .05); g.lineTo(0, r * .35); g.lineTo(-r * .15, r * .05); g.closePath(); g.fill();
  g.restore();
}
function UNDO(t) {
  ln([[200, 900], [1720, 900]], { lw: 6 });
  seal(960, 250, 120, spring(t, tBec - .1));
  const cr = eio(seg(t, tPres + .25, tPres + .9));
  g.save(); g.translate(960, 600); g.rotate(-.35 * cr); g.scale(1 - .72 * cr, 1 - .6 * cr);
  doc(0, 0, 560, 520, { lines: 7, top: 150 });
  if (cr < .02) { const box = [-280, -260, 280, 260]; txt('RULE', 0, -170, { size: 60, w: 800, align: 'center', parent: box, id: 'rule' }); }
  if (cr > 0) { g.strokeStyle = '#B9B4A8'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-260 + i * 70, -240); g.lineTo(-200 + i * 70 + 30 * Math.sin(i), 240); g.stroke(); } }
  ln([[-240, -60], [240, -60]], { lw: 12, col: RED, p: eio(seg(t, tUndone, tUndone + .5)) });
  g.restore();
  // the pen
  const pp = seg(t, tUndone - .2, tUndone + .6); if (pp > 0 && pp < 1) { const x = lerp(700, 1220, eio(seg(t, tUndone, tUndone + .5))); g.save(); g.translate(x, 520); g.rotate(-.6); g.fillStyle = INK; rrect(-10, -160, 20, 150, 6); g.fill(); g.fillStyle = RED; g.beginPath(); g.moveTo(-10, -10); g.lineTo(10, -10); g.lineTo(0, 14); g.closePath(); g.fill(); g.restore(); }
  if (t > tBec - .1) plate('ANY PRESIDENT', 1500, 520, { sc: spring(t, tBec - .1), size: 40, id: 'anyp' });
}

// ---------------- cut 38 · September: Trump says he'd be okay with a plant ----------------
const tSep = at('September', 168.2), tTrump = at('Trump', 169.5), tPlant = at('plant', 171.8), tOkay = at('okay', 174.4);
E('whoosh', tSep - .3, { d: .6, soft: 1 }); E('pop', tPlant + .1, { p: 'E5', v: .28 }); E('thud', tTrump + .2, { v: .2, f: 90 });
function TRUMP(t) {
  const P = proj([80, 380, 960, 980], [-125, 24, -66, 50]);
  drawGeo(P, ['US', 'MX', 'CA'], { fills: { US: '#E6E0D3', MX: PAPER, CA: PAPER }, p: seg(t, tSep - .3, tSep + .6), lw: 3 });
  const c = P([-97, 38.5]); factory(c[0], c[1] + 40, .55, { p: seg(t, tPlant - .1, tPlant + .4), t, fill: '#FBE3DA' });
  if (t > tPlant + .2) flag('CN', c[0] + 70, c[1] - 140, 70, { sc: spring(t, tPlant + .3) });
  quoteCard(['IF CHINA WANTED TO', 'COME IN AND OPEN A', "PLANT… I'D BE OKAY", 'WITH THAT.'], 'DONALD TRUMP · SEPTEMBER 2026', 1400, 520, { sc: spring(t, tTrump), size: 46, w: 820, reveal: seg(t, tTrump + .2, tPlant + .9), id: 'trump' });
}

// ---------------- cut 39 · the industry letter: make the ban permanent ----------------
const tAuto = at('auto', 175.7), tPushed = at('pushed', 176.4), tGroup = at('group', 177.6), tUrged = at('urged', 180.6), tPerm = at('permanent', 182.6);
E('whoosh', tAuto - .3, { d: .6, soft: 1 }); for (let i = 0; i < 9; i++) E('write', tGroup + i * .32, { d: .22, v: .2 }); E('write', tPerm + .1, { d: .5 });
function LETTER(t) {
  const d = eo4(seg(t, tAuto - .3, tAuto + .3)), cx = 760, cy = lerp(1500, 560, d);
  card(cx, cy, 760, 880, { fill: PAPER, sh: 10, r: 6 });
  if (d < 1) return; const box = [cx - 380, cy - 440, cx + 380, cy + 440];
  txt('TO: CONGRESS', cx - 320, cy - 350, { size: 40, w: 800, parent: box, id: 'to' });
  for (let i = 0; i < 3; i++) ln([[cx - 320, cy - 280 + i * 36], [cx + 300 - (i === 2 ? 200 : 0), cy - 280 + i * 36]], { lw: 6, col: '#CFC9BC' });
  const hp = eio(seg(t, tPerm, tPerm + .6)); g.fillStyle = 'rgba(255,214,90,.85)'; g.fillRect(cx - 330, cy - 200, 640 * hp, 62);
  txt('MAKE THE BAN PERMANENT', cx - 320, cy - 152, { size: 44, w: 800, col: hp > 0 ? RED : INK, parent: box, id: 'perm', a: eo(seg(t, tPushed, tPushed + .4)) });
  // signatures fill down the page, two columns
  for (let i = 0; i < 10; i++) { const p = seg(t, tGroup + i * .32, tGroup + i * .32 + .4), x = cx - 320 + (i % 2) * 340, y = cy - 40 + Math.floor(i / 2) * 84;
    ln([[x, y + 20], [x + 280, y + 20]], { lw: 2, col: '#B9B4A8' }); if (p <= 0) continue;
    const pts = []; for (let k = 0; k <= 24; k++) { const u = k / 24; pts.push([x + 10 + u * 240, y + 4 - Math.sin(u * 14 + i) * 14 * (1 - u * .4) - (k % 5 === 0 ? 10 : 0)]); } ln(pts, { lw: 3, col: '#24366B', p: eo(p) }); }
  plate('NEARLY EVERY MAJOR CARMAKER', 1500, 400, { sc: spring(t, tGroup + .4), size: 34, id: 'every' });
  if (t > tUrged) { const s = spring(t, tUrged); capitol(1500, 820, .45 * s, 1); }
}

// ---------------- cut 40 · the UAW: "a matter of existential urgency" ----------------
const tUAW = at('United', 183.7), tMatter = at('matter', 185.6), tUrg = at('urgency', 187);
E('whoosh', tUAW - .3, { d: .6, soft: 1 }); for (let i = 0; i < 8; i++) E('clink', tUAW + .2 + i * .5, { v: .06, f: .7 + .1 * (i % 3) }); E('thud', tMatter + .2, { v: .25, f: 90 });
function UAW(t) {
  const gy = 900; g.fillStyle = '#3B3D43'; g.fillRect(60, gy - 10, 1800, 26); for (let i = 0; i < 24; i++) { const x = 70 + ((i * 80 + t * 60) % 1800); dot(x, gy + 3, 7, '#9C978C'); }
  for (let i = 0; i < 4; i++) { const x = ((i * 520 + t * 60) % 2080) - 100; hatch(x, gy - 12, .62, { body: i % 2 ? '#E6E0D3' : PAPER }); }
  [[300, 1], [820, 2], [1340, 3], [1760, 4]].forEach(([x, sd]) => person(x, gy - 70, 230, t, { seed: sd, pose: POSE.hold, k: .5 + .5 * Math.sin(t * 3 + sd) }));
  quoteCard(['A MATTER OF', 'EXISTENTIAL URGENCY'], 'UNITED AUTO WORKERS', 960, 330, { sc: spring(t, tUAW), size: 64, w: 1060, reveal: seg(t, tUAW + .3, tMatter + .4), id: 'uaw' });
}

// ---------------- cut 41 · December 9: the House passes it by voice vote ----------------
const tDec = at('December', 188.4), tHouse = at('House', 189.7), tPassed = at('passed', 189.9), tConn = at('Connected', 190.6), tVoice = at('VoiceVote', 192.7);
E('whoosh', tDec - .3, { d: .6, soft: 1 }); E('tick', tPassed + .1, { v: .3, f: .5 }); E('tick', tPassed + .3, { v: .3, f: .5 }); E('stamp', tVoice + .15);
function HOUSE(t) {
  capitol(560, 900, .85, seg(t, tDec - .3, tDec + 1.2));
  plate('DECEMBER 9, 2026', 560, 220, { sc: spring(t, tDec), size: 48, fill: RED, col: '#fff', id: 'dec9' });
  if (t > tHouse) plate('THE HOUSE', 560, 990, { sc: spring(t, tHouse), size: 34, id: 'house' });
  const d = eo4(seg(t, tConn - .5, tConn + .1)); bill(lerp(2300, 1380, d), 560, 1.25, { sc: 1 });
  stamp('PASSED BY VOICE VOTE', 1380, 760, t, tVoice + .15, { size: 46, rot: -.08 });
  const sw = bell(t, tPassed - .1, tPassed + .5); gavel(860, 880, .7, sw);
}

// ---------------- cuts 42–46 · what it bans, from when, and for how long (a shared timeline across the top) ----------------
const t27 = at('2027', 194.3), tImp = at('importing', 196.2), tSellW = at('selling', 197.2), tBuildW = at('building', 198), tConnC = at('connected', 198.4);
const tTied = at('tied', 199.5), tCN = at('China', 200.1), tRU = at('Russia', 201), tIR = at('Iran', 201.7), tNK = at('North', 202.5);
const t30 = at('2030', 203.9), tHard = at('hardware', 206.5), tEach = at('Each', 208.2), tViol = at('violation', 208.5), tMill = at('million', 211.4);
const tRuns = at('runs', 213.3), t42 = at('2042', 214.1), tExt = at('extend', 217), tFive = at('five', 217.7), tTime = at('time', 218.7);
const YRS = [2027, 2030, 2042, 2047, 2052, 2057], TX = y => lerp(200, 1460, (y - 2025) / (2042 - 2025));
function timeline(t, { mark, stretch = 1, plus = 0 } = {}) {
  const y = 190, x1 = lerp(TX(2031), TX(2042), stretch);
  ln([[TX(2025), y], [x1, y]], { lw: 6 });
  for (const yr of [2027, 2030, 2042]) { if (TX(yr) > x1 + 1) continue; ln([[TX(yr), y - 16], [TX(yr), y + 16]], { lw: 4 }); label(String(yr), TX(yr), y + 58, { size: 28, align: 'center', id: 'yr' + yr }); }
  if (mark != null) { const mx = TX(mark); g.save(); g.fillStyle = RED; g.beginPath(); g.moveTo(mx, y - 6); g.lineTo(mx - 16, y - 34); g.lineTo(mx + 16, y - 34); g.closePath(); g.fill(); g.restore(); }
  for (let k = 0; k < 3; k++) { const s = spring(t, plus[k] ?? 1e9); if (s <= 0) continue; const bx = TX(2042) + 30 + k * 132; card(bx + 60, y, 120, 64, { sc: s, fill: k === 2 ? RED : PAPER, sh: 5, r: 8 }); if (t > (plus[k] ?? 1e9) + .25) txt('+5 YRS', bx + 60, y + 10, { size: 26, w: 800, col: k === 2 ? '#fff' : INK, align: 'center', parent: [bx, y - 32, bx + 120, y + 32], id: 'plus' + k }); }
}
const bar = (x, y, p) => { if (p <= 0) return; g.save(); g.translate(x, y); g.rotate(-.12); g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 4; rrect(-190 * eo4(p), -18, 380 * eo4(p), 36, 8); g.fill(); g.stroke(); g.restore(); };
E('tick', t27 + .1, { v: .25 }); [tImp, tSellW, tBuildW].forEach(x => { E('thud', x + .3, { v: .32, f: 70 }); });
function BANS(t) {
  timeline(t, { mark: 2027, stretch: seg(t, t27 - .5, t27 + .2) > 0 ? 1 : 1, plus: [] });
  const gy = 820, X = [440, 960, 1480];
  [[tImp, 'IMPORT'], [tSellW, 'SELL'], [tBuildW - .5, 'BUILD']].forEach(([t0, n], i) => {
    const p = seg(t, t0 - .15, t0 + .3); if (p <= 0) return;
    if (i === 0) carrier(X[0], gy - 40, .42, { a: eo(p), t }); else if (i === 1) showroom(X[1], gy, .85, { p, t }); else factory(X[2], gy, .9, { p, t });
    label(n, X[i], gy + 70, { size: 34, align: 'center', id: 'ban' + n });
    bar(X[i], gy - 130, seg(t, t0 + .2, t0 + .45));
  });
  if (t > tSellW) plate('CONNECTED CARS', 960, 400, { sc: spring(t, tSellW), size: 40, id: 'conncars' });
}
E('whoosh', tTied - .3, { d: .5, soft: 1 }); [tCN, tRU, tIR, tNK].forEach(x => E('thud', x + .1, { v: .25, f: 90 }));
function TIED(t) {
  timeline(t, { mark: 2027 });
  [['CHINA', 'CN', tCN - .1], ['RUSSIA', 'RU', tRU - .4], ['IRAN', 'IR', tIR - .6], ['NORTH KOREA', 'KP', tNK - .9]].forEach(([n, c, t0], i) => {
    const x = 330 + i * 420, d = seg(t, t0 - .1, t0 + .25); if (d <= 0) return;
    const y = lerp(-200, 560, eo4(d)) + 10 * Math.sin((t - t0) * 9) * Math.exp(-(t - t0) * 4);
    flag(c, x, y - 120, 170); plate(n, x, y + 60, { size: 42, id: 'cty' + c });
  });
}
E('whoosh', t30 - .3, { d: .5 }); E('thud', tHard + .2, { v: .32, f: 70 });
function HARD(t) {
  const m = lerp(2027, 2030, eio(seg(t, t30 - .2, t30 + .5)));
  timeline(t, { mark: m });
  const s = spring(t, t30 + .3); if (s > 0) {
    g.save(); g.translate(960, 600); g.scale(s, s); g.fillStyle = '#1E6B47'; g.strokeStyle = INK; g.lineWidth = 5; rrect(-300, -170, 600, 340, 16); g.fill(); g.stroke();
    g.strokeStyle = '#D9B54A'; g.lineWidth = 4; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-280, -140 + i * 34); g.lineTo(-120, -140 + i * 34); g.lineTo(-90, -110 + i * 30); g.stroke(); }
    g.fillStyle = INK; rrect(-80, -90, 200, 180, 10); g.fill(); g.fillStyle = '#3A3C42'; rrect(-60, -70, 160, 140, 6); g.fill();
    for (let i = 0; i < 8; i++) { g.fillStyle = '#C9CDD2'; g.fillRect(-90 + i * 26, -110, 12, 20); g.fillRect(-90 + i * 26, 90, 12, 20); }
    g.fillStyle = '#F4C542'; rrect(160, -120, 110, 70, 8); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(240, 100, 22, 0, 7); g.fill();
    g.restore();
  }
  bar(960, 600, seg(t, tHard + .2, tHard + .5));
  if (t > t30 + .6) plate('CONNECTIVITY HARDWARE', 960, 900, { sc: spring(t, t30 + .6), size: 40, id: 'hw' });
}
E('riser', tEach - .1, { d: 1.6, v: .2 }); E('blip', tMill + .3, { v: .25, f: 1568 }); E('pop', tMill + .35, { p: 'C6', v: .3 });
function FINE(t) {
  timeline(t, { mark: 2030 });
  const v = 1500000 * eo4(seg(t, tViol, tViol + 1.9)), done = t > tViol + 1.9;
  counter(v, 960, 600, { size: 190, pre: '$', col: RED, pass: !done, id: 'fine' });
  label('MINIMUM, PER VIOLATION', 960, 720, { size: 36, align: 'center', a: eo(seg(t, tViol, tViol + .4)), id: 'perv' });
  for (let i = 0; i < 6; i++) { const ph = ((t - tEach) * .9 + i / 6) % 1; if (t < tEach) break; g.save(); g.globalAlpha = .5 * Math.sin(Math.PI * ph); g.fillStyle = '#9FC79A'; g.strokeStyle = INK; g.lineWidth = 2; g.translate(300 + i * 260, 900 + 60 * ph); g.rotate(ph * 2 + i); rrect(-60, -24, 120, 48, 4); g.fill(); g.stroke(); g.restore(); }
}
E('whoosh', t42 - .4, { d: 1.0 }); [tExt, tFive, tTime].forEach(x => E('tick', x + .1, { v: .25, f: 1.2 }));
const P4 = [tExt - .8, tExt - .1, tFive - .35];
function YEARS(t) {
  timeline(t, { mark: lerp(2030, 2042, eio(seg(t, tRuns, t42 + .3))), plus: P4 });
  const v = 2042 + P4.reduce((s, x) => s + 5 * (t > x + .25), 0);
  counter(v, 960, 620, { size: 200, fmt: n => String(Math.round(n)), col: v > 2042 ? RED : INK, id: 'yrbig' + v, pass: v > 2042 && t < tTime + 1 });
  label(v > 2042 ? 'AND COUNTING…' : 'AT LEAST', 960, 740, { size: 34, align: 'center', id: 'atleast' + (v > 2042), a: eo(seg(t, t42, t42 + .4)) });
  if (t > t42 + .8) plate('COMMERCE DEPARTMENT', 960, 900, { sc: spring(t, t42 + .8), size: 36, id: 'commd' });
}

// ---------------- cuts 47–48 · the most important line: not where it's made, who owns it ----------------
const tBut = at('But', 219.3), tImp2 = at('important', 220.1), tWhere = at('where', 221.8), tMade = at('made', 222.8), tOwns = at('owns', 224.3);
E('whoosh', tBut - .3, { d: .5, soft: 1 }); E('write', tWhere, { d: .5 }); E('write', tOwns - .2, { d: .4 }); E('riser', tOwns, { d: .8, v: .16 });
function BILLHI(t) {
  bill(620, 560, 1.6, { hi: t < tOwns - .3 ? (t > tWhere - .2 ? 2 : null) : 6 });
  const p1 = eio(seg(t, tWhere - .3, tWhere + .4)), p2 = eio(seg(t, tOwns - .4, tOwns + .1));
  // the highlighter: approaches the "where it's made" line, skips it, lands on ownership
  if (t > tWhere) { plate("WHERE IT'S MADE", 1320, 560 - 400 + (150 + 2 * 38) * 1.6, { sc: spring(t, tWhere), size: 36, id: 'where', fill: PAPER }); ln([[1110, 560 - 400 + (150 + 2 * 38) * 1.6], [960, 560 - 400 + (150 + 2 * 38) * 1.6]], { lw: 4, dash: [10, 8] }); }
  if (t > tMade + .3) ln([[1130, 560 - 400 + (150 + 2 * 38) * 1.6], [1510, 560 - 400 + (150 + 2 * 38) * 1.6]], { lw: 8, col: RED, p: eo(seg(t, tMade + .3, tMade + .7)) });
  if (t > tOwns - .5) { const yy = 560 - 400 + (150 + 6 * 38) * 1.6; plate('WHO OWNS IT', 1320, yy, { sc: spring(t, tOwns - .5), size: 44, fill: RED, col: '#fff', id: 'whoowns' }); }
  const rise = eo4(seg(t, tOwns + .1, tOwns + .8)); if (rise > 0) ownBar(1080, lerp(1000, 820, rise), 700, { p: rise, h: 60, ticks: false });
}

export const CH4 = [
  { t0: tBec - .25, tr: 'slide', draw: UNDO, drift: .04 },
  { t0: tSep - .35, tr: 'push', draw: TRUMP, drift: .03 },
  { t0: tAuto - .35, tr: 'slide', draw: LETTER, drift: .03 },
  { t0: tUAW - .35, tr: 'fade', draw: UAW, drift: .03 },
  { t0: tDec + .1, tr: 'slide', draw: HOUSE, drift: .03 },
  { t0: t27 - .5, tr: 'push', draw: BANS, drift: .02 },
  { t0: tTied + .5, tr: 'slide', draw: TIED, drift: .02 },
  { t0: t30 + .2, tr: 'slide', draw: HARD, drift: .02 },
  { t0: tEach - .25, tr: 'punch', draw: FINE, drift: .03 },
  { t0: tRuns - .3, tr: 'slide', draw: YEARS, drift: .02 },
  { t0: tBut + .5, tr: 'push', draw: BILLHI, drift: .03 },
  chapter(4, ['WHEN A GERMAN CAR', 'BECOMES CHINESE']),
];
export const CH4_KEYS = () => [{ level: 'line', words: phrase("It's about who owns it.", 223.6), key: 'owns', lane: [124, 30, 1680, 140], t1: cardT(4) - .1 }];
