// Regenerates the example-gallery thumbnails (src/assets/gallery/p<i>.webp) from the 3D view of every preset.
// Usage: npm run build && node tools/gallery-thumbs.mjs   (needs Playwright with Chromium). Run it after a change to a preset
// or to the 3D model, then rebuild. Transparent background, grid hidden, three-quarter view, cropped to 4:3, 480 × 360 WebP.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright') } catch (e) { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')) }
const ROOT = path.resolve('dist'), OUT = path.resolve('src/assets/gallery');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) });
await new Promise(ok => srv.listen(0, ok));
const b = await pw.chromium.launch(), ctx = await b.newContext({ viewport: { width: 1300, height: 900 }, deviceScaleFactor: 1 });
await ctx.addInitScript(() => { localStorage.clear(); localStorage.setItem('greenmill.theme', 'light'); localStorage.setItem('greenmill.debug', '1') });
const p = await ctx.newPage(); await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction(() => window.__gl && window.__gl.R());
const n = await p.$$eval('#preset option', o => o.filter(x => x.value !== '').length); fs.mkdirSync(OUT, { recursive: true });
for (let i = 0; i < n; i++) {
  await p.selectOption('#preset', String(i)); await p.waitForTimeout(300);
  if (i === 0) { await p.click('#v3d'); await p.waitForTimeout(800); await p.click('#bSp').catch(() => { }) }
  await p.waitForTimeout(500);
  const url = await p.evaluate(async () => {
    const T = __gl.T3(); T.ctl.autoRotate = false; const c = T.ren.domElement, w = 640, h = 480;
    T.ren.setPixelRatio(1); T.ren.setSize(w, h, false); T.cam.aspect = w / h; T.cam.updateProjectionMatrix();
    const t = T.ctl.target.clone(), d = T.cam.position.distanceTo(t) * 0.95, dir = new (T.cam.position.constructor)(1.0, 0.55, 1.15).normalize();
    T.cam.position.copy(t.clone().add(dir.multiplyScalar(d))); T.cam.lookAt(t);
    const hid = []; T.sc.traverse(o => { if (o.isGridHelper || o.type === 'GridHelper') { if (o.visible) { o.visible = false; hid.push(o) } } });
    T.ren.render(T.sc, T.cam); const src = c.toDataURL('image/png'); hid.forEach(o => o.visible = true);
    const img = new Image(); img.src = src; await img.decode();
    const a = document.createElement('canvas'); a.width = w; a.height = h; const g = a.getContext('2d'); g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    const W = Math.max(x1 - x0, (y1 - y0) * 4 / 3) * 1.16, H = W * 3 / 4, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const o = document.createElement('canvas'); o.width = 480; o.height = 360; o.getContext('2d').drawImage(a, cx - W / 2, cy - H / 2, W, H, 0, 0, 480, 360);
    return o.toDataURL('image/webp', 0.82);
  });
  fs.writeFileSync(path.join(OUT, `p${i}.webp`), Buffer.from(url.split(',')[1], 'base64')); console.log('wrote', `p${i}.webp`);
}
await b.close(); srv.close();
