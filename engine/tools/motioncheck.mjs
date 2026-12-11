// Motion check: no stretch longer than --max seconds (default 3) where nothing meaningful changes on screen.
//   node tools/motioncheck.mjs <film folder> [--step 0.25] [--max 3] [--frac 0.004] [--from 0] [--to DUR]
// Renders frames, downsamples to 480×270 grey and counts pixels that changed by more than 18 levels since the previous sample.
// A sample is "active" when at least --frac of the frame changed (idle sway and slow drifts stay below it). Exit 1 if any gap is too long.
import fs from 'fs'; import path from 'path'; import os from 'os';
const LIB = process.env.LIB || [process.env.CURIODDITY_LIB, path.join(os.homedir(), 'lemo-opuscar-curioddity'), path.join(os.homedir(), 'lemo-opuscar')].find(p => p && fs.existsSync(p));
const { openDemo } = await import(path.join(LIB, 'core/render/page.mjs'));
const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a.splice(i, 2)[1] : null; };
const step = +(opt('--step') ?? .25), MAX = +(opt('--max') ?? 3), FRAC = +(opt('--frac') ?? .004), from = +(opt('--from') ?? 0), toArg = opt('--to');
const dir = path.resolve(a[0] || '.');
const { browser, page } = await openDemo(dir, { w: 1920, h: 1080, q: '' });
const DUR = await page.evaluate(() => window.DUR), to = toArg ? +toArg : DUR;
await page.evaluate(() => { const c = document.createElement('canvas'); c.width = 480; c.height = 270; window.__mc = c.getContext('2d', { willReadFrequently: true }); window.__prev = null; });
const act = [];
for (let t = from; t <= to + 1e-9; t += step) {
  const f = await page.evaluate(t => {
    window.render(t); const x = window.__mc; x.drawImage(document.getElementById('c'), 0, 0, 480, 270);
    const d = x.getImageData(0, 0, 480, 270).data, gr = new Uint8Array(480 * 270); for (let i = 0, j = 0; i < d.length; i += 4, j++) gr[j] = (d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10;
    let n = 0; const p = window.__prev; if (p) for (let i = 0; i < gr.length; i++) if (Math.abs(gr[i] - p[i]) > 18) n++;
    window.__prev = gr; return p ? n / gr.length : 1;
  }, +t.toFixed(3));
  act.push([+t.toFixed(3), f]);
}
await browser.close();
let last = from, bad = 0;
for (const [t, f] of act) { if (f >= FRAC) { if (t - last > MAX + 1e-9) { console.log(`BAD still ${last.toFixed(2)}–${t.toFixed(2)}s (${(t - last).toFixed(2)} s)`); bad++; } last = t; } }
if (to - last > MAX) { console.log(`BAD still ${last.toFixed(2)}–${to.toFixed(2)}s (${(to - last).toFixed(2)} s)`); bad++; }
console.log(bad ? `${bad} still stretches over ${MAX} s` : `motion ok (${act.length} samples, longest gaps under ${MAX} s)`);
process.exit(bad ? 1 : 0);
