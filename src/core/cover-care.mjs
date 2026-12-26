import { isbn13, matchKey } from "./shelf-scan.mjs";
const base = "https://covers.openlibrary.org/b/";
export function searchURL(code, title, author) {
  if (code.trim()) {
    const isbn = isbn13(code);
    if (!isbn) throw Error("ISBN");
    return base + "isbn/" + isbn + "-L.jpg?default=false";
  }
  if (!title.trim()) throw Error("title");
  const q = new URLSearchParams({ title: title.trim().slice(0, 150) });
  if (author.trim()) q.set("author", author.trim().slice(0, 120));
  q.set("fields", "title,author_name,cover_i");
  q.set("limit", "6");
  return "https://openlibrary.org/search.json?" + q;
}

export function candidates(docs, title) {
  const found = new Map();
  for (const item of docs.slice(0, 6)) {
    const id = item?.cover_i;
    if (
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      typeof item.title !== "string" ||
      found.has(id)
    )
      continue;
    found.set(id, {
      title: item.title.slice(0, 150),
      author:
        typeof item.author_name?.[0] === "string"
          ? item.author_name[0].slice(0, 120)
          : "",
      url: base + "id/" + id + "-L.jpg?default=false",
    });
  }
  const exact = (b) => Number(matchKey(b.title) === matchKey(title));
  return [...found.values()].sort((a, b) => exact(b) - exact(a));
}

export function enhance(data, w, h) {
  const pixels = new Uint8ClampedArray(data);
  const light = new Uint8Array(w * h),
    hist = new Uint32Array(256);
  for (let i = 0; i < light.length; i++) {
    const k = 4 * i;
    light[i] = (54 * data[k] + 183 * data[k + 1] + 19 * data[k + 2]) >> 8;
    hist[light[i]]++;
  }
  function percentile(f) {
    let n = light.length * f;
    for (let i = 0; i < 256; i++) if ((n -= hist[i]) <= 0) return i;
    return 255;
  }
  // Protect highlights and keep black lettering dark on underexposed paper.
  const mid = percentile(0.5),
    high = percentile(0.93),
    dark = mid < 84 && high < 210;
  const gamma = dark ? Math.max(0.52, (0.8 * mid) / 84) : 0.97;
  const lift = dark ? Math.min(1.35, 220 / high) : 1;
  let edges = 0;
  for (let i = 0; i < light.length; i++) {
    const y = light[i];
    const blur =
      ((i % w ? light[i - 1] : y) +
        (i % w === w - 1 ? y : light[i + 1]) +
        (light[i - w] ?? y) +
        (light[i + w] ?? y)) /
      4;
    const d = y - blur;
    if (Math.abs(d) > 8) edges++;
    const sharp = Math.abs(d) < 2 ? 0 : Math.max(-19, Math.min(19, d * 1.15));
    const gain = y
      ? Math.min(4, (255 * (y / 255) ** gamma * lift) / y, 255 / y)
      : 1;
    for (let k = i * 4; k < i * 4 + 3; k++) pixels[k] = data[k] * gain + sharp;
  }
  return { pixels, dark, soft: edges / light.length < 0.009 };
}
