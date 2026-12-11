// «Bitcoin crash» film kit: real logos, cards, a live price chart, rolling counters, X-post cards, coins, padlocks, particles, position blocks.
// Everything is a pure function of time (seek-safe). Text goes through draw.js txt/wipe so the layout check sees it.
import { W, H, C, JOST, MONO, clamp, lerp, seg, ss, eo, eo4, eio, bell, pop, hash, mulberry, g, S, txt, wipe, measure, capture, dot, polyGrow } from './draw.js';

export const BTC = '#F7931A', UP = '#1E9E5A', DOWN = C.acc, X_INK = '#0F1419';

// ---------------- logos ----------------
const LOGO = {};
export const LOGOS = [];
export async function preload() {
  await Promise.all(LOGOS.map(n => new Promise(r => { const i = new Image(); i.onload = () => { LOGO[n] = i; r(); }; i.onerror = () => r(); i.src = 'logos/' + n + '.svg'; })));
}
// draw a logo centred at (x, y) with height h (or width w if given); returns its drawn size
export function logo(n, x, y, h, { w = null, a = 1, sc = 1, rot = 0 } = {}) {
  const im = LOGO[n]; if (!im || a <= 0 || sc <= 0) return [0, 0];
  const k = w ? w / im.width : h / im.height, dw = im.width * k, dh = im.height * k;
  g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.drawImage(im, -dw / 2, -dh / 2, dw, dh); g.restore();
  return [dw * sc, dh * sc];
}
export const aspect = n => LOGO[n] ? LOGO[n].width / LOGO[n].height : 1;

// ---------------- springs and entrances ----------------
// 0 → 1 with overshoot; once past its peak it never sinks below .985 again (the tail of the wobble is invisible, and labels gated on
// "sc > .98" would otherwise blink off for a frame on the undershoot)
export const spring = (t, t0, d = .55) => { const u = seg(t, t0, t0 + d) * 1.6, v = pop(u); return u > .3 ? Math.max(v, .985) : v; };
export const inOut = (t, a, b, fi = .35, fo = .35) => eo(seg(t, a, a + fi)) * (1 - eio(seg(t, b - fo, b)));
export function shake(t, t0, amp = 10, d = .45) { const u = seg(t, t0, t0 + d); if (u <= 0 || u >= 1) return [0, 0]; const e = (1 - u) ** 2 * amp; return [e * Math.sin(t * 91), e * Math.cos(t * 77)]; }

// ---------------- cards ----------------
export function rrect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
// a paper card with an ink outline and a hard offset ink shadow; drawn about its centre so it can spring-scale
export function card(cx, cy, w, h, { sc = 1, a = 1, r = 14, fill = '#FBF9F4', stroke = C.ink, lw = 3, sh = 8, rot = 0, shCol = C.ink } = {}) {
  if (sc <= 0 || a <= 0) return;
  g.save(); g.globalAlpha *= clamp(a); g.translate(cx, cy); g.rotate(rot); g.scale(sc, sc);
  if (sh) { g.fillStyle = shCol; rrect(-w / 2 + sh, -h / 2 + sh, w, h, r); g.fill(); }
  g.fillStyle = fill; rrect(-w / 2, -h / 2, w, h, r); g.fill(); if (lw) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
  g.restore();
}
// a pill (rounded label) sized from its text; returns its box
// pass: a rolling counter / passing label the viewer is not meant to read in full (readcheck lists it, does not time it)
export function pill(s, cx, cy, { size = 30, fill = C.ink, col = C.paper, w = 600, font = JOST, padX = .55, a = 1, sc = 1, id = null, track = 0, pass = false } = {}) {
  if (a <= 0 || sc <= 0) return null;
  const tw = measure(s, `${w} ${size}px ${font}`) + track * s.length, bw = tw + size * padX * 2, bh = size * 1.45;
  g.save(); g.globalAlpha *= clamp(a); g.translate(cx, cy); g.scale(sc, sc); g.fillStyle = fill; rrect(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fill(); g.restore();
  if (sc > .98) txt(s, cx, cy + size * .36, { size, w, font, col, align: 'center', a, id, track, pass, parent: [cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2] });
  else if (!S.NOTEXT) { g.save(); g.globalAlpha *= clamp(a); g.translate(cx, cy); g.scale(sc, sc); g.font = `${w} ${size}px ${font}`; g.letterSpacing = track + 'px'; g.fillStyle = col; g.textAlign = 'center'; g.fillText(s, 0, size * .36); g.restore(); }
  return [cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2];
}

// ---------------- numbers ----------------
export function fmtMoney(v, unit = '', dec = 0) { const s = Math.abs(v).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (v < 0 ? '−' : '') + '$' + s + unit; }
// a number that rolls from a to b over [t0, t1] with an ease-out and a last-digit flicker
export function roll(t, t0, t1, a, b) { return lerp(a, b, eo4(seg(t, t0, t1))); }

// ---------------- price chart ----------------
// candles from a keyed path: keys [[i, price]], n candles; deterministic noise; returns [{o,h,l,c}]
export function candles(keys, n, seed = 3, vol = .006) {
  const r = mulberry(seed), out = []; let prev = keys[0][1];
  for (let i = 0; i < n; i++) {
    let k = 0; while (k < keys.length - 2 && keys[k + 1][0] <= i) k++;
    const A = keys[k], B = keys[k + 1], u = clamp((i - A[0]) / Math.max(1, B[0] - A[0])), base = lerp(A[1], B[1], ss(u));
    const c = base * (1 + (r() - .5) * vol * 2), o = prev, h = Math.max(o, c) * (1 + r() * vol), l = Math.min(o, c) * (1 - r() * vol);
    out.push({ o, h, l, c }); prev = c;
  }
  return out;
}
// draw candles into box [x0,y0,x1,y1] with price range [lo,hi]; reveal p (0..1 of candles); returns the head point
export function drawCandles(cs, box, lo, hi, p, { wick = 2, body = .62, upCol = UP, dnCol = DOWN, a = 1 } = {}) {
  const [x0, y0, x1, y1] = box, n = cs.length, dx = (x1 - x0) / n, Y = v => lerp(y1, y0, (v - lo) / (hi - lo));
  const shown = p * n; let head = null;
  g.save(); g.globalAlpha *= a;
  for (let i = 0; i < n && i < shown; i++) {
    const c = cs[i], f = clamp(shown - i), x = x0 + (i + .5) * dx, col = c.c >= c.o ? upCol : dnCol;
    const cc = lerp(c.o, c.c, eo(f)), hh = Math.max(c.o, cc), ll = Math.min(c.o, cc);
    g.strokeStyle = col; g.lineWidth = wick; g.beginPath(); g.moveTo(x, Y(lerp(c.o, c.h, eo(f)))); g.lineTo(x, Y(lerp(c.o, c.l, eo(f)))); g.stroke();
    g.fillStyle = col; g.fillRect(x - dx * body / 2, Y(hh), dx * body, Math.max(2, Y(ll) - Y(hh)));
    head = [x, Y(cc), cc];
  }
  g.restore(); return head;
}
// a horizontal level line with a label; `brk` 0..1 shatters it (the line snaps at bx and its halves fall away)
export function level(y, x0, x1, label, { p = 1, brk = 0, bx = null, col = C.ink, lab = 'left', size = 20, id = null } = {}) {
  if (p <= 0) return;
  g.save(); g.strokeStyle = col; g.lineWidth = 3; g.setLineDash([16, 10]);
  if (brk <= 0) { g.beginPath(); g.moveTo(x0, y); g.lineTo(lerp(x0, x1, eo(p)), y); g.stroke(); }
  else {
    const m = bx ?? (x0 + x1) / 2, u = eo(brk), fall = 90 * u * u;
    g.globalAlpha *= 1 - seg(brk, .55, 1);
    g.save(); g.translate(m, y); g.rotate(-.18 * u); g.beginPath(); g.moveTo(x0 - m, fall * .4); g.lineTo(-14 * u, fall * .1); g.stroke(); g.restore();
    g.save(); g.translate(m, y); g.rotate(.22 * u); g.beginPath(); g.moveTo(14 * u, fall * .1); g.lineTo(x1 - m, fall * .5); g.stroke(); g.restore();
  }
  g.restore();
  if (label && brk < 1) wipe(label, lab === 'left' ? x0 : x1, y - 14, seg(p, .3, 1), { size, col, align: lab === 'left' ? 'left' : 'right', out: seg(brk, .55, 1), id });
}

// ---------------- particles: something vaporising (dots fly up and fade) ----------------
export function vapor(x, y, w, h, t, t0, { n = 60, col = DOWN, seed = 1, d = 1.4, spread = 1 } = {}) {
  const u = seg(t, t0, t0 + d); if (u <= 0 || u >= 1) return;
  g.save();
  for (let i = 0; i < n; i++) {
    const sx = x + hash(i, seed) * w, sy = y + hash(i, seed + 1) * h, k = eo(clamp(u * 1.15 - hash(i, seed + 2) * .15));
    const px = sx + (hash(i, seed + 3) - .5) * 160 * spread * k, py = sy - (60 + 220 * hash(i, seed + 4)) * spread * k;
    g.globalAlpha = (1 - k) * .95; dot(px, py, (2 + 5 * hash(i, seed + 5)) * (1 - k * .6), col);
  }
  g.restore();
}

// ---------------- a position block (LONG / SHORT): drawn about its centre ----------------
// fly: the block is in motion (falling, flying off, flipping): its labels are drawn but not reported, nobody reads text in flight
export function position(cx, cy, kind, { sc = 1, a = 1, w = 150, h = 58, lev = '20×', crack = 0, fly = false } = {}) {
  if (sc <= 0 || a <= 0) return;
  const tx = S.TX; if (fly) S.TX = null;
  const col = kind === 'LONG' ? UP : DOWN;
  card(cx, cy, w, h, { sc, a, r: 10, fill: col, stroke: C.ink, lw: 3, sh: 5 });
  if (sc > .98) {
    const fs = Math.round(h * .41);
    txt(kind, cx - w / 2 + 16, cy + fs * .36, { size: fs, w: 700, col: '#fff', a, track: 1.5, id: null, pass: true, parent: [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2] });
    txt(lev, cx + w / 2 - 14, cy + fs * .36, { size: Math.round(fs * .9), w: 500, font: MONO, col: '#fff', a: a * .9, align: 'right', pass: true, parent: [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2] });
  }
  S.TX = tx;
  if (crack > 0) { g.save(); g.strokeStyle = C.ink; g.lineWidth = 3; polyGrow([[cx - 10, cy - h / 2], [cx + 4, cy - 8], [cx - 8, cy + 6], [cx + 6, cy + h / 2]], crack); g.restore(); }
}

// ---------------- the Bitcoin coin (real logo), with a spin (flip about the vertical axis) ----------------
export function coin(x, y, r, { spin = 0, a = 1, sc = 1, dusty = 0 } = {}) {
  if (a <= 0 || sc <= 0) return;
  const cx = Math.cos(spin);
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc * Math.max(.06, Math.abs(cx)), sc);
  g.fillStyle = 'rgba(28,28,31,.18)'; g.beginPath(); g.ellipse(6, 8, r, r, 0, 0, 7); g.fill();
  logo('bitcoin', 0, 0, r * 2);
  if (dusty > 0) {                                  // dust: a grey film + specks (the dormant coins)
    g.globalAlpha *= dusty; g.fillStyle = 'rgba(140,132,118,.55)'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    for (let i = 0; i < 24; i++) dot((hash(i, 9) - .5) * r * 1.6, (hash(i, 10) - .5) * r * 1.6, 1.5 + 2.5 * hash(i, 11), 'rgba(90,85,75,.6)');
  }
  g.restore();
}

// ---------------- a padlock: body + shackle; `open` lifts the shackle, `crack` draws a fracture through the body ----------------
export function padlock(x, y, s, { open = 0, crack = 0, a = 1, sc = 1, col = C.ink, fill = '#FBF9F4', label = null } = {}) {
  if (a <= 0 || sc <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc * s, sc * s); g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = col; g.lineWidth = 16; g.beginPath(); g.moveTo(-52, -20); g.lineTo(-52, -80 - open * 40); g.arc(0, -80 - open * 40, 52, Math.PI, 0); g.lineTo(52, -80 - open * 40 + (open > 0 ? 30 * open : 0)); g.lineTo(52, -20 - open * 60); g.stroke();
  g.fillStyle = '#1C1C1F'; rrect(-86 + 7, -26 + 7, 172, 150, 18); g.fill();
  g.fillStyle = fill; rrect(-86, -26, 172, 150, 18); g.fill(); g.lineWidth = 6; g.stroke();
  g.fillStyle = col; g.beginPath(); g.arc(0, 30, 16, 0, 7); g.fill(); g.beginPath(); g.moveTo(-8, 34); g.lineTo(8, 34); g.lineTo(5, 76); g.lineTo(-5, 76); g.closePath(); g.fill();
  if (crack > 0) { g.strokeStyle = DOWN; g.lineWidth = 7; polyGrow([[-30, -26], [-6, 8], [-26, 40], [8, 70], [-4, 124]], crack); polyGrow([[-6, 8], [30, 20], [56, 6]], seg(crack, .4, 1)); }
  g.restore();
}

// ---------------- an X post card (paper style): avatar disc + name + X mark; body text revealed word by word ----------------
// words: [{w, s}] from the transcript (spoken times) → each word lands when spoken. Returns the card box.
export function xpost(cx, cy, w, name, sub, words, t, { sc = 1, a = 1, size = 40, lh = 1.22, h = null, quote = true, pass = true } = {}) {
  if (sc <= 0 || a <= 0) return null;
  // lay out the body
  const f = `500 ${size}px ${JOST}`, sp = measure(' ', f), maxW = w - 80, lines = [[]]; let cur = 0;
  for (const wd of words) { const ww = measure(wd.w, f); if (lines[lines.length - 1].length && cur + sp + ww > maxW) { lines.push([]); cur = 0; } lines[lines.length - 1].push({ ...wd, ww }); cur += (lines[lines.length - 1].length > 1 ? sp : 0) + ww; }
  const bodyH = lines.length * size * lh, ch = h ?? (150 + bodyH + 40);
  card(cx, cy, w, ch, { sc, a, r: 22 });
  if (sc < .98) return null;
  const x0 = cx - w / 2 + 40, y0 = cy - ch / 2 + 40;
  g.save(); g.globalAlpha *= a; g.fillStyle = '#E9E4D8'; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(x0 + 34, y0 + 34, 34, 0, 7); g.fill(); g.stroke();
  // a stick-figure head in the avatar
  g.beginPath(); g.arc(x0 + 34, y0 + 26, 11, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x0 + 14, y0 + 60); g.quadraticCurveTo(x0 + 34, y0 + 36, x0 + 54, y0 + 60); g.stroke(); g.restore();
  txt(name, x0 + 86, y0 + 30, { size: 30, w: 700, a, pass, parent: [cx - w / 2, cy - ch / 2, cx + w / 2, cy + ch / 2] });
  txt(sub, x0 + 86, y0 + 64, { size: 22, w: 400, font: MONO, col: C.graph, a, pass, parent: [cx - w / 2, cy - ch / 2, cx + w / 2, cy + ch / 2] });
  logo('x', cx + w / 2 - 60, y0 + 30, 40, { a });
  let y = y0 + 110 + size;
  for (const L of lines) {
    let x = x0;
    for (const wd of L) {
      const u = seg(t, wd.s - .05, wd.s + .2);
      if (u > 0) { g.save(); g.globalAlpha *= a * eo(u); if (!S.NOTEXT) { g.font = f; g.fillStyle = C.ink; g.fillText(wd.w, x, y + 10 * (1 - eo(u))); } g.restore(); }
      x += wd.ww + sp;
    }
    capture('xpost:' + name + ':' + L.map(q => q.w).join(' '), L.map(q => q.w).join(' '), x0, y - size * .8, x0 + L.reduce((s, q, i) => s + q.ww + (i ? sp : 0), 0), y + size * .22, pass, [cx - w / 2, cy - ch / 2, cx + w / 2, cy + ch / 2]);
    y += size * lh;
  }
  return [cx - w / 2, cy - ch / 2, cx + w / 2, cy + ch / 2];
}

// ---------------- a ticker card: logo + name + % change pill; the % rolls ----------------
export function ticker(cx, cy, lg, name, pct, t, t0, { sc = 1, a = 1, w = 520, h = 150, sub = null, roll = .9 } = {}) {
  if (sc <= 0 || a <= 0) return;
  card(cx, cy, w, h, { sc, a, r: 18 });
  if (sc < .98) return;
  const L = cx - w / 2;
  if (lg) logo(lg, L + 70, cy, 76, { a });
  txt(name, L + 130, cy + (sub ? -4 : 12), { size: 38, w: 700, a, pass: true, parent: [L, cy - h / 2, L + w, cy + h / 2] });
  if (sub) txt(sub, L + 132, cy + 34, { size: 22, w: 400, font: MONO, col: C.graph, a, pass: true, parent: [L, cy - h / 2, L + w, cy + h / 2] });
  const v = lerp(0, pct, eo4(seg(t, t0 + .15, t0 + .15 + roll))), s = (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(0) + '%';
  const col = pct >= 0 ? UP : DOWN, f = `700 36px ${JOST}`, bw = measure('−17%', f) + 70;
  g.save(); g.globalAlpha *= a; g.fillStyle = col; rrect(L + w - bw - 24, cy - 30, bw, 60, 30); g.fill();
  // arrow
  g.fillStyle = '#fff'; const ax = L + w - bw + 2, ay = cy; g.beginPath(); if (pct >= 0) { g.moveTo(ax - 10, ay + 8); g.lineTo(ax, ay - 10); g.lineTo(ax + 10, ay + 8); } else { g.moveTo(ax - 10, ay - 8); g.lineTo(ax, ay + 10); g.lineTo(ax + 10, ay - 8); } g.closePath(); g.fill(); g.restore();
  txt(s, L + w - 24 - 14, cy + 13, { size: 36, w: 700, col: '#fff', align: 'right', a, pass: true, id: 'pct:' + name, parent: [L + w - bw - 24, cy - 30, L + w - 24, cy + 30] });
}

// ---------------- a stamp (rotated ink box with text) ----------------
export function stamp(s, cx, cy, t, t0, { size = 64, col = DOWN, rot = -.12, a = 1, id = null } = {}) {
  const u = seg(t, t0, t0 + .28); if (u <= 0 || a <= 0) return;
  const sc = lerp(1.9, 1, eo4(u)), f = `800 ${size}px ${JOST}`, tw = measure(s, f) + s.length * 3, bw = tw + size * .8, bh = size * 1.35;
  // a stamp is the top layer, pressed onto what it marks: the layout pass (art only) leaves it out so it never counts as art under that text
  g.save(); g.globalAlpha *= a * eo(seg(u, 0, .5)); g.translate(cx, cy); g.rotate(rot); g.scale(sc, sc);
  g.strokeStyle = col; g.lineWidth = 7; rrect(-bw / 2, -bh / 2, bw, bh, 10); if (!S.NOTEXT) g.stroke();
  if (!S.NOTEXT) { g.font = f; g.letterSpacing = '3px'; g.fillStyle = col; g.textAlign = 'center'; g.fillText(s, 0, size * .35); }
  g.restore();
  // its box, rotated: report the axis-aligned bounds of the rotated rectangle
  const c = Math.abs(Math.cos(rot)), sn = Math.abs(Math.sin(rot)), hw = (bw * c + bh * sn) / 2, hh = (bw * sn + bh * c) / 2;
  if (u >= 1) { capture(id || 'stamp:' + s, s, cx - hw * .8, cy - hh * .6, cx + hw * .8, cy + hh * .6, true); if (S.TX && S.TX.length) S.TX[S.TX.length - 1].onArt = true; }
}

// ---------------- an arrow (shaft + head), grows with p ----------------
export function arrow(a, b, p = 1, { col = C.ink, lw = 6, head = 22, dash = null } = {}) {
  if (p <= 0) return;
  const e = [lerp(a[0], b[0], eo(p)), lerp(a[1], b[1], eo(p))], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.lineCap = 'round'; if (dash) g.setLineDash(dash);
  g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(e[0] - Math.cos(ang) * head * .6, e[1] - Math.sin(ang) * head * .6); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.moveTo(e[0], e[1]); g.lineTo(e[0] - Math.cos(ang - .45) * head, e[1] - Math.sin(ang - .45) * head); g.lineTo(e[0] - Math.cos(ang + .45) * head, e[1] - Math.sin(ang + .45) * head); g.closePath(); g.fill(); g.restore();
}
