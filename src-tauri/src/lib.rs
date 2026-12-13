use tauri_plugin_dialog::DialogExt;

/// Opens a native "Save as" dialog (filter from the file extension) and writes the bytes to the chosen file.
/// Returns the saved path, or None if the user cancelled.
#[tauri::command]
async fn save_pdf(app: tauri::AppHandle, name: String, data: Vec<u8>) -> Result<Option<String>, String> {
  let ext = std::path::Path::new(&name)
    .extension()
    .and_then(|e| e.to_str())
    .unwrap_or("pdf")
    .to_lowercase();
  let label = match ext.as_str() {
    "pdf" => "PDF document",
    "csv" => "CSV spreadsheet",
    "dxf" => "DXF drawing",
    "step" | "stp" => "STEP model",
    "stl" => "STL mesh",
    "3mf" => "3MF model",
    "json" => "JSON data",
    _ => "File",
  };
  let picked = app
    .dialog()
    .file()
    .set_file_name(&name)
    .add_filter(label, &[ext.as_str()])
    .blocking_save_file();
  match picked {
    Some(fp) => {
      let path = fp.into_path().map_err(|e| e.to_string())?;
      std::fs::write(&path, data).map_err(|e| e.to_string())?;
      Ok(Some(path.display().to_string()))
    }
    None => Ok(None),
  }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
/// Opens a mailto: link (feedback form) in the default mail app. Only mailto: URLs are accepted.
#[tauri::command]
fn open_mail(url: String) -> Result<(), String> {
  if !url.starts_with("mailto:") || url.len() > 8000 {
    return Err("only mailto: links".into());
  }
  #[cfg(target_os = "windows")]
  let r = std::process::Command::new("rundll32").args(["url.dll,FileProtocolHandler", &url]).spawn();
  #[cfg(target_os = "macos")]
  let r = std::process::Command::new("open").arg(&url).spawn();
  #[cfg(all(unix, not(target_os = "macos")))]
  let r = std::process::Command::new("xdg-open").arg(&url).spawn();
  r.map(|_| ()).map_err(|e| e.to_string())
}

pub fn run() {
  tauri::Builder::default()
    .plugin(tauri_plugin_dialog::init())
    .invoke_handler(tauri::generate_handler![save_pdf, open_mail])
    .setup(|app| {
      if cfg!(debug_assertions) {
        app.handle().plugin(
          tauri_plugin_log::Builder::default()
            .level(log::LevelFilter::Info)
            .build(),
        )?;
      }
      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("error while building tauri application");
}
