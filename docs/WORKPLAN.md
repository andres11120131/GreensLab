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

## Status
All requested work (calculation report, units) is complete as of v0.6.0. The items below are ideas only: do not start them without Carlos's go-ahead.

## Not done / ideas
- Piping workspace (B31.5) is still US customary only.
- Nozzle load inputs (Local loads step) stay in lb and lb·ft in SI mode.

## v0.7.0 (done)
- Elevation view redrawn: wall thickness, flanged nozzles, labels spread with leaders, tangent lines, head-depth / T/T / support dimension chains with arrows, saddle location dims, notes; zoom and pan (wheel, pinch, drag, Fit / − / +).
- Green's Lab logo in the GA title block.

## v0.7.1 (done)
- Head straight flange as an input (Mechanical, default 2"): weights (shell = T/T − 2·SF), BOM, GA design data, seams in the app elevation and GA, CAD heads include the SF skirt; UG-32 thickness note.
