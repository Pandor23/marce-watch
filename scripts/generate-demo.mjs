import fs from "node:fs/promises";
import { chromium } from "playwright";
const edge =
  process.env.MARCE_BROWSER ||
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: edge, headless: true });
try {
  const page = await browser.newPage();
  const svg = await fs.readFile("public/art/sakura-night.svg", "utf8");
  await page.setContent('<canvas width="960" height="540"></canvas>');
  const data = await page.evaluate(async (svg) => {
    const canvas = document.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const image = new Image();
    image.src =
      "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
    await image.decode();
    const stream = canvas.captureStream(20);
    const type = ["video/webm;codecs=vp9", "video/webm;codecs=vp8"].find((t) =>
      MediaRecorder.isTypeSupported(t),
    );
    if (!type) throw Error("WebM encoder unavailable");
    const recorder = new MediaRecorder(stream, {
      mimeType: type,
      videoBitsPerSecond: 500000,
    });
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    const done = new Promise((resolve) => (recorder.onstop = resolve));
    let frame = 0;
    function draw() {
      ctx.drawImage(image, 0, 0, 960, 540);
      for (let i = 0; i < 12; i++) {
        const x = ((i * 97 + frame * 0.6) % 1000) - 20,
          y = ((i * 71 + frame * 1.8) % 590) - 25;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(i + frame * 0.014);
        ctx.fillStyle = "rgba(255,181,223,.65)";
        ctx.beginPath();
        ctx.ellipse(0, 0, 2, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      frame++;
    }
    draw();
    recorder.start();
    const timer = setInterval(draw, 50);
    await new Promise((r) => setTimeout(r, 8000));
    clearInterval(timer);
    recorder.stop();
    await done;
    stream.getTracks().forEach((t) => t.stop());
    const bytes = new Uint8Array(
      await new Blob(chunks, { type: "video/webm" }).arrayBuffer(),
    );
    let s = "";
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s);
  }, svg);
  await fs.writeFile(
    "public/media/sakura-demo.webm",
    Buffer.from(data, "base64"),
  );
  console.log(
    "Original silent WebM created:",
    Buffer.from(data, "base64").length,
    "bytes",
  );
} finally {
  await browser.close();
}
