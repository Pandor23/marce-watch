import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
const root = process.cwd(),
  files = [];
const excluded = new Set([
  "MARCE_WATCH_ALPHA_02_REPORT.md",
  "MARCE_WATCH_QA.md",
  "GIT_CHECKPOINT.txt",
]);
async function walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", ".local"].includes(e.name)) continue;
    const p = path.join(dir, e.name),
      relative = path.relative(root, p).replaceAll("\\", "/");
    if (
      relative === "qa/screenshots" ||
      [
        "qa/results.json",
        "qa/gallery.html",
        "qa/delivery-checks.json",
      ].includes(relative)
    )
      continue;
    if (e.isDirectory()) await walk(p);
    else if (
      !e.name.endsWith(".zip") &&
      !e.name.endsWith(".sha256") &&
      !e.name.endsWith(".log") &&
      !excluded.has(e.name) &&
      !e.name.includes("reference-first")
    )
      files.push(relative);
  }
}
await walk(root);
const sha = execFileSync("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim(),
  branch = execFileSync("git", ["branch", "--show-current"], {
    encoding: "utf8",
  }).trim();
const stage = path.join(
  root,
  ".local",
  "review-package-021-" + sha.slice(0, 7),
);
await fs.mkdir(stage, { recursive: true });
for (const f of files) {
  const dest = path.join(stage, f);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.copyFile(path.join(root, f), dest);
}
await fs.writeFile(
  path.join(stage, "GIT_CHECKPOINT.txt"),
  `Branch: ${branch}\nCheckpoint: ${sha}\nPrevious checkpoint: 7890fa9 / alpha-0.2-review preserved.\nNo push or production deployment.\n`,
);
const hashes = [];
for (const f of [...files, "GIT_CHECKPOINT.txt"]) {
  const b = await fs.readFile(path.join(stage, f));
  hashes.push({
    file: f,
    bytes: b.length,
    sha256: crypto.createHash("sha256").update(b).digest("hex"),
  });
}
await fs.writeFile(
  path.join(stage, "REVIEW_MANIFEST.json"),
  JSON.stringify({ checkpoint: sha, branch, files: hashes }, null, 2),
);
console.log(JSON.stringify({ stage, files: hashes.length, checkpoint: sha }));
