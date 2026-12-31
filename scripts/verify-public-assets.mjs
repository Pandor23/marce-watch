import fs from "node:fs/promises";
import crypto from "node:crypto";
const base = "https://pandor23.github.io/marce-watch/";
const manifest = JSON.parse(
  await fs.readFile(".github/pages-assets-manifest.json", "utf8"),
);
const results = [];
for (const item of manifest.files) {
  const r = await fetch(base + item.file, {
    redirect: "error",
    signal: AbortSignal.timeout(20000),
  });
  const b = Buffer.from(await r.arrayBuffer());
  const sha256 = crypto.createHash("sha256").update(b).digest("hex");
  const match =
    r.ok &&
    ((sha256 === item.sha256 && b.length === item.bytes) ||
      (item.publishedSha256 &&
        sha256 === item.publishedSha256 &&
        b.length === item.publishedBytes));
  results.push({
    file: item.file,
    status: r.status,
    bytes: b.length,
    match: !!match,
  });
}
const report = {
  pass: results.every((r) => r.match),
  files: results,
  totalBytes: results.reduce((s, r) => s + r.bytes, 0),
};
console.log(JSON.stringify(report));
if (!report.pass) process.exitCode = 1;
