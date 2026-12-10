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
Carlos approved the tasks under "Next tasks (approved 2026-12-10)" below. Do them in that order. Work in Spanish with Carlos. Ideas under "Not done / ideas" still need his go-ahead.

## Not done / ideas
- Found while testing (not fixed): in the Piping workspace with CO₂, the sample hot-gas discharge line L-104 sizes to NPS 24 with 0 psi drop and is flagged "Exceeds criterion"; the CO₂ hot-gas sizing needs a look.
- Piping workspace (B31.5) is still US customary only.
- Nozzle load inputs (Local loads step) stay in lb and lb·ft in SI mode.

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
3. **Exports for FEA, CFD and 3D printing.** Carlos does not yet know which software he will use, so pick neutral formats. Add these to a new card "Simulation and 3D printing" in the Report step:
   - **FEA:** the fused STEP solid (already there) plus a load and boundary-condition sheet in JSON and CSV: material (SA-516-70: E, ν, density, allowable S, yield), design internal and external pressure, design temperature, hydrotest pressure, corrosion allowance, liquid level and density for hydrostatic head, nozzle loads from the Local loads step, support locations (legs, skirt or saddles), and units. Optionally a mid-surface STEP of the shell and heads for shell elements.
   - **CFD:** the fluid domain (inside volume with the nozzle bores extended a few diameters, as one closed solid) in STEP and STL. Name each inlet and outlet patch in a JSON (nozzle tag, service, centre, normal, diameter, design flow rate and phase where known).
   - **3D printing:** a watertight, binary STL **and** 3MF of the whole vessel (shell, heads, nozzles with flanges, supports) at a selectable scale (1:10, 1:20, 1:50). Option to thicken walls to a printable minimum (for example 1.2 mm after scaling) and to split the vessel in two halves. Validate watertightness (no open edges) with trimesh or OCP.
   - Verify every file opens: OCP for STEP volume and validity, trimesh for STL and 3MF (watertight, positive volume). Add a short how-to note in the card: FreeCAD FEM / ANSYS / SolidWorks Simulation; OpenFOAM, SimScale or ANSYS Fluent; Cura, PrusaSlicer or Bambu Studio.
4. **Spanish translation.** Add a language toggle EN / ES (localStorage `greenmill.lang`, default from `navigator.language`). Translate the whole UI: header, steps, field labels and hints, cards, checks and warnings, KPIs, the drawing labels in the app, toasts. Also translate the PDFs: datasheet, proposal, calculation report and nameplate where it makes sense. Keep code references (ASME, UG-xx, IIAR, NPS/DN) as they are. Use Latin American technical Spanish, as written by an industrial refrigeration engineer: recipiente, casco, cabezal, boquilla, ceja recta, tangente, recirculador, separador, recibidor, interenfriador, etc. Approach: a dictionary in `src/i18n.js` plus a `t()` helper for strings built in code, and a TreeWalker pass, like `siDom`, for rendered text that is hard to reach. Test every step and every preset in ES and EN, with US and SI units, and look for English left over or text that overflows.
5. **Final report to Carlos (in Spanish).** Say what was done, the release version and what is still missing or recommended. At least cover the piping workspace in SI, nozzle loads in SI, any limitations found in the exports, and suggestions such as: user manual, a code-checking review by a qualified engineer, more materials (SA-240 stainless, SA-333), saving projects to the cloud, and the GA in Spanish. Send it with SendUserMessage as well as in the final reply.
