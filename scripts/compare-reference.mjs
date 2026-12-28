import fs from "node:fs/promises";
import { chromium } from "playwright";
const browser = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1672, height: 941 },
    deviceScaleFactor: 1,
  });
  await page.goto("http://127.0.0.1:4173/marce-watch/", {
    waitUntil: "networkidle",
  });
  await page.screenshot({
    path: "qa/alpha-021/screenshots/reference-1672.png",
  });
  const actual = await page.evaluate(() =>
    Object.fromEntries(
      [
        ["player", ".player-frame"],
        ["chat", ".chat-card"],
        ["kick", ".support-button:first-child"],
        ["patreon", ".support-button:last-child"],
      ].map(([k, s]) => {
        const r = document.querySelector(s).getBoundingClientRect();
        return [k, { x: r.x, y: r.y, width: r.width, height: r.height }];
      }),
    ),
  );
  const reference = {
    player: { x: 20, y: 144, width: 1192, height: 618 },
    chat: { x: 1226, y: 144, width: 435, height: 621 },
    kick: { x: 174, y: 792, width: 524, height: 90 },
    patreon: { x: 738, y: 792, width: 534, height: 90 },
  };
  const differences = Object.fromEntries(
    Object.keys(actual).map((k) => [
      k,
      Object.fromEntries(
        Object.keys(actual[k]).map((p) => [
          p,
          Math.round((actual[k][p] - reference[k][p]) * 100) / 100,
        ]),
      ),
    ]),
  );
  await fs.writeFile(
    "qa/alpha-021/reference-geometry.json",
    JSON.stringify(
      {
        viewport: { width: 1672, height: 941 },
        method:
          "Reference rectangles estimated from visible borders in user-supplied image; output rectangles measured in browser.",
        reference,
        actual,
        differences,
      },
      null,
      2,
    ),
  );
  const html =
    '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MARCE WATCH — comparación con referencia</title><style>body{margin:0;background:#100c18;color:#f8e8ff;font:16px/1.6 system-ui}header{padding:20px}h1{font-size:23px;font-weight:500;margin:0}p{color:#c7afd1}a{color:#ffb5df}.comparison{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px}figure{margin:0;min-width:0}figcaption{padding:8px;font-weight:600}img{display:block;width:100%;height:auto}@media(max-width:900px){.comparison{grid-template-columns:1fr}}</style><header><h1>Referencia oficial / Alpha 0.2.1</h1><p>Comparación al mismo tamaño: 1672 × 941. El anime, la cámara y los mensajes son ilustrativos en la referencia. La implementación usa un clip original de prueba, chat demo e identidad gráfica independiente.</p><a href="http://127.0.0.1:4173/marce-watch/">Abrir página local</a></header><div class="comparison"><figure><figcaption>Referencia oficial del usuario</figcaption><img src="../../docs/references/official-alpha-021.png" alt="Referencia oficial Sakura Neon"></figure><figure><figcaption>Implementación funcional · video original de prueba</figcaption><img src="screenshots/reference-1672.png" alt="Captura real de la página implementada"></figure></div></html>';
  await fs.writeFile("qa/alpha-021/comparison.html", html);
  await page.setViewportSize({ width: 1672, height: 650 });
  await page.goto(
    "file:///" +
      process.cwd().replaceAll("\\", "/") +
      "/qa/alpha-021/comparison.html",
  );
  await page.screenshot({
    path: "qa/alpha-021/reference-comparison.png",
    fullPage: true,
  });
  console.log(JSON.stringify({ actual, differences }));
} finally {
  await browser.close();
}
