import fs from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const base = process.env.MARCE_QA_BASE || "http://127.0.0.1:4173/marce-watch/";
const output = process.env.MARCE_QA_OUTPUT || "qa/alpha-021";
await fs.mkdir(output + "/screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.MARCE_BROWSER ||
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
const results = [],
  errors = [],
  badResources = [],
  external = [],
  a11y = [];
const assert = (v, m) => {
  if (!v) throw Error(m);
};
async function check(name, fn) {
  try {
    results.push({ name, status: "PASS", detail: (await fn()) ?? null });
    console.log("PASS", name);
  } catch (e) {
    results.push({ name, status: "FAIL", error: e.message });
    console.log("FAIL", name, e.message);
  }
}
async function fresh(viewport = { width: 1920, height: 1080 }, query = "") {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const p = await context.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400) badResources.push(r.url());
  });
  p.on("request", (r) => {
    if (!r.url().startsWith(new URL(base).origin + "/")) external.push(r.url());
  });
  await p.goto(base + query, { waitUntil: "networkidle" });
  return { context, p };
}
const screenshot = (p, name) =>
  p.screenshot({
    path: `${output}/screenshots/${name}.png`,
    fullPage: true,
  });
try {
  for (const [name, w, h] of [
    ["reference-1672", 1672, 941],
    ["desktop-1920", 1920, 1080],
    ["desktop-2560", 2560, 1440],
    ["laptop", 1366, 768],
    ["wide-short", 1920, 800],
    ["tablet", 768, 1024],
    ["iphone", 390, 844],
    ["android", 360, 800],
    ["mobile-320", 320, 568],
  ]) {
    const { context, p } = await fresh({ width: w, height: h });
    await check("Layout " + name, async () => {
      const r = await p.evaluate(() => {
        const v = document
            .querySelector(".player-frame")
            .getBoundingClientRect(),
          c = document.querySelector(".chat-card").getBoundingClientRect();
        return {
          pageHeight: document.documentElement.scrollHeight,
          scrollWidth: document.documentElement.scrollWidth,
          viewportHeight: innerHeight,
          ratio: v.width / v.height,
          playerWidthShare: v.width / (v.width + c.width),
          top: v.top,
          player: v.toJSON(),
          chat: c.toJSON(),
        };
      });
      assert(r.scrollWidth <= w + 1, "Horizontal scroll");
      assert(
        w > 900
          ? Math.abs(r.ratio - 1.925) < 0.08
          : Math.abs(r.ratio - 16 / 9) < 0.02,
        "Player ratio",
      );
      if (w > 900) {
        assert(
          r.pageHeight <= h + 1,
          "Unnecessary vertical scroll " + r.pageHeight,
        );
        assert(
          Math.abs(r.playerWidthShare - 0.733) < 0.015,
          "Width differs from official reference",
        );
        assert(r.top <= h * 0.16 + 2, "Player not immediately visible");
      } else assert(r.chat.top >= r.player.bottom, "Chat not below player");
      return r;
    });
    await screenshot(p, name);
    if (["desktop-1920", "iphone"].includes(name))
      await check("Accessibility " + name, async () => {
        const r = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze();
        a11y.push({ state: name, violations: r.violations });
        assert(
          !r.violations.length,
          JSON.stringify(
            r.violations.map((x) => ({
              id: x.id,
              nodes: x.nodes.map((n) => n.target),
            })),
          ),
        );
        return { violations: r.violations.length };
      });
    await context.close();
  }
  const { context, p } = await fresh();
  await check("Minimal viewer interface", async () => {
    const text = await p.locator("body").innerText();
    assert(
      !/La noche es mejor|Buenas historias|Mejor compañía|Entrar a la sala|Una noche bajo|ALPHA|Sakura Nights|Herramientas de revisión|Próximamente/i.test(
        text,
      ),
      "Removed viewer content remains",
    );
    assert(
      !(await p
        .locator("footer,.intro,.petals,.party-info,.review-tools")
        .count()),
      "Extra sections remain",
    );
    assert(
      (await p.locator(".support-button").count()) === 2,
      "Support buttons",
    );
    assert(
      await p
        .getByRole("button", { name: "Reproducir", exact: true })
        .isVisible(),
      "Direct player controls absent",
    );
    return { viewerText: text };
  });
  await check("Play / pause directly", async () => {
    await p.getByRole("button", { name: "Reproducir", exact: true }).click();
    await p.waitForFunction(
      () => document.querySelector("video").currentTime > 0.25,
    );
    await p.getByRole("button", { name: "Pausar", exact: true }).click();
    assert(await p.locator("video").evaluate((v) => v.paused), "Pause failed");
  });
  await check("Mute / volume / seek", async () => {
    await p.getByRole("button", { name: "Silenciar", exact: true }).click();
    assert(await p.locator("video").evaluate((v) => v.muted), "Mute failed");
    await p
      .getByRole("button", { name: "Activar sonido", exact: true })
      .click();
    const vol = p.getByRole("slider", { name: "Volumen", exact: true });
    await vol.press("Home");
    for (let i = 0; i < 5; i++) await vol.press("ArrowRight");
    assert(
      Math.abs((await p.locator("video").evaluate((v) => v.volume)) - 0.25) <
        0.01,
      "Volume failed",
    );
    const seek = p.getByRole("slider", { name: "Posición del video" });
    await seek.press("Home");
    for (let i = 0; i < 15; i++) await seek.press("ArrowRight");
    assert(
      (await p.locator("video").evaluate((v) => v.currentTime)) > 1,
      "Seek failed",
    );
  });
  await check("Fullscreen enter / exit", async () => {
    await p
      .getByRole("button", { name: "Pantalla completa", exact: true })
      .click();
    await p.waitForFunction(() => !!document.fullscreenElement);
    await screenshot(p, "fullscreen");
    await p
      .getByRole("button", { name: "Salir de pantalla completa", exact: true })
      .click();
    await p.waitForFunction(() => !document.fullscreenElement);
  });
  await check("Hide chat / expand / restore", async () => {
    const before = await p
      .locator(".player-frame")
      .evaluate((e) => e.clientWidth);
    await p.getByRole("button", { name: "Ocultar chat lateral" }).click();
    assert(!(await p.locator(".chat-card").count()), "Chat remains");
    const after = await p
      .locator(".player-frame")
      .evaluate((e) => e.clientWidth);
    assert(after > before, "Player not expanded");
    assert(
      await p.evaluate(
        () => document.documentElement.scrollHeight <= innerHeight + 1,
      ),
      "Hidden chat adds scroll",
    );
    await screenshot(p, "chat-hidden");
    await p
      .getByRole("button", { name: "Mostrar chat", exact: true })
      .first()
      .click();
    assert((await p.locator(".chat-card").count()) === 1, "Restore failed");
    return { before, after };
  });
  await check("Chat demo / unconfirmed links", async () => {
    await p
      .getByLabel("Mensaje de prueba local")
      .fill("Mensaje QA <b>local</b>");
    await p.getByRole("button", { name: "Enviar mensaje local" }).click();
    assert(
      (await p
        .locator(".chat-message")
        .filter({ hasText: "Mensaje QA <b>local</b>" })
        .count()) === 1,
      "Local message",
    );
    assert(
      !(await p
        .locator(".chat-messages b")
        .filter({ hasText: /^local$/ })
        .count()),
      "Message not escaped",
    );
    for (const b of await p.locator(".support-button").all())
      assert(await b.isDisabled(), "Unconfirmed URL enabled");
  });
  await check("Keyboard / reduced motion", async () => {
    await p.reload({ waitUntil: "networkidle" });
    await p.keyboard.press("Tab");
    assert(
      (await p.locator(":focus").textContent()) === "Saltar al reproductor",
      "Skip link",
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert(!(await p.locator(".petals").count()), "Decorations remain");
  });
  const perf = await p.evaluate(() => ({
    domNodes: document.querySelectorAll("*").length,
    resourceBytes: performance
      .getEntriesByType("resource")
      .reduce((n, r) => n + r.transferSize, 0),
  }));
  await context.close();
  for (const mode of ["offline", "loading", "error"]) {
    const { context, p } = await fresh(
      { width: 1920, height: 1080 },
      "?demo=" + mode,
    );
    await check("State " + mode, async () => {
      if (mode === "offline")
        assert(
          !(await p.locator("video").count()) &&
            (await p.getByText("Fuera de directo").count()) === 1,
          "Offline incorrect",
        );
      else if (mode === "loading")
        assert(
          (await p
            .getByRole("status")
            .filter({ hasText: "Cargando video" })
            .count()) === 1,
          "Loading absent",
        );
      else assert((await p.getByRole("alert").count()) === 1, "Error absent");
      await screenshot(p, mode);
      if (mode === "offline") {
        const a = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa"])
          .analyze();
        assert(!a.violations.length, "Offline accessibility");
      }
    });
    await context.close();
  }
  await check("Real media error / retry", async () => {
    const c = await browser.newContext(),
      q = await c.newPage();
    await q.route("**/media/sakura-demo.webm", (r) =>
      r.fulfill({ status: 404, body: "Expected QA missing video" }),
    );
    await q.goto(base, { waitUntil: "networkidle" });
    await q.getByRole("alert").waitFor();
    await q.unroute("**/media/sakura-demo.webm");
    await q.getByRole("button", { name: "Volver a cargar" }).click();
    await q.getByRole("button", { name: "Reproducir", exact: true }).click();
    await q.waitForFunction(
      () => document.querySelector("video").currentTime > 0.2,
    );
    await c.close();
  });
  await check("Constrained CPU playback", async () => {
    const c = await browser.newContext(),
      q = await c.newPage(),
      cdp = await c.newCDPSession(q);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await q.goto(base, { waitUntil: "networkidle" });
    await q.getByRole("button", { name: "Reproducir", exact: true }).click();
    await q.waitForFunction(
      () => document.querySelector("video").currentTime > 0.2,
    );
    const quality = await q.locator("video").evaluate((v) => ({
      frames: v.getVideoPlaybackQuality().totalVideoFrames,
      dropped: v.getVideoPlaybackQuality().droppedVideoFrames,
    }));
    await c.close();
    return quality;
  });
  await check("Console / resources / network", async () => {
    assert(!errors.length, JSON.stringify(errors));
    assert(!badResources.length, JSON.stringify(badResources));
    assert(!external.length, JSON.stringify(external));
    return { errors: 0, badResources: 0, external: 0 };
  });
  await fs.writeFile(
    output + "/results.json",
    JSON.stringify(
      {
        utc: new Date().toISOString(),
        browser: "Installed Microsoft Edge / Chromium",
        results,
        a11y,
        errors,
        badResources,
        external,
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
