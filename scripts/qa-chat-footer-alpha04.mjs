import fs from "node:fs/promises";
import { chromium } from "playwright";
const b = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
const results = [];
for (const [name, width, height] of [
  ["native", 1366, 640],
  ["tablet", 768, 1024],
  ["iphone", 390, 844],
  ["small-mobile", 320, 568],
]) {
  const c = await b.newContext({ viewport: { width, height } }),
    p = await c.newPage();
  await p.goto("http://127.0.0.1:4173/marce-watch/", {
    waitUntil: "domcontentloaded",
  });
  const login = p
    .frameLocator("iframe")
    .getByRole("button", { name: "Iniciar sesión con Kick" });
  await login.waitFor({ timeout: 15000 });
  await login.scrollIntoViewIfNeeded();
  const box = await login.boundingBox();
  const viewport = p.viewportSize();
  const pass =
    !!box &&
    box.x >= 0 &&
    box.y >= 0 &&
    box.x + box.width <= viewport.width + 1 &&
    box.y + box.height <= viewport.height + 1;
  results.push({
    name,
    width,
    height,
    status: pass ? "PASS" : "FAIL",
    anonymousFooterReachable: pass,
    loginButtonBounds: box,
    authenticatedComposer: "PENDING_NO_AUTHENTICATION_ATTEMPT",
    realMessagesEmotesBadges: "PENDING",
  });
  await c.close();
}
await b.close();
await fs.writeFile(
  "qa/alpha-04-responsive/provider-footer.json",
  JSON.stringify(
    {
      utc: new Date().toISOString(),
      scope: "Anonymous provider footer only; never clicked login",
      results,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify(results));
if (results.some((r) => r.status === "FAIL")) process.exitCode = 1;
