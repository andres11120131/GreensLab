# Green's Lab work plan

Owner: Carlos Ocampo. Repo: andres11120131/GreensLab (private). App: Vite + Three.js, single module `src/main.js`, plus `src/cad.js` (STEP/STL/DXF writers), `src/drawing.js` (GA sheet), `src/occ.js` (fused STEP with OpenCascade). Windows (Tauri) and Android (Capacitor) built by `.github/workflows/build.yml`.

Release rule: bump `"version"` in `package.json` and `package-lock.json` (two places) and push to `main`; CI creates the `vX.Y.Z` tag and the GitHub release. Do this after each large change. Commit as `Carlos Ocampo <andres11120131@users.noreply.github.com>`.

Testing used so far: `npm run build`, serve `dist/` with `python3 -m http.server 8766`, Playwright scripts that click through every preset and step, check console errors, export PDFs and render them with `pdftoppm`; STEP checked with OpenCascade (`pip install cadquery-ocp`), DXF with `ezdxf`.

## Done
- Seven vessel types, piping (B31.5), proposal PDF, projects, nameplate, relief, supports, UG-28/29 rings, UG-37/45, local loads (WRC 107 method, shell and heads), pump step, BOM, CO2, GA drawing (PDF/DXF), STEP (fused) / STL. Release v0.4.0.

## Done in v0.5.0: calculation report
`src/report.js` (renderer) and `reportModel()` / `exportReport()` in `src/main.js`. Report step button "Calculation report (PDF)": cover with status pills, elevation figure and summary with section references; run status; how to read; contents with page numbers; chapters 1-9 with numbered equations (formula, where, substitution, result, basis, validity, reference); appendices A nomenclature, B references, C check details, D disclaimer, E GA drawing; traceability footer (version, input digest, UTC time). Greek letters use the PDF Symbol font. All 14 presets export without errors.

## Done in v0.6.0: units
`src/units.js`. Header button US/SI (stored in localStorage `greenmill.units`). Calculations stay in US customary units (code formulas); SI is display: numeric inputs convert both ways (`FIELD_SI`), every displayed text under `main` is converted (`siDom`), KPIs convert value and unit together, PDFs (datasheet, proposal, calculation report, GA) convert text; report equation lines show the US value with SI in parentheses. GA DXF is written in millimetres in SI (geometry ×25.4, $INSUNITS 4); fused STEP is written in mm. NPS becomes DN.

## v0.11.0 (done 2026-12-10, Carlos asked for these fixes after the final report)
- **CO₂ hot-gas sizing fixed.** Piping keeps plant conditions per refrigerant (`psSync()`, localStorage `greenmill.pipe` and `greenmill.pipe.co2`); CO₂ defaults −40/15/120 °F, 650/750 psig. If the condensing temperature is above the table (CO₂ critical point 87.8 °F) the high-side lines show "Not sized" and a banner offers "Use CO₂ cascade values". Before, the saturation slope was 0 and the hot-gas line ran to NPS 24.
- **Piping in SI**: inputs (FIELD_SI incl. °F/100 ft → K/100 m, psi/100 ft → kPa/100 m), line loads kW and lengths m, results (`PU` formatters), DN sizes, PDF and Markdown.
- **Nozzle loads in SI**: Local loads inputs in N and N·m (`NZF()`), stored in lb and lb·ft.
- **FEA sheet**: E (at design temperature, MDMT and 70 °F), yield, allowable, expansion from ASME II-D tables interpolated at the design temperature (`src/materials.js`).
- **Materials**: Mechanical step "Shell and head material": SA-516-70 (N), SA-333 Gr 6 (pipe; warning above 24" ID), SA-240 304, SA-240 316L. Sets S at the design temperature (re-set when Tmax changes unless S was edited), necks/flanges/pads/lugs in BOM, GA, nameplate, datasheet, proposal and report; UG-37 uses the neck allowable; weights use the density; quote multiplies plate/heads/pads by a price factor (304 ×3.5, 316L ×4.5, SA-333 ×1.4); UCS-66 / SA-333 (−50 °F) / UHA-51(d) impact checks; external pressure for stainless approximates HA-1 by scaling CS-2 by the yield ratio and using E of stainless (flagged in the checks).
- Values in `src/materials.js` are rounded from II-D and must be checked against the Code edition in force.

## v0.11.2 (done 2026-12-11): overlapping text on phones
Carlos reported, from his phone (360 px), the KPI "1,067 mm × 3,048 mm" running into the next cell and process-flow labels cut off or under lines and the zoom buttons.
- KPI values wrap; in SI the vessel size reads "1,067 × 3,048 mm".
- Drawings: `finishText()` applies SI and Spanish to the drawing text before layout (they used to be applied after, so longer Spanish/SI labels were measured short) and gives every label a halo; text is drawn on top of lines.
- Process flows: `declutter()` moves each label to the nearest free spot (off lines, other labels, diamonds and equipment); `fitBase()` grows the Fit view to the content and adds a band at the bottom when anything would sit under the zoom buttons. Zoom and pan use that base.
- Elevation: the top "SF" label is hidden when it would hit the Ø ID dimension on small vessels.
- Checked with an automatic overlap detector (text outside the drawing, text over text, text over lines, text under the zoom buttons, HTML text overflowing its cell or the page, numeric inputs too narrow) over all 14 presets × steps × Elevation/Process flow at 360, 390 and 1400 px in EN/ES and US/SI. Left: elevation labels that sit on their own dimension or leader lines (by design, now with halo).

## v0.11.3 (done 2026-12-11): nozzle flanges clashing
Carlos showed, in the 3D view, flanges cutting through neighbouring nozzles on the top head.
- `nzLayout(o)` (run right after reinforcement, so pads are known) spreads the nozzles that share a head (vertical) or the top/bottom line of the shell (horizontal) so flanges and pads clear by 2" (flange OD from B16.5 tables, pad OD from UG-37). If a head cannot take them in one line (intercoolers, transfer vessel), the central nozzle stays on the axis and the others go on a ring around it (plan angle stored in `z.pos.vy`); if even that fails, all go on one ring; only then a check is raised. The dip pipe follows its nozzle.
- Elevation, 3D (now with true flange OD and thickness), CAD (STEP/STL/3MF/CFD) and the GA plan and nozzle schedule (orientation and offset from C/L) all read the same positions.
- The fused STEP now turns the revolve seam into the widest gap between nozzles (`seamAway`), which fixed a failed boolean on the intercooler (it used to fall back to separate solids). All 14 presets: fused STEP = 1 vessel solid + supports, valid in OCP; print 3MF watertight.
- 3D camera frames the model for the screen's aspect ratio (phones in portrait).
- In the elevation, nozzles on different sides of a head are projected and can appear superimposed; the GA plan view shows their real orientation.

## Rule for `src/materials.js` (Carlos, 2026-12-11)
Before changing or adding any value in `src/materials.js`, check it against ASME BPVC Section II Part D, **2025 edition** (the edition in force; Tables 1A, Y-1, TM-1, TE-1). Do not take values from memory. If the Code is not available in the session, say so, and list the value as unverified in the header comment of `src/materials.js`.

Verification done 2026-12-11 with legitimate public sources only (II-D 2025 is paid and was not available; a Sonnet agent searched, results re-checked):
| Data | Status | Source |
|---|---|---|
| Room-temperature S, all four materials | Verified (Appendix 1 criteria with ASTM minimum Su/Sy) | ASTM A240-20, A333-24 samples (iteh.ai); ATI 316L datasheet |
| S at 650 °F, 304 (12.0) and 316L (10.2) | Verified | engineersedge.com allowable-stress table |
| S of 304/316L at 200–600 °F | **Not verified** (no public reproduction of Table 1A found) | – |
| 516-70 yield 100–650 °F | Verified; **650 °F corrected 28.7 → 28.2 ksi in v0.11.1** | Holtec HI-STORM FSAR Table 3.3.2 (NRC ML15071A461, "from ASME II-D"); mechcodex.com |
| 304 yield | Partly: an unnamed austenitic "Alloy X" in the same FSAR (Table 3.3.1) has our values at 100–500 °F, 18.3 vs our 18.4 at 600 °F; not changed | NRC ML15071A461 |
| 316L and SA-333 Gr 6 yield at temperature | **Not verified** | – |
| E, carbon steel and austenitic stainless, −325 to 700 °F | Verified (CS at 70 °F: 29.4 here vs 29.5 in B31.1-1995) | engineeringtoolbox.com (ASME B31.1-1995 table) |
| TE-1 at 70–600 °F, both groups; 100 °F (6.5 / 8.6) | Verified | ASME B31.1-2001 Table B-1 (NRC ML031470601); Holtec FSAR |
| TE-1 at −100 °F (5.9 / 8.2) | **Not verified** | – |
| 316L minimum tensile/yield 70/25 ksi; SA-333 Gr 6 60/35 ksi | Verified | ATI 316L datasheet; ASTM A333-24 sample |
Pending: Carlos to provide the II-D 2025 pages (Tables 1A, Y-1, TM-1, TE-1 for these materials) so the rest can be checked.

## Status
All five tasks approved on 2026-12-10 are done (v0.7.2 → v0.10.0). Next work needs Carlos's go-ahead; see "Not done / ideas". Work in Spanish with Carlos. Ideas under "Not done / ideas" still need his go-ahead.

## Not done / ideas
- Recommendations given to Carlos on 2026-12-10 (need his go-ahead; SI piping, SI nozzle loads, CO₂ hot gas, II-D properties and materials were done in v0.11.0): mid-surface STEP for shell elements; external-pressure chart HA-1 tabulated for stainless; Spanish GA drawing (PDF/DXF) and Markdown copy; user manual; review of the code checks by a qualified engineer (PE); projects saved to the cloud; code signing for the Windows installer and a release-signed Android build.

## v0.7.0 (done)
- Elevation view redrawn: wall thickness, flanged nozzles, labels spread with leaders, tangent lines, head-depth / T/T / support dimension chains with arrows, saddle location dims, notes; zoom and pan (wheel, pinch, drag, Fit / − / +).
- Green's Lab logo in the GA title block.

## v0.7.1 (done)
- Head straight flange as an input (Mechanical, default 2"): weights (shell = T/T − 2·SF), BOM, GA design data, seams in the app elevation and GA, CAD heads include the SF skirt; UG-32 thickness note.

## Next tasks (approved 2026-12-10), in this order
Carlos asked for these on 2026-12-10 at 00:04 (Los Angeles time) and wants them done after his weekly limit resets (Thursday 2 pm). Release after each large task (version bump; see the release rule). Tick each one off here when it ships.

1. ✅ **Done in v0.7.2.** The release job now ends with the step "Keep only the latest release and tag" (`gh release delete --cleanup-tag` for every other release, then `DELETE git/refs/tags/<tag>` for leftover tags). The session proxy refuses release/tag writes, so the first cleanup ran in CI on v0.7.2.
   Original task: **One release on GitHub.** Keep only the latest release and its tag; delete the older releases **and** their tags. Then make it automatic: after the release job publishes `vX.Y.Z`, a CI step deletes every other release and tag. For example: `gh release list --json tagName`, then `gh release delete <tag> --cleanup-tag --yes` for each older one, with `GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` and `permissions: contents: write`. Carlos explicitly asked to delete or hide the old versions, so deleting them is authorized. The local session's git proxy blocks tag pushes, so do the cleanup from CI (a one-off run on the next release is fine) or with `gh api` if it works. Check afterwards that `releases` and `tags` list only the latest.
2. ✅ **Done in v0.8.0.** Header button cycles ◐ Auto → ☀ Light → ☾ Dark (`#thSw`, `applyTheme()` in `src/main.js`, localStorage `greenmill.theme`, sets `data-theme` on `<html>`; Auto also listens to `prefers-color-scheme`). On change the 3D model is rebuilt (`lastR3=null`) and the meta theme-color updated. Fixed on the way: level labels (LAHH/LAH/NLL/LALL) in the elevation lost their colour (the label spread overwrote `c`); they are coloured again. Tested all 14 presets × all steps × 3 views at 1400 and 390 px in both themes, no console errors, no horizontal overflow.
   Original task: **Light mode and dark mode.** Today the theme follows the operating system only (CSS `light-dark()` plus `color-scheme`). Add a header toggle Auto / Light / Dark, saved in localStorage (`greenmill.theme`), that sets `color-scheme` on `:root`. Check that every view follows it: elevation SVG, process flow, 3D (Three.js background, lights and materials read colours at build time, so rebuild or update them on change), nameplate SVG, piping workspace, toasts and dialogs. Screenshot every step in both themes at 1400 px and 390 px.
3. ✅ **Done in v0.9.0.** Card "Simulation and 3D printing" in the Report step (`simCard()`, `exportSim()`, `loadSheet()`, `loadCSV()`, `cfdPatches()`, `printParts()`, `seamAway()` in `src/main.js`; `fluidDomain()`, `printModel()`, `edgeCheck()` in `src/occ.js`; STL/3MF/zip/CSV writers in `src/sim.js`). Tauri save dialog knows .3mf and .json.
   - Print model: walls, plates, pipes and pads thickened to the minimum wall (mm after scaling); bores narrower than 1.5 mm in print are left closed; legs pushed 30 % of OD into the shell and saddles 0.15" up so they fuse; the revolved shell/heads/cavity seam is turned away from the nozzles (vertical 20° off +X, horizontal +Y) because booleans through the seam meshed with open edges. Mesh welded by position and checked for open/non-manifold edges on export; if not watertight it retries with closed nozzles, then solid, and says so in the card.
   - Tested: all 14 presets × (3MF, STL, CFD STEP, CFD STL, JSON, CSV) in US; halves at 1:10 on 6 presets; SI, 1:50 solid on 4 presets. All 80 mesh/STEP files pass (trimesh: watertight, consistent winding, positive volume; OCP: valid, one solid). CFD patch centres lie on the fluid-domain surface (distance ≤ 0.0005).
   - Not done: optional mid-surface STEP for shell elements. Test harness notes: `localStorage.greenmill.debug=1` exposes `window.__gl` (cadModel, printParts, cfdPatches) for scripted tests; `occ.js` also runs in Node by swapping the wasm import.
   Original task: **Exports for FEA, CFD and 3D printing.** Carlos does not yet know which software he will use, so pick neutral formats. Add these to a new card "Simulation and 3D printing" in the Report step:
   - **FEA:** the fused STEP solid (already there) plus a load and boundary-condition sheet in JSON and CSV: material (SA-516-70: E, ν, density, allowable S, yield), design internal and external pressure, design temperature, hydrotest pressure, corrosion allowance, liquid level and density for hydrostatic head, nozzle loads from the Local loads step, support locations (legs, skirt or saddles), and units. Optionally a mid-surface STEP of the shell and heads for shell elements.
   - **CFD:** the fluid domain (inside volume with the nozzle bores extended a few diameters, as one closed solid) in STEP and STL. Name each inlet and outlet patch in a JSON (nozzle tag, service, centre, normal, diameter, design flow rate and phase where known).
   - **3D printing:** a watertight, binary STL **and** 3MF of the whole vessel (shell, heads, nozzles with flanges, supports) at a selectable scale (1:10, 1:20, 1:50). Option to thicken walls to a printable minimum (for example 1.2 mm after scaling) and to split the vessel in two halves. Validate watertightness (no open edges) with trimesh or OCP.
   - Verify every file opens: OCP for STEP volume and validity, trimesh for STL and 3MF (watertight, positive volume). Add a short how-to note in the card: FreeCAD FEM / ANSYS / SolidWorks Simulation; OpenFOAM, SimScale or ANSYS Fluent; Cura, PrusaSlicer or Bambu Studio.
4. ✅ **Done in v0.10.0.** `src/i18n.js` (`tr()`, `startDom()`, `setLang()`, `pdfTr()`, `atTr()`, `noTr()`) and the dictionary `src/i18n-es.js` (≈1,950 entries, keys = English with numbers replaced by `#`, plus regex rules `ES_RX` for toasts with names). Header button EN/ES (`#lgSw`, localStorage `greenmill.lang`, default from `navigator.language`); switching reloads the page. A MutationObserver translates all rendered text and `title`/`aria-label`/`placeholder` (so SVG drawings, rail, piping, dialogs and toasts follow); siDom (SI) runs first, translation after. PDFs: `jsPDF` is wrapped per document (`text`, `getTextWidth`, `getStringUnitWidth`) plus `splitTextToSize` on the API, and autoTable cells are translated; the GA drawing is rendered with `noTr()` so it stays English like the DXF. Nameplate labels are translated (ASME/UG references kept).
   - How the dictionary was built: with `localStorage.greenmill.debug=1` every string that misses the dictionary is collected in `window.__miss`; a Playwright run over all presets × steps × views × US/SI plus every PDF gave the list, which was translated with a refrigeration glossary. To add strings later: run the app in ES with the debug flag, read `__miss`, add entries.
   - Tested: all 14 presets × steps × views in ES at 1400 and 390 px, light and dark, US and SI, no console errors, no horizontal overflow; EN unchanged; PDFs rendered and checked (calculation report contents now moves to a new page when the longer Spanish tables push it down).
   - Known gaps: strings that only appear for unusual inputs (rare warnings) may still show in English; the copied Markdown and the GA drawing are English; FEA/CFD JSON keys are English by design.
   Original task: **Spanish translation.** Add a language toggle EN / ES (localStorage `greenmill.lang`, default from `navigator.language`). Translate the whole UI: header, steps, field labels and hints, cards, checks and warnings, KPIs, the drawing labels in the app, toasts. Also translate the PDFs: datasheet, proposal, calculation report and nameplate where it makes sense. Keep code references (ASME, UG-xx, IIAR, NPS/DN) as they are. Use Latin American technical Spanish, as written by an industrial refrigeration engineer: recipiente, casco, cabezal, boquilla, ceja recta, tangente, recirculador, separador, recibidor, interenfriador, etc. Approach: a dictionary in `src/i18n.js` plus a `t()` helper for strings built in code, and a TreeWalker pass, like `siDom`, for rendered text that is hard to reach. Test every step and every preset in ES and EN, with US and SI units, and look for English left over or text that overflows.
5. ✅ **Done 2026-12-10** (sent with v0.10.0, the only release on GitHub). Findings and recommendations are listed under "Not done / ideas" below.
   Original task: **Final report to Carlos (in Spanish).** Say what was done, the release version and what is still missing or recommended. At least cover the piping workspace in SI, nozzle loads in SI, any limitations found in the exports, and suggestions such as: user manual, a code-checking review by a qualified engineer, more materials (SA-240 stainless, SA-333), saving projects to the cloud, and the GA in Spanish. Send it with SendUserMessage as well as in the final reply.
