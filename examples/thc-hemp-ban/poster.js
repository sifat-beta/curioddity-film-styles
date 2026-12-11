// poster.js: the thumbnail (render with ?poster). One idea, read in under a second: the same seltzer can on the same
// shelf, Dec 10 → Dec 11, stamped BANNED; a 2-line question in the right lane.
import { W, H, C, JOST, g, paper, grid, measure } from './draw.js';
import { rrect, stamp } from './fx.js';
import { RED, INK, can } from './thc.js';
import { calendar } from './props.js';
import { ln } from './cc.js';

function word(s, x, y, size, { col = C.ink, plate = null, maxW = 700 } = {}) {
  size = Math.min(size, size * maxW / (measure(s, `800 ${size}px ${JOST}`) + s.length * 2));
  const f = `800 ${size}px ${JOST}`; g.save(); g.font = f; g.letterSpacing = '2px';
  const w = measure(s, f) + s.length * 2;
  if (plate) { g.fillStyle = C.ink; rrect(x - 26 + 10, y - size * .86 + 10, w + 52, size * 1.12, 18); g.fill(); g.fillStyle = plate; rrect(x - 26, y - size * .86, w + 52, size * 1.12, 18); g.fill(); }
  g.fillStyle = col; g.textAlign = 'left'; g.fillText(s, x, y); g.restore(); return w;
}
export function poster() {
  g.setTransform(1, 0, 0, 1, 0, 0); paper(); grid(1);
  // the shelf and the can, big
  const SH = 900; g.fillStyle = '#E4DED2'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(80, 180, 900, SH - 180); g.strokeRect(80, 180, 900, SH - 180);
  g.fillStyle = '#B9B4A8'; g.fillRect(40, SH, 980, 34); g.strokeRect(40, SH, 980, 34);
  can(560, SH, 2.5, {});
  // the calendar: DEC 11
  calendar(230, 330, 'DEC', '11', { sc: 1.5 });

  // the question, right lane only
  const X = 1100;
  word('LEGAL', X, 360, 150, { col: '#9C978C', maxW: 520 });
  ln([[X - 10, 310], [X + 520, 310]], { lw: 14, col: RED });
  word('BANNED', X, 610, 190, { col: '#fff', plate: RED, maxW: 700 });
  word('OVERNIGHT?', X, 840, 170, { maxW: 740 });
}
