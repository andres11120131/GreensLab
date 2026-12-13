// Green's Lab regression and hand-calculation tests.
// Usage: npm run build && npm test            (compare)
//        npm run build && npm test -- --update (rewrite tests/golden.json after an intended change)
// Needs Playwright with Chromium (npx playwright install chromium). Serves dist/ on a free port, opens the app with the debug hook
// (localStorage greenmill.debug = 1 exposes window.__gl) and checks every preset.
// Part 1, hand calculations written here independently of src/main.js from the Code text: UG-27(c)(1), UG-32(d), UG-32(e)(f)(g), UG-34, UG-37, UG-28 (Pa from B),
// Zick (Megyesy constants), lifting-lug plate checks, ASCE 7-22 seismic Cs (§15.4.1/15.4.2/12.8.1.1), leg period, wind (Ch. 26/29).
// Part 2, golden values: the main results of every preset must match tests/golden.json (relative 1e-6).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
import { props, chartB } from '../src/materials.js';
import { app14, flangeK, flangeFVf } from '../src/heads.js';
import { nCycles, saAt1e6, tFactor, limitA, screen } from '../src/fatigue.js';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright') } catch (e) { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')) }
const ROOT = path.resolve('dist'), UPDATE = process.argv.includes('--update'), GOLD = path.resolve('tests/golden.json');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) });
await new Promise(ok => srv.listen(0, ok)); const URL = `http://127.0.0.1:${srv.address().port}/`;
let fails = 0, checks = 0; const fail = (m) => { fails++; console.log('  FAIL ' + m) };
const near = (name, got, exp, tol = 0.005) => { checks++; const d = Math.abs(got - exp), s = Math.max(Math.abs(exp), 1e-9); if (!(d <= tol * s || d < 1e-9)) fail(`${name}: got ${got}, expected ${exp}`) };
const truth = (name, c) => { checks++; if (!c) fail(name) };
const b = await pw.chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
await ctx.addInitScript(() => { localStorage.clear(); localStorage.setItem('greenmill.debug', '1'); localStorage.setItem('greenmill.lang', 'en'); localStorage.setItem('greenmill.units', 'imp') });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(URL); await p.waitForFunction(() => window.__gl && window.__gl.R());
const nPre = await p.$$eval('#preset option', o => o.length);
const gold = UPDATE ? {} : JSON.parse(fs.readFileSync(GOLD, 'utf8'));
const pick = (r) => ({ D: r.D, TT: r.TT, tSn: r.tSn, tHn: r.tHn, mawp: r.mawp, dry: r.dry, op: r.op, hyd: r.hyd,
  rf: (r.rf || []).map(x => [x.t, x.A ?? 0, x.Av ?? 0, x.pad ? x.pad.te : 0]), sup: [r.sup.type, r.sup.ratio, r.sup.F, r.sup.lat && r.sup.lat.T || 0],
  lug: r.lug ? [r.lug.mode || '', r.lug.t || 0, r.lug.W || 0, r.lug.ratio] : null, tail: r.tail ? [r.tail.t || 0, r.tail.W || 0, r.tail.ratio] : null,
  loc: r.loc ? r.loc.worst : 0, ext: r.ext && r.ext.rated ? [r.ext.sh.A, r.ext.sh.B, r.ext.sh.Pa] : null, total: r.q ? r.q.total : 0, warn: r.W.length });
const cmp = (pre, a, g, k = '') => { if (typeof a === 'number' && typeof g === 'number') return near(`preset ${pre} golden ${k}`, a, g, 1e-6); if (Array.isArray(a) && Array.isArray(g)) { checks++; if (a.length !== g.length) return fail(`preset ${pre} golden ${k} length ${a.length} vs ${g.length}`); a.forEach((x, i) => cmp(pre, x, g[i], `${k}[${i}]`)); return } if (a && g && typeof a === 'object') { for (const kk of new Set([...Object.keys(a), ...Object.keys(g)])) cmp(pre, a[kk], g[kk], k ? `${k}.${kk}` : kk); return } checks++; if (a !== g) fail(`preset ${pre} golden ${k}: ${JSON.stringify(a)} vs ${JSON.stringify(g)}`) };
for (let i = 0; i < nPre; i++) {
  await p.$eval('#preset', (e, v) => { e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })) }, String(i)); await p.waitForTimeout(150);
  const { r, S } = await p.evaluate(() => ({ r: JSON.parse(JSON.stringify(__gl.R(), (k, v) => typeof v === 'function' ? undefined : v)), S: JSON.parse(JSON.stringify(__gl.S())) }));
  console.log(`preset ${i}: ${r.typ} ${r.ori} D ${r.D} T/T ${r.TT}`);
  truth(`p${i} example has no failing check (gallery)`, r.W.filter(w => w.sev === 'r').length === 0);
  const P = S.P, Sv = S.S, E = S.E, CA = S.CA, D = r.D, Rc = D / 2 + CA, Dc = D + 2 * CA, mp = props(S.mat, S.Tmax);
  // UG-27(c)(1) and UG-32(d)
  near(`p${i} UG-27 t`, r.tS, P * Rc / (Sv * E - 0.6 * P)); truth(`p${i} shell plate ≥ t + CA`, r.tSn + 1e-9 >= r.tS + CA);
  near(`p${i} UG-27 MAWP shell`, r.mS, Sv * E * (r.tSn - CA) / (Rc + 0.6 * (r.tSn - CA)));
  near(`p${i} UG-32(d) t`, r.tH, P * Dc / (2 * Sv * E - 0.2 * P)); near(`p${i} UG-32(d) MAWP head`, r.mH, 2 * Sv * E * (r.tHf - CA) / (Dc + 0.2 * (r.tHf - CA)));
  // UG-37 area replacement (set-in nozzle, F = 1, E = 1, fillet A41 only)
  const fr = Math.min(1, mp.Sn / Sv), trS = P * Rc / (Sv - 0.6 * P), trH = P * 0.9 * Dc / (2 * Sv - 0.2 * P);
  for (const x of r.rf || []) { if (x.exempt) continue; const z = r.nz.find(q => q.t === x.t), head = /head/i.test(z.on), tr = head ? trH : trS, t = head ? r.tHf - CA : r.tSn - CA, od = z.p[1], id = z.p[2], d = id + 2 * CA, tn = (od - id) / 2 * 0.875 - CA, trn = P * (d / 2) / (mp.Sn - 0.6 * P);
    const A = d * tr + 2 * tn * tr * (1 - fr), e = t - tr, A1 = Math.max(d * e - 2 * tn * e * (1 - fr), 2 * (t + tn) * e - 2 * tn * e * (1 - fr)), A2 = Math.max(0, Math.min(5 * (tn - trn) * fr * t, 5 * (tn - trn) * fr * tn)), leg = Math.max(0.25, 0.7 * Math.min(tn + CA, t + CA));
    near(`p${i} UG-37 ${x.t} A`, x.A, A); near(`p${i} UG-37 ${x.t} Av`, x.Av, A1 + A2 + leg * leg * fr) }
  // UG-28: Pa = 4B / (3 Do/t), B from the material chart at the design temperature
  if (r.ext && r.ext.rated) { const ch = { cs: 'CS-2', cs333: 'CS-2', ss304: 'HA-1', ss316l: 'HA-4' }[S.mat]; near(`p${i} UG-28 B`, r.ext.sh.B, chartB(ch, r.ext.sh.A, S.Tmax), 0.002); near(`p${i} UG-28 Pa`, r.ext.sh.Pa, 4 * r.ext.sh.B / (3 * (r.ext.Do / r.ext.t)), 0.002) }
  // Zick, Megyesy constants (120° saddles)
  if (r.sup.zick) { const z = r.sup.zick, H = D / 4, L = r.TT, A = 0.2 * L, Rm = z.Rm, t = z.t, Q = Math.max(r.op, r.hyd) / 2, den = 1 + 4 * H / (3 * L);
    const M1 = Q * A * (1 - (1 - A / L + (Rm * Rm - H * H) / (2 * A * L)) / den), M2 = Q * L / 4 * ((1 + 2 * (Rm * Rm - H * H) / (L * L)) / den - 4 * A / L), K1 = A <= Rm / 2 ? 0.335 : 0.107, K2 = A <= Rm / 2 ? 0.880 : 1.171;
    near(`p${i} Zick M1`, z.M1, M1); near(`p${i} Zick M2`, z.M2, M2); near(`p${i} Zick S1 midspan`, z.S1m, M2 / (Math.PI * Rm * Rm * t)); near(`p${i} Zick S1 saddle`, z.S1s, Math.abs(M1) / (K1 * Math.PI * Rm * Rm * t)); near(`p${i} Zick S2 shear`, z.S2, K2 * Q / (Rm * t)) }
  // lifting lugs: plate checks at the governing load
  if (r.lug && r.lug.ok) { const L = r.lug; near(`p${i} lug net tension`, L.ft, L.Tm / ((L.W - L.dh) * L.t)); near(`p${i} lug tear-out`, L.fv, L.Tm / (2 * (L.R - L.dh / 2) * L.t)); near(`p${i} lug bearing`, L.fp, L.Tm / (L.dp * L.t)); truth(`p${i} lug ratio ≤ 1`, L.ratio <= 1 + 1e-9);
    const th = (S.lugAng || 60) * Math.PI / 180, Pv = (S.lugImp || 1.5) * r.dry / 2; near(`p${i} lug sling tension`, L.T, Pv / Math.sin(th)) }
  // seismic Cs (ASCE 7-22 §15.4): R 2 legs/skirt, 3 saddles; plateau, SD1/T, minimums, rigid
  if (S.latM === 'asce' && S.SDS > 0) { const lat = r.sup.lat, H = r.ori === 'h', R = H ? 3 : 2, Ie = S.Ie, T = lat.T || 0; let Cs;
    if (T && T < 0.06) Cs = 0.30 * S.SDS * Ie; else { Cs = S.SDS * Ie / R; if (T && S.SD1 > 0) Cs = Math.min(Cs, T <= S.TL ? S.SD1 * Ie / (T * R) : S.SD1 * S.TL * Ie / (T * T * R)); Cs = Math.max(Cs, 0.044 * S.SDS * Ie, 0.03, S.S1 >= 0.6 ? 0.8 * S.S1 * Ie / R : 0) }
    const c = lat.cases.find(q => q.n === 'seismic'); near(`p${i} seismic 0.7E`, c.F, 0.7 * Cs * r.op);
    if (r.sup.type === 'legs' && r.sup.leg) { const g = 386.1, Ls = S.Hleg, I = r.sup.leg.I; near(`p${i} leg period`, T, 2 * Math.PI * Math.sqrt(r.op / (g * 4 * 3 * 29e6 * I / Ls ** 3))) } }
  // the GA sheet, the calculation report model and the BOM build without errors
  { const ok = await p.evaluate(async () => { try { __gl.sheet(); await __gl.report(); __gl.bom(); return '' } catch (e) { return String(e && e.stack || e) } }); truth(`p${i} GA sheet, report and BOM build${ok ? ': ' + ok.slice(0, 200) : ''}`, !ok) }
  const pk = pick(r); if (UPDATE) gold[i] = pk; else if (gold[i]) cmp(i, pk, gold[i]); else fail(`preset ${i} has no golden values (run with --update)`);
}
// wind on preset 0 outdoors, independent integration (Eq. 26.10-1, Table 26.11-1 exposure C, Fig. 29.4-1, Kd 0.95 legs, G 0.85)
await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
{ const { r, S } = await p.evaluate(() => { const S = __gl.S(); S.wLoc = 'out'; const r = __gl.calc(); return { r: JSON.parse(JSON.stringify(r, (k, v) => typeof v === 'function' ? undefined : v)), S: JSON.parse(JSON.stringify(S)) } });
  const al = 9.8, zg = 2460, Kz = z => 2.41 * Math.pow(Math.max(z, 15) / zg, 2 / al), q = z => 0.00256 * Kz(z) * S.Kzt * S.Vw ** 2, Ro = r.D / 2 + r.tSn, hd = r.D / 4 + r.tHn, Deff = (2 * Ro + (S.ins === 'yes' ? 2 * S.tIns : 0)) / 12, hb = S.Hleg;
  const z0 = (hb - hd) / 12, ztop = (hb + r.TT + hd) / 12, hD = ztop / Deff, dq = Deff * Math.sqrt(q(ztop)), tab = dq > 2.5 ? [0.5, 0.6, 0.7] : [0.7, 0.8, 1.2], Cf = hD <= 1 ? tab[0] : hD >= 25 ? tab[2] : hD < 7 ? tab[0] + (tab[1] - tab[0]) * (hD - 1) / 6 : tab[1] + (tab[2] - tab[1]) * (hD - 7) / 18;
  let F = 0; const n = 2000; for (let k = 0; k < n; k++) { const za = z0 + (ztop - z0) * (k + 0.5) / n; F += q(za) * 0.95 * 0.85 * Cf * Deff * (ztop - z0) / n }
  F += q(hb / 24) * 0.95 * 0.85 * 1.2 * 4 * (r.sup.leg.od / 12) * (hb / 12);
  const c = r.sup.lat.cases.find(x => x.n === 'wind'); truth('wind case present outdoors', !!c); if (c) near('p0 wind 0.6W (integrated by hand)', c.F, 0.6 * F, 0.01) }
// head types on preset 0, hand formulas from the Code text: UG-32(f) hemispherical, UG-32(e) torispherical (L = shell OD, r = 0.06 L),
// UG-32(g) conical, UG-34 flat (C = 0.33 m >= 0.20); every one of them builds the GA sheet, the report and the BOM
for (const [hd, f] of [['hemi', (P, Dc, SE, o) => P * (Dc / 2) / (2 * SE - 0.2 * P)], ['tori', (P, Dc, SE, o) => 0.885 * P * o.L / (SE - 0.1 * P)],
  ['cone', (P, Dc, SE, o) => P * Dc / (2 * Math.cos(Math.PI / 6) * (SE - 0.6 * P))], ['flat', (P, Dc, SE, o) => Dc * Math.sqrt(Math.max(0.2, 0.33 * o.m) * P / SE)],
  // UG-32(h) toriconical: r = max(0.06 Do, 3 tn) + CA, cone on Di = D − 2r(1 − cos α), knuckle by Appendix 1-4(d) with L = Di / (2 cos α), M = (3 + √(L/r)) / 4
  ['tcone', (P, Dc, SE, o) => { const c = Math.cos(Math.PI / 6), rk = Math.max(0.06 * o.Do, 3 * o.tn) + o.CA, Di = Dc - 2 * rk * (1 - c), L = Di / (2 * c), M = (3 + Math.sqrt(L / rk)) / 4; return Math.max(P * Di / (2 * c * (SE - 0.6 * P)), P * L * M / (2 * SE - 0.2 * P)) }]]) {
  await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
  const { r, S, err } = await p.evaluate(async (hd) => { const S = __gl.S(); S.hd = hd; S.ha = 30; const r = __gl.calc(); let err = ''; try { __gl.sheet(); await __gl.report(); __gl.bom() } catch (e) { err = String(e && e.stack || e) } S.hd = 'ell'; return { r: JSON.parse(JSON.stringify(r, (k, v) => typeof v === 'function' ? undefined : v)), S: { ...S, hd }, err } }, hd);
  const P = S.P, SE = S.S * (S.Eh ?? S.E), CA = S.CA, Dc = r.D + 2 * CA, o = { Do: r.D + 2 * r.tSn, tn: r.tHn, CA, L: r.D + 2 * r.tSn + CA, m: Math.min(1, (P * (r.D / 2 + CA) / (S.S * S.E - 0.6 * P)) / (r.tSn - CA)) };
  near(`${hd} head t`, r.tH, f(P, Dc, SE, o)); truth(`${hd} head plate ≥ t + CA, or flagged at the plate list limit`, r.tHf + 1e-9 >= r.tH + CA || r.W.some(w => w.sev === 'r' && /plate list limit/.test(w.t)));
  truth(`${hd} head limits listed`, Array.isArray(r.hk.lim) && r.hk.lim.length > 0); truth(`${hd} GA, report and BOM build${err ? ': ' + err.slice(0, 200) : ''}`, !err);
}
// transients, hand checks: the energy balance closes over the stepped path (properties re-read here from the table in src/main.js),
// the relief temperature is the saturation temperature at the set pressure, the surge returns to NLL, a pump stop cannot raise the
// level by more than the coil holdup, and the pump-down time is (charge − NLL inventory) / flow
{ const SRC = fs.readFileSync(path.resolve('src/main.js'), 'utf8'), TB = n => JSON.parse(SRC.match(new RegExp('const ' + n + '=(\\[\\[.*?\\]\\]);'))[1]);
  const satOf = a => F => { const rw = (x, y, t) => { const L = k => x[k] + (y[k] - x[k]) * t; return { P: L(1), rl: L(2), rv: L(3), hl: L(4), hv: L(5) } }; if (F <= a[0][0]) return rw(a[0], a[0], 0); if (F >= a[a.length - 1][0]) return rw(a[a.length - 1], a[a.length - 1], 0); const i = Math.floor((F - a[0][0]) / 5); return rw(a[i], a[i + 1], (F - a[i][0]) / 5) };
  for (const pre of ['0', '5', '12', '13']) {
    await p.$eval('#preset', (e, v) => { e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })) }, pre); await p.waitForTimeout(150);
    const { r, S } = await p.evaluate(() => ({ r: JSON.parse(JSON.stringify(__gl.R(), (k, v) => typeof v === 'function' ? undefined : v)), S: JSON.parse(JSON.stringify(__gl.S())) }));
    const t = r.tr, ss = t.ss, sat = satOf(TB(S.ref === 'co2' ? 'CO2' : 'NH3')), J = 144 / 778.169, v = r.vol / t.M;
    const u = T => { const q = sat(T), ul = q.hl - q.P * J / q.rl, uv = q.hv - q.P * J / q.rv, x = (v - 1 / q.rl) / (1 / q.rv - 1 / q.rl); return ul + x * (uv - ul) };
    if (ss.pts.length > 1) { let Q = 0; for (let i = 1; i < ss.pts.length; i++) { const a = ss.pts[i - 1], c = ss.pts[i]; Q += (c.t - a.t) * (t.UA * (S.Tamb - (a.T + c.T) / 2) - t.Qsb) }
      const e0 = ss.pts[0], e1 = ss.pts[ss.pts.length - 1]; near(`preset ${pre} standstill energy balance`, Q, t.M * (u(e1.T) - u(e0.T)) + r.dry * 0.11 * (e1.T - e0.T), 0.01) }
    if (ss.Trel != null) near(`preset ${pre} relief temperature = Tsat at the set pressure`, sat(ss.Trel).P - 14.696, S.P, 1e-4);
    truth(`preset ${pre} standstill ends below the set pressure`, ss.sEnd.P <= S.P + 0.5);
    if (t.sg) { const L = r.L, VN = t.sg.VN; near(`preset ${pre} start-up returns to NLL`, t.sg.startup.pts.at(-1).h, L.NLL, 0.03); near(`preset ${pre} defrost returns to NLL`, t.sg.defrost.pts.at(-1).h, L.NLL, 0.03);
      truth(`preset ${pre} pump stop rise ≤ coil holdup`, t.sg.stop.vMax <= VN + r.vSurge + 1e-6); truth(`preset ${pre} start-up dip ≤ coil holdup`, t.sg.startup.vMin >= VN - r.vSurge - 1e-6) }
    if (t.pd) near(`preset ${pre} pump-down time`, t.pd.tEnd, (S.chg - Math.min(r.charge, S.chg)) / ((r.mTot ?? r.mSys) * S.pdR / 100), 1e-6);
  } }
// v0.24 hand checks: Appendix 1-5(d) Δ by eq. (1) and A_rL / A_eL, UG-39 flat-head openings (t2 with 2C capped at 0.50,
// every opening passes by area, by thickness or with a pad that closes the area), standby unit Q = UA·(Ta − Tsat at the hold
// pressure), load steps return to NLL and the step-up rise is at most the holdup difference; variants, JSON round trip, targets
{ const dl = x => 326.6 * Math.sqrt(x); // 2025 edition, Appendix 1-5 eq. (1)
  for (const P of [null, 40]) {
    await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
    const { cj, S, ha } = await p.evaluate((P) => { const S = __gl.S(); S.hd = 'cone'; S.ha = 30; if (P) S.P = P; const r = __gl.calc(); const out = { cj: JSON.parse(JSON.stringify(r.cj)), S: JSON.parse(JSON.stringify(S)), ha: S.ha }; S.hd = 'ell'; return out }, P);
    const x = S.P / (S.S * S.E), D = dl(x); near(`cone junction P=${S.P}: Δ = 326.6√(P/SE) (eq. 1)`, cj.D, D, 1e-6);
    near(`cone junction P=${S.P}: f1 = W/(2πR) + M/(πR²), tension only`, cj.f1, Math.max(0, cj.W / (2 * Math.PI * cj.RL) + cj.M / (Math.PI * cj.RL ** 2)), 1e-6); truth(`cone junction P=${S.P}: bottom end carries the head and its liquid`, cj.W > 0);
    if (ha > D) { const a = ha * Math.PI / 180, QL = S.P * cj.RL / 2 + cj.f1, Ar = QL * cj.RL * Math.tan(a) * (1 - D / ha) / (S.S * S.E), Ae = Math.max(0, cj.ts - cj.t) * Math.sqrt(cj.RL * cj.ts) + Math.max(0, cj.tc - cj.tr) * Math.sqrt(cj.RL * cj.tc / Math.cos(a));
      near(`cone junction P=${S.P}: A_rL`, cj.ArL, Ar, 1e-6); near(`cone junction P=${S.P}: A_eL`, cj.AeL, Ae, 1e-6); truth(`cone junction P=${S.P}: ok ⇔ A_eL ≥ A_rL`, cj.ok === (Ae >= Ar - 1e-9)) }
    else truth(`cone junction P=${S.P}: no reinforcement when α ≤ Δ`, cj.need === false && cj.ok === true) }
  // v0.25: Appendix 1-5(e) small end at the axial nozzles (Δ by eq. (6), A_eS by eq. (8)), A_rS and A_eS by hand; STEP: flat heads meet the shell
  { const ds = x => 89 * Math.sqrt(x); // 2025 edition, Appendix 1-5 eq. (6)
    for (const hd of ['cone', 'tcone']) { await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
      const { cs, S } = await p.evaluate((hd) => { const S = __gl.S(); S.hd = hd; S.ha = 30; const r = __gl.calc(); const o = { cs: JSON.parse(JSON.stringify(r.cjs || [])), S: JSON.parse(JSON.stringify(S)) }; S.hd = 'ell'; __gl.calc(); return o }, hd);
      const sm = cs.filter(j => j.k === 'S'); truth(`${hd}: small ends checked at the axial nozzles`, sm.length > 0); truth(`${hd}: large end ${hd === 'cone' ? 'checked' : 'replaced by the knuckle'}`, cs.some(j => j.k === 'L') === (hd === 'cone'));
      sm.forEach(j => { const a = 30 * Math.PI / 180, D = ds(S.P / S.S); near(`${hd} ${j.nz}: Δ = 89√(P/SE) (eq. 6)`, j.D, D, 1e-6); near(`${hd} ${j.nz}: f2`, j.f2, Math.abs(j.ld.P) / (2 * Math.PI * j.Rs) + Math.hypot(j.ld.Mc, j.ld.ML) / (Math.PI * j.Rs ** 2), 1e-6);
        if (30 > D) { const Qs = S.P * j.Rs / 2 + j.f2, Ar = Qs * j.Rs * Math.tan(a) * (1 - D / 30) / S.S, Ae = 0.78 * (Math.sqrt(j.Rs * j.ts) * Math.max(0, j.ts - j.t) + Math.sqrt(j.Rs * j.tc / Math.cos(a)) * Math.max(0, j.tc - j.tr)); near(`${hd} ${j.nz}: A_rS`, j.ArS, Ar, 1e-6); near(`${hd} ${j.nz}: A_eS`, j.AeS, Ae, 1e-6); truth(`${hd} ${j.nz}: ok ⇔ A_eS ≥ A_rS`, j.ok === (Ae >= Ar - 1e-9)) } }) }
    // Appendix 14 (VIII-1 2025) by VIII-2 4.6.4: flange factors, Mo, X1 and the Table 4.6.3 criteria; scope in the app (single, central)
    { const k = flangeK(1.5); near('VIII-2 T.4.16.4: Z(K=1.5)', k.Z, 3.25 / 1.25, 1e-9); near('VIII-2 T.4.16.4: T(K=1.5)', k.T, 1.7107, 2e-4); near('VIII-2 T.4.16.4: U(K=1.5)', k.U, 5.4516, 2e-4); near('VIII-2 T.4.16.4: Y(K=1.5)', k.Y, 4.9610, 2e-4);
      const v = flangeFVf(1, 2); near('VIII-2 T.4.16.5: V(no hub) ≈ App. 2 0.550', v.V, 0.550103, 0.005); truth('VIII-2 T.4.16.5: f = 1 without a hub', v.f === 1);
      const g = { P: 250, S: 20000, A: 25, Bs: 24.125, g0s: 0.4375, Bn: 13, g0n: 0.4 }, r2 = app14({ ...g, t: 2 }), r3 = app14({ ...g, t: 3 }), R = (g.Bs - g.Bn) / 2 - g.g0n;
      near('App. 14: Mo by eq. 4.6.10', r2.Mo, 0.785 * g.Bn ** 2 * g.P * (R + g.g0n / 2) + 0.785 * (g.Bs ** 2 - g.Bn ** 2) * g.P * (R + g.g0n) / 2, 1e-9);
      near('App. 14: X1 by eq. 4.6.15', r2.X1, (r2.Mo - r2.MH * (1 + r2.Fs * 2 / Math.sqrt(g.Bs * g.g0s))) / r2.Mo, 1e-9); near('App. 14: S_HO = X1·S_H', r2.SHO, r2.X1 * r2.SH, 1e-9);
      truth('App. 14: ok ⇔ every Table 4.6.3 criterion met', r2.ok === r2.chk.every(c => c.v <= c.lim + 1e-6) && r3.ok === r3.chk.every(c => c.v <= c.lim + 1e-6)); truth('App. 14: a thicker head lowers the governing stress', r3.gov.v < r2.gov.v);
      truth('App. 14: S_HO limit is 1.5 × the nozzle allowable', app14({ ...g, t: 2, Sho: 17100 }).chk.find(c => c.k === 'S_HO').lim === 1.5 * 17100);
      truth('App. 14: no-nozzle case sets S_H = S_R = 0', app14({ ...g, t: 2, nozzle: false }).SHO === 0);
      await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
      const a = await p.evaluate(() => { const S = __gl.S(); S.hd = 'flat'; const r = __gl.calc(), z = r.nz.find(z => /Top head/.test(z.on)), big = { ...z, p: [24, 24, 23.25, 'std'], pos: { ...z.pos, v: ['top', 0, ''], vy: 0 } }, o = { one: __gl.rf({ ...r, nz: [big] })[0], two: __gl.rf({ ...r, nz: [big, { ...z, t: 'NX', pos: { ...z.pos, v: ['top', 0.6, ''] } }] })[0], off: __gl.rf({ ...r, nz: [{ ...big, pos: { ...big.pos, v: ['top', 0.5, ''] } }] })[0] }; S.hd = 'ell'; __gl.calc(); return JSON.parse(JSON.stringify(o)) });
      truth('App. 14: a single central opening > D/2 is computed', !!a.one.a14 && /Appendix 14/.test(a.one.txt)); truth('App. 14: a second opening in the head is out of scope', !a.two.a14 && /shares the head/.test(a.two.txt)); truth('App. 14: an off-axis opening is out of scope', !a.off.a14 && /not on the head axis/.test(a.off.txt)) }
    // Fatigue screening, VIII-2 2025 5.5.3: Annex 3-F.1 curves read off Figures 3-F.1 and 3-F.3, Tables 5.8/5.9, Method B sums
    { near('3-F.1 (carbon steel): about 1,000 cycles at 85 ksi', Math.log10(nCycles(85)), 3, 0.05); near('3-F.1: S_as ≈ 12.5 ksi at 10⁶', saAt1e6(), 12.5, 0.04);
      near('3-F.3 (3XX): about 1,000 cycles at 120 ksi', Math.log10(nCycles(120, true)), 3, 0.05); near('3-F.3: S_as ≈ 18.5 ksi at 10⁶', saAt1e6(true), 18.5, 0.05);
      truth('3-F.1: below the curve end (7 ksi) life is unlimited', nCycles(6.9) === Infinity); truth('3-F.1: life falls as the stress rises', nCycles(30) < nCycles(20) && nCycles(20) < nCycles(15));
      truth('Table 5.8 factors', [50, 51, 100, 150, 250, 350, 450, 451].map(tFactor).join() === '0,1,1,2,4,8,12,20'); truth('Table 5.9 limits', [limitA(true, false), limitA(true, true), limitA(false, false), limitA(false, true)].join() === '1000,350,400,60');
      const b = { P: 250, S: 20000, E: 29.4e6, alpha: 6.4e-6, nFP: 240, nOp: 29200, Kf: 2.5 }, s1 = screen({ ...b, dT: 0 }), s2 = screen({ ...b, integral: false, dT: 160 }), s3 = screen({ ...b, dP: 60 });
      truth('Method A: pressure cycles only pass 1000', s1.okA && s1.sumA === 240); near('Method B: D = D_FP + D_PN + D_TR', s2.D, s2.DFP + s2.DPN + s2.DTR, 1e-9);
      near('Method A: N_ΔTE = N · factor(ΔT)', s2.nTE, 29200 * 4, 1e-9); truth('nonintegral: K_fb = 3 and limit 400', s2.Kfb === 3 && s2.limA === 400 && !s2.okA);
      near('eq. 5.23: D_TR with the E-corrected curve', s2.DTR, 29200 / nCycles(28.3e3 / Math.min(28.3e3, 29.4e3) * 3 * 29.4e3 * 6.4e-6 * 160), 1e-9);
      truth('Method A: a swing > 20 % of P counts every operating cycle', s3.nPO === 29200); truth('ok ⇔ A or B passes', [s1, s2, s3].every(x => x.ok === (x.okA || x.okB)));
      await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
      const f = await p.evaluate(() => { const S = __gl.S(), r = __gl.calc(), a = r.fat, hot = a.rows.find(x => x.hot), w = r.W.some(x => x.st === 'trans' && /Fatigue screening/.test(x.t)); S.nHG = 0; const z = __gl.calc().fat; S.nHG = 4; __gl.calc();
        return { n: a.rows.length, nz: r.nz.length, hot: hot && hot.name, D: hot ? hot.D : 0, nOp: a.nOp, w, z: { nOp: z.nOp, hot: z.rows.some(x => x.hot), D: z.rows.reduce((m, x) => Math.max(m, x.DTR), 0) } } });
      truth('fatigue: one row per nozzle plus shell and heads', f.n === f.nz + 1); truth('fatigue LPR: the wet suction return sees the hot gas', !!f.hot); truth('fatigue LPR: full ΔT on a padded nozzle needs analysis (D > 1)', f.D > 1);
      near('fatigue: N_op = 4 a day × 365 × 20 years', f.nOp, 4 * 365 * 20, 1e-9); truth('fatigue: a Transients warning is raised', f.w); truth('fatigue: no hot-gas cycles, no ΔT damage', f.z.nOp === 0 && !f.z.hot && f.z.D === 0);
      await p.$eval('#preset', (e) => { e.value = '5'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
      truth('fatigue: the HP receiver passes (pressure cycles only)', await p.evaluate(() => __gl.calc().fat.rows.every(x => x.ok && !x.hot))) }
    // change history: edits are recorded, quick edits of one field merge, undo/redo restore inputs and results
    { await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
      const h = await p.evaluate(() => { const S = __gl.S, D0 = __gl.R().D, q0 = S().Q, n0 = __gl.hist().u; const set = (k, v) => { const el = document.getElementById('i_' + k); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })) };
        set('Q', 300); set('Q', 400); const n1 = __gl.hist().u, D1 = __gl.R().D; __gl.undo(); const back = [S().Q, __gl.R().D]; __gl.redo(); const fwd = S().Q; return { q0, n0, n1, D0, D1, back, fwd } });
      truth('history: one entry for quick edits of the same field', h.n1 === h.n0 + 1); truth('history: undo restores the input and the result', h.back[0] === h.q0 && h.back[1] === h.D0 && h.D1 !== h.D0); truth('history: redo reapplies', h.fwd === 400) }
    // GA sheet: side-nozzle elevations, top-nozzle projection and C/L-to-face are dimensioned
    { const ga = await p.evaluate(async () => { const ms = [...document.querySelectorAll('script[src]')].map(x => x.src).find(x => /assets\/index/.test(x)), f = '/assets/' + ((await (await fetch(ms)).text()).match(/drawing-[\w-]+\.js/) || [])[0];
        let mod; try { mod = await import(f) } catch (e) { return null } const G = __gl.sheetG(), sh = mod.buildSheet(G), t = sh.prims.filter(q => q.t === 'text' && q.l === 'DIM').map(q => q.s), side = G.nz.filter(n => n.pl.k === 'side').map(n => n.pl.el).sort((a, b) => a - b);
        return { t, first: side.length ? +side[0].toFixed(2) : null } });
      truth('GA: drawing module loads', !!ga); if (ga) { truth('GA: lowest side nozzle elevation from BTL is dimensioned', ga.first == null || ga.t.includes(`${ga.first}"`)); truth('GA: C/L to face of a side nozzle', ga.t.some(s => /C\/L TO FACE/.test(s))) } }
    // head nozzles of a vertical receiver do not share a spot (N5 purger had no vertical position)
    { await p.$eval('#preset', (e) => { e.value = '5'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
      const d = await p.evaluate(() => { __gl.S().ori = 'v'; __gl.calc(); const G = __gl.sheetG(), a = G.nz.find(n => n.t === 'N1'), b = G.nz.find(n => n.t === 'N5'); const r = Math.hypot(a.pl.fx - b.pl.fx, (a.pl.fy || 0) - (b.pl.fy || 0)) - (a.flOD + b.flOD) / 2; __gl.S().ori = 'h'; __gl.calc(); return r });
      truth('vertical receiver: N1 and N5 flanges clear each other', d >= 0) }
    // UW-9(c): 3:1 outside taper on the thicker plate when the thickness step exceeds min(1/8", thinner/4)
    for (const [pre, hd] of [['12', 'hemi'], ['12', 'tori'], ['0', 'hemi']]) { await p.$eval('#preset', (e, v) => { e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })) }, pre); await p.waitForTimeout(150);
      const c = await p.evaluate((hd) => { const S = __gl.S(); S.hd = hd; const r = __gl.calc(); const m = __gl.cad(), sh = m.find(x => x.name === 'Shell'), bh = m.find(x => /Bottom head|Left head/.test(x.name)); const o = { ts: r.tSn, th: r.tHn, Ri: r.D / 2, sh: sh.prof, hd: bh.prof.slice(0, 3) }; S.hd = 'ell'; __gl.calc(); return o }, hd);
      const d = c.ts - c.th, need = Math.abs(d) > Math.min(0.125, Math.min(c.ts, c.th) / 4);
      if (!need) truth(`UW-9 ${hd} p${pre}: step ${d.toFixed(4)}" within the limit, no taper`, c.sh.length === 4);
      else if (d > 0) { truth(`UW-9 ${hd} p${pre}: shell end tapers to the head`, c.sh.length === 6 && Math.abs(c.sh[1][0] - (c.Ri + c.th)) < 1e-9); near(`UW-9 ${hd} p${pre}: taper 3:1`, c.sh[2][1] - c.sh[1][1], 3 * d, 1e-9) }
      else { truth(`UW-9 ${hd} p${pre}: head flange tapers to the shell`, Math.abs(c.hd[1][0] - (c.Ri + c.ts)) < 1e-9); near(`UW-9 ${hd} p${pre}: taper 3:1`, c.hd[2][1] - c.hd[1][1], -3 * d, 1e-9) } }
    for (const hd of ['flat', 'cone']) { const c = await p.evaluate((hd) => { const S = __gl.S(); S.hd = hd; S.sf = 2; const r = __gl.calc(); const m = __gl.cad(), sh = m.find(x => x.name === 'Shell'), bh = m.find(x => /Bottom head|Left head/.test(x.name)), lg = m.filter(x => /^Leg \d$/.test(x.name)); const zs = sh.prof.map(v => v[1]), Ro = r.D / 2 + r.tSn, hR = Math.max(...bh.prof.map(v => v[0]));
        const clear = lg.every(l => Math.hypot(l.O[0], l.O[1]) - l.prof[1][0] >= hR - 1e-6); S.hd = 'ell'; __gl.calc(); return { z0: sh.O[2] + sh.O[0], len: Math.max(...zs) - Math.min(...zs), TT: r.TT, hR, Ro, clear } }, hd);
      near(`STEP ${hd}: shell runs the full T/T`, c.len, c.TT, 1e-9); truth(`STEP ${hd}: shell starts at the tangent line`, Math.abs(c.z0) < 1e-9); truth(`STEP ${hd}: legs clear the head`, c.clear); if (hd === 'flat') near('STEP flat: plate OD = shell OD', c.hR, c.Ro, 1e-9) } }
  await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
  const { r, S } = await p.evaluate(() => { const S = __gl.S(); S.hd = 'flat'; const r = JSON.parse(JSON.stringify(__gl.calc(), (k, v) => typeof v === 'function' ? undefined : v)); const o = { r, S: JSON.parse(JSON.stringify(S)) }; S.hd = 'ell'; __gl.calc(); return o });
  const CA = S.CA, Dc = r.D + 2 * CA, m = Math.min(1, (S.P * (r.D / 2 + CA) / (S.S * S.E - 0.6 * S.P)) / (r.tSn - CA)), C = Math.max(0.2, 0.33 * m), t2 = Dc * Math.sqrt(Math.min(2 * C, 0.5) * S.P / (S.S * (S.Eh ?? S.E)));
  const fr = r.rf.filter(x => x.flat && !x.big); truth('flat head: openings checked by UG-39', fr.length > 0);
  fr.forEach(x => { near(`flat head ${x.t}: UG-39(c)(2) t2`, x.t2, t2, 1e-6); truth(`flat head ${x.t}: passes by area, thickness or pad`, x.Av >= x.A - 1e-9 || x.alt || (x.pad && x.Avt >= x.A - 1e-6)) });
  const SRC = fs.readFileSync(path.resolve('src/main.js'), 'utf8'), TB = n => JSON.parse(SRC.match(new RegExp('const ' + n + '=(\\[\\[.*?\\]\\]);'))[1]);
  for (const pre of ['0', '12']) {
    await p.$eval('#preset', (e, v) => { e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })) }, pre); await p.waitForTimeout(150);
    const { r, S } = await p.evaluate(() => ({ r: JSON.parse(JSON.stringify(__gl.R(), (k, v) => typeof v === 'function' ? undefined : v)), S: JSON.parse(JSON.stringify(__gl.S())) }));
    const a = TB(S.ref === 'co2' ? 'CO2' : 'NH3'), Ph = S.P * (S.pHold ?? 90) / 100 + 14.696; let Th = null; for (let i = 1; i < a.length; i++) if (a[i][1] >= Ph) { Th = a[i - 1][0] + (a[i][0] - a[i - 1][0]) * (Ph - a[i - 1][1]) / (a[i][1] - a[i - 1][1]); break }
    const sb = r.tr.sb; if (Th != null) near(`preset ${pre} standby unit Q = UA·(Ta − Tsat)`, sb.Q, Math.max(0, r.tr.UA * (r.tr.Ta - Th)), 0.02);
    const g = r.tr.sg; if (g) { near(`preset ${pre} load step up returns to NLL`, g.loadUp.pts.at(-1).h, r.L.NLL, 0.03); near(`preset ${pre} load step down returns to NLL`, g.loadDown.pts.at(-1).h, r.L.NLL, 0.03);
      truth(`preset ${pre} load step up rise ≤ holdup difference`, g.loadUp.vMax <= g.VN + (g.Il - r.vSurge) + 1e-6); truth(`preset ${pre} part-load holdup > full-load holdup`, g.Il > r.vSurge) } }
  // variants and the design file
  await p.$eval('#preset', (e) => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
  const v = await p.evaluate(() => __gl.v24());
  truth('variants: comparison lists results and the changed input', v.rows > 25 && v.diff.includes('Dsel')); truth('design JSON round trip keeps inputs and variants', v.round); truth('design JSON import rejects a foreign file', v.reject);
  truth('optimizer target: every feasible trial meets it', v.cons); truth('optimizer matrix built', v.mx); truth('optimizer continuous refinement within its range and no worse', v.cr) }
// neck schedule per nozzle (preset 11, CPR 54", N1 NPS 2½" on a 9/16" shell): Auto Sch 80 needs a pad and suggests Sch 160;
// Sch 160 (d = 2.125 + 2 CA ≤ 2⅜") is exempt by UG-36(c)(3); XXS (0.552" wall, B36.10M) is over the 40 ft/s limit
{ await p.$eval('#preset', e => { e.value = '11'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
  const run = (v) => p.evaluate(v => { __gl.S().nzSch = v ? { N1: v } : {}; __gl.calc(); const r = __gl.R(), z = r.nz.find(q => q.t === 'N1'), x = r.rf.find(q => q.t === 'N1');
    return { p: z.p, vel: z.vel, pad: !!x.pad, ex: !!x.exempt, np: x.noPad || null, dry: r.dry, W: r.W.map(w => w.t) } }, v);
  const a = await run(''), c = await run('160'), xx = await run('XXS'); await run('');
  truth('Auto N1 Sch 80 with pad', a.p[3] === '80' && a.pad); truth('Auto pad warning suggests Sch 160', a.np && a.np.sch === '160' && a.W.some(t => /^N1 needs a .* pad \(UG-37\)\. Without a pad: Sch 160 neck/.test(t)));
  truth('Sch 160 N1 exempt, no pad', c.p[3] === '160' && c.ex && !c.pad); near('Sch 160 N1 bore', c.p[2], 2.875 - 2 * 0.375);
  near('XXS N1 bore', xx.p[2], 2.875 - 2 * 0.552); truth('XXS velocity warning', xx.vel > 40 && xx.W.some(t => /^N1: Sch XXS neck chosen, velocity/.test(t)));
  near('XXS extra neck weight', xx.dry - a.dry, 10.69 * ((2.875 - 0.552) * 0.552 - (2.875 - 0.276) * 0.276) * 8 / 12) }
truth('no page errors', errs.length === 0); if (errs.length) console.log(errs);
if (UPDATE) { fs.writeFileSync(GOLD, JSON.stringify(gold, null, 1)); console.log(`golden values written for ${nPre} presets`) }
// optimizer on preset 0: the best feasible budget is never above the current design, feasible trials have no failing check, and
// the run leaves the design as it was
await p.$eval('#preset', e => { e.value = '0'; e.dispatchEvent(new Event('change', { bubbles: true })) }); await p.waitForTimeout(150);
{ const s0 = await p.evaluate(() => JSON.stringify(__gl.S())), o = await p.evaluate(() => __gl.opt());
  truth('optimizer evaluated designs', o.n > 20 && o.ok > 0); truth('optimizer best ≤ current', o.best <= o.cur + 1e-6); truth('optimizer feasible = no failing check', o.okClean); truth('optimizer leaves the design unchanged', o.S === s0); console.log(`optimizer: ${o.n} designs, ${o.ok} feasible`) }
await b.close(); srv.close();
console.log(`${checks} checks, ${fails} failed`); process.exit(fails ? 1 : 0);
