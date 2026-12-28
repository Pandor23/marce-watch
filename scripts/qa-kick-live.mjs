import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
const browser = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
const report = { utc: new Date().toISOString(), tests: [] };
for (const [name, width, height, originHarness] of [
  ["desktop", 1920, 1080, false],
  ["mobile", 390, 844, false],
  ["pages-origin-harness", 1366, 768, true],
]) {
  const context = await browser.newContext({ viewport: { width, height } });
  const p = await context.newPage();
  const errors = [],
    badResources = [],
    sockets = [];
  p.on("console", (m) => {
    if (m.type() === "error")
      errors.push({
        source: m.location().url.split("?")[0],
        message: m
          .text()
          .replace(/https?:\/\/[^\s]+/g, "[URL]")
          .slice(0, 300),
      });
  });
  p.on("pageerror", (e) =>
    errors.push({ source: "runtime", message: e.message.slice(0, 300) }),
  );
  p.on("response", (r) => {
    if (r.status() >= 400)
      badResources.push({
        origin: new URL(r.url()).origin,
        path: new URL(r.url()).pathname,
        status: r.status(),
      });
  });
  p.on("websocket", (ws) => {
    const row = {
      origin: new URL(ws.url()).origin,
      received: 0,
      sent: 0,
      types: [],
    };
    sockets.push(row);
    ws.on("framesent", () => row.sent++);
    ws.on("framereceived", (f) => {
      row.received++;
      try {
        const j = JSON.parse(String(f.payload));
        const type = j.event || j.type;
        if (
          typeof type === "string" &&
          /^[A-Za-z0-9_.:\\-]{1,100}$/.test(type) &&
          !row.types.includes(type)
        )
          row.types.push(type);
      } catch {}
    });
  });
  if (originHarness)
    await context.route(
      "https://pandor23.github.io/marce-watch/**",
      async (r) => {
        const u = new URL(r.request().url());
        const relative =
          decodeURIComponent(u.pathname.slice("/marce-watch/".length)) ||
          "index.html";
        if (relative.includes("..")) return r.abort();
        const types = {
          ".html": "text/html; charset=utf-8",
          ".js": "text/javascript",
          ".css": "text/css",
          ".webm": "video/webm",
          ".webp": "image/webp",
          ".ttf": "font/ttf",
          ".svg": "image/svg+xml",
        };
        await r.fulfill({
          path: path.join("dist", relative),
          contentType:
            types[path.extname(relative)] || "application/octet-stream",
        });
      },
    );
  const base = originHarness
    ? "https://pandor23.github.io/marce-watch/"
    : "http://127.0.0.1:4173/marce-watch/";
  await p.goto(base, { waitUntil: "domcontentloaded" });
  const frame = p.frameLocator(".chat-card iframe");
  await frame
    .getByRole("button", { name: "Iniciar sesión con Kick" })
    .waitFor({ timeout: 30000 });
  const initialText = await frame.locator("body").innerText();
  await p.waitForTimeout(name === "desktop" ? 30000 : 6000);
  const finalText = await frame.locator("body").innerText();
  const dimensions = await p.evaluate(() => {
    const f = document.querySelector("iframe").getBoundingClientRect();
    return {
      iframe: f.toJSON(),
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
  await p.screenshot({
    path: `qa/alpha-04/screenshots/live-${name}.png`,
    fullPage: true,
  });
  report.tests.push({
    name,
    base,
    scope: originHarness
      ? "Origin emulation only; Alpha 0.4 not deployed"
      : "Real provider in local application",
    iframeVisible: await p.locator("iframe").isVisible(),
    loginButtonVisible: await frame
      .getByRole("button", { name: "Iniciar sesión con Kick" })
      .isVisible(),
    inputState: await frame
      .locator("input,textarea,[contenteditable=true]")
      .evaluateAll((es) =>
        es.map((e) => ({
          tag: e.tagName,
          placeholder: e.getAttribute("placeholder"),
          disabled: e.disabled,
        })),
      ),
    contentChanged: initialText !== finalText,
    observedText: finalText.slice(0, 1500),
    dimensions,
    sockets,
    errors,
    badResources,
  });
  await context.close();
}
await browser.close();
await fs.writeFile(
  "qa/alpha-04/live-integration.json",
  JSON.stringify(report, null, 2),
);
console.log(JSON.stringify(report));
