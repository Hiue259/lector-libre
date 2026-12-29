import test from "node:test";
import assert from "node:assert/strict";
import {
  cleanPageSpeech,
  audioProgress,
  paperAudioPage,
} from "../src/core/page-speech.mjs";
import { SpeechQueue } from "../src/core/speech.mjs";
import {
  createLibrary,
  addBook,
  setAudioPosition,
} from "../src/core/library.mjs";

test("narración de una foto limpia cortes de línea y errores sin cambiar cifras", () => {
  assert.equal(
    cleanPageSpeech("El jar-\ndín del c0lor , en 2026.\nLa ﬂor"),
    "El jardín del color, en 2026. La flor",
  );
  assert.equal(
    cleanPageSpeech("El ciel0 azul y el c0lor claro."),
    "El ciel0 azul y el color claro.",
  );
  assert.equal(cleanPageSpeech("1890   A0B10  2020"), "1890 A0B10 2020");
});
test("el avance del audio conserva el número de página original tras saltar páginas", () => {
  const progress = audioProgress(
    [
      { id: "pdf-page-3", text: "abcd", index: 2 },
      { id: "pdf-page-5", text: "abc", index: 4 },
    ],
    5,
  );
  assert.equal(progress({ chapter: "pdf-page-3", offset: 2 }), 0.5);
  assert.equal(progress({ chapter: "pdf-page-5", offset: 3 }), 1);
  assert.equal(progress({ chapter: "missing", offset: 0 }), undefined);
  assert.equal(paperAudioPage(0.5, 400), 200);
  assert.equal(paperAudioPage(0, 400), 1);
  assert.equal(paperAudioPage(1, 400), 400);
  assert.equal(paperAudioPage(0.2, 0), null);
});
test("la lectura desde un párrafo continúa por la página siguiente y conserva el avance en papel", () => {
  const id = "b".repeat(64);
  const chapters = [
    { id: "a", text: "Inicio. Aquí comienza el párrafo." },
    { id: "b", text: "Otra página." },
  ];
  const q = new SpeechQueue({
    bookId: id,
    voice: "es",
    chapters,
    position: { chapter: "a", offset: 8 },
  });
  const first = q.next();
  assert.equal(first.text, "Aquí comienza el párrafo.");
  q.complete(first.id);
  assert.equal(q.next().text, "Otra página.");
  const position = q.checkpoint();
  const book = addBook(
    createLibrary(),
    { id, title: "Libro", author: "Prueba", format: "pdf", genres: [] },
    1,
  );
  const result = setAudioPosition(book, id, {
    ...position,
    progress: audioProgress(chapters, 2)(position),
  });
  assert.equal(result.books[0].audioPosition.progress, 0.5);
  assert.equal(result.books[0].progress, 0);
});
