import { el } from "./shelf-elements.mjs";
import { field } from "./reading-room.mjs";

const locations = [
  ["room", "Habitación"],
  ["caseName", "Mueble"],
  ["shelf", "Repisa"],
];
const compare = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
}).compare;

export function locationFilters(filter, books, state, t, update) {
  const controls = locations.map(([key, label], i) =>
    field(
      filter,
      t(label),
      "",
      (value) => {
        state[key] = value;
        for (const [child] of locations.slice(i + 1)) state[child] = "";
        refill();
        update();
      },
      [],
    ),
  );
  function refill() {
    let pool = books;
    locations.forEach(([key], i) => {
      const select = controls[i];
      const values = [
        ...new Set(pool.map((b) => b.meta?.[key]).filter(Boolean)),
      ].sort(compare);
      if (!values.includes(state[key])) state[key] = "";
      select.replaceChildren(
        new Option(t(key === "caseName" ? "Todos" : "Todas"), ""),
      );
      for (const v of values) select.add(new Option(v, v));
      select.value = state[key];
      select.disabled = !values.length;
      if (state[key]) pool = pool.filter((b) => b.meta?.[key] === state[key]);
    });
  }
  refill();
}

export function arrange(books, selected, changes, order) {
  const moved = books
    .filter((b) => selected.has(b.id))
    .map((b) =>
      Object.keys(changes).length
        ? { ...b, meta: { ...b.meta, ...changes } }
        : b,
    );
  if (order)
    moved.sort((a, b) => {
      const value = (b) =>
        ["series", "genre"].includes(order) ? b.meta?.[order] : b[order];
      const volume = (b) =>
        b.meta?.seriesIndex ? Number(b.meta.seriesIndex) : Infinity;
      return (
        Number(!value(a)) - Number(!value(b)) ||
        compare(value(a) || "", value(b) || "") ||
        (order === "series" && volume(a) - volume(b)) ||
        compare(a.title, b.title)
      );
    });
  // Filtered out books retain their exact slots.
  let index = 0;
  return books.map((b) => (selected.has(b.id) ? moved[index++] : b));
}

export function organize({
  books,
  visible,
  dlg,
  page,
  show,
  button,
  t,
  commit,
}) {
  page("Organizar libros", show);
  const list = el("div", "ph-pick-list"),
    tools = el("div", "ph-row"),
    fields = el("div", "ph-destination");
  const selected = new Set(),
    changes = {};
  let order = "";
  const count = el("span", "ph-count");
  count.setAttribute("role", "status");
  const all = button("Seleccionar todos", () => {
    const choose = selected.size !== visible.length;
    for (const box of list.querySelectorAll("input")) {
      box.checked = choose;
      if (choose) selected.add(box.value);
      else selected.delete(box.value);
    }
    refresh();
  });
  const save = button(
    "Aplicar cambios",
    () => commit(arrange(books, selected, changes, order)),
    "primary",
  );
  function refresh() {
    count.textContent = selected.size + " / " + visible.length;
    all.textContent = t(
      selected.size === visible.length
        ? "Quitar selección"
        : "Seleccionar todos",
    );
    save.disabled =
      !selected.size ||
      (!Object.keys(changes).length && (!order || selected.size < 2));
  }
  for (const b of visible) {
    const label = el("label", ""),
      box = el("input", ""),
      text = el("span", "");
    box.type = "checkbox";
    box.value = b.id;
    box.onchange = () => {
      if (box.checked) selected.add(b.id);
      else selected.delete(b.id);
      refresh();
    };
    const photo = el("span", "ph-mini");
    const src = b.photos.front || b.photos.spine;
    if (src) photo.style.backgroundImage = 'url("' + src + '")';
    const where = locations
      .map(([k]) => b.meta?.[k])
      .filter(Boolean)
      .join(" / ");
    text.append(
      el("strong", "", b.title),
      el("small", "", [b.author, where].filter(Boolean).join(" · ")),
    );
    label.append(box, photo, text);
    list.append(label);
  }
  for (const [key, label] of locations) {
    field(
      fields,
      t(label),
      "",
      (value) => {
        if (value.trim()) changes[key] = value.trim();
        else delete changes[key];
        refresh();
      },
      "text",
      64,
    );
  }
  field(
    fields,
    t("Ordenar por"),
    "",
    (value) => {
      order = value;
      refresh();
    },
    [
      ["", t("Orden actual")],
      ["title", t("Título")],
      ["author", t("Autor")],
      ["series", t("Saga y número")],
      ["genre", t("Género")],
    ],
  );
  tools.append(all, count);
  const actions = el("div", "ph-row");
  actions.append(save, button("Cancelar", show));
  dlg.append(
    tools,
    list,
    el("p", "ph-note", t("Deja en blanco los campos que quieras conservar.")),
    fields,
    actions,
  );
  refresh();
}
