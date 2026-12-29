# Lector Libre para iPhone y iPad · Prueba 12

**Para instalar en tu iPhone o iPad necesitas un Mac, Xcode y tu propia firma.** No hay una APK ni una instalación directa desde Safari para iOS.

## Elige el archivo

- [Código para generar el proyecto de Xcode](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12-multiplataforma/Lector-libre-0.12.6-iOS-Xcode.zip). Descarga y extrae el ZIP en tu Mac. Incluye el lector, la estantería y los recursos para reconocer texto en español. Sigue los pasos de preparación de esta página.
- [Aplicación para el simulador de iOS en Mac con Apple Silicon](https://github.com/darckartss19/lector-libre/releases/download/v0.12.6-scan.12-multiplataforma/Lector-libre-0.12.6-iOS-Simulator.zip). Abre Simulator desde Xcode, inicia un dispositivo simulado y arrastra la aplicación descomprimida a la ventana del simulador. Este archivo solo sirve para el simulador.

GitHub verificó la [compilación para el simulador](https://github.com/darckartss19/lector-libre/actions/runs/52538918512). Queda pendiente probar la aplicación en un dispositivo físico. [Comprobar las sumas SHA-256](https://github.com/darckartss19/lector-libre/releases/tag/v0.12.6-scan.12-multiplataforma).

## Preparar en tu Mac

Necesitas Xcode completo, Node 24, pnpm 11.25.0, Rust, CocoaPods y XcodeGen. Si
Xcode pide aceptar su licencia o iniciar sesión, completa esos pasos tú desde
Xcode. Los scripts no aceptan acuerdos ni solicitan contraseñas.

Desde la carpeta del código:

```sh
bash scripts/prepare-ios.sh
```

El script genera `src-tauri/gen/apple` en tu Mac y abre el proyecto en Xcode. Se
regenera localmente para no conservar rutas de otro equipo ni identificadores
personales en el repositorio.

En Xcode, añade tu cuenta en Settings > Accounts. Selecciona el target de iOS y,
en Signing & Capabilities, activa la firma automática y elige tu Personal Team.
Conecta el iPhone o iPad, confirma la confianza y el modo de desarrollador si el
sistema lo solicita, selecciónalo como destino y pulsa Run. Estos pasos se hacen
en tu equipo; no envíes certificados, perfiles ni contraseñas al chat.

Apple limita la duración del aprovisionamiento gratuito; tendrás que renovar la
instalación desde Xcode cuando caduque. No requiere contratar un plan para esta
prueba personal. Consulta las [condiciones de prueba de Apple](https://developer.apple.com/help/account/basics/about-your-developer-account).

## Alcance de esta preparación

Se mantiene la interfaz móvil compartida y se prepara iOS 15 o posterior. La voz
nativa, la búsqueda de todo el almacenamiento y Drive no están disponibles en
iOS. La importación, el guardado de imágenes y copias, las áreas seguras y la
lectura con una biblioteca real deben probarse en el dispositivo antes de ofrecer
una versión de iOS al público. No se declara paridad con Windows o Android.

El workflow `iOS preparation` comprueba la generación del proyecto y compila para
el simulador Apple Silicon, sin certificados ni credenciales de Apple. Conserva
por separado el código para Xcode y el binario de simulador. El resultado de ese
workflow determina si la compilación queda comprobada; generar un proyecto por
sí solo no confirma que la app funcione en el teléfono.

Referencia técnica: [Tauri para iOS](https://v2.tauri.app/start/prerequisites/#ios).
