import test from "node:test";
import assert from "node:assert/strict";
import { pageFragment, pageMatches } from "../src/core/page-match.mjs";
const phrase = "El río guardaba secretos detrás de la montaña";
const find = (query, text = phrase) => pageMatches({ id: "a", text }, 2, query);
test("foto: respeta los índices originales y une palabras cortadas", () => {
  const text = "🌿 «" + phrase + "».";
  const [hit] = find("el rio GUARDABA secre-\ntos detrás de la montana", text);
  assert.equal(hit.exact, true);
  assert.equal(text.slice(hit.start, hit.end), phrase);
  assert.equal(hit.chapterIndex, 2);
});
test("foto: tolera una lectura errónea, ausente o añadida", () => {
  for (const replacement of ["guardava", "", "guardaba unos"]) {
    const [hit] = find(phrase.replace("guardaba", replacement));
    assert.equal(hit.exact, false);
    assert.equal(hit.quote, phrase);
  }
});
test("foto: conserva repeticiones y rechaza fragmentos sin evidencia", () => {
  assert.equal(find(phrase, phrase + ". " + phrase).length, 2);
  assert.deepEqual(find("el río"), []);
  assert.deepEqual(find("el jardín sonaba bajo la lluvia"), []);
  assert.deepEqual(find("de la de la de la", "de la de la de la"), []);
  assert.equal(pageFragment("uno dos tres ".repeat(100)).split(" ").length, 48);
});
