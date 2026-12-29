export function cleanPageSpeech(text) {
  return text
    .normalize("NFC")
    .replace(/(\p{L})[-‐\u00ad][ \t]*\r?\n\s*(?=\p{Ll})/gu, "$1")
    .replace(/[\u00ad\u200b]/g, "")
    .replace(/[\ufb00-\ufb04]/g, (letter) => letter.normalize("NFKC"))
    .replace(/\b[\p{L}0]{5,}\b/gu, (word) =>
      /^\p{Ll}+0\p{Ll}+$/u.test(word) ? word.replace("0", "o") : word,
    )
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function audioProgress(chapters, total, first = 0) {
  const layout = new Map(
    chapters.map(({ id, text, index: sourceIndex }, index) => [
      id,
      { index: sourceIndex ?? index + first, length: text.length },
    ]),
  );
  const progress = ({ chapter, offset }) => {
    const item = layout.get(chapter);
    if (!item || !total || !Number.isSafeInteger(offset) || offset < 0) return;
    return (
      (item.index + Math.min(1, offset / Math.max(1, item.length))) / total
    );
  };
  progress.add = ({ id, index, text }) =>
    layout.set(id, { index, length: text.length });
  return progress;
}

export function paperAudioPage(progress, total) {
  if (
    !Number.isFinite(progress) ||
    progress < 0 ||
    progress > 1 ||
    !Number.isSafeInteger(total) ||
    total < 1
  )
    return null;
  return Math.min(total, Math.max(1, Math.round(progress * total)));
}
