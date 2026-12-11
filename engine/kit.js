// Shared moves for the full film: chapter cells (every scenario opens as an empty title-block cell), joined-hand chains,
// ghost figures, brackets, strike-throughs, hatched and flooded bars, a walking cycle.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, ei, eio, bell, pop, g, S, cam, ws, txt, slide, wipe, polyGrow, polyPart,
  quadPts, dot, dashed, GEO, joints, figure, elbowD, ctrl, rest, idle, mixPose } from './draw.js';

// ---------------- the chapter cell ----------------
// The title block sits at lower left of the frame (screen space); its empty third cell is pushed into until it fills the frame
// at PB. The next chapter starts with PB on screen and opens it.
export const PB = [140, 89, 1780, 991];
export const TB = { x0: 124, x1: 724, y0: 812, y1: 922, c1: 354, c2: 524 };
const P0 = [(TB.c2 + TB.x1) / 2, (TB.y0 + TB.y1) / 2], K = 1640 / (TB.x1 - TB.c2);
export function applyPush(t, t0, t1) {
  if (t < t0) return null;
  const u = eio(seg(t, t0, t1)), k = Math.pow(K, u), Pm = [lerp(P0[0], W / 2, u), lerp(P0[1], H / 2, u)];
  cam.x = cam.x - ((W / 2 - P0[0]) * k + Pm[0] - W / 2) / (cam.z * k);
  cam.y = cam.y - ((H / 2 - P0[1]) * k + Pm[1] - H / 2) / (cam.z * k);
  cam.z *= k; return { u, k, Pm };
}
export function titleBlock(t, t0, a, b, X = null) {
  if (t < t0) return;
  const k = X ? X.k : 1, m = p => X ? [X.Pm[0] + (p[0] - P0[0]) * k, X.Pm[1] + (p[1] - P0[1]) * k] : p;
  const p = eio(seg(t, t0, t0 + .6));
  const A = m([TB.x0, TB.y0]), B = m([TB.x1, TB.y1]), c1 = m([TB.c1, 0])[0], c2 = m([TB.c2, 0])[0];
  g.save(); g.strokeStyle = C.ink; g.lineCap = 'square'; g.lineWidth = clamp(1.8 * Math.sqrt(k), 1.8, 3.2);
  polyGrow([[A[0], A[1]], [B[0], A[1]], [B[0], B[1]], [A[0], B[1]], [A[0], A[1]]], p);
  g.lineWidth = clamp(1.2 * Math.sqrt(k), 1.2, 2);
  [c1, c2].forEach((x, i) => { const q = eio(seg(t, t0 + .2 + i * .1, t0 + .45 + i * .1)); if (q > 0) { g.beginPath(); g.moveTo(x, A[1]); g.lineTo(x, lerp(A[1], B[1], q)); g.stroke(); } });
  g.restore();
  const ym = (A[1] + B[1]) / 2, s = Math.min(k, 3);
  wipe(a, A[0] + 22 * k, ym + 8 * k, seg(t, t0 + .05, t0 + .45), { size: 22 * k, track: 3 * k, col: C.ink, pass: true, parent: [A[0], A[1], c1, B[1]] });
  wipe(b, c1 + 22 * k, ym + 8 * k, seg(t, t0 + .3, t0 + .7), { size: 22 * k, track: 3 * k, col: C.ink, pass: true, parent: [c1, A[1], c2, B[1]] });
}
// the frame-filling cell the next chapter opens: p = 0 (full) → 1 (gone; the bottom edge can stay as a ground line)
export function cellOpen(t, t0, d = .6, { keepBottom = false } = {}) {
  const p = eio(seg(t, t0, t0 + d)); if (p >= 1 && !keepBottom) return;
  const [x0, y0, x1, y1] = PB;
  g.save(); g.strokeStyle = C.ink; g.lineWidth = 3.2; g.lineCap = 'square';
  if (p < 1) { g.beginPath(); g.moveTo(x0, lerp(y0, y1, p)); g.lineTo(x0, y0 + (y1 - y0) * 0 + (p > 0 ? 0 : 0)); g.stroke(); }
  // top edge retracts to the corners, sides retract downwards
  const mx = (x0 + x1) / 2;
  g.beginPath(); g.moveTo(lerp(mx, x0, 1 - p), y0); g.lineTo(x0, y0); g.lineTo(x0, lerp(y0, y1, p)); g.moveTo(lerp(mx, x1, 1 - p), y0); g.lineTo(x1, y0); g.lineTo(x1, lerp(y0, y1, p));
  if (p < 1) g.stroke();
  g.beginPath(); g.moveTo(keepBottom ? lerp(x0, -10, p) : x0, y1); g.lineTo(keepBottom ? lerp(x1, W + 10, p) : x1, y1); g.stroke();
  g.restore();
}
export function kicker(s, t0, t1, x = 180, y = 160) { wipe(s, x, y, seg(S.T, t0, t0 + .4), { size: 22, track: 5, col: C.graph, out: seg(S.T, t1, t1 + .3) }); }

// ---------------- marks ----------------
export function rect(x, y, w, h, { fill = null, stroke = C.ink, lw = 2.4, dash = null, a = 1 } = {}) {
  if (a <= 0 || w === 0 || h === 0) return;
  g.save(); g.globalAlpha *= a; if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; if (dash) g.setLineDash(dash); g.strokeRect(x, y, w, h); }
  g.restore();
}
export function hatchRect(x, y, w, h, col = C.ink, step = 9, lw = 1.2) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = col; g.lineWidth = lw;
  for (let d = -h; d < w + h; d += step) { g.beginPath(); g.moveTo(x + d, y + h); g.lineTo(x + d + h, y); g.stroke(); }
  g.restore();
}
export function strike(x0, y, x1, p, col = C.ink, lw = 3) { if (p <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.lineTo(lerp(x0, x1, eo(p)), y - 3 * eo(p)); g.stroke(); g.restore(); }
export function bracket(x0, x1, y, p, { col = C.ink, h = 16, up = true } = {}) {
  if (p <= 0) return; const s = up ? 1 : -1, m = (x0 + x1) / 2, q = eo(p);
  g.save(); g.strokeStyle = col; g.lineWidth = 2; g.lineCap = 'round';
  g.beginPath(); g.moveTo(lerp(m, x0, q), y + s * h * .0); g.lineTo(lerp(m, x0, q), y + s * h); g.moveTo(lerp(m, x0, q), y); g.lineTo(lerp(m, x1, q), y); g.moveTo(lerp(m, x1, q), y); g.lineTo(lerp(m, x1, q), y + s * h); g.moveTo(m, y); g.lineTo(m, y - s * 10 * q); g.stroke(); g.restore();
}
export function ghost(x, gy, Sz, p, o = {}) { g.save(); g.setLineDash([Math.max(3, Sz * .025), Math.max(3, Sz * .025)]); figure(x, gy, Sz, p, { col: C.mute, ...o }); g.restore(); }
export function lineS(pts, { col = C.ink, lw = 3.2, p = 1, dash = null } = {}) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); polyGrow(pts, p); g.restore(); }
export function cheque(x, y, w, ang, grey = 0) {
  const h = w * .44; g.save(); g.translate(x, y); g.rotate(ang);
  g.fillStyle = C.paper; g.strokeStyle = grey > 0 ? C.mute : C.ink; g.lineWidth = 2; g.fillRect(-w / 2, -h / 2, w, h); g.strokeRect(-w / 2, -h / 2, w, h);
  g.lineWidth = 1.2; g.beginPath(); g.moveTo(-w * .4, -h * .05); g.lineTo(w * .1, -h * .05); g.moveTo(-w * .4, h * .22); g.lineTo(w * .4, h * .22); g.stroke();
  g.font = `500 ${w * .09}px ${MONO}`; g.fillStyle = grey > 0 ? C.mute : C.ink; g.fillText('PAY TO THE ORDER OF', -w * .4, -h * .18); g.fillText('$ ———', w * .16, -h * .03);
  g.restore();
}

// ---------------- people ----------------
// walking: base advances, feet cycle, arms counter-swing; returns pose and the x offset (in figure heights)
export function walk(seed, t, t0, speed = .9) {
  const p = idle(seed, t); if (t < t0) return { p, dx: 0 };
  const u = t - t0, ph = u * speed * 2.4 * Math.PI, ramp = ss(seg(t, t0, t0 + .3));
  p.lfx += .13 * Math.sin(ph) * ramp; p.rfx -= .13 * Math.sin(ph) * ramp;
  p.lfy += .05 * Math.max(0, Math.cos(ph)) * ramp; p.rfy += .05 * Math.max(0, -Math.cos(ph)) * ramp;
  p.la -= .35 * Math.sin(ph) * ramp; p.ra -= .35 * Math.sin(ph) * ramp; p.hy += .012 * Math.abs(Math.sin(ph)) * ramp; p.lean += .05 * ramp;
  return { p, dx: speed * .5 * (u - .15 * (1 - ramp)) };
}
// a row of people joined hand to hand: J = [{x, y, S, p}|null], CL = clasp start times; the accent runs along RUN = [t0, t1]
export function chain(J, t, CL, RUN = null, { sag = .17, sagX = () => 0, col = C.acc } = {}) {
  const links = [], js = J.map(f => f ? joints(f.x, f.y, f.S, f.p) : null);
  for (let i = 0; i < J.length - 1; i++) {
    const A = js[i], B = js[i + 1]; if (!A || !B || CL[i] == null) { links.push(null); continue; }
    const r = eio(seg(t, CL[i], CL[i] + .32)), S0 = J[i].S;
    const Cp = [(A.Sh[0] + B.Sh[0]) / 2, (A.Sh[1] + B.Sh[1]) / 2 + (sag + sagX(i)) * S0 + .03 * S0 * bell(t, CL[i] + .3, CL[i] + .6)];
    links.push({ A, B, r, Cp });
  }
  J.forEach((f, i) => { if (!f) return; const L0 = links[i - 1], R0 = links[i]; figure(f.x, f.y, f.S, f.p, { noL: !!(L0 && L0.r > 0), noR: !!(R0 && R0.r > 0) }); });
  const paths = [];
  g.save(); g.strokeStyle = C.ink; g.lineCap = 'round';
  for (const k of links) {
    if (!k || k.r <= 0) { paths.push(null); continue; }
    const lw = Math.max(1.3, 8 * Math.pow(k.A.S / 380, .72)); g.lineWidth = lw;
    if (k.r < 1) {
      for (const [Jt, arm] of [[k.A, k.A.aR], [k.B, k.B.aL]]) {
        const hnd = [lerp(arm[1][0], k.Cp[0], k.r), lerp(arm[1][1], k.Cp[1], k.r)], el = elbowD(Jt.Sh, hnd, GEO.upper * Jt.S, GEO.fore * Jt.S, [0, 1]), Q = ctrl(Jt.Sh, el, hnd, .8);
        g.beginPath(); g.moveTo(Jt.Sh[0], Jt.Sh[1]); g.quadraticCurveTo(Q[0], Q[1], hnd[0], hnd[1]); g.stroke();
      }
      paths.push(null);
    } else {
      const Q = [2 * k.Cp[0] - (k.A.Sh[0] + k.B.Sh[0]) / 2, 2 * k.Cp[1] - (k.A.Sh[1] + k.B.Sh[1]) / 2];
      const pts = quadPts(k.A.Sh, Q, k.B.Sh, 24); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); paths.push({ pts, lw });
    }
  }
  if (RUN) {
    const u = eio(seg(t, RUN[0], RUN[1])) * links.length;
    g.strokeStyle = col;
    paths.forEach((pp, i) => { if (!pp) return; const f = clamp(u - i); if (f <= 0) return; g.lineWidth = pp.lw + 1.5; const q = polyPart(pp.pts, 0, f); g.beginPath(); q.forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); });
  }
  g.restore();
  return { js, paths };
}
// a dot travelling along joined arms (a pulse): returns nothing, draws an accent bead
export function bead(paths, u, r = 7) { const n = paths.filter(Boolean).length; if (!n || u <= 0 || u >= 1) return; const k = Math.min(n - 1, Math.floor(u * n)), pp = paths.filter(Boolean)[k]; const q = polyPart(pp.pts, 0, u * n - k); const e = q[q.length - 1]; if (e) dot(e[0], e[1], r, C.acc); }
// a small closed knife switch, ink
export function knife(x, y, s, open = 0, label = null) {
  g.save(); g.strokeStyle = C.ink; g.fillStyle = C.paper; g.lineWidth = Math.max(1.5, 3 * s); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.rect(x - 70 * s, y - 26 * s, 140 * s, 26 * s); g.fill(); g.stroke();
  for (const dx of [-44, 44]) { g.beginPath(); g.rect(x + (dx - 8) * s, y - 62 * s, 16 * s, 36 * s); g.fill(); g.stroke(); }
  const a = -1.1 * open; g.lineWidth = Math.max(2, 5 * s); g.beginPath(); g.moveTo(x - 44 * s, y - 56 * s); g.lineTo(x - 44 * s + Math.cos(a) * 96 * s, y - 56 * s + Math.sin(a) * 96 * s); g.stroke();
  g.beginPath(); g.arc(x - 44 * s, y - 56 * s, 7 * s, 0, Math.PI * 2); g.fill(); g.stroke(); g.restore();
}
