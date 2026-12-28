import fs from "node:fs/promises";
import { chromium } from "playwright";
const browser = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
const results = [];
for (const [name, url] of [
  ["kick-popout", "https://kick.com/popout/marceocamppo/chat"],
  ["kickcx", "https://chat.kick.cx/embed/marceocamppo"],
]) {
  const c = await browser.newContext({
    viewport: { width: 1366, height: 768 },
  });
  const p = await c.newPage();
  const errors = [],
    documents = [];
  const sockets = [];
  p.on("console", (m) => {
    if (m.type() === "error")
      errors.push(m.text().replace(/https?:\/\/[^\s]+/g, "[URL]"));
  });
  p.on("response", (r) => {
    if (r.request().resourceType() === "document") {
      const h = r.headers();
      documents.push({
        origin: new URL(r.url()).origin,
        status: r.status(),
        csp: h["content-security-policy"] || null,
        xFrameOptions: h["x-frame-options"] || null,
      });
    }
  });
  p.on("websocket", (ws) => {
    const s = { origin: new URL(ws.url()).origin, received: 0, sent: 0 };
    sockets.push(s);
    ws.on("framereceived", () => s.received++);
    ws.on("framesent", () => s.sent++);
  });
  // Controlled harness at the real Pages origin; no production change or network interception of providers.
  await p.route("https://pandor23.github.io/marce-watch/alpha04-probe", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html lang="es"><title>Kick iframe probe</title><body style="margin:0;background:#100c18;color:#f8e8ff"><h1>${name} · prueba de iframe</h1><iframe title="Chat de prueba" src="${url}" style="width:430px;height:620px;border:1px solid pink" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin"></iframe></body></html>`,
    }),
  );
  await p.goto("https://pandor23.github.io/marce-watch/alpha04-probe", {
    waitUntil: "domcontentloaded",
  });
  await p.waitForTimeout(12000);
  const frames = [];
  for (const f of p.frames().slice(1)) {
    try {
      frames.push({
        origin: new URL(f.url()).origin,
        text: (await f.locator("body").innerText({ timeout: 3000 })).slice(
          0,
          3500,
        ),
        inputs: await f
          .locator("input,textarea,[contenteditable=true]")
          .count(),
        images: await f.locator("img").count(),
        buttons: await f.locator("button").allTextContents(),
      });
    } catch (e) {
      frames.push({ error: e.message.slice(0, 150) });
    }
  }
  await p.screenshot({
    path: `qa/alpha-04/research/${name}-iframe.png`,
    fullPage: true,
  });
  results.push({
    name,
    url,
    context:
      "Controlled harness at https://pandor23.github.io origin, not deployed",
    documents,
    frames,
    errors,
    sockets,
  });
  await c.close();
}
await browser.close();
await fs.writeFile(
  "qa/alpha-04/research/browser-probes.json",
  JSON.stringify({ utc: new Date().toISOString(), results }, null, 2),
);
console.log(JSON.stringify(results));
