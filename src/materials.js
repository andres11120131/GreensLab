// Shell and head materials with ASME Section II, Part D data, interpolated linearly in temperature (°F).
// S: maximum allowable stress (Table 1A; for austenitic stainless the lower values, without the footnote allowing
// slight permanent strain). Sy: yield strength (Table Y-1). E: modulus of elasticity (Table TM-1). TE: mean coefficient
// of thermal expansion from 70 °F (Table TE-1).
// Verified 2026-12-11 against ASME BPVC Section II Part D (Customary), 2025 edition, provided by Carlos:
//  Table 1A: SA-516 70 (20.0 ksi to 500 °F, 19.4 at 600, 18.8 at 650; corrected, was flat 20.0),
//    SA-106 B and SA-333 6 (17.1 ksi to 650 °F), SA-240 304 / SA-312 TP304 (lower values, without note G5), SA-240 316L /
//    SA-312 TP316L (lower values, without G5). External-pressure chart numbers: CS-2, HA-1 (304), HA-4 (316L).
//  Table Y-1: SA-516 70, SA-333 6 (200 °F 32.1, 650 °F 25.9; corrected), SA-240 304, SA-240 316L (300 °F 19.0, 600 °F 15.6,
//    650 °F 15.3; corrected).
//  Table TM-1: carbon steels C ≤ 0.30 % and Material Group G (austenitic); −100, 400, 600 °F (CS) and −100, 200, 400, 500 °F
//    (austenitic) corrected.
//  Table TE-1: coefficient B (mean from 70 °F), Group 1 carbon steel and Group 3 austenitic; 600 °F austenitic corrected 9.8 → 9.9.
//    TE-1 starts at 70 °F, so below 70 °F the 70 °F value is used (the old −100 °F values were not from the Code and are removed).
//  Table PRD: Poisson's ratio 0.30 / 0.31, density 0.280 / 0.290 lb/in³ (used in the FEA sheet; weights keep 0.2836 for carbon steel).
//  Subpart 3 tables CS-2, HA-1, HA-4 (tabular values of the external-pressure charts), below.
const E_CS = [[-325, 31.4e6], [-200, 30.8e6], [-100, 30.3e6], [70, 29.4e6], [200, 28.8e6], [300, 28.3e6], [400, 27.9e6], [500, 27.3e6], [600, 26.5e6], [700, 25.5e6]];
const E_SS = [[-325, 30.3e6], [-200, 29.7e6], [-100, 29.2e6], [70, 28.3e6], [200, 27.5e6], [300, 27.0e6], [400, 26.4e6], [500, 25.9e6], [600, 25.3e6], [700, 24.8e6]];
const TE_CS = [[70, 6.4e-6], [100, 6.5e-6], [200, 6.7e-6], [300, 6.9e-6], [400, 7.1e-6], [500, 7.3e-6], [600, 7.4e-6], [700, 7.6e-6]];
const TE_SS = [[70, 8.5e-6], [100, 8.6e-6], [200, 8.9e-6], [300, 9.2e-6], [400, 9.5e-6], [500, 9.7e-6], [600, 9.9e-6], [700, 10.0e-6]];
export const MATS = {
  cs: {
    label: 'SA-516-70 plate (carbon steel)', short: 'SA-516-70', spec: low => `SA-516-70${low ? 'N' : ''}`, group: 'carbon steel', form: 'plate',
    S: [[100, 20000], [500, 20000], [600, 19400], [650, 18800]], Sy: [[100, 38000], [200, 34800], [300, 33600], [400, 32500], [500, 31000], [600, 29100], [650, 28200]], Su: 70000,
    E: E_CS, TE: TE_CS, rho: 0.2836, rhoPRD: 0.280, nu: 0.30, chart: 'CS-2', cost: 1, impact: 'ucs66',
    neck: low => low ? 'SA-333 Gr 6' : 'SA-106 B', Sn: [[100, 17100], [650, 17100]], flange: low => low ? 'SA-350 LF2' : 'SA-105', pad: low => `SA-516-70${low ? 'N' : ''}`, lug: () => 'SA-516-70',
  },
  cs333: {
    label: 'SA-333 Gr 6 pipe (low-temperature carbon steel)', short: 'SA-333 Gr 6', spec: () => 'SA-333 Gr 6', group: 'carbon steel', form: 'pipe',
    S: [[100, 17100], [650, 17100]], Sy: [[100, 35000], [200, 32100], [300, 31000], [400, 29900], [500, 28500], [600, 26800], [650, 25900]], Su: 60000,
    E: E_CS, TE: TE_CS, rho: 0.2836, rhoPRD: 0.280, nu: 0.30, chart: 'CS-2', cost: 1.4, impact: 'tested', impactT: -50,
    neck: () => 'SA-333 Gr 6', Sn: [[100, 17100], [650, 17100]], flange: () => 'SA-350 LF2', pad: () => 'SA-516-70N', lug: () => 'SA-516-70N',
  },
  ss304: {
    label: 'SA-240 304 plate (austenitic stainless)', short: 'SA-240 304', spec: () => 'SA-240 304', group: 'austenitic stainless steel', form: 'plate',
    S: [[100, 20000], [200, 16700], [300, 15000], [400, 13800], [500, 12900], [600, 12300], [650, 12000]], Sy: [[100, 30000], [200, 25000], [300, 22400], [400, 20700], [500, 19400], [600, 18400], [650, 18000]], Su: 75000,
    E: E_SS, TE: TE_SS, rho: 0.290, rhoPRD: 0.290, nu: 0.31, chart: 'HA-1', cost: 3.5, impact: 'uha51',
    neck: () => 'SA-312 TP304', Sn: [[100, 20000], [200, 16700], [300, 15000], [400, 13800], [500, 12900], [600, 12300], [650, 12000]], flange: () => 'SA-182 F304', pad: () => 'SA-240 304', lug: () => 'SA-240 304',
  },
  ss316l: {
    label: 'SA-240 316L plate (austenitic stainless)', short: 'SA-240 316L', spec: () => 'SA-240 316L', group: 'austenitic stainless steel', form: 'plate',
    S: [[100, 16700], [200, 14200], [300, 12700], [400, 11700], [500, 10900], [600, 10400], [650, 10200]], Sy: [[100, 25000], [200, 21300], [300, 19000], [400, 17500], [500, 16400], [600, 15600], [650, 15300]], Su: 70000,
    E: E_SS, TE: TE_SS, rho: 0.290, rhoPRD: 0.290, nu: 0.31, chart: 'HA-4', cost: 4.5, impact: 'uha51',
    neck: () => 'SA-312 TP316L', Sn: [[100, 16700], [200, 14200], [300, 12700], [400, 11700], [500, 10900], [600, 10400], [650, 10200]], flange: () => 'SA-182 F316L', pad: () => 'SA-240 316L', lug: () => 'SA-240 316L',
  },
};
// linear interpolation in a [[T, v], ...] table, held flat outside it
export function at(tab, T) {
  if (T <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (T <= tab[i][0]) { const [a, va] = tab[i - 1], [b, vb] = tab[i]; return va + (vb - va) * (T - a) / (b - a) }
  return tab[tab.length - 1][1];
}
export const matOf = k => MATS[k] || MATS.cs;
// properties at a temperature (allowable and yield are flat below 100 °F, as in the tables)
export function props(k, T) {
  const m = matOf(k); return { S: at(m.S, T), Sy: at(m.Sy, T), Su: m.Su, E: at(m.E, T), TE: at(m.TE, T), Sn: at(m.Sn, T), rho: m.rho };
}

// External-pressure charts, II-D 2025 Subpart 3 tabular values: per temperature (°F), [A, B psi] points. The first segment is the
// elastic line B = A·E/2; B is interpolated log-log between points, linearly between temperature curves, held at the end values.
export const CHARTS = {
  'CS-2': [[300, [[1e-5, 145], [1.72e-4, 2500], [7.83e-4, 11300], [8e-4, 11400], [9e-4, 11800], [1e-3, 12300], [2e-3, 15000], [3e-3, 16200], [4e-3, 16800], [5e-3, 17200], [2.5e-2, 17600], [0.1, 17600]]],
    [500, [[1e-5, 135], [1.85e-4, 2500], [6.75e-4, 9000], [9e-4, 9650], [1e-3, 10000], [2.5e-3, 12000], [3e-3, 12400], [8e-3, 14200], [1e-2, 14600], [1.5e-2, 15500], [2e-2, 16100], [2.8e-2, 16900], [0.1, 16900]]],
    [700, [[1e-5, 123], [2.04e-4, 2500], [5.64e-4, 6800], [1e-3, 8000], [3e-3, 10100], [1e-2, 12100], [2.64e-2, 13800], [0.1, 13800]]],
    [800, [[1e-5, 114], [2.19e-4, 2500], [5.05e-4, 5710], [1e-3, 7100], [1.5e-3, 7950], [2e-3, 8400], [3e-3, 8900], [3.19e-2, 12400], [0.1, 12400]]],
    [900, [[1e-5, 104], [2.4e-4, 2500], [4.28e-4, 4490], [1e-3, 6000], [1.5e-3, 6800], [2e-3, 7350], [3e-3, 7900], [8e-3, 9200], [3e-2, 11100], [0.1, 11100]]]],
  'HA-1': [[100, [[1.42e-5, 200], [4.63e-4, 6500], [1.5e-3, 10600], [2e-3, 11500], [3e-3, 12500], [1e-2, 14000], [6.31e-2, 15800], [0.1, 15800]]],
    [400, [[1.59e-5, 200], [3.91e-4, 5000], [2e-3, 8200], [3e-3, 9100], [4e-3, 9690], [5e-3, 10000], [1e-2, 10600], [5.38e-2, 11600], [0.1, 11600]]],
    [700, [[1.7e-5, 200], [3.38e-4, 4000], [4e-4, 4330], [5e-4, 4710], [6e-4, 5000], [1e-3, 5760], [2e-3, 6670], [5e-3, 7650], [6e-3, 7800], [1e-2, 8100], [5.42e-2, 9000], [0.1, 9000]]],
    [900, [[1.81e-5, 200], [3.15e-4, 3500], [4e-4, 3860], [5e-4, 4160], [1.5e-3, 5480], [3e-3, 6120], [1e-2, 7070], [2e-2, 7420], [7.84e-2, 7940], [0.1, 7940]]]],
  'HA-4': [[100, [[1.43e-5, 200], [6e-4, 8400], [7e-3, 13300], [1e-2, 14000], [2e-2, 15200], [5e-2, 16200], [0.1, 16200]]],
    [300, [[1.53e-5, 200], [4.75e-4, 6250], [5e-3, 9950], [6e-3, 10200], [1e-2, 11000], [4.58e-2, 12600], [0.1, 12600]]],
    [400, [[1.54e-5, 200], [4.1e-4, 5380], [7e-3, 8950], [1e-2, 9400], [4.29e-2, 10600], [0.1, 10600]]],
    [600, [[1.69e-5, 200], [3.63e-4, 4380], [5e-3, 7200], [1e-2, 7900], [4.56e-2, 9000], [0.1, 9000]]],
    [800, [[1.76e-5, 200], [3.17e-4, 3630], [5e-3, 5950], [1e-2, 6600], [4.68e-2, 7700], [0.1, 7700]]]],
};
function curveB(pts, A) {
  if (A <= pts[0][0]) return pts[0][1] * A / pts[0][0];
  for (let i = 1; i < pts.length; i++) if (A <= pts[i][0]) { const [a0, b0] = pts[i - 1], [a1, b1] = pts[i]; return Math.exp(Math.log(b0) + Math.log(b1 / b0) * Math.log(A / a0) / Math.log(a1 / a0)) }
  return pts[pts.length - 1][1];
}
function between(ch, T) { const c = CHARTS[ch] || CHARTS['CS-2']; if (T <= c[0][0]) return [c[0], c[0], 0]; for (let i = 1; i < c.length; i++) if (T <= c[i][0]) return [c[i - 1], c[i], (T - c[i - 1][0]) / (c[i][0] - c[i - 1][0])]; const l = c[c.length - 1]; return [l, l, 0] }
// factor B (psi) for strain A at metal temperature T (°F)
export function chartB(ch, A, T) { const [c0, c1, u] = between(ch, T), b0 = curveB(c0[1], A), b1 = curveB(c1[1], A); return b0 + (b1 - b0) * u }
// largest B on the curve at T, and the modulus of the elastic line (E = 2B/A)
export function chartBmax(ch, T) { const [c0, c1, u] = between(ch, T), m = p => p[p.length - 1][1]; return m(c0[1]) + (m(c1[1]) - m(c0[1])) * u }
export function chartE(ch, T) { const [c0, c1, u] = between(ch, T), e = p => 2 * p[1][1] / p[1][0]; return e(c0[1]) + (e(c1[1]) - e(c0[1])) * u }
