use tauri_plugin_dialog::DialogExt;

/// Opens a native "Save as" dialog and writes the PDF bytes to the chosen file.
/// Returns the saved path, or None if the user cancelled.
#[tauri::command]
async fn save_pdf(app: tauri::AppHandle, name: String, data: Vec<u8>) -> Result<Option<String>, String> {
  let picked = app
    .dialog()
    .file()
    .set_file_name(&name)
    .add_filter("PDF document", &["pdf"])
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
pub fn run() {
  tauri::Builder::default()
    .plugin(tauri_plugin_dialog::init())
    .invoke_handler(tauri::generate_handler![save_pdf])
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
