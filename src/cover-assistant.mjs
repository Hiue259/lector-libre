import { el } from "./shelf-elements.mjs";
import { frame, recognition, scanText } from "./shelf-scan.mjs";
import {
  enhance,
  candidates,
  searchURL,
  readFields,
  rankCovers,
} from "./core/cover-care.mjs";

async function request(address, invoke, signal) {
  if (invoke) return invoke("cover_lookup", { address });
  const res = await fetch(address, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.any([signal, AbortSignal.timeout(20000)]),
  });
  if (res.status === 404) return "";
  if (!res.ok) throw Error();
  const blob = await res.blob();
  if (blob.size > 5000000) throw Error();
  if (address.startsWith("https://openlibrary.org/")) return blob.text();
  if (blob.type !== "image/jpeg") throw Error();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

function jpeg(canvas) {
  for (const q of [0.94, 0.88, 0.78, 0.68]) {
    const src = canvas.toDataURL("image/jpeg", q);
    if (src.length <= 1200000) return src;
  }
  throw Error();
}
async function load(src, localPhoto = false) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const w = image.naturalWidth,
    h = image.naturalHeight;
  if (
    (localPhoto ? Math.min(w, h) < 16 : w < 180 || h < 240) ||
    w * h > 16000000
  )
    throw Error();
  const scale = Math.min(1, 1000 / w, 1500 / h);
  return frame(image, w * scale, h * scale);
}

export async function qualityHint(src, t) {
  const image = await load(src, true);
  const { width: w, height: h } = image;
  const { dark, soft } = enhance(
    image.getContext("2d").getImageData(0, 0, w, h).data,
    w,
    h,
    false,
  );
  return [
    dark ? t("Poca luz.") : "",
    soft ? t("Se distinguen pocos detalles.") : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function coverAssistant({
  book,
  face,
  title,
  button,
  t,
  dlg,
  invoke,
  apply,
}) {
  const panel = el("dialog", "ph ph-assist"),
    head = el("header", ""),
    gallery = el("div", "cover-gallery"),
    results = el("div", "cover-gallery"),
    feedback = el("p", "ph-note"),
    fields = el("div", "cover-fields"),
    row = el("div", "ph-row"),
    controller = new AbortController();
  const front = face === "front";
  panel.dataset.face = face;
  panel.setAttribute("aria-label", title);
  head.append(
    el("h2", "", title),
    button("Cerrar", () => panel.close()),
  );
  feedback.setAttribute("role", "status");
  function field(label, value, max) {
    const wrap = el("label", "", t(label)),
      input = el("input", "");
    input.maxLength = max;
    input.value = value || "";
    wrap.append(input);
    fields.append(wrap);
    return input;
  }
  const code = field("ISBN", book.meta.isbn, 24),
    name = field("Título", book.title, 150),
    author = field("Autor", book.author, 120);
  const source = book.photos[face];
  let engine, plate;
  function card(parent, label, canvas, action) {
    const box = el("div", "cover-option");
    canvas.setAttribute("aria-label", label);
    box.append(
      canvas,
      el("strong", "", label),
      el("small", "", canvas.width + " × " + canvas.height + " px"),
    );
    if (action)
      box.append(
        button(
          action,
          () => {
            try {
              apply(jpeg(canvas));
              panel.close();
            } catch {
              feedback.textContent = t("No se pudo guardar esta portada.");
            }
          },
          "primary",
        ),
      );
    parent.append(box);
  }
  const note = el("p", "ph-note");
  const read = button("Leer texto de la foto", async () => {
    read.disabled = true;
    find.disabled = true;
    feedback.textContent = t("Leyendo la portada…");
    try {
      engine = recognition();
      const text = await scanText(plate, engine, false);
      const fields = readFields(text, name.value, author.value);
      name.value = fields.title;
      author.value = fields.author;
      feedback.textContent = t(
        "Revisa el texto antes de buscar. La ficha no ha cambiado.",
      );
    } catch {
      feedback.textContent = t(
        "No se pudo leer la foto. Escribe el título o el ISBN.",
      );
    } finally {
      engine?.close();
      read.disabled = false;
      find.disabled = false;
    }
  });
  read.disabled = true;
  async function local() {
    try {
      const original = await load(source, true);
      if (!panel.open) return;
      card(gallery, t("Original"), original);
      const { width: w, height: h } = original,
        ctx = original.getContext("2d");
      const { pixels, dark, soft } = enhance(
        ctx.getImageData(0, 0, w, h).data,
        w,
        h,
      );
      plate = frame(null, w, h);
      const full = frame(null, w, h);
      full.getContext("2d").putImageData(new ImageData(pixels, w, h), 0, 0);
      const intensity = el("input", "");
      const label = el("label", "ph-strength", t("Intensidad"));
      const amount = el("output", "");
      intensity.type = "range";
      intensity.min = "5";
      intensity.max = "100";
      intensity.step = "5";
      intensity.value = dark ? "50" : "85";
      intensity.setAttribute("aria-label", t("Intensidad"));
      const preview = plate.getContext("2d");
      intensity.oninput = () => {
        amount.value = intensity.value + " %";
        preview.drawImage(original, 0, 0);
        preview.globalAlpha = Number(intensity.value) / 100;
        preview.drawImage(full, 0, 0);
        preview.globalAlpha = 1;
      };
      label.append(intensity, amount);
      note.before(label);
      intensity.oninput();
      card(gallery, t("Luz y nitidez con IA"), plate, "Usar mejora");
      note.textContent = [
        dark ? t("Poca luz.") : "",
        soft ? t("Se distinguen pocos detalles.") : "",
        t(
          front
            ? "Si las letras siguen borrosas, prueba otra foto o busca la edición."
            : "Compara los detalles antes de aplicar la mejora. La foto se procesa en este dispositivo.",
        ),
      ]
        .filter(Boolean)
        .join(" ");
      read.disabled = find.disabled;
    } catch {
      note.textContent = t(
        front
          ? "No se pudo leer la foto. Escribe el título o el ISBN."
          : "No se pudo leer la foto. Prueba otra imagen.",
      );
    }
  }
  const find = button(
    "Buscar en internet",
    async () => {
      const isbn = code.value.trim(),
        query = name.value.trim();
      let url;
      try {
        url = searchURL(isbn, query, author.value);
      } catch {
        feedback.textContent = t(
          isbn ? "Revisa el ISBN" : "Escribe el título o el ISBN.",
        );
        return;
      }
      find.disabled = true;
      read.disabled = true;
      results.replaceChildren();
      feedback.textContent = t("Buscando en Open Library…");
      for (const input of [code, name, author]) input.disabled = true;
      try {
        const get = (address) => request(address, invoke, controller.signal);
        const list = isbn
          ? [{ url, title: "ISBN " + isbn }]
          : candidates(JSON.parse(await get(url)).docs, query, author.value);
        let failed = false;
        const found = [];
        for (const item of list.slice(0, 3)) {
          if (!panel.open) return;
          try {
            const data = await get(item.url);
            if (!data) continue;
            const canvas = await load(data);
            found.push({ ...item, canvas });
          } catch {
            failed = true;
          }
          if (found.length === 2) break;
        }
        if (!panel.open) return;
        if (!found.length && failed) throw Error();
        for (const item of rankCovers(found, query, author.value))
          card(
            results,
            [item.title, item.author].filter(Boolean).join(" · "),
            item.canvas,
            "Usar portada",
          );
        feedback.textContent = t(
          found.length
            ? "Comprueba la edición antes de elegir."
            : "Sin resultados. Prueba otro título o borra el ISBN.",
        );
        if (found.length) feedback.scrollIntoView({ block: "nearest" });
      } catch {
        feedback.textContent = t(
          "No se pudo obtener una portada de calidad. Revisa la conexión o prueba otros datos.",
        );
      } finally {
        find.disabled = false;
        read.disabled = !plate;
        for (const input of [code, name, author]) input.disabled = false;
      }
    },
    "primary",
  );
  if (source) row.append(read);
  row.append(find);
  panel.append(head, gallery, note);
  if (!front) panel.append(feedback);
  else
    panel.append(
      el("h3", "", t("Buscar otra edición")),
      el(
        "p",
        "ph-note",
        t(
          "Al buscar, Open Library recibe solo el ISBN o, si está vacío, el título y el autor. La foto se queda aquí.",
        ),
      ),
      fields,
      row,
      feedback,
      results,
    );
  dlg.append(panel);
  panel.onclose = () => {
    controller.abort();
    engine?.close();
    panel.remove();
  };
  panel.showModal();
  if (source) local();
}
