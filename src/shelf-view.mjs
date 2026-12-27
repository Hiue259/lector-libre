import { el } from "./shelf-elements.mjs";

export function shelfView(dlg, shelf, books, button, t, surface) {
  const tools = el("div", "ph-view");
  const modes = el("div", "ph-modes");
  const options = [
    ["mixed", "Mixta"],
    ["front", "Portadas"],
    ["spine", "Lomos"],
    ["back", "Contraportadas"],
  ];
  const sizes = [
    ["small", "Compacto"],
    ["normal", "Normal"],
    ["large", "Grande"],
  ];
  const key = "lector-libre.shelf-view.v1";
  let mode = "mixed",
    size = "normal",
    tidyMode = false;
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    tidyMode = stored?.tidy === true;
    if (options.some(([v]) => v === stored?.mode)) mode = stored.mode;
    if (sizes.some(([v]) => v === stored?.size)) size = stored.size;
  } catch {}
  const resize = el("select", "");
  resize.setAttribute("aria-label", t("Tamaño de libros"));
  sizes.forEach(([value, label]) => resize.add(new Option(t(label), value)));
  resize.value = size;
  function draw() {
    shelf.dataset.size = size;
    shelf.classList.toggle("ph-tidy", tidyMode);
    tidy.textContent = t(tidyMode ? "Ver adornos" : "Ocultar adornos");
    tidy.setAttribute("aria-pressed", String(tidyMode));
    for (const node of modes.children)
      node.setAttribute("aria-pressed", String(node.dataset.mode === mode));
    shelf.querySelectorAll(".ph-item").forEach((node, i) => {
      const b = books[i];
      const spine =
        mode === "spine" ||
        (mode === "mixed" && (b.spine || b.meta?.pose === "flat"));
      node.dataset.pose = mode === "mixed" ? (b.meta?.pose ?? "") : "";
      node.classList.toggle("narrow", spine);
      const face = node.querySelector(".ph-cover");
      const side = spine ? "spine" : mode === "back" ? "back" : "front";
      node.dataset.face = side;
      surface(face, b, side);
      if (side === "back" && !b.photos.back) face.textContent = b.title;
      face.classList.toggle("ph-cloth", !b.photos[side]);
    });
  }
  function save() {
    draw();
    try {
      localStorage.setItem(key, JSON.stringify({ mode, size, tidy: tidyMode }));
    } catch {}
  }
  resize.onchange = () => {
    size = resize.value;
    save();
  };
  for (const [value, label] of options) {
    const b = button(label, () => {
      mode = value;
      save();
    });
    b.dataset.mode = value;
    modes.append(b);
  }
  const focus = button("Solo estante", () => {
    const on = dlg.classList.toggle("ph-focus");
    focus.textContent = t(on ? "Ver controles" : "Solo estante");
    focus.setAttribute("aria-pressed", String(on));
    dlg.scrollTop = 0;
  });
  const count = el("span", "ph-count");
  count.setAttribute("role", "status");
  const tidy = button("Ocultar adornos", () => {
    tidyMode = !tidyMode;
    save();
  });
  tools.append(modes, resize, focus, tidy, count);
  dlg.append(tools);
  draw();
  return (n) => {
    count.textContent = n + " / " + books.length;
    count.setAttribute(
      "aria-label",
      t("Libros visibles") + " " + count.textContent,
    );
  };
}
