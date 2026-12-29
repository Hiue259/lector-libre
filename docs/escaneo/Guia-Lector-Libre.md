# Lector Libre · Biblioteca física
[Descargar Lector Libre 0.12.6 para Windows x64](../../README.md#descargas)

## Primer uso

1. Extrae el ZIP completo en una carpeta nueva. Abre lector-libre.exe. Esta versión portátil no tiene firma de distribución y requiere WebView2.
2. Abre Libros físicos y pulsa Escanear repisa. En pantallas pequeñas abre primero el menú.
3. Selecciona Elegir foto y abre la [imagen de ejemplo](../../tests/fixtures/estante-prueba.png). Elige 2 en Filas en la foto. Revisa cada fila con Ajustar fila. Las líneas separan los tres libros de cada una.
4. Pulsa Leer lomos (6). Debes obtener EL BOSQUE, LA LUNA, EL CAMINO, MAREA, LA NOCHE y EL FARO. Desmarca las fichas que no quieras y pulsa Guardar selección. Si solo quieres probar el reconocimiento, cierra sin guardar.
5. Para tu biblioteca, toma una foto frontal, con luz uniforme y lomos verticales. Ajusta los cuatro márgenes de cada fila. Arrastra las líneas, divide un espacio o quita separadores antes de leer. Se admiten entre una y ocho filas y hasta 100 libros por foto. En estantes grandes conviene hacer varias fotos para que se lea mejor el texto.

## Qué se guarda

El OCR usa un modelo de español local. El resultado es una sugerencia. Los textos girados, estampados, reflejos, letras pequeñas y autores en la misma línea pueden requerir correcciones. El escaneo guarda el recorte de cada lomo aceptado. Para completar las demás caras, abre el libro y utiliza la cámara o el selector de fotos.

En Ficha, ubicación y préstamos puedes escanear un ISBN, leer una portada, guardar citas de una página, registrar préstamos y marcar deseos. El ISBN se valida y compara con las fichas de este perfil. No se consulta un catálogo en línea. Si ya importaste el archivo digital, puedes vincularlo desde la aplicación completa.

Usa Decorar para cambiar el material, la luz, el ambiente, las fotos de fondo o los objetos. Las habitaciones funcionan como filtros. Guarda la decoración. En Lectura, perfiles y copias puedes guardar una imagen, consultar estadísticas y generar un resumen anual. Las estadísticas físicas dependen de las sesiones que registres. No se reconstruye el historial anterior.

## Privacidad y traslado

El estante general está a la vista. Para empezar una colección privada, crea un perfil antes de escanear. Elige una contraseña larga y única, de ocho caracteres como mínimo. Conserva el nombre exacto del perfil y la clave. Usa Bloquear al terminar. No hay recuperación de clave ni bloqueo biométrico del dispositivo.

Los datos se guardan en el perfil de Windows. La demostración HTML guarda sus propios datos en el navegador. Exporta antes de cambiar de versión, mover la demostración, borrar sus datos o cambiar de equipo. El ZIP digital no contiene el estante físico.

Para mover libros físicos usa Exportar estante o Copia cifrada. La copia normal contiene datos legibles. La cifrada admite hasta 70 MB. Para restaurar, pulsa Importar estante y elige el JSON. Las coincidencias por ID permiten conservar las fichas locales o usar las recibidas. La transferencia local es manual, con dos códigos de conexión y confirmación. Envía el estante físico entero. Usa solo equipos de confianza.

## IA opcional

El escaneo funciona sin Ollama. Para la ayuda de lectura se necesita Ollama en este equipo, en 127.0.0.1:11434, con qwen3:4b. Elige IA local desde el lector o Consultar con IA local desde una ficha. Limita el texto a lo que ya leíste antes de preguntar. El modelo puede equivocarse o anticipar contenido. El acceso de la demostración HTML puede estar limitado por el navegador.

## Versión y verificación

Consulta las [comprobaciones de la versión estable](../../VALIDACION.md) y la [guía de estanterías y audio](Portadas-y-estantes.md).
