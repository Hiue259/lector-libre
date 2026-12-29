import { installStateBridge } from "./helpers/state-bridge.mjs";
// Integrated reading tools in a fresh browser with a fake native bridge.
// No installed library, user account, audio engine or user browser is touched.
import assert from "node:assert/strict";
import { preview } from "vite";
import { zipSync, strToU8 } from "fflate";
import { createLibrary, addBook } from "../src/core/library.mjs";

const { chromium } = await import(
  process.env.LECTOR_PLAYWRIGHT_PATH || "playwright"
);
const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const filler = (count) =>
  Array.from(
    { length: count },
    (_, index) =>
      `<p>Camino ${index + 1}. Un relato conserva las palabras y el recuerdo de una tarde tranquila.</p>`,
  ).join("");
const chapter = (title, body) =>
  strToU8(
    `<html xmlns="http://www.w3.org/1999/xhtml"><head><title>${title}</title></head><body><h1>${title}</h1>${body}</body></html>`,
  );
const bookBytes = zipSync({
  mimetype: strToU8("application/epub+zip"),
  "META-INF/container.xml": strToU8(
    '<container xmlns="urn:oasis:names:tc:opendocument:xmlns:container" version="1.0"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml" /></rootfiles></container>',
  ),
  "OEBPS/content.opf": strToU8(
    '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="book">reading-tools-fixture</dc:identifier><dc:title>Un libro para recordar</dc:title><dc:creator>Autor de prueba</dc:creator><dc:language>es</dc:language></metadata><manifest><item id="first" href="first.xhtml" media-type="application/xhtml+xml" /><item id="second" href="second.xhtml" media-type="application/xhtml+xml" /></manifest><spine><itemref idref="first" /><itemref idref="second" /></spine></package>',
  ),
  "OEBPS/first.xhtml": chapter(
    "El principio",
    `<p>La casa <em>azul</em> guarda un café y cafe\u0301. Esta idea merece una nota.</p>${filler(30)}`,
  ),
  "OEBPS/second.xhtml": chapter(
    "Después del camino",
    `${filler(45)}<p>La ventana se abrió lentamente mientras las hojas caían sobre el jardín de la casa.</p><p>Otro CAFÉ, al final del camino.</p>`,
  ),
});
const fixture = addBook(
  createLibrary(),
  {
    id: "e".repeat(64),
    title: "Un libro para recordar",
    author: "Autor de prueba",
    genres: ["Aventuras"],
    series: "El viaje",
    seriesIndex: 2,
    format: "epub",
  },
  1,
);
const browser = await chromium.launch({ channel: "msedge", headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 850 },
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await installStateBridge(page, { platform: "windows" });
  await page.addInitScript(
    ({ initial, bytes }) => {
      let callbackId = 0;
      const callbacks = new Map(),
        listeners = new Map();
      window.saved = structuredClone(initial);
      window.calls = [];
      window.deadline = null;
      window.fullscreen = false;
      window.emitNative = (event, payload) =>
        listeners.get(event)?.({ event, id: 1, payload });
      window.__TAURI_INTERNALS__ = {
        metadata: { currentWindow: { label: "main" } },
        transformCallback: (callback) => {
          callbacks.set(++callbackId, callback);
          return callbackId;
        },
        invoke: async (command, args) => {
          window.calls.push({ command, args });
          switch (command) {
            case "load_state":
              return structuredClone(window.saved);
            case "save_state":
              window.saved = structuredClone(args.value);
              return;
            case "book_availability":
              return args.books.map((book) => book.id);
            case "drive_config":
              return {
                configured: false,
                connected: false,
                booksEnabled: false,
                canImport: false,
              };
            case "reading_assistant":
              if (window.offline) throw Error("offline");
              return '["café","camino","inventado"]';
            case "read_book":
              return new Uint8Array(bytes).buffer;
            case "neural_catalog":
              return [];
            case "speech_command":
              return args.command.action === "voices"
                ? [
                    {
                      id: "test:es",
                      name: "Voz de prueba",
                      language: "es-ES",
                      engine: "windows",
                    },
                  ]
                : null;
            case "speech_timer":
              window.deadline =
                args.minutes === null
                  ? null
                  : Date.now() + args.minutes * 60000;
              return { deadline: window.deadline };
            case "speech_timer_status":
              return { deadline: window.deadline };
            case "plugin:window|set_fullscreen":
              window.fullscreen = args.value;
              return;
            case "diagnostic_event":
              return;
            case "plugin:event|listen":
              listeners.set(args.event, callbacks.get(args.handler));
              return args.handler;
            default:
              throw new Error("Unexpected command " + command);
          }
        },
      };
      const interval = window.setInterval;
      window.setInterval = (callback, ms, ...args) =>
        ms === 60000 ? 1 : interval(callback, ms, ...args);
      window.selectQuote = (quote) => {
        const prose = document.querySelector(".prose");
        const start = prose.textContent.indexOf(quote);
        if (start < 0) throw new Error("Missing selection text " + quote);
        const end = start + quote.length,
          parts = [];
        const walker = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT);
        let node,
          cursor = 0;
        while ((node = walker.nextNode())) {
          parts.push({ node, start: cursor, end: cursor + node.data.length });
          cursor += node.data.length;
        }
        const first = parts.find((part) => part.end > start),
          last = parts.find((part) => part.end >= end);
        const range = document.createRange();
        range.setStart(first.node, start - first.start);
        range.setEnd(last.node, end - last.start);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
      };
    },
    { initial: fixture, bytes: [...bookBytes] },
  );
  page.on("pageerror", (e) => console.log(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(server.resolvedUrls.local[0], {
    waitUntil: "domcontentloaded",
    timeout: 45000,
  });
  await page.waitForFunction(() =>
    window.calls.some((call) => call.command === "speech_timer_status"),
  );
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.locator("[data-edit]").click();
  await click("Guardar y ver ejemplar físico");
  const ph = page.locator("dialog.ph");
  await ph.waitFor();
  assert.equal(
    await ph.locator("input[name=title]").inputValue(),
    "Un libro para recordar",
  );
  assert.equal(
    await ph.getByLabel("Saga", { exact: true }).inputValue(),
    "El viaje",
  );
  assert.equal(
    await ph.getByLabel("Número en la saga (opcional)").inputValue(),
    "2",
  );
  const paper = ph.locator("input[name=page]");
  const resume = ph.getByRole("button", {
    name: "Guardar y continuar desde el papel",
  });
  assert.equal(await resume.isVisible(), false);
  await ph.locator("input[name=total]").fill("400");
  await paper.fill("401");
  assert.equal(await resume.isVisible(), false);
  await paper.fill("100");
  assert.equal(await resume.isVisible(), true);
  await ph.getByText("Diario y citas", { exact: true }).click();
  await ph.getByLabel("Citas", { exact: true }).fill("Otro café");
  await click("Guardar y buscar cita en el digital");
  await page.locator("[data-search-result]").first().waitFor();
  assert.equal(await page.locator("#reader-search").inputValue(), "Otro café");
  await page.locator("#reader-search").fill("bebida en el sendero");
  await click("Buscar por idea");
  await page.getByText("Pasajes relacionados con tu idea.").waitFor();
  const best = page.locator("[data-search-result]").first();
  assert.match(await best.innerText(), /Otro CAFÉ/);
  if (process.env.PH_SHOTS)
    await page
      .locator("#reader-panel")
      .screenshot({ path: process.env.PH_SHOTS + "/Buscar.png" });
  await best.click();
  await page.waitForFunction(
    () => document.querySelector("#chapter").value === "1",
  );
  await page
    .locator(".prose [data-search-hit]")
    .first()
    .waitFor({ state: "attached" });
  await page.evaluate(() => (window.offline = true));
  await page.locator("#reader-search").fill("azul casa");
  await click("Buscar por idea");
  await page.getByText("Búsqueda temática sin conexión.").waitFor();
  assert.match(await best.innerText(), /casa azul/);
  await page.locator("#reader-search").fill("azul guarda");
  await click("Buscar por idea");
  await page.getByText(/Sin sugerencias de IA/).waitFor();
  await page.locator("#reader-search").fill("nostalgia");
  await click("Buscar por idea");
  await page.getByText("Búsqueda temática sin conexión.").waitFor();
  assert.match(await best.innerText(), /recuerdo/);
  if (process.env.PH_SHOTS)
    await page
      .locator("#reader-panel")
      .screenshot({ path: process.env.PH_SHOTS + "/Sin-conexion.png" });
  await click("Búsqueda literal");
  await page.keyboard.press("Escape");
  await page.locator('[data-action="back"]').first().click();
  await page.locator('[data-action="physical-books"]').click();
  await ph.locator(".ph-linked").waitFor();
  for (const [key, value] of [
    ["author", "Autor de prueba"],
    ["genre", "Aventuras"],
    ["series", "El viaje"],
  ]) {
    await ph.getByLabel("Agrupar por").selectOption(key);
    await ph.getByLabel("Grupo").selectOption(value);
    assert.equal(await ph.locator(".ph-item:visible").count(), 1);
  }
  await ph.getByLabel("Vista", { exact: false }).first().selectOption("linked");
  await ph.getByLabel("Grupo").selectOption("El viaje");
  assert.equal(await ph.locator(".ph-item:visible").count(), 1);
  if (process.env.PH_SHOTS)
    await page
      .locator("dialog.ph")
      .screenshot({ path: process.env.PH_SHOTS + "/Vinculo.png" });
  await ph.locator(".ph-item").click();
  assert.equal(await paper.inputValue(), "100");
  await click("Usar página estimada");
  assert.ok(Number(await paper.inputValue()) >= 200);
  await paper.fill("100");
  if (process.env.PH_SHOTS) {
    await resume.scrollIntoViewIfNeeded();
    await ph.screenshot({ path: process.env.PH_SHOTS + "/Avance.png" });
  }
  await paper.fill("60");
  await ph.getByText("Sesión de lectura", { exact: true }).click();
  await ph.getByLabel("Páginas leídas", { exact: true }).fill("40");
  await resume.click();
  await page.waitForFunction(
    () => document.querySelector("#chapter")?.value === "0",
  );
  await page.waitForFunction(
    () => Math.abs(document.querySelector("#book-progress")?.value - 25) < 5,
  );
  await page.locator('[data-action="back"]').first().click();
  await page.locator('[data-action="physical-books"]').click();
  await ph.locator(".ph-item").click();
  assert.equal(await paper.inputValue(), "100");
  await click("Guardar y abrir edición digital");
  await page.locator(".reader-footer").waitFor();
  await page.locator('[data-action="back"]').first().click();
  await page.locator('[data-action="physical-books"]').click();
  await ph.locator(".ph-item").click();
  await ph.getByText("Encontrar párrafo por foto", { exact: true }).click();
  const photo = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 460;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 1200, 460);
    ctx.fillStyle = "black";
    ctx.font = "48px Georgia";
    [
      "La ventana se abrió lentamente",
      "mientras las hojas caían sobre",
      "el jardín de la casa.",
    ].forEach((line, i) => ctx.fillText(line, 60, 120 + 80 * i));
    return canvas.toDataURL().split(",")[1];
  });
  const chooser = page.waitForEvent("filechooser");
  await click("Elegir foto de página");
  await (
    await chooser
  ).setFiles({
    name: "pagina.png",
    mimeType: "image/png",
    buffer: Buffer.from(photo, "base64"),
  });
  const read = ph.getByLabel("Texto de la página");
  await page.waitForFunction(
    () =>
      Array.from(document.querySelectorAll("textarea")).some((x) =>
        x.value.includes("ventana"),
      ),
    null,
    { timeout: 45000 },
  );
  assert.match(await read.inputValue(), /lentamente/);
  const go = ph.getByRole("button", { name: "Guardar ficha y buscar párrafo" });
  await go.scrollIntoViewIfNeeded();
  if (process.env.PH_SHOTS)
    await ph.screenshot({ path: process.env.PH_SHOTS + "/Foto.png" });
  await go.click();
  await page.getByText(/Coinciden todas las palabras/).waitFor();
  assert.equal(await page.locator("[data-search-result]").count(), 1);
  if (process.env.PH_SHOTS)
    await page
      .locator("#reader-panel")
      .screenshot({ path: process.env.PH_SHOTS + "/Pasaje.png" });
  await page.locator("[data-listen-result]").click();
  await page.waitForFunction(() =>
    window.calls.some(
      (c) =>
        c.command === "speech_command" &&
        c.args.command.action === "speak" &&
        c.args.command.text.startsWith("La ventana"),
    ),
  );
  await page.locator('[data-action="pause-audio"]').click();
  await page.locator('[data-action="follow-voice"]').click();
  await page.waitForFunction(
    () => document.querySelector("#chapter")?.value === "1",
  );
  await page.locator(".prose [data-search-hit]").first().waitFor();
  assert.match(
    await page.locator(".prose [data-search-hit]").first().innerText(),
    /La/,
  );
  await page.locator('[data-action="stop-audio"]').click();
  for (const [fragment, status, count] of [
    [
      "La ventana se abri6 lentamente mientras las hojas caían sobre el jardín de la casa",
      /Coincidencia aproximada/,
      1,
    ],
    [
      "Un relato conserva las palabras y el recuerdo de una tarde tranquila",
      /El texto se repite/,
      50,
    ],
    [
      "Caminamos por playas desiertas hasta el amanecer",
      /No se encontró el párrafo/,
      0,
    ],
  ]) {
    await page.locator('[data-action="back"]').first().click();
    await page.locator('[data-action="physical-books"]').click();
    await ph.locator(".ph-item").click();
    await ph.getByText("Encontrar párrafo por foto", { exact: true }).click();
    assert.equal(await read.inputValue(), "");
    const audioPage = ph.getByRole("button", { name: "Usar página del audio" });
    const recorded = await page.evaluate(
      () => window.saved.books[0].audioPosition.progress,
    );
    assert.ok(recorded > 0.5 && recorded <= 1);
    if (await audioPage.isEnabled()) await audioPage.click();
    assert.equal(await paper.inputValue(), String(Math.round(recorded * 400)));
    await read.fill("cabecera " + fragment + " pie");
    await read.evaluate((field) =>
      field.setSelectionRange(9, field.value.length - 4),
    );
    await go.click();
    await page.getByText(status).waitFor();
    assert.equal(await page.locator("[data-search-result]").count(), count);
    assert.equal(await page.locator("#reader-search").inputValue(), fragment);
    await page.keyboard.press("Escape");
  }
  assert.deepEqual(errors, []);
  console.log("physical, digital, search by idea, fallback and series OK");
  await page.locator(".reader-footer").waitFor();
} finally {
  await browser.close();
  server.httpServer.close();
}
