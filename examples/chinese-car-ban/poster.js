// poster.js: the thumbnail (render with ?poster). One idea, read in under a second: a cheap white EV stopped dead at a
// red-striped US barrier, its $9,800 tag swinging, and a 3-line question in the right lane.
import { W, H, C, JOST, g, paper, grid, measure } from './draw.js';
import { rrect } from './fx.js';
import { RED, hatch, barrier, flag, priceTag, ln } from './cc.js';

function word(s, x, y, size, { col = C.ink, plate = null, maxW = 700 } = {}) {
  size = Math.min(size, size * maxW / (measure(s, `800 ${size}px ${JOST}`) + s.length * 2));   // fit the lane
  const f = `800 ${size}px ${JOST}`; g.save(); g.font = f; g.letterSpacing = '2px';
  const w = measure(s, f) + s.length * 2;
  if (plate) { g.fillStyle = C.ink; rrect(x - 26 + 10, y - size * .86 + 10, w + 52, size * 1.12, 18); g.fill(); g.fillStyle = plate; rrect(x - 26, y - size * .86, w + 52, size * 1.12, 18); g.fill(); }
  g.fillStyle = col; g.textAlign = 'left'; g.fillText(s, x, y); g.restore(); return w;
}
export function poster() {
  g.setTransform(1, 0, 0, 1, 0, 0); paper(); grid(1);
  const gy = 900;
  ln([[0, gy], [1100, gy]], { lw: 6, col: '#B9B4A8' });
  // the border: a US flag on its pole, the barrier arm down across the road
  ln([[1010, gy], [1010, 250]], { lw: 8 }); flag('US', 900, 300, 190);
  hatch(430, gy, 1.75);
  barrier(1000, gy, 1.5, 1, { dir: -1, len: 520 });
  priceTag(400, 0, '$9,800', { h: 250, size: 84, len: 60, sway: .06 });
  // the question, right lane only
  const X = 1170;
  word('BANNED', X, 380, 190, { col: '#fff', plate: RED, maxW: 640 });
  word('FOR BEING', X, 620, 170, { maxW: 680 });
  word('TOO GOOD?', X, 860, 190, { maxW: 680 });
}
