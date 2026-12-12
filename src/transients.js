// Time transients: standstill pressure rise, level surge in a recirculator, pump-down into a receiver.
// Pure functions. Properties come in through sat(T) -> {P psia, rl, rv, hl, hv}; volumes in ft³, heat in Btu, time in hours or minutes as named.
const J = 144 / 778.169; // psia·ft³/lb -> Btu/lb

// saturated internal energies u = h − P·v
export function satU(r) { return { ul: r.hl - r.P * J / r.rl, uv: r.hv - r.P * J / r.rv, vl: 1 / r.rl, vv: 1 / r.rv }; }

// pressure (psig) -> saturation temperature, by bisection inside [lo, hi]; null when the table never reaches it
export function tAtP(sat, Pg, lo, hi) {
  const p = T => sat(T).P - 14.696;
  if (p(hi) < Pg) return null; if (p(lo) >= Pg) return lo;
  let a = lo, b = hi; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (p(m) < Pg) a = m; else b = m; }
  return (a + b) / 2;
}

// Closed vessel at standstill. V ft³ holds M lb saturated at T0 (°F); metal Ms lb, cp 0.11 Btu/lb·°F, warms with it.
// Heat in: UA·(Ta − T) − Qsb (Btu/h). Energy balance on the fixed mass and volume, stepped in temperature:
// dt = (M·du + Ms·cp·dT) / Q. Ends at the relief set pressure, liquid-full, the table end, or where the heat in balances the standby unit.
export function standstill({ sat, Tmax, V, M, T0, Ms, cpS = 0.11, UA, Ta, Qsb = 0, Pset, dT = 0.25 }) {
  const v = V / M;
  const st = T => { const r = sat(T), q = satU(r), x = (v - q.vl) / (q.vv - q.vl);
    return { T, P: r.P - 14.696, x, u: q.ul + x * (q.uv - q.ul), fill: Math.max(0, Math.min(1, (1 - x) / (v * r.rl))) * 100, hfg: r.hv - r.hl, rl: r.rl }; };
  const Qn = T => UA * (Ta - T) - Qsb;
  const Trel = tAtP(sat, Pset, -200, Tmax);
  const Teq = UA > 0 ? Ta - Qsb / UA : -Infinity;
  const cands = [[Trel ?? Infinity, 'relief'], [Tmax, 'table'], [Teq - 0.5, Qsb > 0 ? 'held' : 'ambient']];
  const [Tstop, why] = cands.reduce((a, b) => (b[0] < a[0] ? b : a));
  let s0 = st(T0), t = 0, end = why, Tend = Tstop;
  const pts = [{ t: 0, ...s0 }];
  if (s0.x < 0) return { pts, end: 'full', Trel, Teq, s0, sEnd: s0, tEnd: 0, tFull: 0, Tfull: T0, vent: 0, M, v };
  if (Tstop <= T0) return { pts, end: why, Trel, Teq, s0, sEnd: s0, tEnd: 0, vent: why === 'relief' ? Math.max(0, Qn(T0)) / s0.hfg : 0, M, v };
  let tFull = null, Tfull = null;
  for (let T = T0; T < Tstop - 1e-9;) {
    const T2 = Math.min(T + dT, Tstop);
    let s2 = st(T2);
    if (s2.x < 0) { // liquid-full inside this step: find where x = 0
      let a = T, b = T2; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (st(m).x < 0) b = m; else a = m; }
      s2 = st(a); t += (M * (s2.u - s0.u) + Ms * cpS * (a - T)) / Qn((T + a) / 2);
      pts.push({ t, ...s2 }); end = 'full'; tFull = t; Tfull = a; Tend = a; s0 = s2; break;
    }
    if (s2.x > 1) { end = 'dry'; Tend = T; break; }
    t += (M * (s2.u - s0.u) + Ms * cpS * (T2 - T)) / Qn((T + T2) / 2);
    pts.push({ t, ...s2 }); s0 = s2; T = T2;
  }
  const sEnd = pts[pts.length - 1];
  // after the valve lifts, the vessel holds the set pressure and vents the heat in as vapor
  const vent = end === 'relief' ? Math.max(0, Qn(sEnd.T)) / sEnd.hfg : 0;
  const liq = end === 'relief' ? M * (1 - sEnd.x) : 0;
  return { pts, end, Trel, Teq, Tend, s0: pts[0], sEnd, tEnd: sEnd.t, tFull, Tfull, vent, tEmpty: vent > 0 ? liq / vent : Infinity, M, v };
}

// Recirculator level on start-up, defrost, pump stop and a load step.
// Coils hold Iss ft³ of liquid in operation (the surge volume). In service, a coil group of share w takes w·qP,
// evaporates λ·qE and returns (qP − λ·qE) in proportion to its liquid content over its steady holdup.
// Out of service, it pushes its liquid back over tPush; in defrost, hot-gas condensate qC (ft³/min of liquid) also comes back.
// Load step ('load'): the coils go from holdup I0 at the old load to I1 at load λ1; the difference comes back or is taken.
// Make-up feed: evaporation plus a level correction (NLL − Vl)/tc, clamped between 0 and fMx·qE. Volumes ft³, time min.
export function surge({ inv, qP, qE, Iss, VN, mode, fDef = 25, tPush = 3, tDef = 20, fMx = 1.5, tc = 2, dt = 0.02, tEnd, qC = 0, lam1 = 1, I0, I1 }) {
  const Fx = fMx * qE;
  const share = Math.max(0, Math.min(100, fDef)) / 100;
  const G = mode === 'startup' ? [{ w: 1, I: 0, cap: Iss, lam: 1, on: () => true }]
    : mode === 'stop' ? [{ w: 1, I: Iss, cap: Iss, lam: 1, on: () => false }]
    : mode === 'load' ? [{ w: 1, I: I0 ?? Iss, cap: I1 ?? Iss, lam: lam1, on: () => true }]
    : [{ w: 1 - share, I: Iss * (1 - share), cap: Iss * (1 - share), lam: 1, on: () => true }, { w: share, I: Iss * share, cap: Iss * share, lam: 1, on: t => t >= tDef, def: true }];
  tEnd = tEnd ?? (mode === 'defrost' ? tDef + 30 : 30);
  let Vl = VN, t = 0;
  const pts = [{ t: 0, V: Vl, h: inv(Vl) }];
  let vMin = Vl, vMax = Vl, tMin = 0, tMax = 0;
  const every = Math.max(1, Math.round(0.25 / dt));
  for (let k = 1; t < tEnd - 1e-9; k++) {
    let out = 0, back = 0, evap = 0;
    G.forEach(g => {
      const cap = g.cap;
      if (g.on(t) && mode !== 'stop') {
        const f = cap > 0 ? Math.min(g.I / cap, 1.5) : 0;
        const inn = g.w * qP, e = g.w * g.lam * qE * Math.min(f, 1), r = g.w * Math.max(0, qP - g.lam * qE) * f;
        g.I += (inn - e - r) * dt; out += inn; back += r; evap += e;
      } else {
        const r = Math.min(g.I / dt, cap / tPush), e = mode === 'stop' && cap > 0 ? g.w * qE * Math.min(g.I / cap, 1) : 0; // hot gas in defrost: no evaporation
        const take = Math.min(g.I, (r + e) * dt); const rr = take > 0 ? r * take / ((r + e) * dt) : 0;
        g.I -= take; back += rr; evap += take / dt - rr;
        if (g.def) back += qC;
      }
    });
    const qF = Math.max(0, Math.min(Fx, (mode === 'stop' ? 0 : evap) + (VN - Vl) / tc));
    Vl += (back + qF - out) * dt; t = k * dt;
    if (Vl < vMin) { vMin = Vl; tMin = t; } if (Vl > vMax) { vMax = Vl; tMax = t; }
    if (k % every === 0) pts.push({ t, V: Vl, h: inv(Vl) });
  }
  return { mode, pts, vMin, vMax, tMin, tMax, hMin: inv(vMin), hMax: inv(vMax), tEnd };
}

// Liquid share of a coil's volume, homogeneous void fraction averaged along the coil from x = 0 to the exit quality xe
export function coilLiquid(xe, rv, rl) {
  xe = Math.max(1e-6, Math.min(1, xe)); const N = 60; let a = 0;
  for (let i = 0; i < N; i++) { const x = xe * (i + 0.5) / N; a += x / (x + (1 - x) * rv / rl); }
  return 1 - a / N;
}

// Standby unit that holds the vessel at frac × set pressure: Q = UA·(Ta − Tsat) + connected heat, Btu/h
export function standbyNeed({ sat, UA, Ta, Pset, frac = 0.9, Tmax }) {
  const Th = tAtP(sat, frac * Pset, -200, Tmax);
  return { Th, Ph: frac * Pset, Q: Th == null ? 0 : Math.max(0, UA * (Ta - Th)) };
}

// Sol-air temperature on the jacket, averaged round the vessel: Ta + α·G/(π·ho) (a cylinder catches the sun on D·L of its π·D·L surface)
export const solAir = (Ta, alpha, G, ho = 1.6) => Ta + alpha * G / (Math.PI * ho);

// Pump-down: the receiver fills from its normal inventory m0 to mEnd lb at mdot lb/h; liquid at rl lb/ft³ in V ft³.
export function pumpdown({ V, rl, m0, mEnd, mdot, n = 40 }) {
  const tEnd = mdot > 0 ? Math.max(0, mEnd - m0) / mdot : Infinity, pts = [];
  for (let i = 0; i <= n; i++) { const t = tEnd * i / n, m = Math.min(mEnd, m0 + mdot * t); pts.push({ t, m, fill: m / rl / V * 100 }); }
  return { tEnd, pts, fill0: m0 / rl / V * 100, fillEnd: mEnd / rl / V * 100 };
}

// U for a cold vessel surface, Btu/h·ft²·°F: insulation (k in Btu·in/h·ft²·°F over t in) in series with the outside film ho
export function uWall({ ins, tIns, kIns, ho = 1.6 }) { return ins && tIns > 0 ? 1 / (tIns / kIns + 1 / ho) : ho; }
