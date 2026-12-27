# Portadas y estanterías · Prueba 6

## Actualizar en Android

1. En la prueba anterior, usa **Exportar estante** o **Copia cifrada** y guarda el archivo fuera de la aplicación. El ZIP de la biblioteca digital no incluye las fotos de los libros físicos.
2. Abre la APK ARM64 en el teléfono y elige **Actualizar**. Conserva la instalación anterior. Si Android rechaza la actualización, no desinstales ni borres datos.
3. Abre **Lector Libre Escáner → Libros físicos**. Elige un libro. Con **Ampliar** puedes girarlo y revisar los detalles de cada cara.

## Organizar libros desde el teléfono

1. En **Libros físicos**, filtra por **Habitación**, **Mueble** o **Repisa**. Los filtros muestran las ubicaciones registradas. Si acabas de escanear una estantería, prueba a elegir el número de la fila en **Repisa**.
2. Pulsa **Organizar libros**. Solo aparecen los libros visibles con los filtros actuales. Toca las filas que quieras cambiar o pulsa **Seleccionar todos**.
3. Escribe la ubicación de destino. Por ejemplo, escribe *Sala* y *Roble* y deja **Repisa** vacía para conservar la fila de cada libro. Esta acción actualiza la ubicación en las fichas.
4. Si quieres cambiar también el orden de los libros en pantalla, elige **Título** o **Autor**. Solo se reordenan las posiciones de los libros marcados. **Orden actual** conserva las posiciones.
5. Pulsa **Aplicar cambios** para guardar o **Cancelar** para salir sin cambiar nada. Si un libro deja de coincidir con un filtro de ubicación, cambia el filtro para verlo.

Los libros añadidos a mano heredan la ubicación filtrada. Antes de reorganizar toda la colección, usa **Exportar estante** para conservar una copia del orden anterior.

## Mejorar las seis caras del libro

Elige **Portada**, **Lomo**, **Canto**, **Contraportada**, **Superior** o **Inferior**. Si falta la foto, usa **Cámara** o **Elegir foto**. Ajusta las esquinas y pulsa **Usar foto**. La vista de lomos también admite los recortes del escaneo de una repisa.

Pulsa el botón de mejora de esa cara. Desliza **Intensidad** entre 5 % y 100 % para comparar el resultado con el original. Las fotos oscuras empiezan en 50 % para conservar los fondos oscuros. Las demás empiezan en 85 %. Comprueba la letra pequeña, los colores y los códigos de barras. Usa **Usar mejora** para aplicar la vista previa.

Cada cara tiene su propio **Deshacer cambio** mientras editas. Para conservar todas las correcciones, pulsa **Guardar libro**. Si quieres conservar también los originales, exporta el estante antes de editar. El procesamiento de las seis fotos funciona sin conexión.

## Buscar una portada en internet

Elige **Portada → Mejorar portada**. Si la foto está oscura o tiene poco detalle, aparece un aviso. Compara las dos imágenes. **Usar mejora** corrige la exposición y realza los bordes. Una foto muy movida o sin información puede requerir otra toma.

**Leer texto de la foto** usa el reconocimiento de texto local sobre la imagen corregida. Solo completa los campos vacíos. Si la portada dice «Stephen King» antes de «Carrie», deja escrito el autor y borra el título en el panel para que lo vuelva a leer. Si ambos están vacíos, revisa el orden sugerido. Estos campos sirven para buscar y no cambian los datos de la ficha.

Usa **Buscar en internet** para consultar [Open Library](https://openlibrary.org/dev/docs/api/covers). Si hay un ISBN válido, la consulta utiliza solo ese dato. Bórralo en este panel para buscar por título y autor. Al buscar por texto, se priorizan las coincidencias de título y autor. Entre dos resultados equivalentes se muestra primero el que conserva más píxeles. El resultado puede corresponder a otra edición, idioma o editorial. Compara la imagen y el tamaño en píxeles antes de pulsar **Usar portada**. La disponibilidad y la resolución dependen del catálogo.

La búsqueda en internet solo está disponible para la portada. Elegir una edición del catálogo conserva las otras cinco caras y el avance de lectura.

## Personalizar la estantería

- **Mixta** respeta la posición guardada para cada libro. **Portadas**, **Lomos** y **Contraportadas** cambian cómo se ve la colección sin modificar las fichas. Toca el lomo o la contraportada en la estantería para abrir esa cara en el editor. Si falta la foto, aparece el título.
- **Compacto**, **Normal** y **Grande** cambian el tamaño. La aplicación recuerda el tamaño, la vista y si ocultaste los adornos en este dispositivo.
- **Solo estante** oculta los controles principales. **Ver controles** los recupera. **Ocultar adornos** despeja los libros sin borrar la decoración.
- En el contador, el primer número corresponde a los libros que cumplen los filtros y el segundo al total del perfil.

## Límites de la prueba

La foto se procesa localmente. Solo se consulta el catálogo al pulsar el botón de búsqueda. El reconocimiento de letras usa el modelo de Tesseract. En **Luz y nitidez con IA**, una red neuronal local estima cuánto ajustar el brillo de cada píxel a partir de sus ocho vecinos. El ajuste tiene un límite de 32 niveles antes de corregir la exposición. Funciona sin conexión y sin Ollama. Compara las letras pequeñas antes de guardar. Puede suavizar detalles o acentuar bordes y no recupera información perdida por completo. Las portadas se guardan como JPEG de hasta 1000 × 1500 píxeles, sin ampliar un archivo de menor resolución.

La demostración HTML y las aplicaciones nativas guardan sus colecciones por separado. La compilación para Windows es portátil y sin firma de distribución. La APK usa firma de desarrollo.


## Comprobación del modelo

El archivo scripts/train-cover.py reproduce el entrenamiento con NumPy y Pillow. Se usaron 240 imágenes sintéticas con trazos, figuras y texto, más 45 distintas para la evaluación. En estas últimas, el error cuadrático medio de luminancia bajó de 247,53 a 185,43 antes de corregir la exposición. Esta cifra mide el filtro en datos sintéticos y no predice el resultado en una foto concreta. Falta probarlo en un teléfono real.
