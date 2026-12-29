import { scanPdf } from "./pdf-scan.mjs";
import { cleanPageSpeech } from "./core/page-speech.mjs";

export async function preparePdfSpeech(
  book,
  position,
  t,
  begin,
  append,
  notify,
) {
  const first = Math.max(
    0,
    book.chapters.findIndex((ch) => ch.id === position?.chapter),
  );

  const controller = new AbortController();
  const dialog = document.createElement("dialog");
  dialog.className = "ph";
  const title = document.createElement("h3");
  title.textContent = t("Preparando lectura en voz alta");
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  const meter = document.createElement("progress");
  meter.max = book.chapters.length - first;
  meter.value = 0;
  const controls = document.createElement("div");
  controls.className = "ph-row";
  const cancel = document.createElement("button");
  cancel.textContent = t("Cancelar");
  controls.append(cancel);
  dialog.append(title, status, meter, controls);
  document.body.append(dialog);
  cancel.onclick = dialog.oncancel = () => controller.abort();
  dialog.showModal();
  const stream = {
    source: book,
    controller,
    id: crypto.randomUUID(),
    waiting: false,
  };
  let started = false,
    unread = 0;
  function close() {
    if (dialog.open) dialog.close();
    dialog.remove();
  }
  // Free the playback controls as soon as the first page has started.
  return new Promise((resolve, reject) => {
    async function prepare() {
      try {
        await scanPdf(book, "", {
          signal: controller.signal,
          start: first,
          update: ({ number, total, finished, failed }) => {
            if (finished) unread += failed;
            else if (!started)
              status.textContent = t("Página") + " " + number + " / " + total;
          },
          async onPage(data, index) {
            try {
              const text = data.words ? cleanPageSpeech(data.text) : data.text;
              meter.value = index - first + 1;
              if (!text.trim()) {
                unread++;
                return;
              }
              const page = { id: book.chapters[index].id, text, index };
              if (started) return await append(stream, page);
              close();
              started = await begin(stream, page);
              if (!started) controller.abort();
              resolve();
            } catch (error) {
              controller.abort();
              if (!started) reject(error);
              else
                notify(
                  "Se interrumpió la preparación de las páginas siguientes.",
                  true,
                );
            }
          },
        });
        if (!controller.signal.aborted) {
          if (!started)
            notify(
              "No se reconoció texto para escuchar en estas páginas.",
              true,
            );
          else if (unread) notify("Se omitieron páginas sin texto legible.");
        }
      } finally {
        close();
        if (started) await append(stream, null);
        if (stream.detached) await book.dispose?.();
      }
    }
    prepare().then(resolve, (error) => {
      if (started) notify(String(error), true);
      else reject(error);
    });
  });
}
