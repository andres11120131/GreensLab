# Green's Lab

NH₃ vessel design for industrial refrigeration, named for George Green, the Nottingham miller-mathematician.

Green's Lab sizes four vessel types. **Recirculators (low-pressure receivers)**, **high-pressure receivers** and **thermosiphon receivers** can be vertical or horizontal; **two-stage intercoolers** (open flash or with a subcooling coil) are vertical. It covers:

- Process mass balance from saturated ammonia properties (CoolProp table, −60 to 120 °F), including the two-stage intercooler heat balance
- Diameter by vapor velocity (Souders-Brown) or, for receivers, by pump-down volume
- Control levels (LALL, NLL, LAH, LAHH) and NPSH available
- Nozzle sizing by velocity limits
- ASME VIII-1 shell and 2:1 head thickness, MAWP and hydrotest pressure
- Live elevation drawing, process flow diagram and 3D model
- Budget quote, saved designs and side-by-side comparison
- A report you can copy as Markdown

Everything runs offline, and designs are stored on the device.

> Preliminary sizing only. It is not for fabrication without review by a qualified engineer.

## Getting the apps

Every push to `main` builds both apps in GitHub Actions (**Actions → Build apps → latest run → Artifacts**):

| Artifact | Contents |
|---|---|
| `greens-lab-windows` | `Greens Lab_x.y.z_x64_en-US.msi` and `Greens Lab_x.y.z_x64-setup.exe` |
| `greens-lab-android` | `greens-lab-debug.apk` |

Pushing a tag such as `v0.1.0` also creates a GitHub Release with both files attached.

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
```

## Next steps

- Release signing: add an Android keystore and a Windows code-signing certificate as GitHub secrets.
- Optional sync between PC and phone (Supabase).
- More vessel types (oil pot, transfer vessel, controlled-pressure receiver).
