// Layout check: no text outside the frame, outside its box, on top of the art, or on top of other text.
//   node tools/layoutcheck.mjs <film folder> [--step 0.25] [--from 0] [--to DUR] [--ink 0.005] [--inkpx 40] [--q 'k=v']
// Needs the page's window.LAYOUT(t) (see main.js). Exit 0 = clean, 1 = problems (listed once per text, with first/last time).
import fs from 'fs'; import path from 'path'; import os from 'os';
const LIB = process.env.LIB || [process.env.CURIODDITY_LIB, path.join(os.homedir(), 'lemo-opuscar-curioddity'), path.join(os.homedir(), 'lemo-opuscar')].find(p => p && fs.existsSync(p));
const { openDemo } = await import(path.join(LIB, 'core/render/page.mjs'));
const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a.splice(i, 2)[1] : null; };
const step = +(opt('--step') ?? .25), INK = +(opt('--ink') ?? .005), INKPX = +(opt('--inkpx') ?? 40), q = opt('--q') || '', from = +(opt('--from') ?? 0), toArg = opt('--to');
const dir = path.resolve(a[0] || '.'), W = 1920, H = 1080;
const { browser, page } = await openDemo(dir, { w: W, h: H, q });
const DUR = await page.evaluate(() => window.DUR), to = toArg ? +toArg : DUR;
if (!(await page.evaluate(() => typeof window.LAYOUT === 'function'))) { console.error('the page has no window.LAYOUT(t): use the engine main.js'); process.exit(2); }
const found = new Map();
const add = (kind, id, text, t, note = '') => { const k = kind + '|' + id; const v = found.get(k) || { kind, id, text, first: t, last: t, n: 0, note }; v.last = t; v.n++; if (note && !v.note) v.note = note; found.set(k, v); };
const inter = (p, r, m = 2) => Math.max(0, Math.min(p.x1 - m, r.x1 - m) - Math.max(p.x0 + m, r.x0 + m)) * Math.max(0, Math.min(p.y1 - m, r.y1 - m) - Math.max(p.y0 + m, r.y0 + m));
let frames = 0;
for (let t = from; t <= to + 1e-9; t += step) {
  const boxes = await page.evaluate(t => window.LAYOUT(t), +t.toFixed(3)); frames++;
  for (const b of boxes) {
    if (b.x1 <= 0 || b.y1 <= 0 || b.x0 >= W || b.y0 >= H) continue;             // entirely off screen: not seen, not checked
    if (b.x0 < 0 || b.y0 < 0 || b.x1 > W || b.y1 > H) add('OUT OF FRAME', b.id, b.text, t);
    if (b.parent) { const [x0, y0, x1, y1] = b.parent; if (b.x0 < x0 - 1 || b.y0 < y0 - 1 || b.x1 > x1 + 1 || b.y1 > y1 + 1) add('OUT OF ITS BOX', b.id, b.text, t); }
    if (!b.onArt && (b.ink > INK || b.inkN > INKPX)) add('ON THE ART', b.id, b.text, t, `${b.inkN} drawn pixels under it (${(b.ink * 100).toFixed(1)}%)`);   // a share for big smudges, a count for thin lines
  }
  const vis = boxes.filter(b => !b.onArt && !(b.x1 <= 0 || b.y1 <= 0 || b.x0 >= W || b.y0 >= H));   // a stamp is pressed onto the art and text it marks
  for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) if (vis[i].id !== vis[j].id && inter(vis[i], vis[j]) > 0) add('ON OTHER TEXT', vis[i].id + ' × ' + vis[j].id, `"${vis[i].text}" × "${vis[j].text}"`, t);
}
await browser.close();
// text cut by the frame edge for less than half a second is a camera move passing it; longer is a layout fault
const list = [...found.values()].filter(v => v.kind !== 'OUT OF FRAME' || v.last - v.first >= .5 - 1e-9).sort((p, r) => p.first - r.first);
for (const v of list) console.log(`BAD ${v.kind.padEnd(14)} ${v.first.toFixed(2)}–${v.last.toFixed(2)}s  "${v.text}"${v.note ? '  (' + v.note + ')' : ''}`);
console.log(list.length ? `${list.length} layout problems in ${frames} frames checked` : `layout ok (${frames} frames checked)`);
process.exit(list.length ? 1 : 0);
