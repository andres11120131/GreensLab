// Formed and flat heads for ASME VIII-1: geometry (depth, volume, metal, profiles) and the internal-pressure rules.
// Units: inches, psi. D is the inside diameter. z runs outward from the tangent line; rho is the distance from the axis.
//   ell   2:1 semi-elliptical, UG-32(d)
//   hemi  hemispherical, UG-32(f)
//   tori  torispherical F&D, crown radius L = shell OD, knuckle r = 6 % of L, UG-32(e)
//   cone  conical, half-apex angle alpha <= 30 deg, UG-32(g); the cone-to-cylinder junction is Appendix 1-5 (not computed here)
//   tcone toriconical, half-apex angle alpha <= 30 deg, knuckle r = 6 % of the head OD (at least 3t checked), UG-32(h):
//         cone by UG-32(g) on the diameter at the knuckle tangent, knuckle by Appendix 1-4(d); no Appendix 1-5 junction
//   flat  welded flat head, UG-34 sketch (f) or (g), C = 0.33 m >= 0.20

export const HEAD_TYPES = [['ell', '2:1 semi-elliptical'], ['hemi', 'Hemispherical'], ['tori', 'Torispherical (F&D)'], ['cone', 'Conical'], ['tcone', 'Toriconical'], ['flat', 'Flat (welded)']];
export const HEAD_NAME = Object.fromEntries(HEAD_TYPES);
export const HEAD_REF = { ell: 'UG-32(d)', hemi: 'UG-32(f)', tori: 'UG-32(e)', cone: 'UG-32(g)', tcone: 'UG-32(h)', flat: 'UG-34' };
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
    const a = rad(alpha), out = [[Ri, 0], [Ro, 0]];
    for (let k = 1; k <= n; k++) { const th = a * k / n; out.push([g.c + (g.rk + t) * Math.cos(th), (g.rk + t) * Math.sin(th)]) }
    out.push([0, g.zo(0)], [0, g.depth]);
    for (let k = n; k >= 1; k--) { const th = a * k / n; out.push([g.c + g.rk * Math.cos(th), g.rk * Math.sin(th)]) }
    return out;
  }
  // torispherical: knuckle as a polyline, crown as an arc centred on the axis
  const out = [[Ri, 0], [Ro, 0]];
  for (let k = 1; k <= n; k++) { const r = Ro - (Ro - g.rjo) * k / n; out.push([r, g.zo(r)]) }
  out[out.length - 1].push({ zc: g.zc, a: g.L + t, b: g.L + t }); out.push([0, g.zo(0)]);
  out.push([0, g.zi(0), { zc: g.zc, a: g.L, b: g.L }]);
  for (let k = 0; k < n; k++) { const r = g.rj + (Ri - g.rj) * k / n; out.push([r, g.zi(r)]) }
  return out;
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
  if (h === 'hemi') { L.push({ k: 'P/(S·E)', t: '≤ 0.665', v: P / SE, ok: P / SE <= 0.665, ref: 'UG-32(f)' }, { k: 't/L', t: '≤ 0.356', v: t / (Dc / 2), ok: t <= 0.356 * Dc / 2, ref: 'UG-32(f)' }) }
  if (h === 'tori') { L.push({ k: 'r/L', t: '≥ 0.06', v: 0.06, ok: true, ref: 'UG-32(j)' }, { k: 'L/Do', t: '≤ 1.0', v: (o.Lnom ?? o.L) / o.Do, ok: (o.Lnom ?? o.L) <= o.Do + 1e-6, ref: 'UG-32(j)' }, { k: 't/L', t: '≥ 0.002', v: t / o.L, ok: t / o.L >= 0.002, ref: 'UG-32(e)' }, { k: 'P/(S·E)', t: '≤ 0.665', v: P / SE, ok: P / SE <= 0.665, ref: 'UG-32(c)' }) }
  if (h === 'cone') { const a = o.alpha ?? 30; L.push({ k: 'α', t: '≤ 30°', v: a, ok: a <= 30, ref: 'UG-32(g)', deg: 1 }, { k: 'Junction', t: 'App. 1-5', v: null, ok: null, ref: '1-5(d)', note: 'junction reinforcement not computed' }) }
  if (h === 'tcone') { const a = o.alpha ?? 30, k = tconeK(Dc, o); L.push({ k: 'α', t: '≤ 30°', v: a, ok: a <= 30, ref: 'UG-32(h)', deg: 1 }, { k: 'r/Do', t: '≥ 0.06', v: (k.rk - (o.CA ?? 0)) / (o.Do ?? Dc), ok: (k.rk - (o.CA ?? 0)) >= 0.06 * (o.Do ?? Dc) - 1e-9, ref: 'UG-32(h)' }, { k: 'r/t', t: '≥ 3', v: k.rk / Math.max(t, 1e-9), ok: k.rk >= 3 * t - 1e-9, ref: 'UG-32(h)' }, { k: 'Junction', t: 'knuckle', v: null, ok: true, ref: 'App. 1-5', note: 'knuckle at the large end: Appendix 1-5 reinforcement not required' }) }
  if (h === 'flat') { const C = flatC(o.m); L.push({ k: 'C', t: '≥ 0.20', v: C, ok: C >= 0.2, ref: 'UG-34(d)' }, { k: 'Openings', t: 'UG-39', v: null, ok: null, ref: 'UG-39', note: 'openings not computed' }) }
  return L;
}

// Appendix 1-5(d), cone-to-cylinder junction at the large end under internal pressure (no knuckle, alpha <= 30 deg).
// Table 1-5.1: Δ against P/(Ss·E1); no reinforcement when alpha <= Δ. Otherwise
//   ArL = k·QL·RL·tan α · (1 − Δ/α) / (Ss·E1),  QL = P·RL/2 + f1 (f1 axial load per inch of circumference, + tension), k = 1 (reinforcement of the shell material)
//   AeL = (ts − t)·√(RL·ts) + (tc − tr)·√(RL·tc / cos α)   (excess metal within √(RL·ts) of the junction)
// RL inside radius (corroded), ts/tc corroded shell and cone thickness, t/tr their required thicknesses.
const T15 = [[0.001, 11], [0.002, 15], [0.003, 18], [0.004, 21], [0.005, 23], [0.006, 25], [0.007, 27], [0.008, 28.5], [0.009, 30]];
export function delta15(x) {
  if (x <= T15[0][0]) return T15[0][1]; if (x >= T15[T15.length - 1][0]) return 30;
  for (let i = 1; i < T15.length; i++) if (x <= T15[i][0]) { const [a, da] = T15[i - 1], [b, db] = T15[i]; return da + (db - da) * (x - a) / (b - a) }
  return 30;
}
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

// Appendix 1-5(e), cone-to-cylinder junction at the small end under internal pressure. Table 1-5.2: Δ against P/(Ss·E1);
// no reinforcement when alpha <= Δ. Otherwise
//   ArS = k·Qs·Rs·tan α · (1 − Δ/α) / (Ss·E1),  Qs = P·Rs/2 + f2, k = 1
//   AeS = 0.78·√(Rs·ts)·[(ts − t) + (tc − tr)/cos α]   (excess metal within √(Rs·ts) of the junction)
// For a closing cone the small cylinder is the nozzle neck at the apex. Values to confirm against the edition in use.
const T152 = [[0.002, 4], [0.005, 6], [0.010, 9], [0.02, 12.5], [0.04, 17.5], [0.08, 24], [0.10, 27], [0.125, 30]];
export function delta152(x) {
  if (x <= T152[0][0]) return T152[0][1]; if (x >= T152[T152.length - 1][0]) return 30;
  for (let i = 1; i < T152.length; i++) if (x <= T152[i][0]) { const [a, da] = T152[i - 1], [b, db] = T152[i]; return da + (db - da) * (x - a) / (b - a) }
  return 30;
}
export function coneSmallEnd({ P, S, E1 = 1, Rs, ts, t, tc, tr, alpha, f2 = 0 }) {
  const x = P / (S * E1), D = delta152(x), a = rad(alpha), Qs = P * Rs / 2 + f2;
  if (alpha <= D) return { x, D, need: false, Qs, ArS: 0, AeS: 0, ok: true };
  const ArS = Qs * Rs * Math.tan(a) * (1 - D / alpha) / (S * E1);
  const AeS = 0.78 * Math.sqrt(Rs * ts) * (Math.max(0, ts - t) + Math.max(0, tc - tr) / Math.cos(a));
  return { x, D, need: true, Qs, ArS, AeS, ok: AeS >= ArS - 1e-9, lim: Math.sqrt(Rs * ts) };
}
