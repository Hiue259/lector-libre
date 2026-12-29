# Cómo contribuir

Elige una [primera tarea](https://github.com/darckartss19/lector-libre/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) o abre una [conversación](https://github.com/darckartss19/lector-libre/discussions) para coordinar un cambio grande. Consulta el [mapa del código](docs/ARQUITECTURA.md) y el [código de conducta](CODE_OF_CONDUCT.md).

## Preparar el entorno

Desde la raíz del repositorio, usa Node.js 24 y pnpm 11.25.0, las versiones de CI. Instala las dependencias con `pnpm install --frozen-lockfile`.

### Interfaz web

Ejecuta `pnpm dev` y abre la dirección local que imprime Vite. Para generar `dist/`, usa `pnpm build`. Las funciones que requieren archivos del sistema, la biblioteca nativa o voces necesitan Tauri o el entorno simulado de las pruebas de navegador.

### Escritorio

Instala Rust con Cargo en el PATH y los requisitos de compilación de Tauri de tu sistema. Windows requiere las herramientas C++ y WebView2. Consulta las guías de [Linux](docs/LINUX.md) y [macOS](docs/MACOS.md).

Con `pnpm dev` activo, ejecuta `pnpm tauri dev` en otra terminal. Para compilar Windows, ejecuta `pnpm build` y después `pnpm tauri build --bundles nsis`.

### Android

Instala JDK, SDK y NDK de Android, configura `JAVA_HOME`, `ANDROID_HOME` y `NDK_HOME` y añade los destinos Rust. En PowerShell usa lo siguiente.

```powershell
rustup target add aarch64-linux-android x86_64-linux-android i686-linux-android
./scripts/build-android.ps1
```

El script genera APK de desarrollo con tu identidad local. [Guía de Android](ANDROID.md) · [Preparar iOS en un Mac](docs/IOS.md)

### Pruebas

| Objetivo | Comando | Requisitos adicionales |
| --- | --- | --- |
| Formato y lógica de la interfaz | `pnpm format:check` y `pnpm test` | Los casos específicos de plataforma pueden omitirse |
| Rust | `pnpm build` y `cargo test --manifest-path src-tauri/Cargo.toml --locked` | Rust y dependencias nativas |
| Navegador | `pnpm build` y `pnpm test:browser` | Edge instalado para Playwright |
| Comprobación completa | `pnpm verify` | Rust, entorno nativo y Edge |

Para una sola suite, usa por ejemplo `node tests/browser-pdf.mjs` tras compilar. Edge solo es necesario para las pruebas de navegador y la verificación completa. Ollama con `qwen3:4b` es opcional. Algunas pruebas de voz requieren motores, modelos o dispositivos concretos.

## Enviar un cambio

1. Crea una rama desde `main`. Conserva el estilo del proyecto y añade una prueba que reproduzca cada defecto corregido.
2. Mantén `drive-sync` desactivado en las compilaciones públicas. Usa datos ficticios. Excluye credenciales, libros personales y archivos generados.
3. Abre una solicitud hacia `main`. Describe cómo probar el cambio, el impacto sin conexión y las pruebas omitidas. [CI](https://github.com/darckartss19/lector-libre/actions/workflows/ci.yml) valida formato, JavaScript, compilación web y Rust. Las pruebas de navegador se ejecutan por separado.

Usa los [formularios](https://github.com/darckartss19/lector-libre/issues/new/choose) para errores, sugerencias y reseñas. Para asuntos sensibles, sigue la [política de seguridad](SECURITY.md). Las contribuciones al código propio se distribuyen bajo [MIT](LICENSE).
