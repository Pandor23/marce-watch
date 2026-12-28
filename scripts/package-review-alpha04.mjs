import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
const root = process.cwd();
const sha = execFileSync("git", ["rev-parse", "HEAD"], {
  encoding: "utf8",
}).trim();
const branch = execFileSync("git", ["branch", "--show-current"], {
  encoding: "utf8",
}).trim();
const stage = path.join(root, ".local", "review-alpha04-" + sha.slice(0, 7));
await fs.mkdir(stage, { recursive: true });
const files = execFileSync("git", ["ls-files"], { encoding: "utf8" })
  .trim()
  .split("\n")
  .filter(
    (f) =>
      !f.startsWith(".local/") && !f.startsWith(".env") && !f.endsWith(".zip"),
  );
async function walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) await walk(f);
    else files.push(f.replaceAll("\\", "/"));
  }
}
await walk("dist");
const manifest = [];
for (const f of files) {
  const dest = path.join(stage, f);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  const b = await fs.readFile(f);
  await fs.writeFile(dest, b);
  manifest.push({
    file: f,
    bytes: b.length,
    sha256: crypto.createHash("sha256").update(b).digest("hex"),
  });
}
await fs.writeFile(
  path.join(stage, "GIT_CHECKPOINT.txt"),
  `MARCE WATCH Alpha 0.4\nCheckpoint: ${sha}\nBranch: ${branch}\nBaseline: f250732\nNo push / no deployment. Production remains Alpha 0.3.\n24 application tests passed; external chat integration PARTIAL.\nAuthentication, sending, real-time messages, emotes and badges remain unverified.\nCurrent report: MARCE_WATCH_ALPHA_04_REPORT.md\n`,
);
await fs.writeFile(
  path.join(stage, "REVIEW_MANIFEST.json"),
  JSON.stringify({ checkpoint: sha, branch, files: manifest }, null, 2),
);
console.log(JSON.stringify({ stage, files: manifest.length, checkpoint: sha }));
