# Lector Libre

[Leer en español](README.md) · **[Download](#downloads)** · [Contribute](#contribute)

Read offline, organize your print and digital books, and use a photo to resume listening where you left off.

[![Version 0.12.6](https://img.shields.io/badge/stable-0.12.6-31654d)](https://github.com/darckartss19/lector-libre/releases/latest) [![MIT](https://img.shields.io/badge/license-MIT-31556c)](LICENSE) [![Android, Windows, macOS, Linux](https://img.shields.io/badge/Android_%C2%B7_Windows_%C2%B7_macOS_%C2%B7_Linux-544336)](#downloads) [![CI](https://github.com/darckartss19/lector-libre/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/darckartss19/lector-libre/actions/workflows/ci.yml)

**[Free and open source · No account required · No usage telemetry](PRIVACIDAD.md)**

<p align="center">
  <img src="docs/imagenes/estante.png" width="27%" alt="Sherlock Holmes covers on a decorated bookshelf">
  <img src="docs/imagenes/voz.png" width="27%" alt="Scanned PDF with highlighted text and audio controls">
  <img src="docs/imagenes/cita.png" width="27%" alt="Quote editor with a northern lights background">
</p>

## Downloads

**[Stable release 0.12.6](https://github.com/darckartss19/lector-libre/releases/latest)** · [Checksums](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/SHA256SUMS.txt) · [Changelog](CHANGELOG.md)

| Platform | Status | Download | Offline voice | Signing or notice |
| --- | --- | --- | --- | --- |
| Android ARM64 | Stable | **[APK](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-Android-arm64.apk)** | Yes | Development signature · Android 7+ |
| Windows x64 | Stable | **[ZIP](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-Windows-x64.zip)** | Yes | Unsigned portable app |
| Mac M1+ | Stable | **[DMG](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-macOS-Apple-Silicon.dmg)** | No | Not notarized · macOS 12+ |
| Mac Intel | Stable | **[DMG](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-macOS-Intel.dmg)** | No | Not notarized · macOS 12+ |
| MEmu x86/x64 | Stable | **[APK](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-MEmu.apk)** | Yes | Development signature |
| Linux x64 | Stable | **[DEB](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/lector-libre_0.12.6_amd64.deb)** | No | Unsigned · [requirements](docs/LINUX.md) |
| iPhone / iPad | Via Xcode | **[Source](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/Lector-Libre-0.12.6-iOS-Xcode.zip)** | No | [Sign on a Mac](docs/IOS.md) |

**New in 0.12.6.** Photograph a page and find the matching paragraph in your digital copy. On Android and Windows, you can start listening from that paragraph. If you only have the printed book, you can listen to the photographed page.

## Quick start

1. **Download** the file for your device. On Windows, unzip it and open `lector-libre.exe`. On Android, look for **Lector Libre Escáner** after installing the APK.
2. **Add books** by selecting a file or folder. To catalog printed books, open the physical library and scan a shelf.
3. **Choose an installed offline voice** or back up your digital library as a ZIP. Export the physical shelf separately to keep its photos.

## What to expect

- Read DRM-free EPUB, PDF, TXT, FB2, DOCX, ODT, HTML, Markdown and CBZ files. The interface supports English, Spanish and Portuguese.
- Organize by author, series or genre. Add notes, highlight passages and turn quotes into images.
- Recognize text in photos and scanned PDFs on your device. OCR is optimized for Spanish. Check the match before continuing.
- Progress stays on your device. Google Drive sync is disabled. Open Library cover searches, voice downloads and GitHub update checks need a connection. You can disable startup checks.

## FAQ

**Why does my computer show a warning?** The Windows app is unsigned. Mac builds are signed locally and have not been notarized by Apple. Verify the checksum before opening.<br>
**Will an update erase my books?** Back up both libraries first. The Android scanner edition has separate storage. Keep your old installation until you verify the restore.<br>
**Can I read offline?** Yes, including OCR and playback with installed offline voices.<br>
**How do I transfer books to my phone?** Export the ZIP, copy it to the phone and restore it in the reader. Transfer your physical shelf separately.<br>
**Do I need to reinstall `scan.12`?** You already have the same files as the stable version.

## Verify your download

Save [SHA256SUMS.txt](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6/SHA256SUMS.txt) alongside the download. Compare the matching entry with the output of `Get-FileHash -Algorithm SHA256 <file>` in PowerShell, `sha256sum <file>` on Linux or `shasum -a 256 <file>` on macOS. Stop if the digest differs.

## Contribute

[First issues](https://github.com/darckartss19/lector-libre/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) · [Discussions](https://github.com/darckartss19/lector-libre/discussions) · [Report a bug](https://github.com/darckartss19/lector-libre/issues/new?template=error.yml) · [Suggest a feature](https://github.com/darckartss19/lector-libre/issues/new?template=idea.yml) · [Share feedback](https://github.com/darckartss19/lector-libre/issues/new?template=opinion.yml)

Use Node.js 24 and pnpm 11.25.0. Run `pnpm install --frozen-lockfile`, then `pnpm dev`. For the desktop app, install Rust and the Tauri prerequisites, then run `pnpm tauri dev` in a second terminal. Run `pnpm test` for JavaScript tests. Full verification with `pnpm verify` also needs Rust and Microsoft Edge.

**Roadmap.** Local reading, shelf scanning and Windows and Android narration are available. Current work focuses on stability and automated checks. Native voices on Mac and Linux, simpler iOS distribution and optional Drive sync are longer-term goals.

### Documentation in Spanish

- [Architecture](docs/ARQUITECTURA.md) · [Contributing](CONTRIBUTING.md) · [Validation](VALIDACION.md) · [Changelog](CHANGELOG.md) · [Roadmap](docs/ROADMAP.md)
- [Android](ANDROID.md) · [macOS](docs/MACOS.md) · [Linux](docs/LINUX.md) · [iOS](docs/IOS.md) · [Shelf and audio guide](docs/escaneo/Portadas-y-estantes.md)
- [Privacy](PRIVACIDAD.md) · [Report a vulnerability privately](SECURITY.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [MIT](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.txt)

Book covers are shown for illustration and belong to their respective owners.
