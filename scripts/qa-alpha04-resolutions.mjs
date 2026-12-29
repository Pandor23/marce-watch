import fs from "node:fs/promises";
import { chromium } from "playwright";
const b = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
const results = [];
for (const [width, height] of [
  [1920, 1080],
  [1600, 900],
  [1366, 768],
]) {
  const c = await b.newContext({ viewport: { width, height } }),
    p = await c.newPage();
  await p.goto("http://127.0.0.1:4173/marce-watch/", {
    waitUntil: "domcontentloaded",
  });
  await p.locator(".chat-card iframe").waitFor();
  await p.waitForTimeout(1800);
  const metrics = await p.evaluate(() => {
    const inspect = (s) =>
      [...document.querySelectorAll(s)].map((e) => {
        const r = e.getBoundingClientRect();
        return {
          selector: s,
          left: r.left,
          top: r.top,
          right: r.right,
          bottom: r.bottom,
          width: r.width,
          height: r.height,
          withinViewport:
            r.left >= -1 &&
            r.top >= -1 &&
            r.right <= innerWidth + 1 &&
            r.bottom <= innerHeight + 1,
        };
      });
    return {
      viewport: { width: innerWidth, height: innerHeight },
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
      verticalOverflow: document.documentElement.scrollHeight > innerHeight,
      components: [
        ...inspect(".brand-link"),
        ...inspect(".player-frame"),
        ...inspect(".chat-card"),
        ...inspect(".support-button"),
      ],
      supportLabels: [...document.querySelectorAll(".support-button span")].map(
        (e) => ({
          text: e.textContent,
          clipped: e.scrollWidth > e.clientWidth + 1,
        }),
      ),
      visualScale: visualViewport.scale,
    };
  });
  const pass =
    !metrics.horizontalOverflow &&
    !metrics.verticalOverflow &&
    metrics.components.every((x) => x.withinViewport) &&
    metrics.supportLabels.every((x) => !x.clipped);
  await p.screenshot({
    path: `qa/alpha-04-auth/screenshots/responsive-${width}x${height}.png`,
    fullPage: true,
  });
  results.push({ width, height, status: pass ? "PASS" : "FAIL", metrics });
  await c.close();
}
await b.close();
await fs.writeFile(
  "qa/alpha-04-auth/responsive-requested.json",
  JSON.stringify(
    {
      utc: new Date().toISOString(),
      scope:
        "Anonymous real-provider page; no login attempts; desktop viewport emulation",
      results,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify(results));
if (results.some((x) => x.status === "FAIL")) process.exitCode = 1;
