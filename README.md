# Green's Lab

![Green's Lab](src/assets/logo-green.png)

**Laboratorio digital** · Digital laboratory

NH₃ vessel design for industrial refrigeration, named for George Green, the Nottingham miller-mathematician.

Green's Lab sizes seven ammonia vessel types:

| Type | Orientation | Sized by |
|---|---|---|
| Recirculator (LPR) | vertical or horizontal | vapor velocity, pump holdup, evaporator surge, NPSH |
| HP receiver | vertical or horizontal | pump-down charge at a fill limit |
| Controlled-pressure receiver | vertical or horizontal | pump-down charge at the controlled temperature; flash-gas velocity |
| Thermosiphon receiver | vertical or horizontal | oil-cooling reserve below the overflow weir |
| Intercooler (open flash or subcooling coil) | vertical | high-stage suction vapor velocity, dip-pipe submergence, coil area |
| Transfer vessel | vertical or horizontal | liquid rate ÷ cycles per hour; hot-gas use |
| Oil pot | vertical | oil per drain interval; boil-off heat |

It covers:

- Process mass balance from saturated ammonia properties (CoolProp table, −60 to 120 °F) and superheated-vapor properties for the intercooler (CoolProp table, −30 to 60 °F intermediate, up to 400 °F)
- Diameter by vapor velocity (Souders-Brown) or, for receivers, by pump-down volume
- Control levels (LALL, NLL, LAH, LAHH) and NPSH available
- Nozzle sizing by velocity limits
- Shell and head materials: SA-516-70 (70N below −20 °F), SA-333 Gr 6, SA-240 304 and SA-240 316L, with allowable stress, yield, E, expansion, Poisson's ratio and the external-pressure charts (CS-2, HA-1, HA-4) from ASME II-D 2025 at the design temperature, checked against the 2025 edition (`src/materials.js`); matching nozzle necks (SA-106 B, SA-333 Gr 6, SA-312 TP304/TP316L), flanges, impact-test rules (UCS-66, UHA-51) and price factor
- ASME VIII-1 shell and 2:1 head thickness, MAWP and hydrotest pressure
- Nozzle neck schedule by UG-45 and reinforcement by UG-37 area replacement (reinforcing pads sized when needed)
- Vessel nameplate (UG-116 data plus refrigeration data) as a preview and an actual-size PDF
- External pressure / full vacuum: UG-28 shell, UG-29 stiffening rings (count, lightest flat bar, angle or built-up tee, UG-30 weld size, required vs. available moment of inertia, locations kept clear of shell nozzles, weight and cost) and UG-33 2:1 heads
- Local loads at shell and head nozzles, pads and pipe legs (WRC 107 method: Bijlaard series for the shell, Reissner shallow-sphere solution for heads), with P, Mc, ML, shear and torsion: enter the piping loads per nozzle or use defaults; membrane ≤ 1.5 S and membrane + bending ≤ 3 S
- Fire-case relief sizing (ASHRAE 15 / IIAR 2 C = 0.5·D·L, UG-131 area, API 526 orifice)
- Supports: pipe legs (AISC ASD), skirt, or two 120° saddles (Zick), with base plates and anchor bolts, for operating, hydrotest, wind (ASCE 7-22 Ch. 29) and seismic (§15.4, fundamental period of legs, skirt or long saddle-supported vessels, SD1/TL/S1 minimums, anchorage per §15.7.11.7(b) with Ω0 on the anchor connections) loads, or a manual coefficient for other codes; vortex-shedding check for tall slender vessels outdoors
- Lifting lugs (two plate lugs on the top head, or on the upper shell when the head has no room clear of the nozzle flanges, or where you choose; head + shell gives a lifting pair on the head and an upending pair on the shell; on top of the shell for horizontal vessels) and a tailing lug for upending vertical vessels from horizontal: plate, weld and shackle checks plus WRC 107 local stress
- Live elevation drawing, process flow diagram and 3D model
- Examples gallery: every preset with a 3D thumbnail, its key figures and a filter by vessel type
- Guided tour of the screen on first launch (replay from the user manual)
- Optimizer: every combination of diameter, orientation, L/D, material and supports run through the full design; minimize price, charge, weight, height or length under height/length/diameter limits; trials scatter with the Pareto front, best-12 table with Apply, CSV
- Budget quote, saved designs and side-by-side comparison
- Projects: group saved designs under a client and project, keep a copy of the piping line list with it, and issue one proposal covering every vessel in the project (item list, scope and design basis per vessel, price table with total, one drawing attachment per vessel)
- CO₂ (R-744) as well as NH₃ (R-717): CoolProp property tables, standstill-pressure check, ASHRAE 15 relief factor f = 1.0, automatic B16.5 flange class (300/600/900 by design pressure and temperature), CO₂ recirculator and cascade receiver presets
- English or Spanish (header button EN/ES; default from the device language): the whole interface, the drawings in the app, toasts and the datasheet, proposal, calculation report and nameplate PDFs. The GA drawing (PDF/DXF) and the copied Markdown stay in English
- Light, dark or automatic theme (header button; Auto follows the system), saved on the device
- US customary or SI units (header button): inputs, results, drawings, PDFs, DXF (mm) and STEP (mm); the code formulas run in US units and the report shows both
- Calculation report (PDF): cover with status and summary, run status, contents, chapters with numbered equations showing formula, values, substitution, result, code paragraph and limits, appendices (nomenclature, references, check details, disclaimer, GA drawing), version and input digest on every page
- General-arrangement drawing, PDF and DXF: ANSI D sheet with border, zones, title and revision blocks, elevation plus plan (orientation) or end view at a standard scale chosen to fit, dimensions, liquid levels, nozzle balloons, nozzle schedule, design data, notes and a typical nozzle detail; text is fitted to its cell
- CAD export: STEP solids: the vessel is one fused body (shell, heads, rings, nozzle necks, WN flanges and pads, with the cavity and nozzle bores cut, nozzles flush inside) and the supports a second body, built with OpenCascade; if the kernel fails the export falls back to separate exact solids. Opens in SolidWorks, Inventor, NX, Solid Edge, Fusion and FreeCAD and STL mesh, all in inches
- Simulation and 3D printing (Report step): FEA load and boundary-condition sheet (JSON and CSV: material, pressures, hydrotest, hydrostatic head, nozzle loads, support restraints, in the STEP frame and units) with the fused STEP solid; CFD fluid domain (inside volume with nozzle bores extended five diameters) in STEP and STL plus a JSON of named inlet/outlet patches; a watertight print model in binary STL and 3MF at 1:10, 1:20 or 1:50, hollow or solid, walls thickened to a printable minimum, optionally split in two halves lying flat
- Recirculator pump step: duty point, total dynamic head, brake power, motor size and NPSH with suction-line friction
- Weld seams (shell courses, circumferential and staggered longitudinal seams) with nozzle-to-seam clearance, close-opening checks (UG-42 / UG-36(c)(3)), project specification inputs (plate size, seam clearance, nozzle projection, flange clearance)
- Drawing control (drawing number, revisions, prepared / checked / approved) on the GA and the report cover; GA in English or Spanish; data sheet for ASME Form U-1A
- Every PDF is PDF/A-2b (Liberation Sans embedded, sRGB output intent, XMP), validated with veraPDF in CI, signed or not
- Digital signature of every exported PDF with the user's certificate (.p12/.pfx, CMS SHA-256, kept in memory only)
- Mid-surface STEP (shell, heads and necks at mid-thickness, thickness in each surface name) for shell-element FEA
- User manual in Spanish (`docs/MANUAL-es.md`, also behind the ? button)
- Bill of materials with weights, CSV download and a page in the datasheet PDF
- A customer proposal PDF (exclusions and clarifications editable and kept on the device): your company and logo, client and project, scope of supply, design basis, lump-sum price (optional breakdown), schedule, payment and delivery terms, warranty, exclusions, acceptance signatures and the preliminary drawing
- A two-page PDF datasheet (elevation, design data, nozzle schedule, process flow, streams, checks and budget price) and a report you can copy as Markdown. Windows opens a Save dialog; Android opens the share sheet so you can save to Files or send by email.

A **Piping** workspace sizes ammonia lines to ASME B31.5: dry and wet (recirculated) suction, pumped liquid, hot-gas discharge, high-pressure liquid and condenser drains. It sizes by saturation-temperature loss, pressure drop or velocity, checks wall thickness, and exports a line list PDF, in US or SI units. NH₃ and CO₂ keep separate plant conditions; CO₂ defaults to cascade values (−40 °F suction, 15 °F condensing) and the high-side lines are not sized when the condensing temperature is above the CO₂ critical point.

Everything runs offline, and designs are stored on the device.

> Preliminary sizing only. It is not for fabrication without review by a qualified engineer.

## Legal

Terms of use and privacy policy, in Spanish (prevailing) and English, are in `docs/legal/` and in the app (? → links at the end of the manual):

- [Términos y Condiciones de Uso](docs/legal/TERMINOS-es.md) · [Terms of Use](docs/legal/TERMS-en.md)
- [Política de Privacidad](docs/legal/PRIVACIDAD-es.md) · [Privacy Policy](docs/legal/PRIVACY-en.md)
- [Acuerdo de Beta Cerrada](docs/legal/ACUERDO-BETA-es.md) · [Closed Beta Agreement](docs/legal/BETA-en.md): shown at launch until accepted (`greenmill.beta` = agreement date `BETA_V` in `src/main.js`; change the date to ask again)

## Getting the apps

Every push to `main` builds both apps in GitHub Actions (**Actions → Build apps → latest run → Artifacts**):

| Artifact | Contents |
|---|---|
| `greens-lab-windows` | `Greens Lab_x.y.z_x64_en-US.msi` and `Greens Lab_x.y.z_x64-setup.exe` |
| `greens-lab-android` | `greens-lab-debug.apk` |

When the version in `package.json` changes, CI creates the `vX.Y.Z` tag and a GitHub Release with both files attached, then deletes every older release and tag, so **Releases** always shows only the latest version.

- **Windows:** the installers are not code-signed yet, so SmartScreen may warn. Choose *More info → Run anyway*.
- **Android:** this is a debug-signed APK for sideloading. Allow installs from your browser or file manager when prompted. A release-signed APK or AAB for Google Play needs a keystore (see below).

## Development

```bash
npm install
npm run dev            # web preview at http://localhost:5173
npm run tauri dev      # Windows desktop app (needs Rust + WebView2)
npm run android:sync   # build the web app and copy it into android/
npx cap open android   # open in Android Studio
```

## Project layout

```
index.html, src/main.js   app UI and engineering calculations (shared by both apps)
public/icon.svg           app icon source
src-tauri/                Windows desktop shell (Tauri 2)
android/                  Android shell (Capacitor 6)
.github/workflows/        CI builds for the Windows installer and APK
docs/arquitectura/        architecture and design-flow diagrams (Archify, Spanish)
```

## Next steps

- Optional sync between PC and phone (Supabase).
- Nozzle reinforcement (UG-37) and local stresses at attachments (WRC 107).

## Release signing

### Android (works as soon as you add the secrets)

1. Create a keystore once, on your own PC, and keep it and its passwords safe. If you lose them, you can never update the app on Google Play.
   ```bash
   keytool -genkeypair -v -keystore greenslab-release.jks -alias greenslab -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Turn it into text: `base64 -w0 greenslab-release.jks > keystore.txt` (on Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("greenslab-release.jks")) > keystore.txt`).
3. In GitHub: **Settings → Secrets and variables → Actions → New repository secret**, add:
   - `ANDROID_KEYSTORE_BASE64`: contents of keystore.txt
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS` (`greenslab`)
   - `ANDROID_KEY_PASSWORD`
4. The next build also produces `greens-lab-release.apk` (signed, for sideloading) and `greens-lab-release.aab` (for Google Play). The version code is the build number.

### Windows

The installer needs an Authenticode code-signing certificate to drop the "Unknown publisher" warning. Options:

- **Azure Trusted Signing**: low monthly cost; needs identity validation. Tauri can call it through `bundle.windows.signCommand`.
- **OV or EV certificate** from a certificate authority, often stored on a hardware token or in a cloud HSM.

Once you have one, add its details as secrets and the workflow can sign the `.msi` and `.exe`.

### Tests

`npm run build && npm test` checks every preset against hand calculations written from the Code text (UG-27, UG-32, UG-37, UG-28, Zick, lugs, ASCE 7-22 seismic and wind) and against `tests/golden.json`. After an intended change, run `npm test -- --update` and commit the new golden file. CI runs the tests and the release waits for them. Needs Playwright with Chromium (`npm i --no-save playwright && npx playwright install chromium`).

### Releasing a new version

Change `"version"` in `package.json` (for example `0.1.3`) and push to `main`. When that version has no tag yet, CI builds the apps, creates the `v0.1.3` tag and publishes the GitHub release with the installers. The Windows and Android version numbers are read from `package.json`. Pushing a `v*` tag by hand still works too.

### Third-party

Fused STEP export uses [replicad](https://github.com/sgenoud/replicad) (MIT) and its OpenCascade build `replicad-opencascadejs` (LGPL-2.1), loaded at run time from a separate WebAssembly file that can be replaced.
