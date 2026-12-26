import test from "node:test";
import assert from "node:assert/strict";
import {
  enhance,
  restoreLight,
  searchURL,
  candidates,
  readFields,
  rankCovers,
} from "../src/core/cover-care.mjs";
test("low light improves without changing original data or alpha", () => {
  const a = new Uint8ClampedArray(16 * 16 * 4);
  for (let i = 0; i < a.length; i += 4) a.set([32, 32, 32, 255], i);
  const { pixels, dark, soft } = enhance(a, 16, 16);
  assert.ok(dark && soft);
  assert.ok(pixels[0] > 32);
  assert.equal(pixels[3], 255);
  assert.equal(a[0], 32);
});
test("a lit edge gains definition and highlights stay white", () => {
  const a = new Uint8ClampedArray(8 * 8 * 4).fill(255);
  for (let i = 0; i < 64; i++) {
    let v = [80, 80, 80, 110, 180, 210, 255, 255][i % 8];
    a.set([v, v, v, 255], 4 * i);
  }
  const { pixels, dark, soft } = enhance(a, 8, 8);
  assert.ok(!dark && !soft);
  assert.ok(pixels[4 * 20] - pixels[4 * 19] > 70);
  assert.equal(pixels[28], 255);
});
test("ISBN lookup discloses only a validated identifier", () => {
  assert.equal(
    searchURL("0-14-032872-6", "Private", "Hidden"),
    "https://covers.openlibrary.org/b/isbn/9780140328721-L.jpg?default=false",
  );
  assert.throws(() => searchURL("123", "Title", "Author"));
  assert.throws(() => searchURL("", "", ""));
  const u = new URL(searchURL("", "Café & mar", "Ana"));
  assert.equal(u.searchParams.get("title"), "Café & mar");
  assert.equal(u.searchParams.get("author"), "Ana");
});
test("prioritize matching titles and discard untrusted cover IDs", () => {
  let list = candidates(
    [
      { title: "Other", cover_i: 9 },
      { title: "Café", author_name: ["Ana"], cover_i: 7 },
      { title: "Café", cover_i: 7 },
      { title: "Test", cover_i: "../bad" },
    ],
    "cafe",
  );
  assert.equal(list.length, 2);
  assert.equal(list[0].title, "Café");
  assert.equal(list[0].author, "Ana");
  assert.equal(
    list[0].url,
    "https://covers.openlibrary.org/b/id/7-L.jpg?default=false",
  );
});
test("author-first covers respect existing fields and ignore repeated lines", () => {
  const photo = "STEPHEN KING\nCARRIE\nCARRIE";
  assert.deepEqual(readFields(photo, "", "Stephen King"), {
    title: "CARRIE",
    author: "Stephen King",
  });
  assert.deepEqual(readFields(photo, "Carrie", ""), {
    title: "Carrie",
    author: "STEPHEN KING",
  });
  assert.deepEqual(readFields("noise", "Carrie", "Stephen King"), {
    title: "Carrie",
    author: "Stephen King",
  });
  assert.throws(() => readFields("", "", ""));
});
test("prefer the right author, then the larger matching cover", () => {
  const items = ["Otros", "Ána", "Ana"].map((author, i) => ({
    title: "Mar",
    author,
    canvas: { width: [900, 200, 500][i], height: 800 },
  }));
  assert.deepEqual(
    rankCovers(items, "MAR", "Ana").map((i) => i.canvas.width),
    [500, 200, 900],
  );
});
test("local neural filter leaves uniform colors alone and reduces synthetic noise", () => {
  const light = new Uint8Array(64 * 64).fill(110);
  assert.ok(restoreLight(light, 64).every((v) => v === 0));
  let state = 19;
  for (let i = 0; i < light.length; i++) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    light[i] += (state % 29) - 14;
  }
  const delta = restoreLight(light, 64);
  let before = 0,
    after = 0;
  for (let i = 0; i < light.length; i++) {
    assert.ok(Math.abs(delta[i]) <= 32);
    before += (light[i] - 110) ** 2;
    after += (light[i] + delta[i] - 110) ** 2;
  }
  assert.ok(after < before);
});
