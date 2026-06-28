// Labs Platform 3.0 desktop shell.
// Native commands will be added here: clipboard watch, tray, pairing, file transfer.

#[tauri::command]
fn labs_version() -> &'static str {
    "3.0.0-alpha.0"
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![labs_version])
        .run(tauri::generate_context!())
        .expect("error while running Labs Platform");
}

fn main() {
    run();
}
