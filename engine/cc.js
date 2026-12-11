// «The Chinese car ban» kit: the recurring objects, built once and reused so they look the same everywhere.
// hatchback (white, compact), the American SUV (dark grey), North America + world maps (coarse, stylised), the striped barrier,
// the bill, the server rack, the ownership bar, name plates, procedural marks (BYD, Mercedes-Benz, Volvo, Polestar), flags,
// line-art buildings (Capitol, White House, factory, showroom, refinery), a car carrier, a battery cell, quote cards, price tags.
// Pure functions of their arguments. All text goes through txt/pill so the layout check sees it.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, g, S, txt, wipe, measure, dot, polyGrow } from './draw.js';
import { rrect, card, pill, UP, DOWN } from './fx.js';

export const INK = C.ink, PAPER = '#FBF9F4', RED = C.acc, GREEN = UP, STEEL = '#3B3D43', GLASS = '#CDD5DA', TINT = C.tint;
export const ln = (pts, { col = INK, lw = 4, p = 1, dash = null, cap = 'round' } = {}) => { if (p <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = cap; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); polyGrow(pts, p); g.restore(); };
const poly = (pts, fill, stroke = INK, lw = 4) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } };

// ---------------- label helpers ----------------
// a name plate: a card sized from its text (text reports the card as its parent)
export function plate(s, cx, cy, { sc = 1, a = 1, size = 34, fill = PAPER, col = INK, w = 700, font = JOST, track = 1, sh = 6, lw = 3, pass = false, id = null } = {}) {
  if (sc <= 0 || a <= 0) return null;
  const tw = measure(s, `${w} ${size}px ${font}`) + track * s.length, bw = tw + size * 1.2, bh = size * 1.7;
  card(cx, cy, bw, bh, { sc, a, r: 10, fill, sh, lw });
  if (sc > .98) txt(s, cx, cy + size * .35, { size, w, font, col, align: 'center', a, track, pass, id, parent: [cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2] });
  return [cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2];
}
export const plateW = (s, { size = 34, w = 700, font = JOST, track = 1 } = {}) => measure(s, `${w} ${size}px ${font}`) + track * s.length + size * 1.2;
// a label on bare paper (mono caps, tracked)
export const label = (s, x, y, { size = 24, col = INK, align = 'left', a = 1, w = 500, font = MONO, track = 2, pass = false, id = null } = {}) => txt(s, x, y, { size, col, align, a, w, font, track, pass, id });

// ---------------- the hatchback (side view), origin at ground centre, ~400 × 170 at s = 1 ----------------
export function hatch(x, gy, s = 1, { roll = 0, xray = 0, a = 1, sc = 1, flip = false, glow = 0, body = PAPER } = {}) {
  if (a <= 0 || sc <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s * sc * (flip ? -1 : 1), s * sc);
  g.fillStyle = 'rgba(28,28,31,.14)'; g.beginPath(); g.ellipse(0, 2, 215, 12, 0, 0, 7); g.fill();
  const B = [[-196, -34], [-200, -98], [-186, -138], [-150, -160], [-40, -166], [30, -152], [112, -104], [186, -90], [204, -62], [200, -34]];
  g.globalAlpha *= 1 - .55 * xray;
  poly(B, body, INK, 5);
  poly([[-170, -104], [-148, -148], [-46, -154], [16, -142], [76, -104]], GLASS, INK, 4);                     // glass
  ln([[-62, -152], [-58, -104]], { lw: 5 }); ln([[-58, -104], [-50, -40]], { lw: 3, col: '#B9B4A8' });      // B-pillar, door line
  ln([[34, -104], [40, -40]], { lw: 3, col: '#B9B4A8' });
  g.fillStyle = INK; rrect(188, -84, 14, 12, 4); g.fill();                                                    // headlamp
  g.fillStyle = RED; rrect(-202, -96, 10, 22, 3); g.fill();                                                   // tail lamp
  g.globalAlpha /= 1 - .55 * xray;
  if (xray > 0) {                                                                                             // the computer inside
    g.save(); g.globalAlpha *= xray; g.strokeStyle = GREEN; g.lineWidth = 3;
    const nodes = [[-120, -70], [-40, -80], [40, -70], [120, -66], [-80, -120], [0, -122]];
    for (let i = 0; i < nodes.length - 1; i++) { const [a1, b1] = nodes[i], [a2, b2] = nodes[i + 1]; g.beginPath(); g.moveTo(a1, b1); g.lineTo(a2, b1); g.lineTo(a2, b2); g.stroke(); }
    nodes.forEach(([nx, ny], i) => { g.fillStyle = i % 2 ? INK : STEEL; rrect(nx - 22, ny - 14, 44, 28, 4); g.fill(); g.fillStyle = i === 1 ? RED : GREEN; g.fillRect(nx - 5, ny - 5, 10, 10); });
    g.fillStyle = '#2A2C31'; rrect(-150, -58, 260, 22, 6); g.fill();                                          // battery floor
    for (let k = 0; k < 9; k++) { g.fillStyle = k % 2 ? GREEN : '#2E8A55'; g.fillRect(-144 + k * 28, -54, 22, 14); }
    g.restore();
  }
  for (const wx of [-128, 128]) {                                                                             // wheels
    g.fillStyle = C.paper; g.beginPath(); g.arc(wx, -38, 46, Math.PI, 0); g.fill();
    g.fillStyle = '#26272B'; g.beginPath(); g.arc(wx, -36, 36, 0, 7); g.fill();
    g.fillStyle = '#C9C4B8'; g.beginPath(); g.arc(wx, -36, 17, 0, 7); g.fill();
    g.strokeStyle = '#26272B'; g.lineWidth = 3; for (let k = 0; k < 5; k++) { const an = roll + k * 1.2566; g.beginPath(); g.moveTo(wx, -36); g.lineTo(wx + Math.cos(an) * 16, -36 + Math.sin(an) * 16); g.stroke(); }
  }
  if (glow > 0) { g.globalAlpha *= glow; g.fillStyle = 'rgba(255,214,90,.5)'; g.beginPath(); g.moveTo(202, -78); g.lineTo(360, -120); g.lineTo(360, -30); g.closePath(); g.fill(); }
  g.restore();
}
// the American SUV (side view), ~540 × 240
export function suv(x, gy, s = 1, { roll = 0, a = 1, sc = 1, flip = false } = {}) {
  if (a <= 0 || sc <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s * sc * (flip ? -1 : 1), s * sc);
  g.fillStyle = 'rgba(28,28,31,.14)'; g.beginPath(); g.ellipse(0, 2, 285, 14, 0, 0, 7); g.fill();
  poly([[-268, -40], [-272, -150], [-250, -222], [70, -226], [150, -150], [262, -136], [272, -92], [268, -40]], STEEL, INK, 5);
  poly([[-246, -150], [-232, -206], [56, -208], [118, -150]], '#8C949B', INK, 4);
  ln([[-90, -208], [-90, -150]], { lw: 6 }); ln([[50, -206], [56, -150]], { lw: 6 });
  g.fillStyle = '#F2EEDF'; rrect(254, -128, 16, 18, 4); g.fill(); g.fillStyle = RED; rrect(-276, -140, 10, 30, 3); g.fill();
  for (const wx of [-170, 170]) {
    g.fillStyle = C.paper; g.beginPath(); g.arc(wx, -48, 60, Math.PI, 0); g.fill();
    g.fillStyle = '#1F2024'; g.beginPath(); g.arc(wx, -46, 48, 0, 7); g.fill();
    g.fillStyle = '#AFAA9E'; g.beginPath(); g.arc(wx, -46, 22, 0, 7); g.fill();
    g.strokeStyle = '#1F2024'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { const an = roll + k * 1.047; g.beginPath(); g.moveTo(wx, -46); g.lineTo(wx + Math.cos(an) * 21, -46 + Math.sin(an) * 21); g.stroke(); }
  }
  g.restore();
}
// the hatchback from above (for maps and camera cones), nose up at rot 0, ~110 × 220 at s = 1
export function carTop(x, y, s = 1, { rot = 0, a = 1, sc = 1, body = PAPER } = {}) {
  if (a <= 0 || sc <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s * sc, s * sc);
  g.fillStyle = 'rgba(28,28,31,.16)'; rrect(-51, -104, 110, 220, 36); g.fill();
  g.fillStyle = body; g.strokeStyle = INK; g.lineWidth = 5; rrect(-55, -110, 110, 220, 38); g.fill(); g.stroke();
  g.fillStyle = GLASS; rrect(-42, -64, 84, 40, 10); g.fill(); g.stroke(); rrect(-40, 52, 80, 28, 8); g.fill(); g.stroke();
  g.fillStyle = INK; g.fillRect(-46, -104, 22, 8); g.fillRect(24, -104, 22, 8);
  g.restore();
}

// ---------------- price tag: a card on a string from an anchor; height h can stretch ----------------
export function priceTag(ax, ay, s, { h = 96, sc = 1, a = 1, size = 40, fill = PAPER, col = INK, len = 70, sway = 0, sub = null, id = null, pass = false } = {}) {
  if (sc <= 0 || a <= 0) return;
  const tw = Math.max(measure(s, `800 ${size}px ${JOST}`) + s.length, sub ? measure(sub, `500 ${Math.round(size * .42)}px ${MONO}`) + sub.length * 2 : 0) + 56, cx = ax + sway, cy = ay + len + h / 2;
  g.save(); g.globalAlpha *= a; ln([[ax, ay], [cx, ay + len]], { lw: 2.5 }); dot(ax, ay, 5); g.restore();
  card(cx, cy, tw, h, { sc, a, r: 12, fill, sh: 6 });
  g.save(); g.globalAlpha *= a; g.fillStyle = C.paper; g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy - h / 2 + 16 * sc, 6 * sc, 0, 7); g.fill(); g.stroke(); g.restore();
  if (sc > .98) {
    const box = [cx - tw / 2, cy - h / 2, cx + tw / 2, cy + h / 2], ty = sub ? cy + h / 2 - 22 - (h - 70) * .0 - 34 : cy + h / 2 - 22;
    txt(s, cx, sub ? cy + size * .2 : cy + size * .35 + 6, { size, w: 800, col, align: 'center', a, parent: box, id, pass });
    if (sub) txt(sub, cx, cy + h / 2 - 18, { size: Math.round(size * .42), w: 500, font: MONO, col: col === INK ? C.graph : col, align: 'center', a, track: 2, parent: box, id: id && id + 's' });
  }
  return [cx - tw / 2, cy - h / 2, cx + tw / 2, cy + h / 2];
}

// ---------------- the border barrier: post at x, arm swings from up (down = 0) to across (down = 1), dir ±1 ----------------
export function barrier(x, gy, s = 1, down = 1, { dir = 1, len = 520, a = 1 } = {}) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s, s);
  g.fillStyle = INK; rrect(-16, -230, 32, 230, 6); g.fill(); g.fillStyle = STEEL; rrect(-34, -20, 68, 20, 4); g.fill();
  g.translate(0, -200); g.rotate(dir * lerp(-1.45, 0, down)); g.scale(dir, 1);
  g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 4; rrect(0, -18, len, 36, 10); g.fill();
  g.save(); rrect(0, -18, len, 36, 10); g.clip(); g.fillStyle = RED; for (let k = 0; k < len / 50; k++) { g.beginPath(); g.moveTo(k * 100 + 20, -18); g.lineTo(k * 100 + 70, -18); g.lineTo(k * 100 + 50, 18); g.lineTo(k * 100, 18); g.closePath(); g.fill(); } g.restore();
  rrect(0, -18, len, 36, 10); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill();
  g.restore();
}

// ---------------- the bill: a printed document with a two-line title ----------------
export function bill(x, y, s = 1, { sc = 1, a = 1, rot = 0, lineP = 1, title = true, hi = null, fold = 0 } = {}) {
  if (sc <= 0 || a <= 0) return;
  const w = 380 * s, h = 500 * s * (1 - .5 * fold);
  card(x, y, w, h, { sc, a, r: 6, rot, sh: 8 });
  const M = g.getTransform(), kk = g.canvas.width / W, off = (M.a * (x - w / 2) + M.e) / kk < 0 || (M.a * (x + w / 2) + M.e) / kk > W;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(sc, sc);
  g.fillStyle = INK; g.fillRect(-w / 2 + 28 * s, -h / 2 + 26 * s, w - 56 * s, 6 * s);
  if (!title || sc < .98 || rot !== 0 || off) { if (title && !S.NOTEXT) { g.font = `800 ${27 * s}px ${JOST}`; g.textAlign = 'center'; g.fillStyle = INK; g.fillText('CONNECTED VEHICLE', 0, -h / 2 + 82 * s); g.fillText('SECURITY ACT', 0, -h / 2 + 116 * s); } }
  for (let i = 0; i < 8; i++) { const yy = -h / 2 + (150 + i * 38) * s; if (yy > h / 2 - 30 * s) break; const len = (w - 70 * s) * (i % 3 === 2 ? .55 : 1);
    if (hi === i) { g.fillStyle = 'rgba(255,214,90,.75)'; g.fillRect(-w / 2 + 30 * s, yy - 12 * s, len + 10 * s, 24 * s); }
    ln([[-w / 2 + 35 * s, yy], [-w / 2 + 35 * s + len * seg(lineP, i / 10, i / 10 + .3), yy]], { lw: 6 * s, col: '#CFC9BC' }); }
  g.restore();
  if (title && sc > .98 && rot === 0) {
    const box = [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
    txt('CONNECTED VEHICLE', x, y - h / 2 + 82 * s, { size: 27 * s, w: 800, align: 'center', a, parent: box, id: 'bill1' });
    txt('SECURITY ACT', x, y - h / 2 + 116 * s, { size: 27 * s, w: 800, align: 'center', a, parent: box, id: 'bill2' });
  }
  return [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
}

// ---------------- the server rack: a tall dark cabinet with blinking lights ----------------
export function rack(x, gy, s = 1, t = 0, { a = 1, sc = 1, alarm = 0 } = {}) {
  if (a <= 0 || sc <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s * sc, s * sc);
  g.fillStyle = 'rgba(28,28,31,.16)'; g.beginPath(); g.ellipse(0, 2, 130, 12, 0, 0, 7); g.fill();
  g.fillStyle = INK; rrect(-110 + 8, -460 + 8, 220, 460, 10); g.fill();
  g.fillStyle = '#2A2B30'; g.strokeStyle = INK; g.lineWidth = 4; rrect(-110, -460, 220, 460, 10); g.fill(); g.stroke();
  for (let k = 0; k < 9; k++) {
    const y = -430 + k * 46; g.fillStyle = '#3A3C42'; rrect(-90, y, 180, 34, 4); g.fill();
    for (let j = 0; j < 3; j++) { const on = hash(Math.floor(t * 4 + k * 3 + j * 7), k * 5 + j) > .45; g.fillStyle = alarm > 0 && j === 0 ? (Math.sin(t * 18) > 0 ? RED : '#5A2A22') : on ? (j === 2 ? '#F4C542' : '#4BD483') : '#24452F'; g.beginPath(); g.arc(-70 + j * 18, y + 17, 5, 0, 7); g.fill(); }
    g.fillStyle = '#55575E'; for (let j = 0; j < 6; j++) g.fillRect(0 + j * 13, y + 10, 8, 14);
  }
  g.restore();
}

// ---------------- the ownership bar: 0 … 100 %, coloured segments, an optional threshold line ----------------
export function ownBar(x, y, w, { p = 1, segs = [], line = null, lineCol = RED, h = 80, ticks = true, a = 1, merge = 0 } = {}) {
  if (p <= 0 || a <= 0) return;
  g.save(); g.globalAlpha *= a;
  const ww = w * eo(p), X = v => x + w * v / 100;
  g.fillStyle = INK; rrect(x + 7, y + 7, ww, h, 10); g.fill(); g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 4; rrect(x, y, ww, h, 10); g.fill();
  let acc = 0; g.save(); rrect(x, y, ww, h, 10); g.clip();
  for (const sg of segs) { const v = sg.v * clamp(sg.p ?? 1); g.fillStyle = sg.col; g.fillRect(X(acc), y, w * v / 100, h); acc += v; }
  if (segs.length > 1 && merge < 1) { let a2 = 0; for (let i = 0; i < segs.length - 1; i++) { a2 += segs[i].v * clamp(segs[i].p ?? 1); g.strokeStyle = PAPER; g.globalAlpha *= 1 - merge; g.lineWidth = 5; g.beginPath(); g.moveTo(X(a2), y); g.lineTo(X(a2), y + h); g.stroke(); } }
  g.restore(); rrect(x, y, ww, h, 10); g.stroke();
  if (ticks && p >= 1) for (let v = 0; v <= 100; v += 10) { ln([[X(v), y + h + 6], [X(v), y + h + (v % 50 ? 14 : 22)]], { lw: 2.5 }); }
  g.restore();
  if (ticks && p >= 1) for (const v of [0, 50, 100]) label(v + '%', X(v), y + h + 52, { size: 22, align: 'center', a, id: 'tick' + v, track: 1 });
  if (line != null) { const lx = X(line.v); g.save(); g.globalAlpha *= a * (line.a ?? 1); g.strokeStyle = lineCol; g.lineWidth = 8; g.lineCap = 'round'; const d = eo4(line.drop ?? 1); g.beginPath(); g.moveTo(lx, y - 60 - 200 * (1 - d)); g.lineTo(lx, y + h + 26 - 200 * (1 - d)); g.stroke(); g.restore(); }
}

// ---------------- procedural marks ----------------
export function mbStar(x, y, r, { sc = 1, a = 1, col = INK } = {}) {
  if (sc <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc, sc);
  g.strokeStyle = col; g.lineWidth = r * .09; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.fillStyle = col; g.beginPath();
  for (let k = 0; k < 3; k++) { const an = -Math.PI / 2 + k * 2.0944, bn = an + 1.0472; g.lineTo(Math.cos(an) * r * .94, Math.sin(an) * r * .94); g.lineTo(Math.cos(bn) * r * .16, Math.sin(bn) * r * .16); }
  g.closePath(); g.fill(); g.restore();
}
export function volvoMark(x, y, r, { sc = 1, a = 1, col = '#1F3E73' } = {}) {
  if (sc <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc, sc);
  g.strokeStyle = col; g.lineWidth = r * .2; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
  g.fillStyle = col; g.save(); g.rotate(-Math.PI / 4); g.beginPath(); g.moveTo(r * 1.45, 0); g.lineTo(r * .98, -r * .36); g.lineTo(r * .98, r * .36); g.closePath(); g.fill(); g.restore();
  g.lineWidth = r * .12; g.beginPath(); g.moveTo(-r * 1.3, r * 1.3); g.lineTo(r * 1.3, -r * 1.3); g.globalAlpha *= .0; g.stroke(); g.restore();
}
export function polestarMark(x, y, r, { sc = 1, a = 1, col = INK } = {}) {
  if (sc <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc, sc); g.fillStyle = col;
  g.beginPath(); g.moveTo(-r, -r * .1); g.lineTo(0, -r * 1.1); g.lineTo(r, -r * .1); g.lineTo(0, -r * .5); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-r, r * .1); g.lineTo(0, r * 1.1); g.lineTo(r, r * .1); g.lineTo(0, r * .5); g.closePath(); g.fill(); g.restore();
}
// BYD: the wordmark in a rounded oval (text reported against the oval)
export function bydMark(x, y, s = 1, { sc = 1, a = 1, col = RED } = {}) {
  if (sc <= 0 || a <= 0) return; const w = 150 * s, h = 64 * s;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc, sc); g.fillStyle = PAPER; g.strokeStyle = col; g.lineWidth = 5 * s; g.beginPath(); g.ellipse(0, 0, w / 2, h / 2, 0, 0, 7); g.fill(); g.stroke(); g.restore();
  if (sc > .98) txt('BYD', x, y + 15 * s, { size: 42 * s, w: 800, col, align: 'center', a, track: 4 * s, parent: [x - w / 2, y - h / 2, x + w / 2, y + h / 2], id: 'byd' });
}
// flags (small, flat): CN US CA MX RU IR KP
export function flag(code, x, y, w, { sc = 1, a = 1 } = {}) {
  if (sc <= 0 || a <= 0) return; const h = w * .62;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc, sc); g.translate(-w / 2, -h / 2);
  g.fillStyle = INK; g.fillRect(4, 4, w, h); g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip();
  const band = (cols, vert) => cols.forEach((c, i) => { g.fillStyle = c; vert ? g.fillRect(w * i / cols.length, 0, w / cols.length + 1, h) : g.fillRect(0, h * i / cols.length, w, h / cols.length + 1); });
  const star = (cx, cy, r, c) => { g.fillStyle = c; g.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .42 : r; g.lineTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr); } g.closePath(); g.fill(); };
  if (code === 'CN') { g.fillStyle = '#DE2910'; g.fillRect(0, 0, w, h); star(w * .17, h * .27, h * .17, '#FFDE00'); [[.33, .1], [.4, .2], [.4, .35], [.33, .45]].forEach(([u, v]) => star(w * u, h * v, h * .055, '#FFDE00')); }
  if (code === 'US') { for (let k = 0; k < 13; k++) { g.fillStyle = k % 2 ? '#fff' : '#B22234'; g.fillRect(0, h * k / 13, w, h / 13 + 1); } g.fillStyle = '#3C3B6E'; g.fillRect(0, 0, w * .4, h * 7 / 13); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) star(w * (.05 + i * .1), h * (.08 + j * .17), h * .035, '#fff'); }
  if (code === 'CA') { band(['#D80621', '#fff', '#fff', '#D80621'], true); g.fillStyle = '#fff'; g.fillRect(w * .25, 0, w * .5, h); star(w / 2, h * .48, h * .3, '#D80621'); g.fillStyle = '#D80621'; g.fillRect(w / 2 - 2, h * .55, 4, h * .25); }
  if (code === 'MX') { band(['#006847', '#fff', '#CE1126'], true); g.fillStyle = '#8C5A2B'; g.beginPath(); g.arc(w / 2, h / 2, h * .14, 0, 7); g.fill(); }
  if (code === 'RU') band(['#fff', '#0039A6', '#D52B1E'], false);
  if (code === 'IR') { band(['#239F40', '#fff', '#DA0000'], false); g.fillStyle = '#DA0000'; g.beginPath(); g.arc(w / 2, h / 2, h * .1, 0, 7); g.fill(); }
  if (code === 'KP') { band(['#024FA2', '#ED1C27', '#ED1C27', '#ED1C27', '#024FA2'], false); g.fillStyle = '#fff'; g.fillRect(0, h * .17, w, h * .04); g.fillRect(0, h * .79, w, h * .04); g.beginPath(); g.arc(w * .35, h / 2, h * .2, 0, 7); g.fill(); star(w * .35, h / 2, h * .19, '#ED1C27'); }
  g.restore(); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(0, 0, w, h); g.restore();
}

// ---------------- maps (coarse, stylised outlines; lon/lat → screen through a projection) ----------------
export const GEO = {
  US: [[-124.7, 48.4], [-123, 49], [-95.2, 49], [-89.6, 48], [-84.8, 46.5], [-82.5, 45.3], [-82.4, 43], [-79, 43.3], [-76.9, 43.6], [-74.8, 45], [-71.5, 45], [-70, 46.9], [-67.8, 47.1], [-67, 44.8], [-70.2, 43.6], [-70.7, 41.6], [-74, 40.6], [-75.5, 38.5], [-76, 36.9], [-75.5, 35.2], [-77.9, 33.9], [-81, 31.9], [-81.4, 30.4], [-80.1, 26.8], [-80.4, 25.2], [-81.8, 26.1], [-82.8, 27.9], [-83.6, 29.9], [-85.4, 29.7], [-87.6, 30.3], [-89.6, 30.2], [-89.4, 29.1], [-91, 29.2], [-93.8, 29.7], [-95.1, 29.1], [-97.2, 27.7], [-97.4, 26], [-99.1, 26.4], [-101.4, 29.8], [-103.1, 29], [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.3], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-122.4, 37.2], [-123.8, 39.6], [-124.2, 42], [-124, 46.3]],
  AK: [[-141, 69.6], [-156.8, 71.3], [-162, 70], [-166, 68.9], [-163, 66.4], [-168, 65.6], [-164.6, 63.2], [-166, 61.5], [-162, 58.6], [-157.5, 58.9], [-162, 55], [-153.5, 57], [-150, 59.9], [-146, 60.6], [-141, 60.3]],
  MX: [[-117.1, 32.5], [-114.8, 32.5], [-111.1, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103.1, 29], [-101.4, 29.8], [-99.1, 26.4], [-97.4, 26], [-97.7, 24], [-97.2, 21.5], [-96.1, 19.2], [-94.5, 18.2], [-92, 18.6], [-90.5, 19.9], [-90.4, 21], [-87, 21.5], [-87.5, 19.5], [-88.3, 18.5], [-89.1, 17.8], [-91.4, 17.3], [-92.2, 14.6], [-94, 16], [-96.5, 15.7], [-99.5, 16.8], [-101.6, 17.8], [-105.2, 19.8], [-105.6, 21.9], [-106.9, 23.8], [-109.4, 26.7], [-112.2, 29.3], [-113.1, 31.2], [-114.8, 31.8], [-114.5, 30], [-112.8, 27.6], [-111, 25], [-109.9, 22.9], [-112, 24.8], [-114.2, 27.8], [-115.8, 30.3]],
  CA: [[-123, 49], [-95.2, 49], [-89.6, 48], [-84.8, 46.5], [-82.5, 45.3], [-82.4, 43], [-79, 43.3], [-76.9, 43.6], [-74.8, 45], [-71.5, 45], [-70, 46.9], [-67.8, 47.1], [-67, 44.8], [-64, 45.4], [-61, 45.3], [-60, 46.2], [-64.5, 48.5], [-66.5, 50], [-60, 50.2], [-57.1, 51.5], [-55.7, 52.5], [-56.5, 54.6], [-61.5, 56.3], [-64.5, 60.3], [-69.4, 58.9], [-71.5, 61.1], [-78, 62.4], [-77.5, 60], [-76.6, 57], [-79, 54.6], [-79.4, 51.5], [-82.3, 52.9], [-85, 55.3], [-88.5, 56.8], [-92.5, 57.5], [-94.6, 59], [-94, 61], [-90.5, 63.5], [-88, 64.4], [-86.5, 66.7], [-81.5, 68.5], [-85, 69.8], [-94, 71.7], [-96.5, 68.3], [-104, 68], [-110, 68], [-117, 69.3], [-124.5, 69.4], [-129.5, 70], [-136, 68.9], [-141, 69.6], [-141, 60.3], [-137.5, 59], [-135, 59.6], [-133.4, 58.4], [-130, 55.9], [-130, 54.7], [-128, 52], [-127, 50.8], [-125, 49.5]],
  CAM: [[-92.2, 14.6], [-91.4, 17.3], [-89.1, 17.8], [-88.3, 18.5], [-88, 16], [-83.5, 15], [-83.5, 11], [-79.5, 9.5], [-77.5, 8.5], [-83, 8.3], [-86, 11], [-88, 13.2]],
  SA: [[-80, 9], [-77, 8], [-72, 12], [-62, 10.7], [-51, 4], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -25.5], [-53, -34], [-58, -38.5], [-62, -41], [-65, -45], [-67.5, -46.5], [-69, -51], [-68.5, -55], [-71.5, -54], [-74.5, -50], [-73.5, -42], [-71.5, -30], [-70.3, -18.4], [-76, -14], [-81, -6], [-80, -1], [-77.5, 4]],
  EU: [[-9.5, 43], [-9, 37], [-6, 36.2], [-2, 36.8], [0, 39], [3, 42.8], [5, 43.3], [8.5, 44.2], [12, 44], [15.8, 40.6], [16, 38], [17.2, 39], [18.5, 40.2], [13.6, 45.7], [19.5, 41.8], [20, 39.6], [22.5, 36.5], [23.5, 38], [22.8, 40.5], [26, 40.8], [28.9, 41], [28, 43], [29.7, 45.2], [33, 46], [36.5, 45.3], [39, 47], [40, 43.5], [47, 45], [49, 46.5], [53, 47], [58, 51], [60, 55], [60, 68], [55, 68.5], [44, 68.5], [40, 66.5], [33, 69.5], [28, 71], [18, 70], [13, 67.5], [5, 62], [5, 58.5], [8, 58], [10.5, 59.3], [12, 56], [10, 55], [8.5, 57], [8, 54.5], [4.5, 53], [2, 51], [-1.5, 49.6], [-4.5, 48.5], [-1.5, 46.5], [-1.5, 43.5]],
  UK: [[-5.7, 50], [1.5, 51], [1.7, 52.7], [0, 53.5], [-1.8, 55.6], [-3, 58.6], [-5, 58.6], [-6.2, 56.5], [-4.8, 54.8], [-3, 53.4], [-5.2, 51.7]],
  AS: [[60, 55], [60, 68], [70, 73], [80, 73.5], [100, 77], [113, 73.7], [130, 71], [140, 72], [160, 70], [180, 69], [180, 65], [178, 62.5], [170, 60], [163, 57], [156, 51], [156, 57.6], [150, 59.5], [142, 59], [135, 54.5], [141, 52], [141, 48], [135, 43], [130, 42.5], [129, 35.5], [126.5, 34.5], [126, 37.7], [124.5, 39.8], [121.5, 40.8], [122, 39], [121, 37.5], [122.5, 37], [119.2, 34.8], [121.9, 31.8], [122, 29.5], [119.5, 25.5], [116.5, 23], [110.5, 21], [108, 21.5], [106, 19], [109, 15], [109, 11.5], [105, 8.6], [103, 10.5], [100.5, 13.5], [100, 8], [103.5, 1.5], [98.5, 8], [98, 16], [94, 17.5], [92, 22], [88, 22], [86.5, 20], [80.3, 15.5], [80, 10], [77.5, 8], [76, 10], [73, 17], [72.5, 21], [68.5, 23.5], [66.5, 25.4], [61.5, 25.2], [57, 25.8], [56.5, 27], [50.5, 30], [48.5, 29.5], [50, 26.5], [51.5, 24], [56, 26], [59.5, 22.5], [55, 17], [52, 16], [45, 13], [43, 13.5], [39, 21.5], [35, 28], [34.5, 31], [36, 35.5], [36, 36.8], [30, 36.5], [27, 37.5], [26.5, 40], [29, 41], [33, 42], [36.5, 41.3], [41.5, 41.5], [40, 43.5], [47, 45], [49, 46.5], [53, 47], [58, 51]],
  AF: [[-17, 21], [-17, 14.7], [-13, 8], [-8, 4.5], [0, 5.5], [4.5, 6.3], [9.5, 4], [9.5, -1], [13, -6], [12, -17], [15, -27], [18.4, -34.3], [22, -34], [27, -33.5], [32.5, -28.5], [35.5, -24], [35.4, -21], [40.5, -15], [39.3, -8], [41, -1.8], [43.5, 1], [51, 11.7], [43.5, 11.6], [39.5, 15.5], [37, 21], [34, 27.5], [32.5, 30], [32.3, 31.3], [25, 31.6], [20, 31], [19.5, 30.3], [15, 32.3], [10.5, 34], [11, 37], [9.8, 37.3], [3, 36.8], [-1.5, 35.1], [-5.9, 35.8], [-9.8, 32], [-13, 27.6]],
  AU: [[114, -22], [115, -34], [118, -35], [123.5, -34], [131, -31.5], [138, -35], [140, -38], [146.5, -39], [150, -37.5], [153.5, -28], [153, -25], [146, -18.8], [145.3, -15], [142.5, -10.7], [141.5, -12.6], [136.5, -12], [135.5, -15], [131, -12.2], [126, -14], [122, -18]],
  GL: [[-73, 78], [-60, 82], [-30, 83.5], [-20, 80], [-18, 75], [-22, 70], [-32, 68], [-40, 65], [-43, 60], [-48, 61], [-53, 66], [-54, 70], [-58, 75.5]],
};
// China, roughly, inside the Asia shape (for the highlight)
GEO.CN = [[73.5, 39.5], [80, 42.5], [87, 49], [97, 42.8], [111, 43.5], [116, 49.8], [120, 53], [126, 53], [134.7, 48.3], [131, 43], [124.5, 39.8], [121.5, 40.8], [122, 39], [121, 37.5], [122.5, 37], [119.2, 34.8], [121.9, 31.8], [122, 29.5], [119.5, 25.5], [116.5, 23], [110.5, 21], [108, 21.5], [106.7, 23], [101.7, 22.4], [98, 24], [97.5, 28.3], [92, 27.8], [88, 27.9], [81, 30.2], [78.5, 33], [75, 37]];
export const CITY = { beijing: [116.4, 39.9], washington: [-77, 38.9], detroit: [-83, 42.3], mexico: [-99.1, 19.4], ottawa: [-75.7, 45.4], norfolk: [-76.3, 36.9], paloverde: [-112.9, 33.4], goldengate: [-122.5, 37.8], dc: [-77, 38.9] };
// equirectangular projection with a latitude squash; lonlat box → screen box
export function proj(box, [lo0, la0, lo1, la1]) {
  const [x0, y0, x1, y1] = box, k = Math.min((x1 - x0) / (lo1 - lo0), (y1 - y0) / (la1 - la0)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, mlo = (lo0 + lo1) / 2, mla = (la0 + la1) / 2;
  return ([lo, la]) => [cx + (lo - mlo) * k, cy - (la - mla) * k];
}
// draw shapes; fills: {US: col}; p draws the outline in
export function drawGeo(P, keys, { fills = {}, p = 1, a = 1, base = '#E6E0D3', lw = 3, fillA = 1 } = {}) {
  if (a <= 0 || p <= 0) return;
  g.save(); g.globalAlpha *= a;
  for (const k of keys) { const pts = GEO[k].map(P); if (pts.length < 3) continue;
    g.save(); g.globalAlpha *= eo(seg(p, .4, 1)) * fillA; poly(pts, fills[k] || base, null); g.restore();
    g.save(); g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; polyGrow([...pts, pts[0]], eo(seg(p, 0, .8))); g.restore(); }
  g.restore();
}
export const NA_VIEW = [-170, 12, -50, 74], WORLD_VIEW = [-170, -56, 180, 82];
// a map pin
export function pin(x, y, sc = 1, col = RED) { if (sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.fillStyle = 'rgba(28,28,31,.2)'; g.beginPath(); g.ellipse(0, 2, 10, 4, 0, 0, 7); g.fill(); g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-18, -22, -18, -44, 0, -46); g.bezierCurveTo(18, -44, 18, -22, 0, 0); g.fill(); g.stroke(); g.fillStyle = PAPER; g.beginPath(); g.arc(0, -30, 6, 0, 7); g.fill(); g.restore(); }

// ---------------- line-art buildings ----------------
export function capitol(x, gy, s = 1, p = 1, { a = 1 } = {}) {
  if (p <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s, s);
  const q = k => eo(seg(p, k * .1, k * .1 + .4));
  ln([[-420, 0], [420, 0]], { lw: 6, p: q(0) });
  for (const sx of [-1, 1]) { ln([[sx * 140, 0], [sx * 140, -150], [sx * 410, -150], [sx * 410, 0]], { lw: 5, p: q(1) }); for (let i = 0; i < 6; i++) ln([[sx * (170 + i * 40), -10], [sx * (170 + i * 40), -130 * q(2)]], { lw: 8, cap: 'butt' }); }
  ln([[-140, 0], [-140, -190], [140, -190], [140, 0]], { lw: 5, p: q(2) }); ln([[-160, -190], [0, -250], [160, -190]], { lw: 5, p: q(3) });
  for (let i = 0; i < 5; i++) ln([[-100 + i * 50, -10], [-100 + i * 50, -10 - 160 * q(3)]], { lw: 9, cap: 'butt' });
  ln([[-110, -250], [-110, -310], [110, -310], [110, -250]], { lw: 5, p: q(4) });
  for (let i = 0; i < 9; i++) ln([[-95 + i * 23.75, -255], [-95 + i * 23.75, -255 - 50 * q(5)]], { lw: 4 });
  g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, -310, 110, Math.PI, Math.PI + Math.PI * q(6)); g.stroke(); g.restore();
  for (let i = 1; i < 4; i++) { g.save(); g.strokeStyle = INK; g.lineWidth = 2.5; g.globalAlpha *= q(7); g.beginPath(); g.ellipse(0, -310, 110 * Math.cos(i * .4), 110, 0, Math.PI, 2 * Math.PI); g.stroke(); g.restore(); }
  ln([[-16, -420], [-16, -470], [16, -470], [16, -420]], { lw: 5, p: q(8) }); ln([[0, -470], [0, -500]], { lw: 5, p: q(9) });
  g.restore();
}
export function whiteHouse(x, gy, s = 1, p = 1, { a = 1, t = 0 } = {}) {
  if (p <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s, s);
  const q = k => eo(seg(p, k * .12, k * .12 + .4));
  ln([[-420, 0], [420, 0]], { lw: 6, p: q(0) }); ln([[-380, 0], [-380, -190], [380, -190], [380, 0]], { lw: 5, p: q(1) });
  ln([[-390, -190], [390, -190]], { lw: 7, p: q(2) });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 10; i++) { const wx = -340 + i * 75; if (Math.abs(wx) < 140) continue; g.save(); g.globalAlpha *= q(3); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(wx - 12, -160 + r * 80, 24, 44); g.restore(); }
  ln([[-130, -10], [-130, -220], [130, -220], [130, -10]], { lw: 5, p: q(3) }); ln([[-150, -220], [0, -280], [150, -220]], { lw: 5, p: q(4) });
  for (let i = 0; i < 4; i++) ln([[-90 + i * 60, -10], [-90 + i * 60, -10 - 200 * q(5)]], { lw: 10, cap: 'butt' });
  ln([[0, -280], [0, -380]], { lw: 4, p: q(6) });
  if (q(6) > .9) { g.save(); g.translate(0, -378); const wv = Math.sin(t * 4) * 4; g.fillStyle = RED; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, wv, 60, 0); g.lineTo(60, 34); g.quadraticCurveTo(30, 34 + wv, 0, 34); g.closePath(); g.fill(); g.restore(); }
  g.restore();
}
export function factory(x, gy, s = 1, { p = 1, a = 1, t = 0, smoke = 1, fill = PAPER } = {}) {
  if (p <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s, s);
  const u = eo(p); g.translate(0, (1 - u) * 40); g.globalAlpha *= u;
  poly([[-160, 0], [-160, -120], [-110, -170], [-110, -120], [-60, -170], [-60, -120], [-10, -170], [-10, -120], [40, -170], [40, -120], [160, -120], [160, 0]], fill, INK, 5);
  poly([[90, -120], [90, -250], [130, -250], [130, -120]], fill, INK, 5);
  g.fillStyle = INK; for (let i = 0; i < 4; i++) g.fillRect(-140 + i * 70, -80, 40, 30); g.fillRect(60, -70, 70, 70);
  for (let k = 0; k < 3; k++) { const ph = ((t * .5 + k / 3) % 1), r = 18 + 30 * ph; g.globalAlpha = a * u * smoke * (1 - ph) * .5; g.fillStyle = '#9C978C'; g.beginPath(); g.arc(110 + 20 * ph, -270 - 90 * ph, r, 0, 7); g.fill(); }
  g.restore();
}
export function showroom(x, gy, s = 1, { p = 1, a = 1, t = 0 } = {}) {
  if (p <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a * eo(p); g.translate(x, gy); g.scale(s, s);
  poly([[-170, 0], [-170, -200], [170, -200], [170, 0]], PAPER, INK, 5); poly([[-190, -200], [-190, -240], [190, -240], [190, -200]], INK, INK, 3);
  g.fillStyle = GLASS; g.fillRect(-150, -180, 300, 170); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-150, -180, 300, 170); ln([[0, -180], [0, -10]], { lw: 4 });
  g.restore(); hatch(x, gy - 14 * s, .55 * s, { a: a * eo(p) });
}
export function refinery(x, gy, s = 1, { p = 1, a = 1, t = 0 } = {}) {
  if (p <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a * eo(p); g.translate(x, gy); g.scale(s, s);
  for (const [cx, r] of [[-90, 70], [40, 55]]) { poly([[cx - r, 0], [cx - r, -110], [cx + r, -110], [cx + r, 0]], PAPER, INK, 5); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, -110, r, 18, 0, 0, 7); g.fillStyle = PAPER; g.fill(); g.stroke(); }
  poly([[115, 0], [125, -240], [145, -240], [155, 0]], PAPER, INK, 5); ln([[-20, -60], [100, -60]], { lw: 6 }); ln([[135, -240], [135, -270]], { lw: 4 });
  g.fillStyle = '#F4C542'; const fl = 12 + 6 * Math.sin(t * 13); g.beginPath(); g.moveTo(128, -270); g.quadraticCurveTo(135, -270 - fl * 2.4, 142, -270); g.fill();
  g.restore();
}
// a car carrier, side on, ~760 wide at s = 1
export function carrier(x, wy, s = 1, { a = 1, t = 0 } = {}) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, wy + Math.sin(t * 1.3) * 3); g.scale(s, s);
  poly([[-380, -30], [-360, 40], [340, 40], [390, -30], [390, -200], [-380, -200]], '#2E3036', INK, 5);
  g.fillStyle = RED; g.fillRect(-370, 10, 730, 22);
  for (let r = 0; r < 4; r++) { g.fillStyle = '#5E6168'; g.fillRect(-350 + r * 10, -185 + r * 0, 0, 0); }
  for (let i = 0; i < 18; i++) { g.fillStyle = '#4A4D54'; g.fillRect(-350 + i * 40, -160, 22, 14); }
  poly([[230, -200], [230, -270], [340, -270], [340, -200]], PAPER, INK, 4); g.fillStyle = INK; g.fillRect(250, -250, 70, 14);
  g.restore(); g.save(); g.globalAlpha *= a * .35; g.strokeStyle = '#5E6E7E'; g.lineWidth = 3; for (let k = 0; k < 3; k++) { g.beginPath(); for (let xx = -440; xx <= 440; xx += 20) g.lineTo(x + xx * s, wy + 48 * s + k * 18 + Math.sin(xx * .05 + t * 2 + k) * 4); g.stroke(); } g.restore();
}

// ---------------- a quote card: lines (pre-broken) + attribution ----------------
export function quoteCard(lines, who, cx, cy, { sc = 1, a = 1, size = 44, w = 860, reveal = 1, id = 'q' } = {}) {
  if (sc <= 0 || a <= 0) return null;
  const lh = size * 1.25, h = lines.length * lh + 130;
  card(cx, cy, w, h, { sc, a, r: 16, sh: 10 });
  if (sc < .98) return null;
  const box = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
  g.save(); g.globalAlpha *= a; g.fillStyle = RED; g.font = `800 110px ${JOST}`; if (!S.NOTEXT) g.fillText('“', cx - w / 2 + 24, cy - h / 2 + 96); g.restore();
  lines.forEach((l, i) => { const r = seg(reveal, i / lines.length, (i + 1) / lines.length); if (r <= 0) return; txt(l, cx - w / 2 + 96, cy - h / 2 + 62 + i * lh + size * .4, { size, w: 700, a: a * eo(r), parent: box, id: id + i }); });
  ln([[cx - w / 2 + 96, cy + h / 2 - 56], [cx - w / 2 + 140, cy + h / 2 - 56]], { lw: 3, col: RED });
  txt(who, cx - w / 2 + 156, cy + h / 2 - 48, { size: 22, w: 500, font: MONO, col: C.graph, track: 2, a, parent: box, id: id + 'w' });
  return box;
}
// a battery cell, opened by `open` (halves part and show the LFP layers)
export function cell(x, y, s = 1, { open = 0, a = 1, sc = 1 } = {}) {
  if (a <= 0 || sc <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s * sc, s * sc);
  const d = 90 * eo(open);
  for (const side of [-1, 1]) {
    g.save(); g.translate(side * d, 0);
    g.fillStyle = INK; rrect(side < 0 ? -120 + 8 : 0 + 8, -170 + 8, 120, 340, side < 0 ? 0 : 0); g.fill();
    g.fillStyle = '#2E3036'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.rect(side < 0 ? -120 : 0, -170, 120, 340); g.fill(); g.stroke();
    if (open > 0) { const cols = ['#5B6F8F', '#F2EEDF', '#2B2C30', '#F2EEDF', '#8A8F98']; for (let k = 0; k < 5; k++) { g.fillStyle = cols[k]; g.fillRect(side < 0 ? -8 - k * 6 : 2 + k * 6, -160, 6, 320); } }
    g.restore();
  }
  g.fillStyle = '#9A9DA3'; g.fillRect(-70 - d, -196, 40, 26); g.fillRect(30 + d, -196, 40, 26);
  g.restore();
}
// a rolling counter as text (pass = it's moving)
export function counter(v, x, y, { size = 96, col = INK, align = 'center', fmt = n => Math.round(n).toLocaleString('en-US'), pre = '', post = '', a = 1, pass = false, id = null } = {}) {
  return txt(pre + fmt(v) + post, x, y, { size, w: 800, col, align, a, pass, id, track: -1 });
}
