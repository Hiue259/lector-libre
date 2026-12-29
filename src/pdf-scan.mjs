import { cleanPageSpeech } from "./core/page-speech.mjs";
import { pdfPageText, pdfTextHtml } from "./core/pdf-text.mjs";
import { recognition } from "./shelf-scan.mjs";
import { pageMatches } from "./core/page-match.mjs";

const sessions = new WeakMap();

// The OCR engine reports pixel coordinates. PDF points survive zoom and rotation.
export function indexedWords(tsv, viewport) {
  const words = [];
  let text = "";
  for (const row of tsv.split("\n")) {
    const fields = row.split("\t");
    const value = fields[11]?.trim();
    if (fields[0] !== "5" || !value) continue;
    const [x, y, w, h] = fields.slice(6, 10).map(Number);
    if (![x, y, w, h].every(Number.isFinite) || w <= 0 || h <= 0) continue;
    if (text.endsWith("-")) text = text.slice(0, -1);
    else if (text) text += " ";
    const start = text.length;
    text += value;
    words.push({
      start,
      end: text.length,
      box: [
        ...viewport.convertToPdfPoint(x, y),
        ...viewport.convertToPdfPoint(x + w, y + h),
      ],
    });
  }
  return { text, words };
}

export async function scanPdf(
  book,
  query,
  { signal, update, start = 0, onPage },
) {
  const pdf = book.pdfDocument;
  const cache = sessions.get(pdf) ?? new Map();
  sessions.set(pdf, cache);
  let engine,
    task,
    failed = 0;
  const results = [];
  const stop = () => {
    task?.cancel();
    engine?.close();
  };
  signal.addEventListener("abort", stop, { once: true });
  async function read(page) {
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({
      scale: 2000 / Math.max(base.width, base.height),
    });
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    try {
      task = page.render({
        canvas,
        canvasContext: canvas.getContext("2d"),
        viewport,
        background: "white",
      });
      await task.promise;
      task = null;
      signal.throwIfAborted();
      engine ??= recognition();
      const { tsv } = await engine.read(canvas, 3, true);
      return indexedWords(tsv, viewport);
    } finally {
      task = null;
      canvas.width = canvas.height = 0;
    }
  }
  try {
    for (
      let i = 0;
      i < pdf.numPages - (onPage ? start : 0) && !signal.aborted;
      i++
    ) {
      const index = (start + i) % pdf.numPages;
      const chapter = book.chapters[index];
      update({
        results,
        failed,
        number: index + 1,
        done: i,
        total: pdf.numPages,
      });
      if (signal.aborted) return;
      let page;
      try {
        let data = cache.get(index);
        if (!data) {
          page = await pdf.getPage(index + 1);
          signal.throwIfAborted();
          const content = await page.getTextContent();
          signal.throwIfAborted();
          const text = pdfPageText(content);
          data = { text, html: pdfTextHtml(text), words: null };
          if (
            (text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0) < 20 &&
            (onPage
              ? !/\p{L}/u.test(text)
              : !pageMatches(
                  { id: chapter.id, html: data.html },
                  index,
                  query,
                ).some((hit) => hit.exact))
          ) {
            const image = await read(page);
            if (image.words.length || !text.trim()) data = image;
          }
          signal.throwIfAborted();
          if (data.words) {
            if (cache.size >= 60) cache.delete(cache.keys().next().value);
            cache.set(index, data);
          }
        }
        if (onPage) {
          await onPage(data, index);
          if (i % 8 === 0)
            await new Promise((resolve) => setTimeout(resolve, 0));
          continue;
        }
        const hits = pageMatches(
          { id: chapter.id, text: data.text, html: data.html },
          index,
          query,
        );
        for (const hit of hits) {
          if (data.words) {
            const before = cleanPageSpeech(data.text.slice(0, hit.start));
            hit.speechOffset =
              before.length +
              (before && /\s/u.test(data.text[hit.start - 1]) ? 1 : 0);
            hit.boxes = data.words
              .filter((w) => w.end > hit.start && w.start < hit.end)
              .map((w) => w.box);
          }
          results.push(hit);
        }
        results.sort((a, b) => b.score - a.score);
        if (results.length > 50) results.length = 50;
      } catch {
        if (signal.aborted) return;
        failed++;
        engine?.close();
        engine = null;
        if (failed >= 3 && failed === i + 1) break;
      } finally {
        page?.cleanup();
      }
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    if (!signal.aborted)
      update({ results, failed, finished: true, total: pdf.numPages });
  } finally {
    signal.removeEventListener("abort", stop);
    stop();
  }
}
