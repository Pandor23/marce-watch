import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
const root = process.cwd();
const files = [];
async function walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", ".local"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (!e.name.endsWith(".zip") && !e.name.endsWith(".log"))
      files.push(path.relative(root, p));
  }
}
await walk(root);
const stage = path.join(root, ".local", "review-package");
await fs.mkdir(stage, { recursive: true });
for (const f of files) {
  const dest = path.join(stage, f);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.copyFile(path.join(root, f), dest);
}
const sha = execFileSync("git", ["rev-parse", "HEAD"], {
  encoding: "utf8",
}).trim();
await fs.writeFile(
  path.join(stage, "GIT_CHECKPOINT.txt"),
  `Branch: work/alpha-0.2-sakura-neon\nCheckpoint: ${sha}\nNo push or production deployment performed.\n`,
);
const hashes = [];
for (const f of files) {
  const b = await fs.readFile(path.join(stage, f));
  hashes.push({
    file: f.replaceAll("\\", "/"),
    bytes: b.length,
    sha256: crypto.createHash("sha256").update(b).digest("hex"),
  });
}
await fs.writeFile(
  path.join(stage, "REVIEW_MANIFEST.json"),
  JSON.stringify({ checkpoint: sha, files: hashes }, null, 2),
);
console.log(JSON.stringify({ stage, files: files.length, checkpoint: sha }));
