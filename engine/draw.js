// CuriOddity Paper Lab · shared 2D layer: paper, ruled grid, world camera, type, labels, and the stick-figure rig.
// Rig geometry, springs and the even-hose drawing follow the Stick-figure Explainer engine (Lemo-Opuscar library).
export const W = 1920, H = 1080;
export const C = { paper: '#F4F1EA', ink: '#1C1C1F', graph: '#5A5955', mute: '#9C978C', tint: '#E2DDD2', acc: '#EB4A2A' };
export const JOST = 'Jost', MONO = 'Mono', HAND = 'Caveat';

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const eo = t => { t = clamp(t); return 1 - Math.pow(1 - t, 3); };
export const eo4 = t => { t = clamp(t); return 1 - Math.pow(1 - t, 4); };
export const ei = t => { t = clamp(t); return t * t * t; };
export const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const expo = t => { t = clamp(t); return t === 0 ? 0 : t === 1 ? 1 : t < .5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2; };
export const bell = (t, a, b) => { const u = seg(t, a, b); return Math.sin(Math.PI * u) ** 2; };
export function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const hash = (i, s = 0) => { let x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
// spring pop 0 → 1 with ~18 % overshoot
export const pop = u => u <= 0 ? 0 : u >= 1.6 ? 1 : Math.max(0, 1 - Math.exp(-6.5 * u) * (Math.cos(10.5 * u) + .62 * Math.sin(10.5 * u)));
function hex(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
export function mix(a, b, t) { const A = hex(a), B = hex(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(t)))).join(',') + ')'; }

export let g = null;
export function setCtx(c) { g = c; }
export const S = { T: 0, TX: null, NOTEXT: false };   // current time; text capture (readcheck, layoutcheck); NOTEXT: measure and report text, draw none (layoutcheck's art-only pass)

// ---------------- camera: world px at zoom 1, y down; one world → screen function ----------------
export const cam = { x: 0, y: 0, z: 1 };
export function camAnchor(ax, ay, sx, sy, z) { cam.z = z; cam.x = ax - (sx - W / 2) / z; cam.y = ay - (sy - H / 2) / z; }
export const ws = (x, y) => [(x - cam.x) * cam.z + W / 2, (y - cam.y) * cam.z + H / 2];
export const sw = (X, Y) => [(X - W / 2) / cam.z + cam.x, (Y - H / 2) / cam.z + cam.y];
// keyframed anchor track: [t, ax, ay, sx, sy, z]; each segment eased (eio by default, or k[6] = easing fn), zoom in log space
export function track(keys) {
  return t => {
    if (t <= keys[0][0]) return keys[0].slice(1, 6);
    for (let i = 0; i < keys.length - 1; i++) {
      const A = keys[i], B = keys[i + 1];
      if (t < B[0]) {
        const u = (B[6] || eio)(seg(t, A[0], B[0]));
        return [lerp(A[1], B[1], u), lerp(A[2], B[2], u), lerp(A[3], B[3], u), lerp(A[4], B[4], u), Math.exp(lerp(Math.log(A[5]), Math.log(B[5]), u))];
      }
    }
    return keys[keys.length - 1].slice(1, 6);
  };
}

// ---------------- paper and the ruled measuring grid ----------------
let paperC = null;
export function paper() {
  if (!paperC) {
    paperC = document.createElement('canvas'); paperC.width = W; paperC.height = H;
    const x = paperC.getContext('2d'); x.fillStyle = C.paper; x.fillRect(0, 0, W, H);
    const id = x.getImageData(0, 0, W, H), d = id.data, r = mulberry(11);
    for (let i = 0; i < d.length; i += 4) { const n = (r() + r() - 1) * 3.0; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    x.putImageData(id, 0, 0);
  }
  g.drawImage(paperC, 0, 0);
}
// p: 0 → 1 rules the grid in (each vertical line grows top → bottom, staggered left → right); q: 0 → 1 rules it out the same way
export function grid(p, q = 0) {
  if (p <= 0 || q >= 1) return;
  g.save(); g.strokeStyle = C.ink; g.lineWidth = 1;
  for (let x = 40, i = 0; x < W; x += 40, i++) {
    const st = i / 48 * .45, a = ss(seg(p, st, st + .55)), b = ss(seg(q, st, st + .55));
    if (a <= b) continue;
    g.globalAlpha = x % 200 === 0 ? .065 : .04;
    g.beginPath(); g.moveTo(x + .5, H * b); g.lineTo(x + .5, H * a); g.stroke();
  }
  for (let y = 40, i = 0; y < H; y += 40, i++) {
    const st = .2 + i / 27 * .25, a = ss(seg(p, st, st + .55)), b = ss(seg(q, st, st + .55));
    if (a <= b) continue;
    g.globalAlpha = y % 200 === 0 ? .065 : .04;
    g.beginPath(); g.moveTo(W * b, y + .5); g.lineTo(W * a, y + .5); g.stroke();
  }
  g.restore();
}

// ---------------- type ----------------
// every drawn text reports its box; `parent` = the box it must stay inside (a cell, a plate, a lane), checked by tools/layoutcheck.mjs
// boxes are mapped through the current canvas transform, so scenes may be drawn translated/scaled (transitions, push-ins)
function mapBox(b) { const m = g.getTransform(); if (m.isIdentity) return b; const P = [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]); return [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))]; }
export function capture(id, text, x0, y0, x1, y1, pass, parent = null) { if (!S.TX) return; [x0, y0, x1, y1] = mapBox([x0, y0, x1, y1]); if (parent) parent = mapBox(parent); S.TX.push({ id, text, x0: Math.round(x0), y0: Math.round(y0), x1: Math.round(x1), y1: Math.round(y1), ...(pass ? { pass: true } : {}), ...(parent ? { parent: parent.map(Math.round) } : {}) }); }
export function txt(s, x, y, { size = 28, w = 500, font = JOST, col = C.ink, align = 'left', track = 0, a = 1, pass = false, id = null, parent = null } = {}) {
  if (a <= 0.004) return 0;
  g.save(); g.globalAlpha *= clamp(a); g.font = `${w} ${size}px ${font}`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'alphabetic';
  g.letterSpacing = track + 'px'; if (!S.NOTEXT) g.fillText(s, x, y);
  const m = g.measureText(s).width, x0 = align === 'left' ? x : align === 'right' ? x - m : x - m / 2;
  g.restore();
  capture(id || s, s, x0, y - size * .8, x0 + m, y + size * .22, pass, parent);
  return m;
}
// slides up into place over ~0.4 s, leaves by fading (statements, big numbers)
export function slide(s, x, y, o, tin, tout = 1e9, dy = 18) {
  const T = S.T, a = eo(seg(T, tin, tin + .4)) * (1 - seg(T, tout, tout + .3));
  if (a <= 0) return;
  txt(s, x, y + dy * (1 - eo4(seg(T, tin, tin + .5))), { ...o, a });
}
export function measure(s, font) { g.save(); g.font = font; const w = g.measureText(s).width; g.restore(); return w; }
// writes on left → right like a plotter, wipes off left → right (labels, units)
export function wipe(s, x, y, p, { size = 20, w = 500, font = MONO, col = C.ink, track = 1.2, out = 0, pass = false, align = 'left', id = null, parent = null } = {}) {
  if (p <= 0 || out >= 1) return 0;
  const fnt = `${w} ${size}px ${font}`;
  g.save(); g.font = fnt; g.fillStyle = col; g.textBaseline = 'alphabetic'; g.letterSpacing = track + 'px';
  const tw = g.measureText(s).width, X = align === 'right' ? x - tw : align === 'center' ? x - tw / 2 : x;
  const x0 = X - 4 + (tw + 8) * eio(out), x1 = X - 4 + (tw + 8) * eo(p);
  g.beginPath(); g.rect(x0, y - size * 1.5, Math.max(0, x1 - x0), size * 2.2); g.clip(); if (!S.NOTEXT) g.fillText(s, X, y); g.restore();
  if (out <= 0) capture(id || s, s, X, y - size * .8, X + tw, y + size * .22, pass, parent);
  return tw;
}
// handwriting (Caveat), written on as a clip sweeping right
export function hand(s, x, y, p, { size = 40, col = C.graph, w = 600, a = 1 } = {}) {
  if (p <= 0 || a <= 0) return;
  g.save(); g.globalAlpha *= a; g.font = `${w} ${size}px ${HAND}`; g.fillStyle = col; g.textBaseline = 'alphabetic';
  const tw = g.measureText(s).width;
  g.beginPath(); g.rect(x - 6, y - size * 1.3, (tw + 12) * clamp(p), size * 2); g.clip(); if (!S.NOTEXT) g.fillText(s, x, y); g.restore();
  capture(s, s, x, y - size * .75, x + tw, y + size * .25, false);
}

// ---------------- line helpers ----------------
export function polyGrow(pts, p) {
  if (p <= 0) return null;
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
  let rem = tot * clamp(p); g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); let end = pts[0];
  for (let i = 1; i < pts.length && rem > 0; i++) { const u = Math.min(1, rem / L[i - 1]); end = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; g.lineTo(end[0], end[1]); rem -= L[i - 1]; }
  g.stroke(); return end;
}
// sub-path between fractions a..b of a polyline's length
export function polyPart(pts, a, b) {
  if (b <= a) return [];
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = L[L.length - 1], A = a * tot, B = b * tot, out = [];
  const at = d => { for (let i = 1; i < pts.length; i++) if (L[i] >= d) { const u = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; } return pts[pts.length - 1]; };
  out.push(at(A)); for (let i = 1; i < pts.length - 1; i++) if (L[i] > A && L[i] < B) out.push(pts[i]); out.push(at(B)); return out;
}
export function quadPts(A, Q, E, n = 24) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; o.push([s * s * A[0] + 2 * s * t * Q[0] + t * t * E[0], s * s * A[1] + 2 * s * t * Q[1] + t * t * E[1]]); } return o; }
export function cubicPts(A, B, Cc, D, n = 48) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; o.push([s * s * s * A[0] + 3 * s * s * t * B[0] + 3 * s * t * t * Cc[0] + t * t * t * D[0], s * s * s * A[1] + 3 * s * s * t * B[1] + 3 * s * t * t * Cc[1] + t * t * t * D[1]]); } return o; }
export function dot(x, y, r, col = C.ink) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, Math.PI * 2); g.fillStyle = col; g.fill(); }
// label on a part: anchor dot → leader → name (+ spec); traced in, wiped out (cutaway label anatomy)
export function tag(anchor, [t0, t1], { dx, dy, name, spec = null, accent = false, size = 21 }) {
  const T = S.T, u = T - t0; if (u <= 0 || T >= t1 + .45) return;
  const out = seg(T, t1, t1 + .4), col = accent ? C.acc : C.ink;
  const nameFont = `500 ${size}px ${MONO}`, nw = measure(name, nameFont) + name.length * 1.4;
  const left = dx < 0, lx = anchor[0] + dx, ly = anchor[1] + dy, tx = left ? lx - nw - 12 : lx + 12;
  g.save(); g.strokeStyle = col; g.lineWidth = 1.5; g.lineCap = 'round';
  polyGrow([anchor, [lx, ly - 7]], seg(u, 0, .35) * (1 - out));
  if (seg(u, .05, .2) > 0 && out < 1) dot(anchor[0], anchor[1], 3.8 * Math.min(1.25, pop(seg(u, .02, .3) * 1.6)), col);
  g.restore();
  wipe(name, tx, ly, seg(u, .18, .5), { size, col, out, track: 1.4 });
  if (spec) wipe(spec, tx, ly + size + 6, seg(u, .3, .7), { size: 16, w: 400, col: C.graph, out, track: .5 });
}
// dimension line between two screen points, offset along the normal: grows from the middle, then arrowheads, then the number
export function dimLine(a, b, off, label, p = 1, { col = C.ink, size = 18 } = {}) {
  if (p <= 0) return;
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * off, ny = dx / L * off;
  const A = [a[0] + nx, a[1] + ny], B = [b[0] + nx, b[1] + ny], q1 = seg(p, 0, .3), q2 = seg(p, .15, .8), q3 = seg(p, .6, 1);
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 1;
  g.beginPath(); g.moveTo(a[0] + nx * .15, a[1] + ny * .15); g.lineTo(lerp(a[0] + nx * .15, A[0] + nx * .12, q1), lerp(a[1] + ny * .15, A[1] + ny * .12, q1));
  g.moveTo(b[0] + nx * .15, b[1] + ny * .15); g.lineTo(lerp(b[0] + nx * .15, B[0] + nx * .12, q1), lerp(b[1] + ny * .15, B[1] + ny * .12, q1)); g.stroke();
  const M0 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  g.lineWidth = 1.3; g.beginPath(); g.moveTo(lerp(M0[0], A[0], ss(q2)), lerp(M0[1], A[1], ss(q2))); g.lineTo(lerp(M0[0], B[0], ss(q2)), lerp(M0[1], B[1], ss(q2))); g.stroke();
  const ux = dx / L, uy = dy / L;
  if (q2 >= 1) for (const [P0, s] of [[A, 1], [B, -1]]) { g.beginPath(); g.moveTo(P0[0], P0[1]); g.lineTo(P0[0] + s * ux * 11 + uy * 3.5, P0[1] + s * uy * 11 - ux * 3.5); g.lineTo(P0[0] + s * ux * 11 - uy * 3.5, P0[1] + s * uy * 11 + ux * 3.5); g.closePath(); g.fill(); }
  g.restore();
  if (q3 > 0 && label) {
    let ang = Math.atan2(dy, dx); if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI;
    const vertical = Math.abs(Math.abs(ang) - Math.PI / 2) < .3;
    if (vertical) wipe(label, M0[0] + 14, M0[1] + size * .35, q3, { size, col, track: .8 });
    else wipe(label, M0[0], M0[1] - 10, q3, { size, col, align: 'center', track: .8 });
  }
}
export function dashed(x0, y0, x1, y1, { col = C.ink, lw = 2.5, dash = [14, 10], off = 0 } = {}) {
  g.save(); g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash); g.lineDashOffset = off; g.lineCap = 'butt';
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
}

// ================= stick-figure rig (figure height = 1) =================
export const GEO = { thigh: .215, shin: .215, hipH: .42, spine: .285, sh: .065, upper: .18, fore: .155, headR: .112, stance: .09 };
export function rest() { return { hx: 0, hy: 0, lean: 0, bend: 0, head: 0, la: -.56, lb: .24, ra: .56, rb: -.24, lfx: 0, lfy: 0, rfx: 0, rfy: 0, hdx: 0, hdy: 0 }; }
export const KEYS = Object.keys(rest());
const dirv = a => [Math.sin(a), Math.cos(a)];
function ik(Hh, F, L1, L2, side) {
  let dx = F[0] - Hh[0], dy = F[1] - Hh[1], d = Math.hypot(dx, dy); const m = (L1 + L2) * .9995;
  if (d > m) { F = [Hh[0] + dx / d * m, Hh[1] + dy / d * m]; dx = F[0] - Hh[0]; dy = F[1] - Hh[1]; d = m; }
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const px = Hh[0] + a * dx / d, py = Hh[1] + a * dy / d; let nx = -dy / d, ny = dx / d;
  if (nx * side < 0) { nx = -nx; ny = -ny; }
  return [[px + nx * h, py + ny * h], F];
}
export function joints(x, gy, Sz, p) {
  const Hp = [x + p.hx * Sz, gy - (GEO.hipH - p.hy) * Sz];
  const sd = dirv(Math.PI - p.lean);
  const N = [Hp[0] + sd[0] * GEO.spine * Sz, Hp[1] + sd[1] * GEO.spine * Sz];
  const mid = [(Hp[0] + N[0]) / 2, (Hp[1] + N[1]) / 2], perp = [-sd[1], sd[0]];
  const Cc = [mid[0] + perp[0] * p.bend * Sz, mid[1] + perp[1] * p.bend * Sz];
  const u = 1 - GEO.sh / GEO.spine;
  const Sh = [(1 - u) * (1 - u) * Hp[0] + 2 * (1 - u) * u * Cc[0] + u * u * N[0], (1 - u) * (1 - u) * Hp[1] + 2 * (1 - u) * u * Cc[1] + u * u * N[1]];
  const lag = clamp(p.hdx / GEO.headR * .9, -.35, .35);
  const hd = dirv(Math.PI - (p.lean + p.head + lag)), hr = GEO.headR * Sz;
  const Hd = [N[0] + hd[0] * hr, N[1] + hd[1] * hr];
  const arm = (a, b) => { const e = dirv(a), E = [Sh[0] + e[0] * GEO.upper * Sz, Sh[1] + e[1] * GEO.upper * Sz]; const w = dirv(a + b); return [E, [E[0] + w[0] * GEO.fore * Sz, E[1] + w[1] * GEO.fore * Sz]]; };
  const footL = [x + (-GEO.stance + p.lfx) * Sz, gy - p.lfy * Sz], footR = [x + (GEO.stance + p.rfx) * Sz, gy - p.rfy * Sz];
  return { Hp, N, Cc, Sh, Hd, S: Sz, aL: arm(p.la, p.lb), aR: arm(p.ra, p.rb), lL: ik(Hp, footL, GEO.thigh * Sz, GEO.shin * Sz, -1), lR: ik(Hp, footR, GEO.thigh * Sz, GEO.shin * Sz, 1) };
}
export function ctrl(A, B, E, k) { const m = [(A[0] + E[0]) / 2, (A[1] + E[1]) / 2]; return [B[0] + (B[0] - m[0]) * k, B[1] + (B[1] - m[1]) * k]; }
export const lwFor = Sz => Math.max(1.3, 8 * Math.pow(Sz / 380, .72));
// one figure (screen coordinates): even hose, one weight, head a paper disc with an ink ring; sc = pop scale
export function figure(x, gy, Sz, p, { col = C.ink, fill = C.paper, lw = null, noL = false, noR = false, a = 1 } = {}) {
  if (a <= 0) return null;
  if (Sz < 9) { g.save(); g.globalAlpha *= a; dot(x, gy - Sz * .9, Math.max(1.4, GEO.headR * Sz * 1.15), col); g.lineWidth = Math.max(1, Sz * .08); g.strokeStyle = col; g.beginPath(); g.moveTo(x, gy - Sz * .8); g.lineTo(x, gy); g.stroke(); g.restore(); return joints(x, gy, Sz, p); }
  const j = joints(x, gy, Sz, p), w = lw ?? lwFor(Sz);
  g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w; g.beginPath();
  for (const [K, F] of [j.lL, j.lR]) { const Q = ctrl(j.Hp, K, F, .8); g.moveTo(j.Hp[0], j.Hp[1]); g.quadraticCurveTo(Q[0], Q[1], F[0], F[1]); }
  g.moveTo(j.Hp[0], j.Hp[1]); g.quadraticCurveTo(j.Cc[0], j.Cc[1], j.N[0], j.N[1]);
  [j.aL, j.aR].forEach(([El, Hn], i) => { if (i === 0 && noL || i === 1 && noR) return; const Q = ctrl(j.Sh, El, Hn, .8); g.moveTo(j.Sh[0], j.Sh[1]); g.quadraticCurveTo(Q[0], Q[1], Hn[0], Hn[1]); });
  g.stroke();
  g.beginPath(); g.arc(j.Hd[0], j.Hd[1], GEO.headR * Sz, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); g.lineWidth = w * .94; g.stroke();
  g.restore(); return j;
}
// damped spring per pose parameter: upper arm fast, forearm slower, head loosest (follow-through and overlap)
const SPR = { hx: [20, .8], hy: [24, .62], lean: [13, .6], bend: [12, .55], head: [9, .42], la: [13, .58], ra: [13, .58], lb: [9.5, .46], rb: [9.5, .46], lfx: [30, .85], lfy: [30, .85], rfx: [30, .85], rfy: [30, .85] };
const HEADSPR = [16, .38];
export function simulate(n, target, t0, t1) {
  const dt = 1 / 1200, every = 5, out = [];
  const st = []; for (let i = 0; i < n; i++) { const p = target(i, t0), v = {}; for (const k in p) v[k] = 0; st.push({ p: { ...p }, v, hp: null, hv: [0, 0] }); }
  const rigidHead = p => { const hy = GEO.hipH - p.hy, s = GEO.spine, r = GEO.headR; return [p.hx + Math.sin(p.lean) * s + Math.sin(p.lean + p.head) * r, hy + Math.cos(p.lean) * s + Math.cos(p.lean + p.head) * r]; };
  let step = 0;
  for (let t = t0; t <= t1 + 1e-9; t += dt, step++) {
    if (step % every === 0) out.push(st.map(s => ({ ...s.p })));
    for (let i = 0; i < n; i++) {
      const s = st[i], tg = target(i, t);
      for (const k in SPR) { const [w, z] = SPR[k]; const a = w * w * (tg[k] - s.p[k]) - 2 * z * w * s.v[k]; s.v[k] += a * dt; s.p[k] += s.v[k] * dt; }
      const R = rigidHead(s.p); if (!s.hp) s.hp = [...R];
      const [w, z] = HEADSPR;
      for (let q = 0; q < 2; q++) { const a = w * w * (R[q] - s.hp[q]) - 2 * z * w * s.hv[q]; s.hv[q] += a * dt; s.hp[q] += s.hv[q] * dt; }
      s.p.hdx = clamp(s.hp[0] - R[0], -.03, .03); s.p.hdy = clamp(s.hp[1] - R[1], -.03, .03);
    }
  }
  return { at(t) { const f = (t - t0) * 240, i = clamp(Math.floor(f), 0, out.length - 2), u = clamp(f - i); const A = out[i], B = out[i + 1]; return A.map((p, k) => { const q = {}; for (const key of KEYS) q[key] = lerp(p[key], B[k][key], u); return q; }); } };
}
export function idle(seed, t) {
  const p = rest(), ph = seed * 1.93 + .4;
  p.hx += .004 * Math.sin(t * 1.25 + ph); p.lean += .012 * Math.sin(t * 1.05 + ph * 1.3);
  p.hy += .004 * (.5 + .5 * Math.sin(t * 2.1 + ph)); p.la -= .03 * Math.sin(t * 1.5 + ph); p.ra += .03 * Math.sin(t * 1.5 + ph + .7);
  p.head += .05 * Math.sin(t * .7 + ph * 2.1);
  return p;
}
export function mixPose(p, q, k) { if (k <= 0) return p; const o = {}; for (const key of KEYS) o[key] = lerp(p[key], q[key] ?? p[key], clamp(k)); return o; }
// elbow of a two-bone arm whose hand is at Hn, bent towards `down`
export function elbowD(Sh, Hn, L1, L2, down) {
  let dx = Hn[0] - Sh[0], dy = Hn[1] - Sh[1], d = Math.hypot(dx, dy) || 1e-6;
  if (d >= L1 + L2) return [Sh[0] + dx * L1 / (L1 + L2), Sh[1] + dy * L1 / (L1 + L2)];
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  let nx = -dy / d, ny = dx / d; if (nx * down[0] + ny * down[1] < 0) { nx = -nx; ny = -ny; }
  return [Sh[0] + a * dx / d + nx * h, Sh[1] + a * dy / d + ny * h];
}
export function envelope(x, y, w, open = 0, col = C.ink) {
  const h = w * .66;
  g.save(); g.translate(x, y); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = Math.max(.8, w * .08);
  g.fillStyle = C.paper; g.strokeStyle = col;
  g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.fill(); g.stroke();
  const fy = lerp(h * .1, -h * .95, open);          // the flap flips from pointing down (closed) to up (open)
  g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(0, fy); g.lineTo(w / 2, -h / 2); if (open > .5) { g.fill(); } g.stroke();
  g.restore();
}
