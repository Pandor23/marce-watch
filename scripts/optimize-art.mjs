import fs from "node:fs/promises";
import { chromium } from "playwright";
const b = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
try {
  const p = await b.newPage();
  await p.setContent("<canvas/>");
  for (const [input, output, maxWidth] of [
    [
      ".local/sakura-header-original.png",
      "public/art/sakura-header.webp",
      1920,
    ],
    [
      ".local/sakura-environment-original.png",
      "public/art/sakura-environment.webp",
      1920,
    ],
    [".local/sakura-corner-original.png", "public/art/sakura-corner.webp", 800],
  ]) {
    const data = (await fs.readFile(input)).toString("base64");
    const result = await p.evaluate(
      async ({ data, maxWidth }) => {
        const img = new Image();
        img.src = "data:image/png;base64," + data;
        await img.decode();
        const c = document.querySelector("canvas");
        c.width = Math.min(maxWidth, img.width);
        c.height = Math.round((img.height * c.width) / img.width);
        const x = c.getContext("2d");
        x.drawImage(img, 0, 0, c.width, c.height);
        return {
          data: c.toDataURL("image/webp", 0.86).split(",")[1],
          width: c.width,
          height: c.height,
          cornerAlpha: x.getImageData(c.width - 1, 0, 1, 1).data[3],
        };
      },
      { data, maxWidth },
    );
    await fs.writeFile(output, Buffer.from(result.data, "base64"));
    console.log(
      JSON.stringify({
        output,
        width: result.width,
        height: result.height,
        alpha: result.cornerAlpha,
        bytes: Buffer.from(result.data, "base64").length,
      }),
    );
  }
} finally {
  await b.close();
}
