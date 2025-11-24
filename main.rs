fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![god_mode])
        .run(tauri::generate_context!())
        .expect("VaultMaster failed");
}

#[tauri::command]
fn god_mode() -> String {
    "You are now invisible across all of FeetVault.com".to_string()
}