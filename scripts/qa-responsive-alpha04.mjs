import fs from "node:fs/promises";
import { chromium } from "playwright";
const phase = process.env.MARCE_LAYOUT_PHASE || "before";
const base =
  phase === "before"
    ? "http://127.0.0.1:4175/marce-watch/"
    : "http://127.0.0.1:4173/marce-watch/";
const views = [
  ["desktop-2560", 2560, 1440],
  ["desktop-1920", 1920, 1080],
  ["desktop-1600", 1600, 900],
  ["laptop-1366", 1366, 768],
  ["native-1366x640", 1366, 640],
  ["wide-2560x1080", 2560, 1080],
  ["tablet", 768, 1024],
  ["iphone", 390, 844],
  ["android", 360, 800],
  ["mobile-320", 320, 568],
];
const browser = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
const results = [];
for (const [name, width, height] of views) {
  const c = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
    }),
    p = await c.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(base, { waitUntil: "domcontentloaded" });
  await p.evaluate(() => document.fonts.ready);
  let providerLoaded = false;
  try {
    await p
      .frameLocator(".chat-card iframe")
      .getByRole("button", { name: "Iniciar sesión con Kick" })
      .waitFor({ timeout: 12000 });
    providerLoaded = true;
  } catch {}
  await p.mouse.move(0, 0);
  const metrics = await p.evaluate(() => {
    const rect = (s) => {
      const e = document.querySelector(s);
      return e?.getBoundingClientRect().toJSON();
    };
    const app = rect(".app"),
      player = rect(".player-frame"),
      chat = rect(".chat-card"),
      iframe = rect("iframe"),
      buttons = [...document.querySelectorAll(".support-button")].map((e) =>
        e.getBoundingClientRect().toJSON(),
      );
    const video = document.querySelector("video"),
      v = rect("video"),
      style = getComputedStyle(video);
    const visibleControls = [
      ...document.querySelectorAll(
        ".player-controls button,.player-controls input",
      ),
    ]
      .filter((e) => e.getBoundingClientRect().width > 0)
      .map((e) => {
        const r = e.getBoundingClientRect();
        return {
          name: e.getAttribute("aria-label"),
          insidePlayer:
            r.left >= player.left &&
            r.right <= player.right + 1 &&
            r.top >= player.top &&
            r.bottom <= player.bottom + 1,
        };
      });
    return {
      viewport: { width: innerWidth, height: innerHeight },
      app,
      player,
      chat,
      iframe,
      buttons,
      pageWidth: document.documentElement.scrollWidth,
      pageHeight: document.documentElement.scrollHeight,
      fullBrowserWidth:
        Math.abs(app.left) < 1 && Math.abs(app.width - innerWidth) < 1,
      playerShare: player.width / (player.width + chat.width),
      media: {
        box: v,
        objectFit: style.objectFit,
        intrinsicWidth: video.videoWidth,
        intrinsicHeight: video.videoHeight,
      },
      controls: visibleControls,
      art: {
        header: getComputedStyle(document.querySelector(".header-art"))
          .backgroundSize,
        bottom: getComputedStyle(document.querySelector(".bottom-art"))
          .backgroundSize,
      },
    };
  });
  const failures = [];
  if (metrics.pageWidth > width + 1) failures.push("Horizontal overflow");
  if (width > 900) {
    if (metrics.pageHeight > height + 1)
      failures.push("Desktop vertical overflow");
    if (phase === "after" && !metrics.fullBrowserWidth)
      failures.push("Outer sidebars remain");
    if (phase === "after" && Math.abs(metrics.playerShare - 0.72) > 0.01)
      failures.push("72/28 allocation");
    if (
      metrics.chat.bottom > height + 1 ||
      metrics.buttons.some((r) => r.bottom > height + 1)
    )
      failures.push("Desktop controls cut");
  }
  if (metrics.media.objectFit !== "contain")
    failures.push("Video is not contained");
  if (metrics.media.intrinsicWidth / metrics.media.intrinsicHeight !== 16 / 9)
    failures.push("Unexpected source aspect");
  if (metrics.controls.some((r) => !r.insidePlayer))
    failures.push("Player controls cut");
  await p.screenshot({
    path: `qa/alpha-04-responsive/${phase}/${name}.png`,
    fullPage: true,
  });
  results.push({
    name,
    width,
    height,
    phase,
    status: failures.length ? "FAIL" : "PASS",
    failures,
    providerLoaded,
    errors,
    metrics,
  });
  console.log(name, failures.length ? "FAIL " + failures.join(", ") : "PASS");
  await c.close();
}
await browser.close();
await fs.writeFile(
  `qa/alpha-04-responsive/${phase}/results.json`,
  JSON.stringify(
    {
      utc: new Date().toISOString(),
      phase,
      scope:
        "Real provider, anonymous contexts, no login actions; static paused video",
      results,
    },
    null,
    2,
  ),
);
if (results.some((r) => r.status === "FAIL")) process.exitCode = 1;
