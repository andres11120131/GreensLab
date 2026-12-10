# Green's Lab work plan

Owner: Carlos Ocampo. Repo: andres11120131/GreensLab (private). App: Vite + Three.js, single module `src/main.js`, plus `src/cad.js` (STEP/STL/DXF writers), `src/drawing.js` (GA sheet), `src/occ.js` (fused STEP with OpenCascade). Windows (Tauri) and Android (Capacitor) built by `.github/workflows/build.yml`.

Release rule: bump `"version"` in `package.json` and `package-lock.json` (two places) and push to `main`; CI creates the `vX.Y.Z` tag and the GitHub release. Do this after each large change. Commit as `Carlos Ocampo <andres11120131@users.noreply.github.com>`.

Testing used so far: `npm run build`, serve `dist/` with `python3 -m http.server 8766`, Playwright scripts that click through every preset and step, check console errors, export PDFs and render them with `pdftoppm`; STEP checked with OpenCascade (`pip install cadquery-ocp`), DXF with `ezdxf`.

## Done
- Seven vessel types, piping (B31.5), proposal PDF, projects, nameplate, relief, supports, UG-28/29 rings, UG-37/45, local loads (WRC 107 method, shell and heads), pump step, BOM, CO2, GA drawing (PDF/DXF), STEP (fused) / STL. Release v0.4.0.

## Done in v0.5.0: calculation report
`src/report.js` (renderer) and `reportModel()` / `exportReport()` in `src/main.js`. Report step button "Calculation report (PDF)": cover with status pills, elevation figure and summary with section references; run status; how to read; contents with page numbers; chapters 1-9 with numbered equations (formula, where, substitution, result, basis, validity, reference); appendices A nomenclature, B references, C check details, D disclaimer, E GA drawing; traceability footer (version, input digest, UTC time). Greek letters use the PDF Symbol font. All 14 presets export without errors.

## In progress: units
- Imperial / SI switch for UI, report, drawings (inputs stored in imperial internally; convert at display and entry).
