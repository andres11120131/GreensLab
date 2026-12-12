// Formed and flat heads for ASME VIII-1: geometry (depth, volume, metal, profiles) and the internal-pressure rules.
// Units: inches, psi. D is the inside diameter. z runs outward from the tangent line; rho is the distance from the axis.
//   ell   2:1 semi-elliptical, UG-32(c)
//   hemi  hemispherical, UG-32(e)
//   tori  torispherical F&D, crown radius L = shell OD, knuckle r = 6 % of L, UG-32(d)
//   cone  conical, half-apex angle alpha <= 30 deg, UG-32(f); the cone-to-cylinder junctions are Appendix 1-5(d) and (e)
//   tcone toriconical, any half-apex angle (mandatory above 30 deg), knuckle r = max(6 % of the head OD, 3t), UG-32(g):
//         cone by UG-32(f) eq. (4) on the diameter at the knuckle tangent, knuckle by Appendix 1-4(d); no Appendix 1-5 junction
//   flat  welded flat head, UG-34 sketch (f) or (g), C = 0.33 m >= 0.20

export const HEAD_TYPES = [['ell', '2:1 semi-elliptical'], ['hemi', 'Hemispherical'], ['tori', 'Torispherical (F&D)'], ['cone', 'Conical'], ['tcone', 'Toriconical'], ['flat', 'Flat (welded)']];
export const HEAD_NAME = Object.fromEntries(HEAD_TYPES);
export const HEAD_REF = { ell: 'UG-32(c)', hemi: 'UG-32(e)', tori: 'UG-32(d)', cone: 'UG-32(f)', tcone: 'UG-32(g)', flat: 'UG-34' }; // 2025 edition lettering
// thinning allowed for in forming (nominal plate x f = minimum after forming)
export const formF = h => (h === 'ell' || h === 'hemi' || h === 'tori' || h === 'tcone') ? 0.9 : 1;
export const isCone = h => h === 'cone' || h === 'tcone';
const rad = a => a * Math.PI / 180;

// Inside and outside surfaces of a head of thickness t (in), as z(rho)
export function hGeo(h, D, t = 0, alpha = 30, Lc) {
  const Ri = D / 2, Ro = Ri + t, a = rad(alpha);
  let zi, zo, depth, Rc = null;
  if (h === 'hemi') { zi = r => Math.sqrt(Math.max(0, Ri * Ri - r * r)); zo = r => Math.sqrt(Math.max(0, Ro * Ro - r * r)); depth = Ri; Rc = Ri }
  else if (h === 'tori') {
    const L = Lc || D + 2 * t, rk = 0.06 * L, c = Ri - rk, zc = -Math.sqrt(Math.max(0, (L - rk) ** 2 - c * c)), rj = c * L / (L - rk);
    zi = r => r <= rj ? zc + Math.sqrt(Math.max(0, L * L - r * r)) : Math.sqrt(Math.max(0, rk * rk - (r - c) ** 2));
    const Lo = L + t, rko = rk + t, rjo = c * Lo / (L - rk);
    zo = r => r <= rjo ? zc + Math.sqrt(Math.max(0, Lo * Lo - r * r)) : Math.sqrt(Math.max(0, rko * rko - (r - c) ** 2));
    depth = zc + L; Rc = L; return fin({ h, D, t, Ri, Ro, zi, zo, depth, Rc, L, rk, c, zc, rj, rjo, alpha })
  }
  else if (h === 'tcone') {
    // knuckle radius rk centred at (c, 0); tangent to the cone at the knuckle angle alpha; Lc = head OD (rk = 6 % of it)
    const rk = Math.max(0.06 * (Lc || D + 2 * t), 3 * t), c = Ri - rk, ta = Math.tan(a), sa = Math.sin(a), ca = Math.cos(a), rt = c + rk * ca, zt = rk * sa, rto = c + (rk + t) * ca;
    zi = r => r >= rt ? Math.sqrt(Math.max(0, rk * rk - (r - c) ** 2)) : zt + (rt - r) / ta;
    zo = r => r >= rto ? Math.sqrt(Math.max(0, (rk + t) ** 2 - (r - c) ** 2)) : zt + (rt - r) / ta + t / sa;
    depth = zt + rt / ta; return fin({ h, D, t, Ri, Ro, zi, zo, depth, Rc, rk, c, rt, zt, rto, Dt: 2 * rt, alpha });
  }
  else if (h === 'cone') { const ta = Math.tan(a), sa = Math.sin(a); zi = r => Math.max(0, (Ri - r) / ta); zo = r => Math.max(0, (Ri - r) / ta + t / sa); depth = Ri / ta }
  else if (h === 'flat') { zi = () => 0; zo = () => t; depth = 0; return fin({ h, D, t, Ri, Ro: Lc > D ? Lc / 2 : Ro, zi, zo, depth, Rc, alpha }) } // plate OD = shell OD (Lc) when given
  else { zi = r => Ri / 2 * Math.sqrt(Math.max(0, 1 - (r / Ri) ** 2)); zo = r => (Ri / 2 + t) * Math.sqrt(Math.max(0, 1 - (r / Ro) ** 2)); depth = Ri / 2; Rc = 0.9 * D }
  return fin({ h, D, t, Ri, Ro, zi, zo, depth, Rc, alpha });
}
function fin(g) {
  // shell-method integrals: volume under a surface z(rho) over 0..R
  const I = (f, R, n = 400) => { let s = 0; for (let k = 0; k < n; k++) { const r = (k + 0.5) / n * R; s += 2 * Math.PI * r * f(r) } return s * R / n };
  g.vol = g.h === 'ell' ? Math.PI * g.D ** 3 / 24 : g.h === 'hemi' ? Math.PI * g.D ** 3 / 12 : g.h === 'cone' ? Math.PI * g.Ri * g.Ri * g.depth / 3 : g.h === 'flat' ? 0 : I(g.zi, g.Ri);
  g.metal = Math.max(0, I(g.zo, g.Ro) - g.vol);
  g.dout = g.zo(0);
  return g;
}
// CAD profile (rho, z) of the head ring, outside from the tangent to the axis, then inside back to the tangent.
// Points may carry {zc,a,b}: the segment to the next point is an ellipse arc centred on the axis at z = zc.
export function hProf(h, D, t, alpha = 30, Lc, n = 24) {
  const g = hGeo(h, D, t, alpha, Lc), Ri = g.Ri, Ro = g.Ro;
  if (h === 'ell') return [[Ri, 0], [Ro, 0, { zc: 0, a: Ro, b: Ri / 2 + t }], [0, Ri / 2 + t], [0, Ri / 2, { zc: 0, a: Ri, b: Ri / 2 }]];
  if (h === 'hemi') return [[Ri, 0], [Ro, 0, { zc: 0, a: Ro, b: Ro }], [0, Ro], [0, Ri, { zc: 0, a: Ri, b: Ri }]];
  if (h === 'flat') return [[0, 0], [Ro, 0], [Ro, t], [0, t]];
  if (h === 'cone') { const Rs = Lc > D ? Math.min(Lc / 2, Ro) : Ro; return [[Ri, 0], [Rs, 0], [Rs, g.zo(Rs)], [0, g.zo(0)], [0, g.depth]] } // seats flush on the shell OD (Lc) when the cone is thicker
  if (h === 'tcone') {
    const a = rad(alpha), R1 = g.rk + t, out = [[Ri, 0], [Ro, 0, { zc: 0, rc: g.c, a: R1, b: R1 }], [g.c + R1 * Math.cos(a), R1 * Math.sin(a)]];
    out.push([0, g.zo(0)], [0, g.depth], [g.c + g.rk * Math.cos(a), g.rk * Math.sin(a), { zc: 0, rc: g.c, a: g.rk, b: g.rk }]);
    return out;
  }
  // torispherical: knuckle as a polyline, crown as an arc centred on the axis
  // knuckles as true circular arcs centred at (c, 0) (rc in the CAD writer), so the STEP has smooth toroidal faces
  return [[Ri, 0], [Ro, 0, { zc: 0, rc: g.c, a: g.rk + t, b: g.rk + t }], [g.rjo, g.zo(g.rjo), { zc: g.zc, a: g.L + t, b: g.L + t }], [0, g.zo(0)],
    [0, g.zi(0), { zc: g.zc, a: g.L, b: g.L }], [g.rj, g.zi(g.rj), { zc: 0, rc: g.c, a: g.rk, b: g.rk }]];
}
// polyline of a surface for drawings (n points from the tangent at rho = R to the axis)
export function hPts(g, outer, n = 36) { const R = outer ? g.Ro : g.Ri, f = outer ? g.zo : g.zi, p = []; for (let k = 0; k <= n; k++) { const r = R * Math.cos(k / n * Math.PI / 2); p.push([r, f(r)]) } if (g.h === 'cone' || g.h === 'flat') return [[R, f(R)], [0, f(0)]]; if (g.h === 'tcone') { const rr = g.rk + (outer ? g.t : 0), q = []; for (let k = 0; k <= 8; k++) { const th = k / 8 * rad(g.alpha); q.push([g.c + rr * Math.cos(th), rr * Math.sin(th)]) } q.push([0, f(0)]); return q } return p }

// Internal pressure. Dc: corroded inside diameter; L: corroded crown radius (tori); m = tr/ts of the shell (flat)
export function hReq(h, P, Dc, SE, o = {}) {
  const a = rad(o.alpha ?? 30);
  if (h === 'hemi') return P * (Dc / 2) / (2 * SE - 0.2 * P);
  if (h === 'tori') return 0.885 * P * o.L / (SE - 0.1 * P);
  if (h === 'cone') return P * Dc / (2 * Math.cos(a) * (SE - 0.6 * P));
  if (h === 'tcone') { const k = tconeK(Dc, o); return Math.max(P * k.Di / (2 * Math.cos(a) * (SE - 0.6 * P)), P * k.L * k.M / (2 * SE - 0.2 * P)) }
  if (h === 'flat') return Dc * Math.sqrt(flatC(o.m) * P / SE);
  return P * Dc / (2 * SE - 0.2 * P);
}
// toriconical, corroded: knuckle inside radius rk (6 % of the nominal head OD + CA), cone diameter at the knuckle tangent Di,
// Appendix 1-4(d) knuckle L = Di / (2·cos α), M = (3 + √(L/r)) / 4
export function tconeK(Dc, o = {}) {
  const a = rad(o.alpha ?? 30), rk = Math.max(0.06 * (o.Do ?? Dc), 3 * (o.tn ?? 0)) + (o.CA ?? 0), Di = Dc - 2 * rk * (1 - Math.cos(a)), L = Di / (2 * Math.cos(a));
  return { rk, Di, L, M: (3 + Math.sqrt(L / rk)) / 4 };
}
export function hMawp(h, t, Dc, SE, o = {}) {
  const a = rad(o.alpha ?? 30);
  if (h === 'hemi') return 2 * SE * t / (Dc / 2 + 0.2 * t);
  if (h === 'tori') return SE * t / (0.885 * o.L + 0.1 * t);
  if (h === 'cone') return 2 * SE * t * Math.cos(a) / (Dc + 1.2 * t * Math.cos(a));
  if (h === 'tcone') { const k = tconeK(Dc, o); return Math.min(2 * SE * t * Math.cos(a) / (k.Di + 1.2 * t * Math.cos(a)), 2 * SE * t / (k.L * k.M + 0.2 * t)) }
  if (h === 'flat') return (t / Dc) ** 2 * SE / flatC(o.m);
  return 2 * SE * t / (Dc + 0.2 * t);
}
export const flatC = m => Math.max(0.2, 0.33 * (m ?? 1));
// required thickness at an opening (UG-37(a)): the head rule with E = 1, for ellipsoidal heads the equivalent sphere K1·D (K1 = 0.9)
export function hTrOpen(h, P, Dc, S, o = {}) {
  if (h === 'ell') return P * 0.9 * Dc / (2 * S - 0.2 * P);
  if (h === 'tori') return P * o.L / (2 * S - 0.2 * P);
  if (h === 'tcone') { const k = tconeK(Dc, o); return P * k.Di / (2 * Math.cos(rad(o.alpha ?? 30)) * (S - 0.6 * P)) }
  return hReq(h, P, Dc, S, o);
}
// Code limits for the chosen head, each {k, t, v, ok, ref}
export function hLimits(h, P, SE, t, Dc, o = {}) {
  const L = [];
  if (h === 'ell') { L.push({ k: 'P/(S·E)', t: '≤ 0.665', v: P / SE, ok: P / SE <= 0.665, ref: 'UG-32(c)' }) }
  if (h === 'hemi') { L.push({ k: 'P/(S·E)', t: '≤ 0.665', v: P / SE, ok: P / SE <= 0.665, ref: 'UG-32(e)' }, { k: 't/L', t: '≤ 0.356', v: t / (Dc / 2), ok: t <= 0.356 * Dc / 2, ref: 'UG-32(e)' }) }
  if (h === 'tori') { L.push({ k: 'r/L', t: '≥ 0.06', v: 0.06, ok: true, ref: 'UG-32(i)' }, { k: 'L/Do', t: '≤ 1.0', v: (o.Lnom ?? o.L) / o.Do, ok: (o.Lnom ?? o.L) <= o.Do + 1e-6, ref: 'UG-32(i)' }, { k: 't/L', t: '≥ 0.002', v: t / o.L, ok: t / o.L >= 0.002, ref: 'UG-32(e)' }, { k: 'P/(S·E)', t: '≤ 0.665', v: P / SE, ok: P / SE <= 0.665, ref: 'UG-32(c)' }) }
  if (h === 'cone') { const a = o.alpha ?? 30; L.push({ k: 'α', t: '≤ 30°', v: a, ok: a <= 30, ref: 'UG-32(f)', deg: 1 }, { k: 'Junction', t: 'App. 1-5', v: null, ok: null, ref: '1-5(d)', note: 'junction reinforcement not computed' }) }
  if (h === 'tcone') { const a = o.alpha ?? 30, k = tconeK(Dc, o); L.push({ k: 'α', t: 'any', v: a, ok: true, ref: 'UG-32(g)', deg: 1 }, { k: 'r/Do', t: '≥ 0.06', v: (k.rk - (o.CA ?? 0)) / (o.Do ?? Dc), ok: (k.rk - (o.CA ?? 0)) >= 0.06 * (o.Do ?? Dc) - 1e-9, ref: 'UG-32(g)' }, { k: 'r/t', t: '≥ 3', v: k.rk / Math.max(t, 1e-9), ok: k.rk >= 3 * t - 1e-9, ref: 'UG-32(g)' }, { k: 'Junction', t: 'knuckle', v: null, ok: true, ref: 'App. 1-5', note: 'knuckle at the large end: Appendix 1-5 reinforcement not required' }) }
  if (h === 'flat') { const C = flatC(o.m); L.push({ k: 'C', t: '≥ 0.20', v: C, ok: C >= 0.2, ref: 'UG-34(d)' }, { k: 'Openings', t: 'UG-39', v: null, ok: null, ref: 'UG-39', note: 'openings not computed' }) }
  return L;
}

// Appendix 1-5(d), cone-to-cylinder junction at the large end under internal pressure (no knuckle, alpha <= 30 deg), 2025 edition.
// Δ = 326.6·√(P/(Ss·E1)) deg, eq. (1); no reinforcement when Δ >= alpha. Otherwise, with QL in tension,
//   ArL = k·QL·RL·tan α · (1 − Δ/α) / (Ss·E1), eq. (2),  QL = P·RL/2 + f1 (f1 axial load per inch of circumference, + tension), k = 1
//   AeL = (ts − t)·√(RL·ts) + (tc − tr)·√(RL·tc / cos α), eq. (3)   (excess metal within √(RL·ts) of the junction)
// RL inside radius (corroded), ts/tc corroded shell and cone thickness, t/tr their required thicknesses.
// When f1 is compressive and larger than P·RL/2 the design goes to U-2(g): flagged, not computed.
export const delta15 = x => 326.6 * Math.sqrt(Math.max(0, x));
export function coneJunction({ P, S, E1 = 1, RL, ts, t, tc, tr, alpha, f1 = 0 }) {
  const x = P / (S * E1), D = delta15(x), a = rad(alpha), QL = P * RL / 2 + f1;
  if (alpha <= D) return { x, D, need: false, QL, ArL: 0, AeL: 0, ok: true };
  const ArL = QL * RL * Math.tan(a) * (1 - D / alpha) / (S * E1);
  const AeL = Math.max(0, ts - t) * Math.sqrt(RL * ts) + Math.max(0, tc - tr) * Math.sqrt(RL * tc / Math.cos(a));
  return { x, D, need: true, QL, ArL, AeL, ok: AeL >= ArL - 1e-9, lim: Math.sqrt(RL * ts) };
}

// UG-39 openings in flat heads, d <= D/2: (b)(1) area A = 0.5·d·t + t·tn·(1 − fr1), t = head thickness required by UG-34 (E = 1);
// (c)(2) alternative: the head is thick enough with 2C in UG-34, capped at 0.50 for sketches (f) and (g).
export const flatC2 = m => Math.min(2 * flatC(m), 0.5);

// Appendix 1-5(e), cone-to-cylinder junction at the small end under internal pressure, 2025 edition.
// Δ = 89·√(P/(Ss·E1)) deg, eq. (6); no reinforcement when Δ >= alpha. Otherwise, with Qs in tension,
//   ArS = k·Qs·Rs·tan α · (1 − Δ/α) / (Ss·E1), eq. (7),  Qs = P·Rs/2 + f2, k = 1
//   AeS = 0.78·[√(Rs·ts)·(ts − t) + √(Rs·tc / cos α)·(tc − tr)], eq. (8)   (excess metal within √(Rs·ts) of the junction)
// For a closing cone the small cylinder is the nozzle neck at the apex.
export const delta152 = x => 89 * Math.sqrt(Math.max(0, x));
export function coneSmallEnd({ P, S, E1 = 1, Rs, ts, t, tc, tr, alpha, f2 = 0 }) {
  const x = P / (S * E1), D = delta152(x), a = rad(alpha), Qs = P * Rs / 2 + f2;
  if (alpha <= D) return { x, D, need: false, Qs, ArS: 0, AeS: 0, ok: true };
  const ArS = Qs * Rs * Math.tan(a) * (1 - D / alpha) / (S * E1);
  const AeS = 0.78 * (Math.sqrt(Rs * ts) * Math.max(0, ts - t) + Math.sqrt(Rs * tc / Math.cos(a)) * Math.max(0, tc - tr));
  return { x, D, need: true, Qs, ArS, AeS, ok: AeS >= ArS - 1e-9, lim: Math.sqrt(Rs * ts) };
}

// Mandatory Appendix 14 (VIII-1 2025): an integral flat head with a single, central opening larger than D/2 is designed by
// VIII-2 4.6.4 (eqs. 4.6.10 to 4.6.15, Tables 4.6.2 and 4.6.3) with the flange factors of VIII-2 Tables 4.16.4 and 4.16.5.
// A = shell OD, Bs = shell ID, Bn = opening ID, g0/g1 = hub thickness at the small/large end (no hub: g1 = g0, Xh = 2), t = head.
export function flangeFVf(Xg, Xh) {
  const lg = Math.log(Xg), lh = Math.log(Xh);
  const F = 0.897697 - 0.297012 * lg + 9.5257e-3 * lh + 0.123586 * lg * lg + 0.0358580 * lh * lh - 0.194422 * lg * lh - 0.0181259 * lg ** 3 + 0.0129360 * lh ** 3 - 0.0377693 * lg * lh * lh + 0.0273791 * lg * lg * lh;
  const V = Xh <= 0.5
    ? 0.500244 + 0.227914 / Xg - 1.87071 * Xh - 0.344410 / Xg ** 2 + 2.49189 * Xh ** 2 + 0.873446 * Xh / Xg + 0.189953 / Xg ** 3 - 1.06082 * Xh ** 3 - 1.49970 * Xh ** 2 / Xg + 0.719413 * Xh / Xg ** 2
    : 0.0144868 - 0.135977 / Xg - 0.0461919 / Xh + 0.560718 / Xg ** 2 + 0.0529829 / Xh ** 2 + 0.244313 / (Xg * Xh) + 0.113929 / Xg ** 3 - 0.00928265 / Xh ** 3 - 0.0266293 / (Xg * Xh ** 2) - 0.217008 / (Xg ** 2 * Xh);
  const f = Math.max(1, (0.0927779 - 0.0336633 * Xg + 0.964176 * Xg ** 2 + 0.0566286 * Xh + 0.347074 * Xh ** 2 - 4.18699 * Xh ** 3) / (1 - 5.96093e-3 * Xg + 1.62904 * Xh + 3.49329 * Xh ** 2 + 1.39052 * Xh ** 3));
  return { F, V, f };
}
export function flangeK(K) {
  const lk = Math.log10(K), Y = (0.66845 + 5.71690 * K * K * lk / (K * K - 1)) / (K - 1), T = (K * K * (1 + 8.55246 * lk) - 1) / ((1.04720 + 1.9448 * K * K) * (K - 1)),
    U = (K * K * (1 + 8.55246 * lk) - 1) / (1.36136 * (K * K - 1) * (K - 1)), Z = (K * K + 1) / (K * K - 1);
  return { Y, T, U, Z };
}
const hubX = (g0, g1, h, B) => { const ho = Math.sqrt(B * g0); return { Xg: g1 / g0, Xh: Math.abs(g1 - g0) < 1e-9 ? 2 : Math.min(2, Math.max(0.1, h / ho)), ho } };
export function app14({ P, S, A, Bs, g0s, g1s = g0s, hs = 0, Bn, g0n = 0, g1n = g0n, hn = 0, t, nozzle = true, Sho = S }) {
  const R = (Bs - Bn) / 2 - g1n, Mo = 0.785 * Bn * Bn * P * (R + g1n / 2) + 0.785 * (Bs * Bs - Bn * Bn) * P * (R + g1n) / 2;
  const xs = hubX(g0s, g1s, hs, Bs), fs = flangeFVf(xs.Xg, xs.Xh), K = A / Bn, k = flangeK(K);
  let SH = 0, SR = 0, Et, L = null, fn = null;
  const rs = Math.sqrt(Bs * g0s), q = 1 + fs.F * t / rs;
  if (nozzle && g0n > 0) {
    const xn = hubX(g0n, g1n, hn, Bn); fn = flangeFVf(xn.Xg, xn.Xh);
    const e = fn.F / xn.ho, d = k.U * g0n * g0n * xn.ho / fn.V; L = (t * e + 1) / k.T + t ** 3 / d;
    SH = fn.f * Mo / (L * g1n * g1n * Bn); SR = (1.33 * t * e + 1) * Mo / (L * t * t * Bn);
    Et = 0.91 * (g1n / g0n) ** 2 * (Bn + g0n) * fn.V * SH / (fn.f * Math.sqrt(Bn * g0n));
  }
  const ST0 = k.Y * Mo / (t * t * Bn) - k.Z * SR;
  if (!(nozzle && g0n > 0)) Et = Bn * ST0 / t;
  const MH = Et / (1.74 * fs.V * rs / (g0s ** 3 * (Bs + g0s)) + Et / Mo * q), X1 = (Mo - MH * q) / Mo, Z1 = 2 * K * K / (K * K - 1);
  const SHS = 1.1 * fs.f * X1 * Et * rs / ((g1s / g0s) ** 2 * Bs * fs.V),
    SRS = 1.91 * MH * q / (Bs * t * t) + 0.64 * fs.F * MH / (Bs * rs * t),
    STS = X1 * Et * t / Bs - 0.57 * MH * q / (Bs * t * t) + 0.64 * k.Z * fs.F * MH / (Bs * rs * t),
    SHO = X1 * SH, SRO = X1 * SR, STO = X1 * ST0 + 0.64 * Z1 * fs.F * MH / (Bs * rs * t);
  const a = Math.abs, chk = [['S_HS', a(SHS), 1.5 * S], ['S_RS', a(SRS), S], ['S_TS', a(STS), S], ['(S_HS + S_RS)/2', (a(SHS) + a(SRS)) / 2, S], ['(S_HS + S_TS)/2', (a(SHS) + a(STS)) / 2, S],
    ['S_HO', a(SHO), 1.5 * Sho], ['S_RO', a(SRO), S], ['S_TO', a(STO), S], ['(S_HO + S_RO)/2', (a(SHO) + a(SRO)) / 2, S], ['(S_HO + S_TO)/2', (a(SHO) + a(STO)) / 2, S]].map(([k, v, lim]) => ({ k, v, lim, r: v / lim }));
  const gov = chk.reduce((m, c) => c.r > m.r ? c : m, chk[0]);
  return { Mo, R, K, ...k, Fs: fs.F, Vs: fs.V, fs: fs.f, Fn: fn && fn.F, Vn: fn && fn.V, fn: fn && fn.f, L, SH, SR, ST: ST0, Et, MH, X1, Z1, SHS, SRS, STS, SHO, SRO, STO, chk, gov, ok: chk.every(c => c.r <= 1 + 1e-9) };
}
