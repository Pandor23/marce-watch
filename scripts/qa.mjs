import fs from "node:fs/promises";
import { chromium, devices } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const base = "http://127.0.0.1:4173/marce-watch/";
const browser = await chromium.launch({
  executablePath:
    process.env.MARCE_BROWSER ||
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
const results = [],
  errors = [],
  failedRequests = [],
  remoteRequests = [],
  a11y = [];
const start = new Date().toISOString();
async function check(name, fn) {
  try {
    const detail = await fn();
    results.push({ name, status: "PASS", detail: detail ?? null });
    console.log("PASS", name);
  } catch (e) {
    results.push({ name, status: "FAIL", error: e.message });
    console.log("FAIL", name, e.message);
  }
}
function assert(value, message) {
  if (!value) throw Error(message);
}
async function fresh(options = {}) {
  const context = await browser.newContext({ ...options });
  const p = await context.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400)
      failedRequests.push({ url: r.url(), status: r.status() });
  });
  p.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:4173/") &&
      !r.url().startsWith("data:")
    )
      remoteRequests.push(r.url());
  });
  await p.goto(base, { waitUntil: "networkidle" });
  return { context, p };
}
async function state(p, value) {
  await p.locator(".review-tools").evaluate((e) => (e.open = true));
  await p
    .getByLabel("Estado de demostración", { exact: true })
    .selectOption(value);
}
try {
  const sizes = [
    ["desktop-1920", 1920, 1080],
    ["desktop-2560", 2560, 1440],
    ["laptop-1366", 1366, 768],
    ["tablet", 768, 1024],
    ["iphone", 390, 844],
    ["android", 360, 800],
    ["mobile-320", 320, 568],
  ];
  for (const [name, width, height] of sizes) {
    const { context, p } = await fresh({
      viewport: { width, height },
      deviceScaleFactor: 1,
    });
    await check("Responsive " + name, async () => {
      const m = await p.evaluate(() => {
        const f = document
            .querySelector(".player-frame")
            .getBoundingClientRect(),
          c = document.querySelector(".chat-card").getBoundingClientRect();
        return {
          width: innerWidth,
          scroll: document.documentElement.scrollWidth,
          ratio: f.width / f.height,
          player: f.toJSON(),
          chat: c.toJSON(),
        };
      });
      assert(m.scroll <= width + 1, "Horizontal overflow: " + m.scroll);
      assert(
        Math.abs(m.ratio - 16 / 9) < 0.02,
        "Player aspect ratio " + m.ratio,
      );
      assert(
        width <= 900
          ? m.chat.top >= m.player.bottom
          : m.chat.left >= m.player.right,
        "Chat placement",
      );
      return m;
    });
    await p.screenshot({ path: `qa/screenshots/${name}.png`, fullPage: true });
    if (width <= 600) {
      await check("Poster control separation " + name, async () => {
        const r = await p.evaluate(() => {
          const a = document
              .querySelector(".screen-top")
              .getBoundingClientRect(),
            b = document
              .querySelector(".welcome-center h2")
              .getBoundingClientRect(),
            c = document.querySelector(".hero-play").getBoundingClientRect(),
            d = document
              .querySelector(".player-controls")
              .getBoundingClientRect();
          return {
            labelBottom: a.bottom,
            titleTop: b.height > 0 ? b.top : c.top,
            buttonBottom: c.bottom,
            controlsTop: d.top + 24,
          };
        });
        assert(r.titleTop >= r.labelBottom, "Title overlaps screen label");
        assert(r.buttonBottom <= r.controlsTop, "CTA overlaps video controls");
        return r;
      });
      await state(p, "offline");
      await p.screenshot({
        path: `qa/screenshots/offline-${name}.png`,
        fullPage: true,
      });
      await state(p, "online");
    }
    if (name === "desktop-1920" || name === "iphone") {
      await check("Accessibility " + name, async () => {
        const r = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        a11y.push({ state: name, violations: r.violations });
        assert(
          !r.violations.length,
          JSON.stringify(
            r.violations.map((x) => ({
              id: x.id,
              nodes: x.nodes.map((n) => ({
                target: n.target,
                summary: n.failureSummary,
              })),
            })),
          ),
        );
        return {
          violations: r.violations.length,
          incomplete: r.incomplete.length,
        };
      });
    }
    await context.close();
  }
  const { context, p } = await fresh({
    viewport: { width: 1920, height: 1080 },
  });
  await check("Video metadata", async () => {
    await p.waitForFunction(
      () => document.querySelector("video").readyState >= 2,
    );
    const m = await p
      .locator("video")
      .evaluate((v) => ({
        duration: v.duration,
        width: v.videoWidth,
        height: v.videoHeight,
        volume: v.volume,
      }));
    assert(m.width === 960 && m.height === 540, "Unexpected video resolution");
    assert(m.duration > 5 && m.duration < 12, "Unexpected duration");
    assert(Math.abs(m.volume - 0.7) < 0.01, "Initial volume mismatch");
    return m;
  });
  await check("Play and pause", async () => {
    await p.getByRole("button", { name: "Entrar a la sala" }).click();
    await p.waitForFunction(
      () => document.querySelector("video").currentTime > 0.25,
    );
    await p.getByRole("button", { name: "Pausar", exact: true }).click();
    const t = await p.locator("video").evaluate((v) => v.currentTime);
    await p.waitForTimeout(300);
    assert(
      await p.locator("video").evaluate((v) => v.paused),
      "Video did not pause",
    );
    assert(
      Math.abs((await p.locator("video").evaluate((v) => v.currentTime)) - t) <
        0.1,
      "Time advanced while paused",
    );
    return { pausedAt: t };
  });
  await check("Mute toggle", async () => {
    await p.getByRole("button", { name: "Silenciar", exact: true }).click();
    assert(await p.locator("video").evaluate((v) => v.muted), "Mute failed");
    await p
      .getByRole("button", { name: "Activar sonido", exact: true })
      .click();
    assert(
      !(await p.locator("video").evaluate((v) => v.muted)),
      "Unmute failed",
    );
  });
  await check("Volume keyboard", async () => {
    const r = p.getByRole("slider", { name: "Volumen", exact: true });
    await r.focus();
    await r.press("Home");
    for (let i = 0; i < 5; i++) await r.press("ArrowRight");
    const v = await p.locator("video").evaluate((v) => v.volume);
    assert(Math.abs(v - 0.25) < 0.01, "Volume " + v);
    return v;
  });
  await check("Seek keyboard", async () => {
    const r = p.getByRole("slider", { name: "Posición del video" });
    await r.focus();
    await r.press("Home");
    for (let i = 0; i < 15; i++) await r.press("ArrowRight");
    const t = await p.locator("video").evaluate((v) => v.currentTime);
    assert(t > 1 && t < 2, "Seek " + t);
    return t;
  });
  await check("Fullscreen enter / exit", async () => {
    await p
      .getByRole("button", { name: "Pantalla completa", exact: true })
      .click();
    await p.waitForFunction(() => !!document.fullscreenElement);
    await p.screenshot({ path: "qa/screenshots/fullscreen.png" });
    await p
      .getByRole("button", { name: "Salir de pantalla completa", exact: true })
      .click();
    await p.waitForFunction(() => !document.fullscreenElement);
  });
  await check("Hide / restore chat and expand player", async () => {
    const before = await p
      .locator(".player-frame")
      .evaluate((e) => e.clientWidth);
    await p
      .getByRole("button", { name: "Ocultar chat lateral", exact: true })
      .click();
    assert(!(await p.locator(".chat-card").count()), "Chat still visible");
    const after = await p
      .locator(".player-frame")
      .evaluate((e) => e.clientWidth);
    assert(after > before, "Player not expanded");
    await p.screenshot({
      path: "qa/screenshots/chat-hidden.png",
      fullPage: true,
    });
    await p
      .getByRole("button", { name: "Mostrar chat", exact: true })
      .last()
      .click();
    assert((await p.locator(".chat-card").count()) === 1, "Chat not restored");
    return { before, after };
  });
  await check("Cinema mode", async () => {
    await p.getByRole("button", { name: "Modo cine", exact: true }).click();
    assert(
      await p.locator(".app").evaluate((e) => e.classList.contains("cinema")),
      "Cinema not enabled",
    );
    await p.screenshot({ path: "qa/screenshots/cinema.png", fullPage: true });
    await p.getByRole("button", { name: "Salir de cine", exact: true }).click();
    assert(
      !(await p
        .locator(".app")
        .evaluate((e) => e.classList.contains("cinema"))),
      "Cinema not disabled",
    );
  });
  await check("Effects and persisted preference", async () => {
    await p
      .getByRole("button", { name: "Desactivar efectos", exact: true })
      .click();
    assert(!(await p.locator(".petals").count()), "Petals remain");
    await p.reload({ waitUntil: "networkidle" });
    assert(
      !(await p.locator(".petals").count()),
      "Effects preference not persisted",
    );
    await p
      .getByRole("button", { name: "Activar efectos", exact: true })
      .click();
    assert(
      (await p.locator(".petals span").count()) === 7,
      "Unexpected particle count",
    );
  });
  await check("Local demo chat", async () => {
    await p
      .getByLabel("Mensaje de prueba local")
      .fill("QA local <script>window.bad=true</script>");
    await p.getByRole("button", { name: "Enviar mensaje local" }).click();
    assert(
      (await p
        .getByText("QA local <script>window.bad=true</script>", { exact: true })
        .count()) === 1,
      "Message absent",
    );
    assert(!(await p.evaluate(() => window.bad)), "Unsafe message rendering");
  });
  await p.reload({ waitUntil: "networkidle" });
  await check("Disabled unconfirmed links", async () => {
    const buttons = p.locator(".support-button");
    assert((await buttons.count()) === 2, "Unexpected support links");
    for (const b of await buttons.all())
      assert(await b.isDisabled(), "Unconfirmed link enabled");
  });
  await check("Offline state", async () => {
    await state(p, "offline");
    assert(
      (await p.getByText("Nos vemos pronto,", { exact: false }).count()) > 0,
      "Offline copy missing",
    );
    assert(!(await p.locator("video").count()), "Video remains offline");
    await p.screenshot({
      path: "qa/screenshots/offline-desktop.png",
      fullPage: true,
    });
    const r = await new AxeBuilder({ page: p })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    a11y.push({ state: "offline", violations: r.violations });
    assert(
      !r.violations.length,
      "Offline a11y: " + r.violations.map((v) => v.id).join(","),
    );
  });
  await check("Loading state", async () => {
    await state(p, "loading");
    assert(
      (await p
        .getByRole("status")
        .filter({ hasText: "Preparando la sala" })
        .count()) === 1,
      "Loading message absent",
    );
    assert(
      await p
        .getByRole("button", { name: "Reproducir", exact: true })
        .isDisabled(),
      "Loading play not disabled",
    );
    await p.screenshot({ path: "qa/screenshots/loading.png", fullPage: true });
  });
  await check("Simulated error state", async () => {
    await state(p, "error");
    assert((await p.getByRole("alert").count()) === 1, "Error missing");
    await p.screenshot({ path: "qa/screenshots/error.png", fullPage: true });
    await state(p, "online");
    assert(!(await p.getByRole("alert").count()), "Error did not reset");
  });
  await check("Keyboard navigation / skip link", async () => {
    await p.reload({ waitUntil: "networkidle" });
    await p.keyboard.press("Tab");
    assert(
      (await p.locator(":focus").textContent()) === "Saltar a la sala",
      "Skip link not first",
    );
    await p.keyboard.press("Enter");
    assert(
      await p.evaluate(() => location.hash === "#sala"),
      "Skip target failed",
    );
  });
  await check("Reduced motion override", async () => {
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForFunction(() => !document.querySelector(".petals"));
    assert(
      (await p.getByText("Movimiento reducido respetado").count()) === 1,
      "Reduced motion not acknowledged",
    );
    await p.screenshot({
      path: "qa/screenshots/reduced-motion.png",
      fullPage: true,
    });
    await p.emulateMedia({ reducedMotion: "no-preference" });
  });
  await check(
    "No external requests / runtime errors / bad resources",
    async () => {
      assert(!errors.length, JSON.stringify(errors));
      assert(!failedRequests.length, JSON.stringify(failedRequests));
      assert(!remoteRequests.length, JSON.stringify(remoteRequests));
    },
  );
  const perf = await p.evaluate(() => ({
    domNodes: document.querySelectorAll("*").length,
    resourceBytes: performance
      .getEntriesByType("resource")
      .reduce((s, r) => s + r.transferSize, 0),
    resources: performance
      .getEntriesByType("resource")
      .map((r) => ({
        name: r.name,
        bytes: r.transferSize,
        duration: r.duration,
      })),
    navigation: performance.getEntriesByType("navigation")[0].toJSON(),
    particles: document.querySelectorAll(".petals span").length,
  }));
  await check("Lightweight budgets", async () => {
    assert(perf.domNodes < 450, "DOM too large");
    assert(perf.resourceBytes < 1000000, "Transfer budget exceeded");
    assert(perf.particles <= 7, "Too many particles");
    return {
      domNodes: perf.domNodes,
      resourceBytes: perf.resourceBytes,
      particles: perf.particles,
    };
  });
  await context.close();
  // An actual network failure is isolated: its expected 404 is recorded separately.
  await check("Real media failure / recovery", async () => {
    const c = await browser.newContext();
    const q = await c.newPage();
    await q.route("**/media/sakura-demo.webm", (r) =>
      r.fulfill({ status: 404, body: "QA expected missing media" }),
    );
    await q.goto(base, { waitUntil: "networkidle" });
    await q.getByRole("alert").waitFor();
    assert(
      (await q.getByRole("button", { name: "Volver a cargar" }).count()) === 1,
      "Retry absent",
    );
    await q.unroute("**/media/sakura-demo.webm");
    await q.getByRole("button", { name: "Volver a cargar" }).click();
    await q.getByRole("button", { name: "Entrar a la sala" }).waitFor();
    await q.getByRole("button", { name: "Entrar a la sala" }).click();
    await q.waitForFunction(
      () => document.querySelector("video").currentTime > 0.2,
    );
    await c.close();
    return "Expected media 404 handled; source restored and playback recovered.";
  });
  await check("4x CPU constrained playback", async () => {
    const c = await browser.newContext({
      viewport: { width: 1366, height: 768 },
    });
    const q = await c.newPage();
    const cdp = await c.newCDPSession(q);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    const began = Date.now();
    await q.goto(base, { waitUntil: "networkidle" });
    await q.getByRole("button", { name: "Entrar a la sala" }).click();
    await q.waitForFunction(
      () => document.querySelector("video").currentTime > 0.3,
    );
    const metrics = await q
      .locator("video")
      .evaluate((v) => ({
        time: v.currentTime,
        quality: v.getVideoPlaybackQuality().toJSON?.() || {
          dropped: v.getVideoPlaybackQuality().droppedVideoFrames,
          total: v.getVideoPlaybackQuality().totalVideoFrames,
        },
      }));
    await c.close();
    return {
      loadAndPlayMs: Date.now() - began,
      ...metrics,
      note: "Host measurement, not a guarantee for all low-end devices.",
    };
  });
  await fs.writeFile(
    "qa/results.json",
    JSON.stringify(
      {
        started: start,
        finished: new Date().toISOString(),
        browser: "Microsoft Edge / Chromium, installed browser",
        results,
        a11y,
        errors,
        failedRequests,
        remoteRequests,
        performance: perf,
      },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify({
      pass: results.filter((r) => r.status === "PASS").length,
      fail: results.filter((r) => r.status === "FAIL").length,
    }),
  );
  if (results.some((r) => r.status === "FAIL")) process.exitCode = 1;
} finally {
  await browser.close();
}
