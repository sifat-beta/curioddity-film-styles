// Film dispatcher. Scenes are screen-space stages laid end to end; each boundary is a transition (slide, push or punch),
// every scene keeps a slow push-in so the frame is never still, key lines are drawn on top in reserved lanes, the tracker shows the chapter.
import { W, H, C, clamp, lerp, seg, eio, eo, ss, g, S, paper, grid } from './draw.js';
import { keyLine, drawKey, keyEvents, tracker } from './keytext.js';
import { LAST } from './time.js';
import { SCENES, KEYS, CHAPTERS, EVENTS } from './scenes.js';

export const DUR = +(LAST + 1.6).toFixed(2);
export const EV = [];
let K = [];
const TD = { slide: .7, push: .6, punch: .18, fade: .5 };

export function init() {
  K = KEYS().map(o => keyLine(o));
  for (const k of K) EV.push(...keyEvents(k));
  for (const s of SCENES) if (s.tr && s.tr !== 'none') EV.push({ t: +(s.t0 - .05).toFixed(3), type: s.tr === 'punch' ? 'thud' : 'whoosh', d: .5, soft: s.tr === 'fade' ? 1 : 0, v: s.tr === 'punch' ? .35 : undefined });
  EV.push(...EVENTS());
  EV.sort((a, b) => a.t - b.t);
}

// draw one scene at film time t, offset/scaled for its transition state
function stage(s, t, dx, sc, alpha) {
  g.save(); g.globalAlpha = alpha;
  const life = seg(t, s.t0, s.t1), z = sc * (1 + (s.drift ?? .03) * ss(life));      // slow push-in over the scene's life
  const [cx, cy] = s.focus || [W / 2, H / 2];
  g.translate(cx + dx, cy); g.scale(z, z); g.translate(-cx, -cy);
  s.draw(t, t - s.t0);
  g.restore();
}

export function frame(t) {
  S.T = t; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; paper(); grid(1);
  for (let i = 0; i < SCENES.length; i++) {
    const s = SCENES[i], n = SCENES[i + 1];
    const dIn = TD[s.tr] ?? .6, dOut = n ? (TD[n.tr] ?? .6) : 0;
    if (t < s.t0 - dIn / 2 || t > (n ? n.t0 + dOut / 2 : s.t1)) continue;
    // incoming
    let dx = 0, sc = 1, al = 1;
    if (t < s.t0 + dIn / 2 && i > 0) {
      const u = eio(seg(t, s.t0 - dIn / 2, s.t0 + dIn / 2));
      if (s.tr === 'slide') dx = W * (1 - u);
      else if (s.tr === 'push') { sc = lerp(.86, 1, u); al = u; }
      else if (s.tr === 'punch') { sc = lerp(1.25, 1, eo(u)); al = clamp(u * 2); }
      else if (s.tr === 'fade') al = u;
    }
    // outgoing
    if (n && t > n.t0 - dOut / 2) {
      const u = eio(seg(t, n.t0 - dOut / 2, n.t0 + dOut / 2));
      if (n.tr === 'slide') dx = -W * u;
      else if (n.tr === 'push') { sc = lerp(1, 1.18, u); al = 1 - u; }
      else if (n.tr === 'punch') { al = 1 - clamp(u * 2); sc = lerp(1, .9, u); }
      else if (n.tr === 'fade') al = 1 - u;
    }
    const leaving = n && t > n.t0 - dOut / 2;
    if (leaving && S.NOTEXT) continue;                       // layout pass: an outgoing scene is in motion; check the incoming one on its own
    if (al > .002 && Math.abs(dx) < W) { const tx = S.TX; if (leaving) S.TX = null; stage(s, t, dx, sc, al); S.TX = tx; }
  }
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  for (const k of K) drawKey(k, t);
  tracker(t, CHAPTERS.map(c => c[0]), { x: 1860, y: 52, show: [CHAPTERS[0][0] - .3, DUR - 2] });
}
