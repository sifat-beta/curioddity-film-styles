// thc.js: the film's recurring objects, all procedural (no brands, no logos, no faces).
// can · gummy · pouch · shelf · cooler · plant · fbill (the FUNDING BILL) · molecule · scale · tile map · state outlines · bars
import { W, H, C, JOST, MONO, clamp, lerp, seg, eo, eo4, eio, hash, g, S, txt, dot, polyGrow } from './draw.js';
import { rrect, card } from './fx.js';
import { INK, PAPER, RED, GREEN, ln, plate, label } from './cc.js';
export { INK, PAPER, RED, GREEN };
export const TEAL = '#2F8F83', LEAF = '#5E8C3A', LEAFD = '#3F6427', GUM = '#E9A23B', GLASS = 'rgba(160,200,215,.28)';
const art = (s, x, y, size, { w = 800, col = INK, align = 'center', font = JOST, track = 0 } = {}) => { if (S.NOTEXT) return; g.save(); g.font = `${w} ${size}px ${font}`; g.textAlign = align; g.fillStyle = col; g.letterSpacing = track + 'px'; g.fillText(s, x, y); g.restore(); };

// ---------------- the can: slim, unbranded; label "HEMP THC SELTZER" / "5 MG THC" ----------------
export function can(x, gy, s = 1, { a = 1, sc = 1, xray = 0, t = 0, fizz = 0, rot = 0, lab = 1 } = {}) {
  if (sc <= 0 || a <= 0) return;
  const w = 120, h = 300;
  g.save(); g.globalAlpha *= a; g.translate(x, gy); g.rotate(rot); g.scale(s * sc, s * sc);
  g.fillStyle = 'rgba(28,28,31,.14)'; g.beginPath(); g.ellipse(8, 0, w * .62, 14, 0, 0, 7); g.fill();
  const body = () => { g.beginPath(); g.moveTo(-w / 2, -16); g.lineTo(-w / 2, -h + 30); g.quadraticCurveTo(-w / 2, -h + 14, -w / 2 + 12, -h + 8); g.lineTo(w / 2 - 12, -h + 8); g.quadraticCurveTo(w / 2, -h + 14, w / 2, -h + 30); g.lineTo(w / 2, -16); g.quadraticCurveTo(w / 2, 0, w / 2 - 14, 0); g.lineTo(-w / 2 + 14, 0); g.quadraticCurveTo(-w / 2, 0, -w / 2, -16); g.closePath(); };
  // solid body (fades out under x-ray)
  g.save(); g.globalAlpha *= 1 - .85 * xray; body(); g.fillStyle = '#DDEFEA'; g.fill();
  g.save(); body(); g.clip(); g.fillStyle = TEAL; g.fillRect(-w / 2, -h * .72, w, h * .5); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-w / 2 + 14, -h, 12, h); g.restore();
  if (lab) { art('HEMP', 0, -h * .62, 26, { col: '#fff', track: 2 }); art('THC', 0, -h * .52, 34, { col: '#fff', track: 2 }); art('SELTZER', 0, -h * .44, 19, { col: '#fff', track: 2 }); art('5 MG THC', 0, -h * .3, 18, { col: INK, font: MONO, w: 600 }); }
  g.restore();
  // liquid + bubbles (visible through the x-ray)
  if (xray > 0) { g.save(); body(); g.clip(); g.globalAlpha *= xray; g.fillStyle = 'rgba(233,162,59,.55)'; g.fillRect(-w / 2, -h * .86, w, h); g.fillStyle = 'rgba(255,255,255,.8)';
    for (let i = 0; i < 18; i++) { const ph = (t * (.25 + .2 * hash(i, 2)) * fizz + hash(i, 1)) % 1; dot(-w / 2 + 12 + (w - 24) * hash(i, 3), -10 - ph * (h * .8), 3 + 3 * hash(i, 4), 'rgba(255,255,255,.85)'); } g.restore();
    g.save(); g.globalAlpha *= xray; g.setLineDash([10, 8]); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2, -h * .86); g.lineTo(w / 2, -h * .86); g.stroke(); g.restore(); }
  body(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  // lid + tab
  g.fillStyle = '#C9CDD2'; g.beginPath(); g.ellipse(0, -h + 8, w / 2 - 10, 9, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#9EA4AB'; rrect(-14, -h + 2, 28, 10, 5); g.fill();
  g.restore();
}

// ---------------- a square gummy; a resealable pouch of them ----------------
export function gummy(x, y, s = 1, { a = 1, sc = 1, rot = 0, col = GUM } = {}) {
  if (sc <= 0 || a <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s * sc, s * sc);
  g.fillStyle = 'rgba(28,28,31,.18)'; rrect(-40 + 6, -40 + 8, 80, 80, 18); g.fill();
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 4; rrect(-40, -40, 80, 80, 18); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.45)'; rrect(-28, -30, 26, 12, 6); g.fill();
  for (let i = 0; i < 10; i++) dot(-28 + 56 * hash(i, 7), -26 + 56 * hash(i, 8), 2.4, 'rgba(255,255,255,.8)');
  g.restore();
}
export function pouch(x, gy, s = 1, { a = 1, sc = 1, rot = 0, tag = 0, labelOn = 1, col = '#F1E6D2', band = '#8BB86A' } = {}) {
  if (sc <= 0 || a <= 0) return;
  const w = 220, h = 300;
  g.save(); g.globalAlpha *= a; g.translate(x, gy); g.rotate(rot); g.scale(s * sc, s * sc);
  g.fillStyle = 'rgba(28,28,31,.14)'; g.beginPath(); g.ellipse(6, 0, w * .55, 14, 0, 0, 7); g.fill();
  const P = () => { g.beginPath(); g.moveTo(-w / 2 + 6, -h); g.lineTo(w / 2 - 6, -h); g.lineTo(w / 2, -20); g.quadraticCurveTo(w / 2, 0, w / 2 - 20, 0); g.lineTo(-w / 2 + 20, 0); g.quadraticCurveTo(-w / 2, 0, -w / 2, -20); g.closePath(); };
  P(); g.fillStyle = col; g.fill();
  g.save(); P(); g.clip(); g.fillStyle = band; g.fillRect(-w / 2, -h * .55, w, h * .28); g.restore();
  P(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  ln([[-w / 2 + 14, -h + 30], [w / 2 - 14, -h + 30]], { lw: 3, dash: [8, 6] });   // the zip
  g.beginPath(); g.arc(0, -h + 14, 7, 0, 7); g.stroke();
  // a gummy window
  g.fillStyle = 'rgba(255,255,255,.7)'; rrect(-60, -h * .82, 120, 64, 14); g.fill(); g.stroke();
  gummy(-24, -h * .82 + 32, .32, { rot: .2 }); gummy(22, -h * .82 + 30, .32, { rot: -.3, col: '#D9534F' });
  if (labelOn) { art('HEMP', 0, -h * .38, 34, { col: '#fff', track: 3 }); art('GUMMIES', 0, -h * .3, 18, { col: '#fff', track: 3 }); }
  if (tag > 0) { g.save(); g.translate(w / 2 - 10, -h + 60); g.rotate(.3); g.scale(tag, tag); g.fillStyle = GREEN; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -24); g.lineTo(90, -24); g.lineTo(110, 0); g.lineTo(90, 24); g.lineTo(0, 24); g.closePath(); g.fill(); g.stroke(); dot(92, 0, 5, PAPER); art('LEGAL', 44, 9, 22, { col: '#fff' }); g.restore(); }
  g.restore();
}

// ---------------- a convenience-store shelf; a glass-door cooler ----------------
// items: [{kind:'can'|'pouch'|'bottle'|'tube'|'beer', on: 0..1}] laid out along `rows` shelves
export function shelf(x, y, w, h, rows, { a = 1, items = null, t = 0 } = {}) {
  g.save(); g.globalAlpha *= a;
  g.fillStyle = '#E4DED2'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(x, y, w, h); g.strokeRect(x, y, w, h);
  for (let r = 1; r <= rows; r++) { const yy = y + h * r / rows; g.fillStyle = '#B9B4A8'; g.fillRect(x - 10, yy - 14, w + 20, 14); g.strokeRect(x - 10, yy - 14, w + 20, 14); }
  if (items) items.forEach(([kind, r, u, on = 1, s = 1, col]) => { if (on <= 0) return; const gx = x + 30 + (w - 60) * u, gy = y + h * (r + 1) / rows - 14;
    const k = eo4(clamp(on, 0, 1)), sc = .55 * s;
    if (kind === 'can') can(gx, gy, .52 * s, { sc: k, lab: 1 });
    else if (kind === 'pouch') pouch(gx, gy, .48 * s, { sc: k, col: col || '#F1E6D2', band: col ? '#fff' : '#8BB86A' });
    else if (kind === 'bottle') bottle(gx, gy, .62 * s, { sc: k });
    else if (kind === 'tube') tube(gx, gy, .62 * s, { sc: k });
    else if (kind === 'beer') beer(gx, gy, .5 * s, { sc: k });
  });
  g.restore();
}
export function cooler(x, y, w, h, rows, { a = 1, items = null, open = 0, t = 0 } = {}) {
  g.save(); g.globalAlpha *= a;
  g.fillStyle = '#2B2F3A'; g.strokeStyle = INK; g.lineWidth = 6; rrect(x - 18, y - 18, w + 36, h + 36, 10); g.fill(); g.stroke();
  g.fillStyle = '#DDE9EE'; g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x, y, w, 10);
  for (let r = 1; r <= rows; r++) { const yy = y + h * r / rows; g.fillStyle = '#9EA4AB'; g.fillRect(x, yy - 10, w, 10); }
  if (items) items.forEach(([kind, r, u, on = 1, s = 1]) => { if (on <= 0) return; const gx = x + 28 + (w - 56) * u, gy = y + h * (r + 1) / rows - 10, k = eo4(clamp(on, 0, 1));
    if (kind === 'can') can(gx, gy, .44 * s, { sc: k }); else beer(gx, gy, .46 * s, { sc: k }); });
  // glass + door seam + handle
  g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(x + w * .15, y); g.lineTo(x + w * .35, y); g.lineTo(x + w * .1, y + h); g.lineTo(x - 0, y + h); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(x, y, w, h);
  g.fillStyle = '#C9CDD2'; rrect(x + w - 30, y + h * .4, 12, h * .2, 6); g.fill(); g.lineWidth = 3; g.stroke();
  g.restore();
}
export function beer(x, gy, s = 1, { sc = 1, a = 1 } = {}) {
  if (sc <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s * sc, s * sc);
  g.fillStyle = '#7A4A1C'; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-34, 0); g.lineTo(-34, -170); g.quadraticCurveTo(-34, -200, -14, -220); g.lineTo(-14, -280); g.lineTo(14, -280); g.lineTo(14, -220); g.quadraticCurveTo(34, -200, 34, -170); g.lineTo(34, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#F2E4C4'; g.fillRect(-34, -140, 68, 70); g.strokeRect(-34, -140, 68, 70); g.fillStyle = '#C9A13B'; g.fillRect(-16, -292, 32, 14); g.strokeRect(-16, -292, 32, 14);
  g.restore();
}
export function bottle(x, gy, s = 1, { sc = 1, a = 1, lab = 'CBD' } = {}) {   // dropper bottle
  if (sc <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s * sc, s * sc);
  g.fillStyle = '#8A5A2B'; g.strokeStyle = INK; g.lineWidth = 5; rrect(-40, -150, 80, 150, 14); g.fill(); g.stroke();
  g.fillStyle = '#F4F1EA'; g.fillRect(-40, -110, 80, 60); g.strokeRect(-40, -110, 80, 60); art(lab, 0, -70, 26, {});
  g.fillStyle = INK; rrect(-22, -190, 44, 44, 8); g.fill(); g.beginPath(); g.ellipse(0, -205, 16, 22, 0, 0, 7); g.fill();
  g.restore();
}
export function tube(x, gy, s = 1, { sc = 1, a = 1 } = {}) {   // lotion tube, cap down
  if (sc <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s * sc, s * sc);
  g.fillStyle = '#EAF1F4'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-50, -230); g.lineTo(50, -230); g.lineTo(34, -40); g.lineTo(-34, -40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = TEAL; g.fillRect(-42, -170, 84, 40); g.fillStyle = INK; rrect(-30, -42, 60, 42, 8); g.fill();
  art('CBD', 0, -140, 24, { col: '#fff' }); g.restore();
}

// ---------------- the hemp plant ----------------
function leaf(x, y, L, rot, col) {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 3;
  g.beginPath(); g.moveTo(0, 0); const n = 9;
  for (let i = 1; i <= n; i++) { const u = i / n, wv = Math.sin(Math.PI * u) * L * .16; g.lineTo(L * u - L * .04, -wv - (i % 2 ? 3 : -1)); }
  for (let i = n; i >= 1; i--) { const u = i / n, wv = Math.sin(Math.PI * u) * L * .16; g.lineTo(L * u - L * .07, wv + (i % 2 ? 3 : -1)); }
  g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(28,28,31,.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(L * .9, 0); g.stroke();
  g.restore();
}
function fan(x, y, L, rot, col) { [-1.1, -.62, -.25, 0, .25, .62, 1.1].forEach((d, i) => leaf(x, y, L * [.45, .75, .92, 1, .92, .75, .45][i], rot + d, col)); }
export function plant(x, gy, s = 1, { a = 1, sc = 1, t = 0, sway = 1, col = LEAF, dry = 0, grow = 1 } = {}) {
  if (sc <= 0 || a <= 0) return;
  const c = dry ? '#A99A5B' : col;
  g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s * sc, s * sc);
  // pot
  g.fillStyle = '#B4633A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-80, -110); g.lineTo(80, -110); g.lineTo(62, 0); g.lineTo(-62, 0); g.closePath(); g.fill(); g.stroke();
  g.fillRect(-92, -130, 184, 24); g.strokeRect(-92, -130, 184, 24);
  const bend = .05 * Math.sin(t * 1.4) * sway, top = -130 - 420 * grow;
  ln([[0, -130], [bend * 200, (top - 130) / 2], [bend * 400, top]], { lw: 9, col: LEAFD });
  const nodes = [[.25, 110], [.45, 130], [.65, 115], [.82, 95]];
  nodes.forEach(([u, L], i) => { if (u > grow + .05) return; const yy = -130 + (top + 130) * u, xx = bend * 400 * u;
    fan(xx, yy, L, -.35 + .06 * Math.sin(t * 2 + i) * sway, c); fan(xx, yy, L, Math.PI + .35 - .06 * Math.sin(t * 2 + i) * sway, c); });
  fan(bend * 400, top, 90, -Math.PI / 2 + bend, c);
  g.restore();
}

// ---------------- the THC molecule (skeletal: two rings + a pyran + the pentyl tail) ----------------
export function molecule(x, y, s = 1, { p = 1, a = 1, col = INK, sc = 1, spin = 0 } = {}) {
  if (sc <= 0 || p <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(spin); g.scale(s * sc, s * sc);
  const hex = (cx, cy, r) => Array.from({ length: 7 }, (_, i) => [cx + r * Math.cos(Math.PI / 6 + i * Math.PI / 3), cy + r * Math.sin(Math.PI / 6 + i * Math.PI / 3)]);
  const r = 50, A = hex(-87, 0, r), B = hex(0, 0, r), Cc = hex(87, 0, r);
  ln(A, { lw: 6, col, p: seg(p, 0, .4) }); ln(B, { lw: 6, col, p: seg(p, .2, .6) }); ln(Cc, { lw: 6, col, p: seg(p, .4, .8) });
  if (p > .6) { ln([[87 + 43, -25 + 0], [87 + 43 + 50, -50], [87 + 43 + 100, -25], [87 + 43 + 150, -50], [87 + 43 + 200, -25]], { lw: 6, col, p: seg(p, .6, 1) }); dot(0 + 43, 25 + 18, 10, RED); }
  // aromatic ring circle
  g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.arc(87, 0, r * .55, 0, 7 * seg(p, .5, .9)); g.stroke();
  ln([[87 - 43, 25], [87 - 43, 70]], { lw: 6, col, p: seg(p, .7, 1) }); dot(87 - 43, 78, 9, RED);
  g.restore();
}

// ---------------- digital scale ----------------
export function scale(x, gy, s = 1, { read = '', on = 1, a = 1 } = {}) {
  g.save(); g.globalAlpha *= a; g.translate(x, gy); g.scale(s, s);
  g.fillStyle = '#D8DCE0'; g.strokeStyle = INK; g.lineWidth = 5; rrect(-170, -70, 340, 70, 14); g.fill(); g.stroke();
  g.fillStyle = '#C9CDD2'; rrect(-150, -92, 300, 22, 8); g.fill(); g.stroke();
  g.fillStyle = on ? '#16231C' : '#3A3C42'; rrect(-70, -56, 140, 42, 6); g.fill();
  if (on && read) art(read, 0, -24, 30, { col: '#7CF0A2', font: MONO, w: 600 });
  g.restore();
}

// ---------------- the FUNDING BILL: thick, bound; hemp line highlightable ----------------
export function fbill(x, y, s = 1, { sc = 1, a = 1, rot = 0, open = 0, hi = 0, mark = 0, flip = 0 } = {}) {
  if (sc <= 0 || a <= 0) return;
  const w = 420, h = 540;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s * sc, s * sc);
  // the page block (thickness)
  g.fillStyle = INK; rrect(-w / 2 + 14, -h / 2 + 18, w, h, 10); g.fill();
  for (let i = 3; i >= 1; i--) { g.fillStyle = '#EFEBE1'; rrect(-w / 2 + i * 4, -h / 2 + i * 5, w, h, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); }
  if (open < .5) {
    g.fillStyle = '#24366B'; rrect(-w / 2, -h / 2, w, h, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
    g.fillStyle = '#C9CDD2'; for (let k = 0; k < 4; k++) { rrect(-w / 2 + 14, -h / 2 + 70 + k * 120, 18, 50, 4); g.fill(); }
    g.strokeStyle = '#D9B54A'; g.lineWidth = 3; g.strokeRect(-w / 2 + 50, -h / 2 + 40, w - 90, h - 80);
    art('FUNDING', 20, -60, 52, { col: '#fff', track: 3 }); art('BILL', 20, 0, 52, { col: '#fff', track: 3 }); art('H.R. 5371', 20, 70, 22, { col: '#D9B54A', font: MONO, w: 600, track: 2 });
  } else {
    g.fillStyle = '#FBF9F4'; rrect(-w / 2, -h / 2, w, h, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
    for (let i = 0; i < 13; i++) { const yy = -h / 2 + 60 + i * 34, isHemp = i === 7; const L = isHemp ? w - 90 : (w - 90) * (.6 + .4 * hash(i + Math.floor(flip * 9), 5));
      if (isHemp && hi > 0) { g.fillStyle = 'rgba(255,214,90,.9)'; g.fillRect(-w / 2 + 38, yy - 13, (w - 76) * eio(clamp(hi, 0, 1)), 26); }
      ln([[-w / 2 + 45, yy], [-w / 2 + 45 + L, yy]], { lw: isHemp ? 7 : 5, col: isHemp ? INK : '#CFC9BC' }); }
    if (mark > 0) { const yy = -h / 2 + 60 + 7 * 34; ln([[-w / 2 + 40, yy + 18], [-w / 2 + 40 + (w - 80) * .5, yy + 8], [w / 2 - 40, yy + 16]], { lw: 7, col: RED, p: eio(clamp(mark, 0, 1)) }); }
  }
  g.restore();
}
export const HEMPLINE = (x, y, s = 1) => [x, y + s * (-270 + 60 + 7 * 34)];   // where the hemp line sits on an open bill (screen coords)

// ---------------- the US tile map (one square per state: clear borders, no geography needed) ----------------
export const TILE = { AK: [0, 0], ME: [11, 0], VT: [10, 1], NH: [11, 1], WA: [1, 2], ID: [2, 2], MT: [3, 2], ND: [4, 2], MN: [5, 2], IL: [6, 2], WI: [7, 2], MI: [8, 2], NY: [9, 2], RI: [10, 2], MA: [11, 2],
  OR: [1, 3], NV: [2, 3], WY: [3, 3], SD: [4, 3], IA: [5, 3], IN: [6, 3], OH: [7, 3], PA: [8, 3], NJ: [9, 3], CT: [10, 3], CA: [1, 4], UT: [2, 4], CO: [3, 4], NE: [4, 4], MO: [5, 4], KY: [6, 4], WV: [7, 4], VA: [8, 4], MD: [9, 4], DE: [10, 4],
  AZ: [2, 5], NM: [3, 5], KS: [4, 5], AR: [5, 5], TN: [6, 5], NC: [7, 5], SC: [8, 5], OK: [4, 6], LA: [5, 6], MS: [6, 6], AL: [7, 6], GA: [8, 6], HI: [0, 7], TX: [4, 7], FL: [9, 7] };
export function tileMap(x0, y0, cell, { p = 1, fills = {}, a = 1, codes = true, pop = {} } = {}) {
  g.save(); g.globalAlpha *= a;
  for (const [k, [c, r]] of Object.entries(TILE)) {
    const i = c + r * 12, q = seg(p, i / 96 * .6, i / 96 * .6 + .4); if (q <= 0) continue;
    const x = x0 + c * cell, y = y0 + r * cell, sc = eo4(q) * (1 + .12 * (pop[k] || 0));
    g.save(); g.translate(x + cell / 2, y + cell / 2); g.scale(sc, sc);
    g.fillStyle = fills[k] || '#E6E0D3'; g.strokeStyle = INK; g.lineWidth = 3; rrect(-cell / 2 + 3, -cell / 2 + 3, cell - 6, cell - 6, 8); g.fill(); g.stroke();
    if (codes) art(k, 0, cell * .12, cell * .3, { col: fills[k] && fills[k] !== '#E6E0D3' ? '#fff' : '#7A766D', font: MONO, w: 600 });
    g.restore();
  }
  g.restore();
}
export const tileXY = (x0, y0, cell, k) => [x0 + (TILE[k][0] + .5) * cell, y0 + (TILE[k][1] + .5) * cell];

// ---------------- simplified state outlines (lon, lat) ----------------
export const STATE = {
  TX: [[-106.6, 32.0], [-103.0, 32.0], [-103.0, 36.5], [-100.0, 36.5], [-100.0, 34.6], [-97.0, 33.8], [-94.0, 33.6], [-94.0, 29.7], [-95.4, 28.9], [-97.2, 27.8], [-97.4, 25.9], [-99.2, 26.5], [-100.7, 28.9], [-101.4, 29.8], [-103.0, 29.0], [-104.5, 29.6], [-106.6, 32.0]],
  MN: [[-97.2, 49.0], [-95.2, 49.4], [-95.1, 49.0], [-89.6, 48.0], [-92.0, 46.7], [-92.3, 46.1], [-92.9, 45.6], [-92.8, 44.7], [-91.3, 43.5], [-96.45, 43.5], [-96.6, 45.6], [-97.2, 49.0]],
  KY: [[-89.5, 36.5], [-88.0, 36.5], [-88.1, 36.7], [-83.7, 36.6], [-81.97, 37.5], [-82.6, 38.2], [-83.6, 38.65], [-84.8, 39.1], [-85.9, 38.0], [-87.6, 37.9], [-88.1, 37.5], [-89.1, 37.1], [-89.5, 36.5]],
  WI: [[-92.9, 45.6], [-92.3, 46.1], [-92.0, 46.7], [-90.4, 46.6], [-88.0, 45.8], [-87.6, 45.1], [-87.8, 42.5], [-90.6, 42.5], [-91.2, 43.5], [-92.8, 44.7], [-92.9, 45.6]],
};
// draw a state outline fitted into a box; returns the projector
export function stateShape(k, box, { p = 1, fill = '#E6E0D3', a = 1, lw = 6 } = {}) {
  const pts = STATE[k], lat0 = pts.reduce((s, q) => s + q[1], 0) / pts.length, kx = Math.cos(lat0 * Math.PI / 180);
  const xs = pts.map(q => q[0] * kx), ys = pts.map(q => -q[1]), [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const sc = Math.min((box[2] - box[0]) / (x1 - x0), (box[3] - box[1]) / (y1 - y0)), ox = (box[0] + box[2]) / 2 - sc * (x0 + x1) / 2, oy = (box[1] + box[3]) / 2 - sc * (y0 + y1) / 2;
  const P = q => [ox + sc * q[0] * kx, oy - sc * q[1]], S2 = pts.map(P);
  g.save(); g.globalAlpha *= a;
  if (p >= 1) { g.fillStyle = fill; g.beginPath(); S2.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.fill(); }
  ln(S2, { lw, p }); g.restore();
  return P;
}

// ---------------- a bar with a value label above (MG comparisons) ----------------
export function vbar(x, gy, w, hgt, p, { col = RED, a = 1 } = {}) {
  const h = hgt * eo4(clamp(p, 0, 1)); if (h <= 0) return 0;
  g.save(); g.globalAlpha *= a; g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 4; g.fillRect(x - w / 2, gy - h, w, h); g.strokeRect(x - w / 2, gy - h, w, h); g.restore(); return h;
}
// the 0.4 MG figure: always the same red numeral style
export function fig04(x, y, size, { a = 1, sc = 1, id = 'fig04', unit = true, parent } = {}) {
  if (sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc);
  txt(unit ? '0.4 MG' : '0.4', 0, 0, { size, w: 800, col: RED, align: 'center', a, id, track: -2, parent: parent && [parent[0] - x, parent[1] - y, parent[2] - x, parent[3] - y] });
  g.restore();
}
