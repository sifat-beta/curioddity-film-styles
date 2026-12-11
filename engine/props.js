// Props for the Bitcoin film, Paper Lab line art: buildings, gauges, a tank, the curve, a seesaw, a siren, clouds, a lifebuoy, a magnifier,
// calendar pages, checklists, a hammer, a clock, a court document, address chips, a domino tower. Pure functions of their arguments.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, wipe, measure, dot, polyGrow, figure, idle, rest, mixPose } from './draw.js';
import { rrect, card, pill, logo, BTC, UP, DOWN, arrow } from './fx.js';

const INK = C.ink;
const ln = (pts, { col = INK, lw = 4, p = 1, dash = null, cap = 'round' } = {}) => { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = cap; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); polyGrow(pts, p); g.restore(); };
export { ln };

// a person: stick figure with optional name pill under them; pose blends from idle to `pose` by k
export function person(x, gy, sz, t, { seed = 1, pose = null, k = 0, a = 1, sc = 1, name = null, nameA = 1, col = INK } = {}) {
  if (a <= 0 || sc <= 0) return null;
  let p = idle(seed, t); if (pose) p = mixPose(p, pose, k);
  const j = figure(x, gy, sz * sc, p, { a, col });
  if (name && nameA > 0) pill(name, x, gy + 40, { size: 26, fill: INK, col: C.paper, a: a * nameA, sc: eo(nameA) });
  return j;
}
export const POSE = {
  hold: { ...rest(), ra: 1.55, rb: -.2, la: -.5, lb: .2 },                 // right arm forward (holding something)
  point: { ...rest(), ra: 1.75, rb: 0, la: -.45 },
  shrug: { ...rest(), la: -1.2, lb: -1.3, ra: 1.2, rb: 1.3, head: .12 },
  calm: { ...rest(), la: -1.35, lb: .1, ra: 1.35, rb: -.1 },                 // palms down, "calm down"
  cheer: { ...rest(), la: -2.6, lb: -.2, ra: 2.6, rb: .2 },
  worry: { ...rest(), la: -2.3, lb: -2.0, ra: 2.3, rb: 2.0, lean: .05, head: .2 },   // hands on head
  lean: { ...rest(), lean: -.12, ra: 1.3, rb: -.6, la: -.4 },
};

// a government building: steps, columns, pediment; NSA plate is separate text
export function govBuilding(x, y, s, p = 1) {
  if (p <= 0) return;
  g.save(); g.translate(x, y); g.scale(s, s);
  const q = k => eo(seg(p, k * .12, k * .12 + .4));
  ln([[-260, 0], [260, 0]], { lw: 6, p: q(0) }); ln([[-240, -24], [240, -24]], { lw: 5, p: q(0) });
  for (let i = 0; i < 6; i++) { const cx = -190 + i * 76; ln([[cx, -24], [cx, -24 - 230 * q(1 + i * .3)]], { lw: 14, cap: 'butt' }); }
  ln([[-250, -264], [250, -264]], { lw: 6, p: q(3) });
  ln([[-260, -280], [0, -380], [260, -280], [-260, -280]], { lw: 6, p: q(4) });
  g.restore();
}
// a warning triangle
export function warnTri(x, y, r, sc = 1, col = DOWN) {
  if (sc <= 0) return;
  g.save(); g.translate(x, y); g.scale(sc, sc); g.lineJoin = 'round';
  g.fillStyle = col; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * .92, r * .65); g.lineTo(-r * .92, r * .65); g.closePath(); g.fill();
  g.fillStyle = '#fff'; g.fillRect(-r * .07, -r * .45, r * .14, r * .62); g.beginPath(); g.arc(0, r * .38, r * .09, 0, 7); g.fill(); g.restore();
}
// a calendar page: month bar + day; flip 0..1 flips a previous page over
export function calendar(x, y, mon, day, { sc = 1, flip = 1, prev = null } = {}) {
  if (sc <= 0) return;
  g.save(); g.translate(x, y); g.scale(sc, sc);
  const draw = (m, d) => {
    g.fillStyle = INK; rrect(-110 + 8, -120 + 8, 220, 240, 16); g.fill();
    g.fillStyle = '#FBF9F4'; rrect(-110, -120, 220, 240, 16); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.fillStyle = DOWN; g.save(); rrect(-110, -120, 220, 64, 16); g.clip(); g.fillRect(-110, -120, 220, 64); g.restore();
    if (!S.NOTEXT) { g.fillStyle = '#fff'; g.font = `700 34px ${JOST}`; g.textAlign = 'center'; g.letterSpacing = '4px'; g.fillText(m, 0, -76); g.fillStyle = INK; g.font = `700 120px ${JOST}`; g.letterSpacing = '-3px'; g.fillText(d, 0, 80); }
  };
  draw(mon, day);
  if (prev && flip < 1) { g.save(); const u = eio(flip); g.scale(1, Math.cos(u * Math.PI / 2)); g.translate(0, 0); draw(prev[0], prev[1]); g.restore(); }
  g.restore();
}
// a document (memo / statement / court filing): paper with ruled lines, optional title and stamp area
export function doc(x, y, w, h, { sc = 1, a = 1, rot = 0, lines = 6, lineP = 1, top = 90 } = {}) {
  if (sc <= 0 || a <= 0) return;
  card(x, y, w, h, { sc, a, r: 8, rot, sh: 7 });
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(sc, sc);
  for (let i = 0; i < lines; i++) { const yy = -h / 2 + top + i * 34, len = (w - 120) * (i % 3 === 2 ? .6 : 1); if (yy > h / 2 - 30) break; ln([[-w / 2 + 60, yy], [-w / 2 + 60 + len, yy]], { lw: 6, col: '#CFC9BC', p: seg(lineP, i / lines * .7, i / lines * .7 + .3) }); }
  g.restore();
}
// a glass tank with liquid at level 0..1 (orange), an outlet pipe at the bottom right, drops falling while `flow`
export function tank(x, y, w, h, lvl, t, { flow = 0, col = BTC } = {}) {
  g.save(); g.lineJoin = 'round';
  const L = x - w / 2, T = y - h / 2, lh = h * clamp(lvl);
  g.fillStyle = col; g.globalAlpha = .9; g.fillRect(L + 6, y + h / 2 - lh, w - 12, lh - 6 > 0 ? lh - 6 : 0); g.globalAlpha = 1;
  // surface wobble
  if (lh > 8) { g.strokeStyle = '#fff'; g.globalAlpha = .55; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 20; i++) { const xx = L + 10 + (w - 20) * i / 20, yy = y + h / 2 - lh + 6 + 3 * Math.sin(t * 5 + i * .9); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.globalAlpha = 1; }
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(L, T); g.lineTo(L, y + h / 2); g.lineTo(L + w, y + h / 2); g.lineTo(L + w, T); g.stroke();
  // glass glints
  g.strokeStyle = 'rgba(28,28,31,.18)'; g.lineWidth = 5; g.beginPath(); g.moveTo(L + 20, T + 30); g.lineTo(L + 20, T + 110); g.stroke();
  // pipe
  const py = y + h / 2 - 34; g.fillStyle = INK; g.fillRect(L + w, py - 12, 90, 24); g.fillRect(L + w + 78, py - 12, 24, 60);
  if (flow > 0) { g.fillStyle = col; for (let i = 0; i < 7; i++) { const ph = (t * 2.2 + i / 7) % 1; g.globalAlpha = flow * (1 - ph); g.beginPath(); g.ellipse(L + w + 90, py + 52 + ph * 220, 8, 13, 0, 0, 7); g.fill(); } g.globalAlpha = 1; }
  g.restore();
}
// a semicircular dial: value 0..1 sweeps the needle left → right; the red zone is the last `zone`
export function dial(x, y, r, v, { zone = .22, lab = null, sc = 1 } = {}) {
  if (sc <= 0) return;
  g.save(); g.translate(x, y); g.scale(sc, sc); g.lineCap = 'butt';
  g.lineWidth = 26; g.strokeStyle = '#DDD7CA'; g.beginPath(); g.arc(0, 0, r, Math.PI, Math.PI * (2 - zone)); g.stroke();
  g.strokeStyle = DOWN; g.beginPath(); g.arc(0, 0, r, Math.PI * (2 - zone), Math.PI * 2); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i <= 10; i++) { const a = Math.PI + Math.PI * i / 10; g.beginPath(); g.moveTo(Math.cos(a) * (r - 30), Math.sin(a) * (r - 30)); g.lineTo(Math.cos(a) * (r - 46), Math.sin(a) * (r - 46)); g.stroke(); }
  const a = Math.PI + Math.PI * clamp(v, -.02, 1.02); g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * (r - 20), Math.sin(a) * (r - 20)); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill(); g.restore();
}
// a centre-zero meter (funding rate): v −1..1; negative swings left into red, positive right into green
export function meter(x, y, r, v) {
  g.save(); g.translate(x, y); g.lineCap = 'butt';
  g.lineWidth = 28; g.strokeStyle = DOWN; g.beginPath(); g.arc(0, 0, r, Math.PI, Math.PI * 1.5); g.stroke();
  g.strokeStyle = UP; g.beginPath(); g.arc(0, 0, r, Math.PI * 1.5, Math.PI * 2); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -r - 24); g.lineTo(0, -r + 24); g.stroke();
  const a = Math.PI * 1.5 + Math.PI / 2 * clamp(v, -1.05, 1.05); g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * (r - 20), Math.sin(a) * (r - 20)); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill(); g.restore();
}
// the secp256k1 curve y² = x³ + 7 drawn into a box (p reveals it along its length); returns a point function u → [x, y]
export function eCurve(x0, y0, x1, y1, p = 1, { col = INK, lw = 7, axes = 1 } = {}) {
  const X = v => lerp(x0, x1, (v + 2.2) / 6.2), Y = v => lerp(y1, y0, (v + 7) / 14);
  if (axes > 0) { ln([[x0, Y(0)], [x1, Y(0)]], { lw: 2.5, col: C.graph, p: axes }); ln([[X(0), y1], [X(0), y0]], { lw: 2.5, col: C.graph, p: axes }); }
  const xm = -Math.cbrt(7), pts = [];
  for (let i = 0; i <= 80; i++) { const v = lerp(4, xm, i / 80); pts.push([X(v), Y(Math.sqrt(Math.max(0, v ** 3 + 7)))]); }
  for (let i = 0; i <= 80; i++) { const v = lerp(xm, 4, i / 80); pts.push([X(v), Y(-Math.sqrt(Math.max(0, v ** 3 + 7)))]); }
  const vis = pts.filter(q => q[1] >= y0 - 2 && q[1] <= y1 + 2);
  ln(vis, { col, lw, p });
  return u => vis[Math.min(vis.length - 1, Math.max(0, Math.round(u * (vis.length - 1))))];
}
// a seesaw: tilt −1..1 (positive = right end up); returns the two end points (top of the board)
export function seesaw(x, y, L, tilt) {
  const a = -tilt * .32, dx = Math.cos(a) * L / 2, dy = Math.sin(a) * L / 2;
  g.save(); g.fillStyle = INK; g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 70, y + 110); g.lineTo(x - 70, y + 110); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x + dx, y + dy); g.stroke(); g.restore();
  return [[x - dx, y - dy - 9], [x + dx, y + dy - 9]];
}
// a rotating siren light
export function siren(x, y, s, t, on = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (on > 0) { const a = t * 7; g.globalAlpha = .28 * on; g.fillStyle = DOWN; for (const k of [0, Math.PI]) { g.beginPath(); g.moveTo(0, -60); g.arc(0, -60, 420, a + k - .25, a + k + .25); g.closePath(); g.fill(); } g.globalAlpha = 1; }
  g.fillStyle = INK; rrect(-90, 0, 180, 40, 8); g.fill();
  g.fillStyle = DOWN; g.beginPath(); g.moveTo(-60, 0); g.lineTo(-60, -70); g.arc(0, -70, 60, Math.PI, 0); g.lineTo(60, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-36 + 30 * Math.sin(t * 7), -100, 16, 80); g.restore();
}
// a storm cloud
export function cloud(x, y, s, { a = 1, col = '#5E5B55' } = {}) {
  if (a <= 0 || s <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  for (const [cx, cy, r] of [[-110, 10, 70], [-30, -30, 95], [70, -10, 80], [140, 20, 60], [10, 30, 80]]) { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); }
  g.fillRect(-170, 20, 360, 70); g.restore();
}
// a lifebuoy ring
export function lifebuoy(x, y, r, rot = 0, sc = 1) {
  if (sc <= 0) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc);
  g.lineWidth = r * .42; g.strokeStyle = '#FBF9F4'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
  g.strokeStyle = DOWN; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(0, 0, r, i * Math.PI / 2 - .35, i * Math.PI / 2 + .35); g.stroke(); }
  g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.arc(0, 0, r + r * .21, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, r - r * .21, 0, 7); g.stroke(); g.restore();
}
// a magnifier
export function magnifier(x, y, r, sc = 1, rot = .7) {
  if (sc <= 0) return;
  g.save(); g.translate(x, y); g.scale(sc, sc); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
  g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(Math.cos(rot) * (r + 10), Math.sin(rot) * (r + 10)); g.lineTo(Math.cos(rot) * (r + 120), Math.sin(rot) * (r + 120)); g.stroke(); g.restore();
}
// a checklist row: box + tick (p) + label (wiped in)
export function check(x, y, s, p, { size = 40, col = INK, mark = 'tick' } = {}) {
  if (p <= 0) return;
  g.save(); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(x, y - 36, 44, 44);
  g.strokeStyle = mark === 'tick' ? UP : DOWN; g.lineWidth = 8; g.lineCap = 'round';
  if (mark === 'tick') polyGrow([[x + 8, y - 14], [x + 20, y], [x + 46, y - 44]], seg(p, 0, .4)); else { polyGrow([[x + 8, y - 30], [x + 36, y - 2]], seg(p, 0, .25)); polyGrow([[x + 36, y - 30], [x + 8, y - 2]], seg(p, .15, .4)); }
  g.restore();
  wipe(s, x + 70, y, seg(p, .2, .8), { size, font: JOST, w: 600, track: 0, col });
}
// a hammer swinging down onto (x, y): swing 0 (raised) → 1 (struck)
export function hammer(x, y, s, swing) {
  // the head's striking face lands on (x, y); the handle runs down-right to a pivot, and the raised hammer waits up and to the right
  const P = [x + 230 * s, y + 120 * s], th = lerp(.14, -.963, eio(swing));
  g.save(); g.translate(P[0], P[1]); g.rotate(th);
  g.fillStyle = '#B89A6A'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-14 * s, -250 * s, 28 * s, 250 * s); g.strokeRect(-14 * s, -250 * s, 28 * s, 250 * s);
  g.fillStyle = INK; g.translate(0, -280 * s); g.rotate(.963); rrect(-90 * s, -40 * s, 180 * s, 80 * s, 10 * s); g.fill(); g.restore();
}

// an analogue clock; hours: hand angle (hour units)
export function clock(x, y, r, hours, sc = 1) {
  if (sc <= 0) return;
  g.save(); g.translate(x, y); g.scale(sc, sc); g.fillStyle = '#FBF9F4'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = 5; g.beginPath(); g.moveTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); g.lineTo(Math.cos(a) * r * .92, Math.sin(a) * r * .92); g.stroke(); }
  const ha = hours / 12 * Math.PI * 2 - Math.PI / 2, ma = hours * Math.PI * 2 - Math.PI / 2; g.lineCap = 'round';
  g.lineWidth = 10; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ha) * r * .5, Math.sin(ha) * r * .5); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ma) * r * .78, Math.sin(ma) * r * .78); g.stroke(); g.restore();
}
// a gavel
export function gavel(x, y, s, swing) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(lerp(-.9, .25, eio(swing)));
  g.fillStyle = '#8A6A45'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-10, -10, 200, 20); g.strokeRect(-10, -10, 200, 20);
  g.fillStyle = '#6E5236'; rrect(-60, -50, 70, 100, 10); g.fill(); g.stroke(); g.restore();
}
// an address chip (small card with a key glyph); state colours: 0 neutral, 'red', 'green'
export function addrChip(x, y, w, h, { sc = 1, fill = '#FBF9F4', a = 1 } = {}) {
  card(x, y, w, h, { sc, a, r: 8, sh: 4, lw: 2.5, fill });
}
// a key glyph
export function keyGlyph(x, y, s, { col = INK, rot = 0 } = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 10; g.beginPath(); g.arc(-40, 0, 28, 0, 7); g.stroke();
  g.lineCap = 'round'; g.beginPath(); g.moveTo(-12, 0); g.lineTo(70, 0); g.moveTo(44, 0); g.lineTo(44, 22); g.moveTo(62, 0); g.lineTo(62, 18); g.stroke(); g.restore();
}
// a shield
export function shield(x, y, s, { fill = UP, sc = 1, tick = 0 } = {}) {
  if (sc <= 0) return;
  g.save(); g.translate(x, y); g.scale(s * sc, s * sc); g.fillStyle = fill; g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(0, -90); g.lineTo(78, -62); g.lineTo(70, 20); g.quadraticCurveTo(50, 70, 0, 96); g.quadraticCurveTo(-50, 70, -70, 20); g.lineTo(-78, -62); g.closePath(); g.fill(); g.stroke();
  if (tick > 0) { g.strokeStyle = '#fff'; g.lineWidth = 14; g.lineCap = 'round'; polyGrow([[-32, 2], [-8, 28], [36, -26]], tick); }
  g.restore();
}
// an exchange building (a little bank with ₿ ↔ $ sign)
export function exchange(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#FBF9F4'; g.strokeStyle = INK; g.lineWidth = 6;
  g.fillRect(-120, -160, 240, 160); g.strokeRect(-120, -160, 240, 160); g.beginPath(); g.moveTo(-140, -160); g.lineTo(0, -230); g.lineTo(140, -160); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.fillRect(-30, -90, 60, 90); g.restore();
}
// a moon (night)
export function moon(x, y, r, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.fillStyle = '#E8DFC6'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = C.paper; g.beginPath(); g.arc(x + r * .45, y - r * .25, r * .85, 0, 7); g.fill(); g.restore(); }
// a mask (pseudonymous figure)
export function mask(x, y, r) { g.save(); g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, r * 1.05, r * .38, 0, 0, 7); g.fill(); g.fillStyle = C.paper; g.beginPath(); g.ellipse(x - r * .4, y, r * .2, r * .13, 0, 0, 7); g.ellipse(x + r * .4, y, r * .2, r * .13, 0, 0, 7); g.fill(); g.restore(); }
// a folder (sealed)
export function folder(x, y, s, open = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#E3C98F'; g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-90, -60); g.lineTo(-40, -60); g.lineTo(-28, -74); g.lineTo(90, -74); g.lineTo(90, 60); g.lineTo(-90, 60); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = DOWN; g.fillRect(-90, -12, 180, 22); g.restore();
}
