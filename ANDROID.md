# Lector Libre para Android · Prueba 12

[Descargar APK para teléfonos ARM64](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12/Lector-Libre-0.12.6-scan.12-arm64.apk) · [Emulador MEmu y otras plataformas](README.md#descargas) · [Guía de escaneo y audio](docs/escaneo/Portadas-y-estantes.md)

**Lector Libre Escáner** guarda sus propios datos y puede convivir con la edición original. Si actualizas una prueba del escáner, guarda primero el ZIP de la biblioteca digital y una copia del estante físico. Mantén instalada la versión anterior si Android rechaza la actualización. La sincronización con Google Drive está desactivada.

## Instalar y probar

Necesitas Android 7 o posterior y Android System WebView actualizado. En teléfonos ARM64, abre la APK descargada. En MEmu, instala la APK para x86 o x86_64 dentro del emulador.

En **Libros físicos**, pulsa **Escanear repisa** para catalogar los lomos. Para seguir una lectura desde una foto, abre la ficha, vincula tu copia digital y elige **Encontrar párrafo por foto**. Comprueba el fragmento y pulsa **Escuchar desde este párrafo**. Mantén abierta la aplicación mientras reconoce el texto de un PDF escaneado.

En Añadir libros puedes elegir archivos o Buscar documentos. Si falta acceso en Android reciente, Buscar documentos abre el selector del sistema: elige una carpeta y confirma Usar esta carpeta. La búsqueda empieza automáticamente e incluye subcarpetas. Añadir carpeta también inicia la búsqueda al autorizarla. Las carpetas permitidas se recuerdan; si un permiso se retira, se solicita de nuevo. En Android 9 o anterior, el permiso antiguo de almacenamiento se solicita cuando sea necesario. Android moderno puede limitar algunas raíces o archivos de otras apps; autoriza una subcarpeta o usa Elegir archivos. El buscador encuentra archivos, no usa la cámara ni OCR. Las importaciones conservan los originales y reconocen los repetidos por SHA-256.

En Personalizar y sincronizar elige idioma, voz y velocidad. Si falta una voz offline, abre Descargar voces en Android, instala sus datos y pulsa Actualizar voces. Escucha un libro y prueba otra aplicación, pantalla apagada, notificación, pausa, continuar, detener y temporizador. Quitar el lector de recientes detiene la voz. La posición al retomar depende de las marcas de palabra del motor; puede repetirse el inicio de un fragmento interrumpido.

Prueba EPUB, PDF y CBZ, lectura vertical, rotación, menú y botones inferiores. Para tarjetas de citas, selecciona texto o escribe una cita si la página es una imagen; guarda PNG o abre Compartir imagen. Pegar una imagen depende de la aplicación de destino.

## Compilar

Configura JAVA_HOME, ANDROID_HOME y NDK_HOME. Instala las dependencias frontend y los destinos Rust aarch64-linux-android, x86_64-linux-android e i686-linux-android. Usa scripts/build-android.ps1 desde PowerShell. El script empaqueta APK release y admite Windows sin enlaces simbólicos; no cambia permisos del sistema.

Los APK de esta vista previa están firmados con una identidad de desarrollo. Quien compile debe usar su propia clave; las claves de firma no se distribuyen en el repositorio.
