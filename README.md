# Lector Libre

[Read in English](README.en.md) · **[Descargar](#descargas)** · [Contribuir](#contribuir)

Lee sin conexión, organiza tus libros de papel y digitales y usa una foto para seguir escuchando donde te quedaste.

[![Version 0.12.6](https://img.shields.io/badge/estable-0.12.6-31654d)](https://github.com/darckartss19/lector-libre/releases/latest) [![MIT](https://img.shields.io/badge/license-MIT-31556c)](LICENSE) [![Android, Windows, macOS, Linux](https://img.shields.io/badge/Android_%C2%B7_Windows_%C2%B7_macOS_%C2%B7_Linux-544336)](#descargas) [![CI](https://github.com/darckartss19/lector-libre/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/darckartss19/lector-libre/actions/workflows/ci.yml)

**[Gratis y de código abierto · Sin cuenta · Sin telemetría de uso](PRIVACIDAD.md)**

<p align="center">
  <img src="docs/imagenes/estante.png" width="27%" alt="Estantería de Sherlock Holmes con portadas y luces">
  <img src="docs/imagenes/voz.png" width="27%" alt="PDF escaneado con el pasaje resaltado y controles de voz">
  <img src="docs/imagenes/cita.png" width="27%" alt="Creador de citas con un fondo de aurora">
</p>

## Descargas

**[Versión estable 0.12.6](https://github.com/darckartss19/lector-libre/releases/latest)** · [Verificar la descarga](https://github.com/darckartss19/lector-libre/releases/tag/v0.12.6) · [Historial](CHANGELOG.md)

| Plataforma | Estado | Descarga | Voz offline | Firma o aviso |
| --- | --- | --- | --- | --- |
| Android ARM64 | Estable | **[APK](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-Android-arm64.apk)** | Sí | Firma de desarrollo · Android 7+ |
| Windows x64 | Estable | **[ZIP](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-Windows-x64.zip)** | Sí | Portátil sin firma comercial |
| Mac M1+ | Estable | **[DMG](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-macOS-Apple-Silicon.dmg)** | No | Sin notarizar · macOS 12+ |
| Mac Intel | Estable | **[DMG](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-macOS-Intel.dmg)** | No | Sin notarizar · macOS 12+ |
| MEmu x86/x64 | Estable | **[APK](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-MEmu.apk)** | Sí | Firma de desarrollo |
| Linux x64 | Estable | **[DEB](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/lector-libre_0.12.6_amd64.deb)** | No | Sin firma · [requisitos](docs/LINUX.md) |
| iPhone / iPad | Desde Xcode | **[Código](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-iOS-Xcode.zip)** | No | [Firma propia en Mac](docs/IOS.md) |

**Novedad en 0.12.6.** Fotografía una página, encuentra el párrafo en tu copia digital y pulsa **Escuchar desde este párrafo** en Android o Windows. Si solo tienes el libro físico, **Escuchar foto** lee la página capturada. [Guía con los pasos](docs/escaneo/Portadas-y-estantes.md)

## Inicio rápido

1. **Descarga** el archivo de tu sistema. En Windows, extrae el ZIP y abre `lector-libre.exe`. En Android, busca **Lector Libre Escáner** después de instalar la APK.
2. **Añade libros.** Elige un archivo o una carpeta. Para catalogar libros de papel, abre **Libros físicos → Escanear repisa**.
3. **Activa la voz** con una voz sin conexión instalada o guarda una copia ZIP de tu biblioteca. Usa **Exportar estante** para las fotos de los libros físicos.

## Qué hace y qué necesitas

- Lee EPUB, PDF, TXT, FB2, DOCX, ODT, HTML, Markdown y CBZ sin DRM. La interfaz está en español, inglés y portugués.
- Organiza por autor, saga o género. Puedes guardar notas, subrayar y crear imágenes con citas.
- Reconoce texto de fotos y PDF escaneados en el dispositivo. El reconocimiento óptico (OCR) está preparado para español y puede equivocarse. Revisa siempre el pasaje.
- Guarda tu progreso localmente. Google Drive está desactivado. Consultar portadas en Open Library, descargar voces y buscar actualizaciones en GitHub requiere conexión. Puedes desactivar la comprobación al iniciar.

## Preguntas frecuentes

**¿Por qué aparece un aviso al instalar?** Windows carece de firma comercial y los DMG de Mac tienen firma local sin notarización. Comprueba el archivo antes de abrirlo.<br>
**¿Perderé mis libros al actualizar?** Guarda ambas copias antes de actualizar. En Android, la edición Escáner tiene su propia biblioteca. Conserva la anterior hasta comprobar la restauración.<br>
**¿Necesito internet para leer?** Puedes leer, reconocer texto y usar voces ya instaladas sin conexión.<br>
**¿Cómo paso mis libros del PC al teléfono?** Exporta el ZIP, cópialo al teléfono y restáuralo en el lector. El estante físico se traslada por separado.<br>
**¿Debo reinstalar si tengo `scan.12`?** Ya tienes los mismos archivos que la versión estable.

## Contribuir

[Primera tarea](https://github.com/darckartss19/lector-libre/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) · [Preguntas y conversaciones](https://github.com/darckartss19/lector-libre/discussions) · [Error](https://github.com/darckartss19/lector-libre/issues/new?template=error.yml) · [Mejora](https://github.com/darckartss19/lector-libre/issues/new?template=idea.yml) · [Reseña](https://github.com/darckartss19/lector-libre/issues/new?template=opinion.yml)

Empieza con [la arquitectura](docs/ARQUITECTURA.md) y elige [interfaz, escritorio, Android o pruebas](CONTRIBUTING.md#preparar-el-entorno). En los reportes públicos usa ejemplos inventados. [Comunica vulnerabilidades en privado](SECURITY.md).

**Plan de trabajo** · [Funciones disponibles, trabajo en curso y planes](docs/ROADMAP.md)

### Documentación

- **Instalación** · [Android](ANDROID.md) · [Mac](docs/MACOS.md) · [Linux](docs/LINUX.md) · [iPhone y iPad](docs/IOS.md)
- **Proyecto** · [Cómo contribuir](CONTRIBUTING.md) · [Validación](VALIDACION.md) · [Cambios](CHANGELOG.md) · [Código de conducta](CODE_OF_CONDUCT.md)
- **Confianza** · [Privacidad](PRIVACIDAD.md) · [Seguridad](SECURITY.md) · [MIT](LICENSE) · [Avisos de terceros](THIRD_PARTY_NOTICES.txt)

Las portadas ilustran el uso del lector y pertenecen a sus respectivos titulares.
