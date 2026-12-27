import assert from "node:assert/strict";
import test from "node:test";
import { arrange } from "../src/shelf-organize.mjs";

test("moves selected books only, retaining progress, photos and unsupplied location fields", () => {
  const a = {
    id: "a",
    title: "Marea",
    page: 9,
    photos: { spine: "data" },
    meta: { room: "Sala", shelf: "4" },
  };
  const b = { id: "b", title: "Otra" };
  const c = { id: "c", title: "Arena" };
  const books = [a, b, c];
  const result = arrange(
    books,
    new Set(["a", "c"]),
    { caseName: "Roble" },
    "title",
  );
  assert.deepEqual(
    result.map((b) => b.id),
    ["c", "b", "a"],
  );
  assert.equal(result[1], b);
  assert.deepEqual(result[2], { ...a, meta: { ...a.meta, caseName: "Roble" } });
  assert.deepEqual(result[0].meta, { caseName: "Roble" });
  assert.equal(a.meta.caseName, undefined);
  assert.deepEqual(books, [a, b, c]);
});

test("sorts numerically within an author, preserving untouched slots", () => {
  const books = ["Tomo 10", "Tomo 4", "Tomo 2", "Tomo 8"].map((title, i) => ({
    title,
    id: String(i),
    author: i === 3 ? "Ana" : "Bruno",
  }));
  const selected = new Set(["0", "2", "3"]);
  assert.deepEqual(
    arrange(books, selected, {}, "author").map((b) => b.id),
    ["3", "1", "2", "0"],
  );
  assert.deepEqual(arrange(books, selected, {}, ""), books);
});
