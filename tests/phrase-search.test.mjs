import test from "node:test";
import assert from "node:assert/strict";
import { phraseHints, findPassages } from "../src/core/phrase-search.mjs";
import { arrange } from "../src/shelf-organize.mjs";
import { details } from "../src/core/catalog.mjs";

test("the assistant contributes keywords only, never fabricated quotes", async () => {
  const text = "🌊 Al fin volvió a su hogar. Después descansó.";
  const terms = await phraseHints(
    "regreso a casa",
    async (command, { prompt }) => {
      assert.equal(command, "reading_assistant");
      assert.ok(!prompt.includes("descansó"));
      return '["volvió","hogar","inventada"]';
    },
  );
  const [hit] = findPassages({ id: "b", text }, 3, "regreso a casa", terms);
  assert.equal(hit.chapterIndex, 3);
  assert.equal(hit.quote, "volvió a su hogar");
  assert.equal(text.slice(hit.start, hit.end), hit.quote);
  assert.deepEqual(
    findPassages({ id: "b", text }, 3, "ausente", ["inventada"]),
    [],
  );
});
test("inexact recall locates nearby words regardless of order and accents", () => {
  const [hit] = findPassages(
    { id: "a", text: "La casa azul guarda un café." },
    0,
    "cafe casa",
    [],
  );
  assert.equal(hit.quote, "casa azul guarda un café");
  assert.ok(hit.score > 0);
});
test("series order handles decimal volumes and missing numbers", () => {
  const books = ["10", "", "2.5", "2"].map((n, i) => ({
    id: String(i),
    title: "T" + i,
    meta: details({ series: "Mar", seriesIndex: n }),
  }));
  assert.deepEqual(
    arrange(books, new Set(books.map((b) => b.id)), {}, "series").map(
      (b) => b.id,
    ),
    ["3", "2", "0", "1"],
  );
});
import { topicHints } from "../src/core/phrase-topics.mjs";
test("offline topic search expands a paraphrase and rejects unknown words", () => {
  const hints = topicHints("despedirse de alguien");
  assert.ok(hints.includes("adios"));
  assert.deepEqual(topicHints("zxkvxyz"), []);
  const [hit] = findPassages(
    { id: "c", text: "Le dijo adiós desde el tren." },
    0,
    "despedirse de alguien",
    hints,
  );
  assert.equal(hit.quote, "adiós");
});
