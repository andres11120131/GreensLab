// Writes the app's PDFs (report, datasheet, nameplate, U-1A data, GA, proposal) for a vertical and a horizontal preset, in English
// and Spanish, into pdfa-out/ for the veraPDF PDF/A-2b check in CI.  Usage: npm run build && node tests/pdfa.mjs
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright') } catch (e) { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')) }
const ROOT = path.resolve('dist'), OUT = path.resolve('pdfa-out');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) });
await new Promise(ok => srv.listen(0, ok)); const URL = `http://127.0.0.1:${srv.address().port}/`;
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const b = await pw.chromium.launch(); let bad = 0;
for (const lang of ['en', 'es']) {
  const ctx = await b.newContext({ acceptDownloads: true, viewport: { width: 1400, height: 900 } });
  await ctx.addInitScript(l => { if (!sessionStorage.x) { localStorage.clear(); sessionStorage.x = 1 } localStorage.setItem('greenmill.lang', l); localStorage.setItem('greenmill.debug', '1') }, lang);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) });
  await p.goto(URL); await p.waitForFunction(() => window.__gl && window.__gl.R());
  for (const pre of ['0', '4']) {
    await p.selectOption('#preset', pre); await p.waitForTimeout(300);
    for (const [step, ids] of [['report', ['calcpdf', 'pdf', 'plate', 'u1a', 'cad_gapdf']], ['prop', ['prop']]]) {
      await p.click(`#rail button[data-s="${step}"]`); await p.waitForTimeout(300);
      for (const id of ids) {
        try { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 90000 }), p.evaluate(i => document.getElementById(i).click(), id)]); const fn = path.join(OUT, `${lang}-p${pre}-${id}.pdf`); await d.saveAs(fn); console.log('wrote', path.basename(fn)) }
        catch (e) { bad++; console.log('FAIL', lang, pre, id, e.message.slice(0, 160)) }
      }
    }
  }
  if (lang === 'en') { // signed copy: a throw-away self-signed certificate, the signature must keep PDF/A-2b
    const key = path.join(OUT, 'k.pem'), crt = path.join(OUT, 'c.pem'), p12 = path.join(OUT, 'test.p12');
    execSync(`openssl req -x509 -newkey rsa:2048 -nodes -keyout ${key} -out ${crt} -days 2 -subj "/CN=Green's Lab test" 2>/dev/null && openssl pkcs12 -export -inkey ${key} -in ${crt} -out ${p12} -passout pass:test`);
    await p.click('#rail button[data-s="report"]'); await p.waitForTimeout(300);
    await p.setInputFiles('#signFile', p12); await p.fill('#signPass', 'test'); await p.evaluate(() => document.getElementById('signOn').click()); await p.waitForTimeout(1500);
    for (const id of ['calcpdf', 'cad_gapdf']) { try { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 90000 }), p.evaluate(i => document.getElementById(i).click(), id)]); await d.saveAs(path.join(OUT, `signed-${id}.pdf`)); console.log('wrote signed', id) } catch (e) { bad++; console.log('FAIL signed', id, e.message.slice(0, 160)) } }
    for (const f of [key, crt, p12]) fs.rmSync(f, { force: true });
  }
  if (errs.length) { bad++; console.log('page errors', errs.slice(0, 5)) }
  await ctx.close();
}
await b.close(); srv.close(); if (bad) { console.log(bad, 'failures'); process.exit(1) }
