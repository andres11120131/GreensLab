// Shell and head materials with ASME Section II, Part D data, interpolated linearly in temperature (°F).
// S: maximum allowable stress (Table 1A; for austenitic stainless the lower values, without the footnote allowing
// slight permanent strain). Sy: yield strength (Table Y-1). E: modulus of elasticity (Table TM-1). TE: mean coefficient
// of thermal expansion from 70 °F (Table TE-1).
// Verification status (2026-12-11). The governing edition is ASME BPVC 2025, Section II Part D; it is paid and was not
// available, so values were checked against legitimate public sources that reproduce the II-D data (see docs/WORKPLAN.md):
//  - Verified: room-temperature S of all four materials (Appendix 1 criteria min(Su/3.5, 2/3 Sy) with ASTM minimums:
//    516-70 20.0, 304 20.0, 316L 16.7, SA-333 Gr 6 17.1 ksi); S at 650 °F for 304 (12.0) and 316L (10.2); 516-70 yield
//    at 100–650 °F (650 °F corrected from 28.7 to 28.2); E for carbon steel and austenitic stainless −325 to 700 °F;
//    TE-1 coefficients at 70–600 °F for both groups; ASTM minimums of 316L (70/25 ksi) and SA-333 Gr 6 (60/35 ksi).
//  - Not verified: S of 304/316L between 200 and 600 °F; Y-1 of 304 (only an unnamed austenitic "Alloy X" with the same
//    values at 100–500 °F, 18.3 vs 18.4 at 600 °F), 316L and SA-333 Gr 6; TE-1 at −100 °F.
// Check the unverified values against II-D 2025 before using them for a design.
const E_CS = [[-325, 31.4e6], [-200, 30.8e6], [-100, 30.2e6], [70, 29.4e6], [200, 28.8e6], [300, 28.3e6], [400, 27.7e6], [500, 27.3e6], [600, 26.7e6], [700, 25.5e6]];
const E_SS = [[-325, 30.3e6], [-200, 29.7e6], [-100, 29.1e6], [70, 28.3e6], [200, 27.6e6], [300, 27.0e6], [400, 26.5e6], [500, 25.8e6], [600, 25.3e6], [700, 24.8e6]];
const TE_CS = [[-100, 5.9e-6], [70, 6.4e-6], [100, 6.5e-6], [200, 6.7e-6], [300, 6.9e-6], [400, 7.1e-6], [500, 7.3e-6], [600, 7.4e-6], [700, 7.6e-6]];
const TE_SS = [[-100, 8.2e-6], [70, 8.5e-6], [100, 8.6e-6], [200, 8.9e-6], [300, 9.2e-6], [400, 9.5e-6], [500, 9.7e-6], [600, 9.8e-6], [700, 10.0e-6]];
export const MATS = {
  cs: {
    label: 'SA-516-70 plate (carbon steel)', short: 'SA-516-70', spec: low => `SA-516-70${low ? 'N' : ''}`, group: 'carbon steel', form: 'plate',
    S: [[100, 20000], [650, 20000]], Sy: [[100, 38000], [200, 34800], [300, 33600], [400, 32500], [500, 31000], [600, 29100], [650, 28200]], Su: 70000,
    E: E_CS, TE: TE_CS, rho: 0.2836, cost: 1, impact: 'ucs66',
    neck: low => low ? 'SA-333 Gr 6' : 'SA-106 B', Sn: [[100, 17100], [650, 17100]], flange: low => low ? 'SA-350 LF2' : 'SA-105', pad: low => `SA-516-70${low ? 'N' : ''}`, lug: () => 'SA-516-70',
  },
  cs333: {
    label: 'SA-333 Gr 6 pipe (low-temperature carbon steel)', short: 'SA-333 Gr 6', spec: () => 'SA-333 Gr 6', group: 'carbon steel', form: 'pipe',
    S: [[100, 17100], [650, 17100]], Sy: [[100, 35000], [200, 32000], [300, 31000], [400, 29900], [500, 28500], [600, 26800], [650, 26400]], Su: 60000,
    E: E_CS, TE: TE_CS, rho: 0.2836, cost: 1.4, impact: 'tested', impactT: -50,
    neck: () => 'SA-333 Gr 6', Sn: [[100, 17100], [650, 17100]], flange: () => 'SA-350 LF2', pad: () => 'SA-516-70N', lug: () => 'SA-516-70N',
  },
  ss304: {
    label: 'SA-240 304 plate (austenitic stainless)', short: 'SA-240 304', spec: () => 'SA-240 304', group: 'austenitic stainless steel', form: 'plate',
    S: [[100, 20000], [200, 16700], [300, 15000], [400, 13800], [500, 12900], [600, 12300], [650, 12000]], Sy: [[100, 30000], [200, 25000], [300, 22400], [400, 20700], [500, 19400], [600, 18400], [650, 18000]], Su: 75000,
    E: E_SS, TE: TE_SS, rho: 0.289, cost: 3.5, impact: 'uha51',
    neck: () => 'SA-312 TP304', Sn: [[100, 20000], [200, 16700], [300, 15000], [400, 13800], [500, 12900], [600, 12300], [650, 12000]], flange: () => 'SA-182 F304', pad: () => 'SA-240 304', lug: () => 'SA-240 304',
  },
  ss316l: {
    label: 'SA-240 316L plate (austenitic stainless)', short: 'SA-240 316L', spec: () => 'SA-240 316L', group: 'austenitic stainless steel', form: 'plate',
    S: [[100, 16700], [200, 14200], [300, 12700], [400, 11700], [500, 10900], [600, 10400], [650, 10200]], Sy: [[100, 25000], [200, 21300], [300, 19200], [400, 17500], [500, 16400], [600, 15500], [650, 15100]], Su: 70000,
    E: E_SS, TE: TE_SS, rho: 0.289, cost: 4.5, impact: 'uha51',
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
