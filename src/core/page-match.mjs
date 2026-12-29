import { chapterText } from "./reader-tools.mjs";

const words = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu;
const fold = (word) =>
  word.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function pageFragment(text) {
  const clean = text
    .replace(/(\p{L})[-\u00ad‐]\s*\r?\n\s*(?=\p{L})/gu, "$1")
    .replace(/\s+/g, " ")
    .trim();
  const tokens = Array.from(clean.matchAll(words));
  if (tokens.length < 5) return "";
  if (tokens.length <= 48) return clean;
  const first = Math.floor((tokens.length - 48) / 2);
  return clean.slice(tokens[first].index, tokens[first + 48].index).trim();
}

// Substring edit distance in words. Keep the original offsets for the reader.
export function pageMatches(chapter, chapterIndex, fragment) {
  const query = (pageFragment(fragment).match(words) ?? []).map(fold);
  const n = query.length;
  if (!n || new Set(query).size < 3) return [];
  const boundaries = new Set([0]);
  const text = chapterText(chapter, boundaries);
  const offsets = [...boundaries, text.length];
  const maxErrors = Math.floor(n / 5);
  const costs = Uint16Array.from({ length: n + 1 }, (_, i) => i);
  const starts = new Uint32Array(n + 1);
  const hits = [];
  let firstWord = true;
  for (let b = 0; b < offsets.length - 1; b++) {
    const block = text.slice(offsets[b], offsets[b + 1]);
    for (const token of block.matchAll(words)) {
      const start = offsets[b] + token.index,
        end = start + token[0].length;
      if (firstWord) {
        starts.fill(start);
        firstWord = false;
      }
      const word = fold(token[0]);
      let diagonal = 0,
        origin = start;
      for (let i = 1; i <= n; i++) {
        const old = costs[i],
          previous = starts[i];
        let best = diagonal + Number(word !== query[i - 1]),
          from = origin;
        if (old + 1 < best) {
          best = old + 1;
          from = previous;
        }
        if (costs[i - 1] + 1 < best) {
          best = costs[i - 1] + 1;
          from = starts[i - 1];
        }
        costs[i] = best;
        starts[i] = from;
        diagonal = old;
        origin = previous;
      }
      if (costs[n] > maxErrors) continue;
      const at = starts[n],
        score = n - costs[n];
      const last = hits.at(-1);
      if (last && last.end > at) {
        if (last.score >= score) continue;
        hits.pop();
      }
      hits.push({
        chapter: chapter.id,
        chapterIndex,
        start: at,
        end,
        score,
        exact: score === n,
        quote: text.slice(at, end),
        context: text.slice(
          Math.max(offsets[b] <= at ? offsets[b] : 0, at - 32),
          Math.min(end + 32, offsets[b + 1]),
        ),
      });
      if (hits.length > 50) {
        const min = Math.min(...hits.map((h) => h.score));
        hits.splice(
          hits.findLastIndex((h) => h.score === min),
          1,
        );
      }
    }
  }
  return hits;
}
