// Fatigue screening by ASME VIII-2 2025, 5.5.3 (VIII-1 has no fatigue rules of its own).
// Method A: Table 5.9 cycle limits with the Table 5.8 temperature factors. Method B: damage sum with the smooth-bar
// design fatigue curves of Annex 3-F.1 (eqs. 3-F.3/3-F.4 for carbon steel with UTS <= 80 ksi, 3-F.7/3-F.8 for
// 3XX stainless), eqs. 5.20 to 5.26. Stresses in ksi.

export const EA_SB = 28.3e3; // ksi, Table 3-F.1 (Figures 3-F.1 to 3-F.3)

// cycles to failure at alternating stress Sa (ksi); Infinity below the lower end of the curve
export function nCycles(Sa, aust = false) {
  if (!(Sa > 0)) return Infinity;
  const Y = Math.log10(Sa);
  let X;
  if (aust) {
    if (Sa < 13.6) return Infinity;
    X = Sa >= 14.4 ? (17.0181 - 19.8713 * Y + 4.21366 * Y * Y) / (1 - 0.1720606 * Y - 0.633592 * Y * Y) : 1 / (-0.331096 + 4.3261 * Math.log(Y) / (Y * Y));
  } else {
    if (Sa < 7) return Infinity;
    X = Sa >= 20 ? -4706.5245 + 1813.6228 * Y + 6785.5644 / Y - 368.12404 * Y * Y - 5133.7345 / (Y * Y) + 30.708204 * Y ** 3 + 1596.1916 / Y ** 3
      : (38.1309 - 60.1705 * Y * Y + 25.0352 * Y ** 4) / (1 + 1.80224 * Y * Y - 4.68904 * Y ** 4 + 2.26536 * Y ** 6);
  }
  return X > 11 || !(X > 0) ? Infinity : 10 ** X;
}
// stress amplitude at 1e6 cycles on the same curve
const SAS = {};
export function saAt1e6(aust = false) { if (SAS[aust] != null) return SAS[aust]; let lo = 5, hi = 100; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (nCycles(m, aust) > 1e6) lo = m; else hi = m } return (SAS[aust] = (lo + hi) / 2) }
// Table 5.8
export function tFactor(dT) { const a = Math.abs(dT); return a <= 50 ? 0 : a <= 100 ? 1 : a <= 150 ? 2 : a <= 250 ? 4 : a <= 350 ? 8 : a <= 450 ? 12 : 20 }
// Table 5.9
export function limitA(integral, knuckle) { return integral ? (knuckle ? 350 : 1000) : (knuckle ? 60 : 400) }

// one component. P psi, S psi (allowable), E psi and alpha 1/°F at the mean cycle temperature, aust: 3XX curve.
// nFP full-range pressure cycles; nOp operating cycles with pressure swing dP (psi) and metal temperature range dT (°F).
export function screen({ P, S, E, alpha, aust = false, integral = true, knuckle = false, Kf = 2, nFP = 0, nOp = 0, dP = 0, dT = 0 }) {
  const Hc = knuckle ? 1.35 : 1, Kfb = integral ? Math.min(Kf, 3) : 3, Sk = S / 1000, Ek = E / 1000, fT = EA_SB / Math.min(EA_SB, Ek);
  // Method A
  const nPO = dP > (integral ? 0.20 : 0.15) * P ? nOp : 0, nTE = nOp * tFactor(dT), sumA = nFP + nPO + nTE, limA = limitA(integral, knuckle);
  // Method B
  const Sas = saAt1e6(aust), N = sa => nCycles(fT * sa, aust);
  const DFP = nFP / N(Kfb * Hc * 3 * Sk / 2);
  const sigP = dP > 2 * P * Sas / (Kfb * Hc * 3 * Sk), DPN = sigP && P > 0 ? nOp / N(dP * Kfb * Hc * 3 * Sk / (2 * P)) : 0;
  const sigT = dT > Sas / (Kfb * Hc * Ek * alpha), DTR = sigT ? nOp / N(Kfb * Hc * 2 * Ek * alpha * dT / 2) : 0;
  const D = DFP + DPN + DTR;
  return { Hc, Kfb, nPO, nTE, sumA, limA, okA: sumA <= limA, Sas, DFP, DPN, DTR, sigP, sigT, D, okB: D <= 1, ok: sumA <= limA || D <= 1,
    SaT: Kfb * Hc * Ek * alpha * dT, NT: sigT ? N(Kfb * Hc * Ek * alpha * dT) : Infinity };
}
