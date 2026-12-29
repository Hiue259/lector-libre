# Lector Libre

**¿En qué párrafo te quedaste?** Fotografía la página de tu libro de papel. Lector Libre busca el pasaje en tu copia digital y, en Android y Windows, te lo lee en voz alta desde ahí.

**[Android](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12/Lector-Libre-0.12.6-scan.12-arm64.apk) · [Windows](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12/Lector-Libre-Windows-x64.zip) · [Mac](#descargas) · [Linux](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12-multiplataforma/lector-libre_0.12.6-scan.12_amd64.deb) · [iOS](docs/IOS.md)**

![Siete novelas y colecciones de Sherlock Holmes en la estantería de Lector Libre, con acabado de nogal y luces](docs/imagenes/repisa.png)

## Descargas

**Vista previa 0.12.6**　Gratis, de código abierto y sin cuenta obligatoria.

| Descarga | Qué necesitas |
| --- | --- |
| **[Android · APK](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12/Lector-Libre-0.12.6-scan.12-arm64.apk)** | Teléfono o tableta ARM64 con Android 7 o posterior. Abre la APK y busca **Lector Libre Escáner**. |
| **[Windows · ZIP](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12/Lector-Libre-Windows-x64.zip)** | Windows de 64 bits. Extrae la carpeta y abre `lector-libre.exe`. |
| **[Mac M1 o posterior](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-macos-preview.1/Lector-libre-0.12.6-macOS-Apple-Silicon.dmg)** | macOS 12 o posterior con Apple Silicon. Abre el DMG y arrastra la app a Aplicaciones. |
| **[Mac Intel](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-macos-preview.1/Lector-libre-0.12.6-macOS-Intel.dmg)** | macOS 12 o posterior con Intel. Comprueba el procesador en **Acerca de este Mac**. |
| **[Linux · DEB](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12-multiplataforma/lector-libre_0.12.6-scan.12_amd64.deb)** | x86_64 con glibc 2.39 o posterior. [Cómo instalar](docs/LINUX.md) |
| **[MEmu · APK](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-preview.1/Lector-libre-0.12.6-MEmu.apk)** | Emulador Android x86 o x86_64. Instala la APK dentro del emulador. |
| [iPhone y iPad](docs/IOS.md) | Requiere un Mac, Xcode y firma propia. Aún no hay instalación directa. |

La prueba 12 está disponible para Android ARM64 y Windows, además de Linux. Las demás descargas corresponden a versiones previas sin las últimas funciones de escaneo.

**¿Ya usas Lector Libre?** Antes de actualizar, guarda el ZIP de tu biblioteca digital y usa **Exportar estante** para conservar las fotos de los ejemplares físicos. En Android, la prueba del escáner se instala por separado de la edición original. Conserva la anterior hasta comprobar tus copias.

[Guía de la prueba 12](docs/escaneo/Portadas-y-estantes.md) · [Versiones anteriores](https://github.com/darckartss19/lector-libre/releases) · [Firmas y verificación](#antes-de-instalar)

## Del papel al audio

Imagina que cierras *El signo de los cuatro* para salir de casa. Tienes el PDF en el teléfono, pero los números de página no coinciden. **Busca por las palabras que estabas leyendo.**

<p align="center">
  <img src="docs/imagenes/ejemplar.png" width="31%" alt="Ficha de El signo de los cuatro con el libro en 3D y controles para fotografiar sus seis caras">
  <img src="docs/imagenes/foto.png" width="31%" alt="Foto de una página convertida en texto con el botón Escuchar foto">
  <img src="docs/imagenes/voz.png" width="31%" alt="Pasaje resaltado en un PDF escaneado con pausa, temporizador y salto de frase">
</p>

1. **Vincula las ediciones.** En **Libros físicos**, abre la ficha del libro y elige tu archivo en **Edición digital**.
2. **Fotografía la página.** Abre **Encontrar párrafo por foto**. Si quieres precisar el inicio, selecciona al menos cinco palabras seguidas y pulsa **Guardar ficha y buscar párrafo**.
3. **Comprueba el resultado.** Pulsa **Escuchar desde este párrafo**. En un PDF escaneado, la voz empieza en cuanto hay texto legible y las páginas siguientes se preparan mientras escuchas.

¿Solo tienes el libro de papel? **Escuchar foto** lee la página que acabas de fotografiar. Para continuar con el resto necesitas otra foto o tu propia copia digital.

## Qué más puedes hacer

- **Catalogar una repisa entera.** Fotografía hasta ocho filas de libros, ajusta los separadores y revisa los títulos que reconoce la app. Ordena por autor, saga o género y registra dónde guardaste cada libro o a quién se lo prestaste.
- **Reconstruir tu estantería.** Gira los ejemplares, añade fotos de sus seis caras y alterna entre portadas, lomos y contraportadas. Prueba luces, plantas y acabados. Si la foto salió oscura, compara la mejora local con el original o busca otra portada por ISBN.
- **Encontrar una frase sin recordarla de memoria.** Busca palabras o describe una idea. Lector Libre muestra pasajes del libro para que puedas comprobar la coincidencia. En PDF de imágenes, elige **Buscar en páginas escaneadas**.
- **Leer a tu manera.** Ajusta la tipografía y el color del papel, subraya, toma notas o convierte una cita en una imagen para compartir. Puedes leer por páginas o con desplazamiento continuo.

**Formatos**　EPUB, PDF, TXT, FB2, DOCX, ODT, HTML, Markdown y CBZ sin DRM. Interfaz en español, inglés y portugués.

## Antes de instalar

Estas compilaciones son de prueba. Android usa una firma de desarrollo, Windows se distribuye sin firma comercial y los DMG de Mac tienen firma local sin notarización de Apple. Consulta las [instrucciones de Mac](docs/MACOS.md) y las sumas SHA-256 de [Android y Windows](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12/SHA256.txt) y [las demás descargas](https://github.com/darckartss19/lector-libre/releases/tag/v0.12.6-scan.12-multiplataforma).

**Voz y reconocimiento.** La narración usa voces instaladas en Windows y Android. Mac y Linux todavía no tienen voz nativa. El reconocimiento de texto está preparado para español y puede equivocarse con poca luz o varias columnas. En Android, mantén abierta la app mientras reconoce las páginas. Bloquear la pantalla puede interrumpir esa preparación.

**Privacidad.** Tus libros, el progreso y las notas se guardan en el dispositivo. El reconocimiento de fotos funciona sin conexión. Consultar portadas en Open Library y comprobar actualizaciones en GitHub requieren red. La sincronización con Google Drive está desactivada. [Qué se guarda y qué se envía](PRIVACIDAD.md)

## Para desarrollar

La interfaz usa JavaScript y Vite. Tauri 2 conecta el lector con Rust y el código nativo de cada plataforma. Puedes seguir el recorrido de una página por estos módulos.

| Si te interesa… | Empieza por aquí |
| --- | --- |
| Detectar lomos y mejorar portadas | [Escáner](src/core/shelf-scan.mjs) · [Procesamiento de imagen](src/core/cover-care.mjs) · [Modelo local](src/core/cover-weights.mjs) |
| Buscar un párrafo en una foto o PDF | [Reconocimiento de páginas](src/pdf-scan.mjs) · [Coincidencias](src/core/page-match.mjs) · [Búsqueda por idea](src/core/phrase-search.mjs) |
| Pasar del texto a la voz | [Preparación progresiva](src/pdf-speech.mjs) · [Cola de lectura](src/core/speech.mjs) · [Servicio de Android](native/mobile/android/src/main/java/ReaderSpeechService.kt) |

Para compilar, instala Node.js 24, pnpm 11.25.0, Rust y los requisitos de Tauri de tu sistema. Desde la raíz del repositorio ejecuta lo siguiente.

```sh
pnpm install --frozen-lockfile
pnpm dev
# En otra terminal, desde la raíz del proyecto
pnpm tauri dev
```

Para comprobar los cambios, ejecuta `pnpm test` y `pnpm build`. La validación completa con `pnpm verify` incluye Rust y pruebas de navegador con Edge. El reconocimiento viene en [public/scan](public/scan/NOTICE.txt). Ollama con `qwen3:4b` es opcional para ampliar las palabras de búsqueda.

[Android](ANDROID.md) · [macOS](docs/MACOS.md) · [Linux](docs/LINUX.md) · [iOS](docs/IOS.md) · [Cómo contribuir](CONTRIBUTING.md) · [Historial](CHANGELOG.md)

## Cuéntanos cómo te fue

[Dejar una reseña](https://github.com/darckartss19/lector-libre/issues/new?template=opinion.yml) · [Reportar un error](https://github.com/darckartss19/lector-libre/issues/new?template=error.yml) · [Proponer una mejora](https://github.com/darckartss19/lector-libre/issues/new?template=idea.yml)

Indica tu dispositivo, el formato del libro y el paso que estabas intentando. Los reportes son públicos. Evita adjuntar libros completos o datos personales.

Código propio bajo [licencia MIT](LICENSE). Las portadas ilustran el uso de la aplicación y pertenecen a sus respectivos titulares. [Avisos de terceros](THIRD_PARTY_NOTICES.txt)
