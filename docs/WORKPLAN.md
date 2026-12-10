# Green's Lab work plan

Owner: Carlos Ocampo. Repo: andres11120131/GreensLab (private). App: Vite + Three.js, single module `src/main.js`, plus `src/cad.js` (STEP/STL/DXF writers), `src/drawing.js` (GA sheet), `src/occ.js` (fused STEP with OpenCascade). Windows (Tauri) and Android (Capacitor) built by `.github/workflows/build.yml`.

Release rule: bump `"version"` in `package.json` and `package-lock.json` (two places) and push to `main`; CI creates the `vX.Y.Z` tag and the GitHub release. Do this after each large change. Commit as `Carlos Ocampo <andres11120131@users.noreply.github.com>`.

Testing used so far: `npm run build`, serve `dist/` with `python3 -m http.server 8766`, Playwright scripts that click through every preset and step, check console errors, export PDFs and render them with `pdftoppm`; STEP checked with OpenCascade (`pip install cadquery-ocp`), DXF with `ezdxf`.

## Done
- Seven vessel types, piping (B31.5), proposal PDF, projects, nameplate, relief, supports, UG-28/29 rings, UG-37/45, local loads (WRC 107 method, shell and heads), pump step, BOM, CO2, GA drawing (PDF/DXF), STEP (fused) / STL. Release v0.4.0.

## In progress: calculation report ("memoria de cálculo"), replaces the PDF datasheet in the Report step
Modelled on the Boltzmann Reactor report:
1. Cover: company logo and name, design name, date, status pills (OK / N to check), 3-D image (snapshot of the Three.js view), summary tables Process and Mechanical with a "Where" column pointing to the equation or section.
2. Status table: numbered checks (warnings/errors/notes) with subsystem and section; full wording in Appendix C.
3. How to read this report (numbering and symbols).
4. Contents with chapters and counts of equations / tables / figures.
5. Chapters with numbered equations. Each equation: title, formula, "Where" (each variable with value, unit and meaning), substitution with numbers, result highlighted, Basis (code paragraph), Valid (limits), Ref.
   - 1 Design basis (inputs, fluid properties at operating points)
   - 2 Process sizing (mass balance, Souders-Brown / settling, volumes, levels)
   - 3 Nozzles (velocities, sizes)
   - 4 Mechanical (UG-27 shell, UG-32 heads, MAWP, UG-99 hydro, UG-28/UG-33 external, UG-29/30 rings, UG-45, UG-37)
   - 5 Relief (ASHRAE 15 / IIAR 2 C = f·D·L, orifice)
   - 6 Supports (legs / skirt / saddles)
   - 7 Local loads (WRC 107 method)
   - 8 Pump (recirculators)
   - 9 Weights, BOM and cost
   - Appendices: A Nomenclature, B References, C Check details, D Disclaimer, E GA drawing
6. Traceability footer on every page: app version, input digest (hash of the design inputs), generated time (UTC).

## Next: units
- Imperial / SI switch for UI, report, drawings (inputs stored in imperial internally; convert at display and entry).
