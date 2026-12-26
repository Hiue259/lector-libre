import assert from "node:assert/strict";

import { preview } from "vite";
import { chromium } from "playwright";
import { createLibrary } from "../src/core/library.mjs";
import { installStateBridge } from "./helpers/state-bridge.mjs";
const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({
  channel: "msedge",
  headless: true,
  args: [
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
  ],
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  userAgent:
    "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36",
});
page.setDefaultTimeout(15000);
const errors = [];
page.on("pageerror", (e) => {
  errors.push(e.message);
  console.error(e.message);
});
page.on("dialog", (d) => d.accept());
const click = (name) => page.getByRole("button", { name, exact: true }).click();
const open = () => page.locator('[data-action="physical-books"]').click();
try {
  await installStateBridge(page);
  await page.addInitScript((library) => {
    window.saved = library;
    window.__TAURI_INTERNALS__ = {
      metadata: {
        currentWindow: { label: "main" },
        currentWebview: { label: "main" },
      },
      transformCallback: () => 1,
      unregisterCallback: () => {},
      invoke: async (command, args) => {
        if (command === "cover_lookup") {
          (window.lookups ??= []).push(args.address);
          if (args.address.includes("search.json"))
            return JSON.stringify({
              docs: [
                {
                  title: "Carrie",
                  author_name: ["Stephen King"],
                  cover_i: 350,
                },
              ],
            });
          if (args.address.includes("/isbn/")) return "";
          const c = document.createElement("canvas");
          c.width = 600;
          c.height = 900;
          const ctx = c.getContext("2d");
          ctx.fillStyle = "#125445";
          ctx.fillRect(0, 0, 600, 900);
          ctx.fillStyle = "#f5da9a";
          ctx.font = "bold 88px Georgia";
          ctx.fillText("CARRIE", 110, 245);
          return c.toDataURL("image/jpeg");
        }
        if (command === "platform_info")
          return {
            platform: "android",
            mobile: true,
            speech: false,
            drive: false,
          };
        if (command === "load_state") return structuredClone(library);
        if (command === "book_availability") return [];
        if (command === "plugin:event|listen") return args.handler;
      },
    };
  }, createLibrary());
  await page.goto(server.resolvedUrls.local[0]);
  await click("Abrir menú");
  await open();
  page.on("console", (m) => {
    if (m.type() === "error") console.error(m.text().slice(0, 150));
  });
  await click("Añadir libro físico");
  await page.fill(".ph input[name=title]", "Carrie");
  await page.fill(".ph input[name=author]", "Stephen King");
  const img = await page.evaluate(() => {
    const c = document.createElement("canvas");
    c.width = 480;
    c.height = 720;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#151918";
    ctx.fillRect(0, 0, 480, 720);
    ctx.fillStyle = "#676053";
    ctx.textAlign = "center";
    ctx.font = "bold 68px Arial";
    ctx.fillText("CARRIE", 240, 350);
    ctx.font = "bold 38px Arial";
    ctx.fillText("STEPHEN KING", 240, 190);
    return c.toDataURL().split(",")[1];
  });
  const picker = page.waitForEvent("filechooser");
  await click("Cámara");
  await (
    await picker
  ).setFiles({
    name: "foto.png",
    mimeType: "image/png",
    buffer: Buffer.from(img, "base64"),
  });
  await click("Restablecer");
  await click("Usar foto");
  const face = () =>
    page.locator(".ph-face.front").evaluate((n) => n.style.backgroundImage);
  const original = await face();
  assert.ok(original.length > 500);
  await click("Ampliar");
  await click("Reducir");
  await click("Mejorar portada");
  await page.getByText("Poca luz.", { exact: false }).first().waitFor();
  const panel = page.locator(".ph-assist");
  if (process.env.PH_SHOTS)
    await page.screenshot({ path: process.env.PH_SHOTS + "/comparar.png" });
  await panel.getByLabel("Título", { exact: true }).fill("");
  await click("Leer texto de la foto");
  await page.waitForFunction(
    () => !document.querySelector(".ph-assist .ph-row button").disabled,
  );
  assert.match(
    await panel.getByLabel("Título", { exact: true }).inputValue(),
    /CARRIE/i,
  );
  assert.equal(
    await panel.getByLabel("Autor", { exact: true }).inputValue(),
    "Stephen King",
  );
  assert.equal(await page.evaluate(() => window.lookups), undefined);
  await click("Usar mejora");
  assert.notEqual(await face(), original);
  await click("Deshacer cambio");
  assert.equal(await face(), original);
  await click("Mejorar portada");
  const code = panel.getByLabel("ISBN", { exact: true });
  await code.fill("9780140328721");
  await click("Buscar en internet");
  await page.getByText(/Sin resultados\. Prueba/).waitFor();
  assert.equal(await face(), original);
  await code.fill("");
  await click("Buscar en internet");
  await click("Usar portada");
  const urls = await page.evaluate(() => window.lookups);
  assert.equal(urls.length, 3);
  assert.ok(
    !urls[0].includes("Carrie") &&
      urls[1].includes("Carrie") &&
      urls.every((u) => !u.includes("base64")),
  );
  await click("Guardar libro");
  await page.locator(".ph-item").first().waitFor();
  await click("Lomos");
  await page.locator(".ph-item.narrow").waitFor();
  await click("Portadas");
  await page.getByLabel("Tamaño de libros").selectOption("large");
  await click("Solo estante");
  await click("Ocultar adornos");
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 780 });
    assert.ok(
      await page
        .locator("dialog.ph")
        .first()
        .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  if (process.env.PH_SHOTS)
    await page.screenshot({ path: process.env.PH_SHOTS + "/estante-2.png" });
  await click("Ver controles");
  await page.reload();
  await click("Abrir menú");
  await open();
  await page
    .locator('.ph-shelf[data-size="large"] .ph-item:not(.narrow)')
    .waitFor();
  await page.locator(".ph-item").first().click();
  assert.notEqual(await face(), original);
  assert.deepEqual(errors, []);
  console.log(
    "Cover comparison, OCR, online lookup bridge, undo, persistence and shelf views OK",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
