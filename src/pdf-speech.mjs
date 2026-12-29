import { scanPdf } from "./pdf-scan.mjs";
import { cleanPageSpeech } from "./core/page-speech.mjs";

export async function preparePdfSpeech(book, position, t) {
  const first = Math.max(
    0,
    book.chapters.findIndex((ch) => ch.id === position?.chapter),
  );
  const chapters = [];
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
  const cancel = document.createElement("button"),
    play = document.createElement("button");
  cancel.textContent = t("Cancelar");
  play.textContent = t("Escuchar solo las páginas preparadas");
  play.disabled = true;
  play.className = "primary";
  controls.append(cancel, play);
  dialog.append(title, status, meter, controls);
  document.body.append(dialog);
  let partial = false,
    unread = 0;
  cancel.onclick = () => controller.abort();
  dialog.oncancel = () => controller.abort();
  play.onclick = () => {
    partial = true;
    controller.abort();
  };
  dialog.showModal();
  try {
    await scanPdf(book, "", {
      signal: controller.signal,
      start: first,
      update: ({ number, total, finished, failed }) => {
        if (!finished)
          status.textContent = t("Página") + " " + number + " / " + total;
        else unread += failed;
      },
      onPage: (data, index) => {
        const text = data.words ? cleanPageSpeech(data.text) : data.text;
        if (!text.trim()) unread++;
        chapters.push({ id: book.chapters[index].id, text, index });
        meter.value = index - first + 1;
        if (text.trim()) play.disabled = false;
      },
    });
  } finally {
    dialog.close();
    dialog.remove();
  }
  if (controller.signal.aborted && !partial) return null;
  return { chapters, unread };
}
