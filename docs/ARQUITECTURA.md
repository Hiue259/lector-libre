# Arquitectura de Lector Libre

1. [src/app.mjs](../src/app.mjs) conecta la biblioteca, el lector y los comandos de Tauri. Vite sirve la interfaz.
2. [src/core](../src/core) reúne reglas de importación, búsqueda, progreso y lectura en voz alta.
3. [src/physical.mjs](../src/physical.mjs) gestiona los ejemplares en papel. El [almacenamiento del estante](../src/core/physical.mjs) usa IndexedDB.
4. [src/pdf-scan.mjs](../src/pdf-scan.mjs) reconoce páginas con recursos de [public/scan](../public/scan). [page-match.mjs](../src/core/page-match.mjs) localiza el pasaje.
5. [src/pdf-speech.mjs](../src/pdf-speech.mjs) añade páginas reconocidas a la narración mientras el lector reproduce las anteriores.
6. [src-tauri/src/lib.rs](../src-tauri/src/lib.rs) registra los comandos Rust. [state_store.rs](../src-tauri/src/state_store.rs) conserva el estado y [backup.rs](../src-tauri/src/backup.rs) administra copias.
7. [native/mobile](../native/mobile) integra Android y [native/windows](../native/windows) contiene los componentes de voz de Windows.
8. La opción experimental `drive-sync` queda fuera de las [funciones predeterminadas](../src-tauri/Cargo.toml). [release_policy.rs](../src-tauri/src/release_policy.rs) controla el acceso a [drive.rs](../src-tauri/src/drive.rs).
9. [scripts](../scripts) prepara las compilaciones y el código distribuible. [.github/workflows](../.github/workflows) verifica cambios y empaqueta por plataforma.
10. [tests](../tests) contiene pruebas unitarias y escenarios de navegador con datos sintéticos. Las pruebas Rust se ubican junto a sus módulos.
11. [docs](.) reúne instalación, uso y decisiones de plataforma. [CONTRIBUTING.md](../CONTRIBUTING.md) explica cómo ejecutar el proyecto.
