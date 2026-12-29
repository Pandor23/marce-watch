import fs from "node:fs";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
const manifest = JSON.parse(
  fs.readFileSync("qa/alpha-04-publication/approved-design-manifest.json", "utf8"),
);
const actual = execFileSync(
  "git",
  ["ls-tree", "-r", "--name-only", "HEAD", "--", ...manifest.paths],
  { encoding: "utf8" },
)
  .trim()
  .split("\n");
const expected = manifest.files.map((x) => x.file);
const problems = [];
for (const name of actual)
  if (!expected.includes(name))
    problems.push("Unexpected approved-scope file: " + name);
for (const f of manifest.files) {
  try {
    const b = execFileSync("git", ["show", "HEAD:" + f.file], {
      maxBuffer: 10000000,
      stdio: ["ignore", "pipe", "pipe"],
    });
    const hash = crypto.createHash("sha256").update(b).digest("hex");
    if (hash !== f.sha256) problems.push("Content changed: " + f.file);
  } catch {
    problems.push("Missing: " + f.file);
  }
}
try {
  execFileSync(
    "git",
    ["diff", "--exit-code", "HEAD", "--", ...manifest.paths],
    { stdio: "pipe" },
  );
} catch {
  problems.push("Uncommitted changes in approved design scope");
}
const untracked = execFileSync(
  "git",
  ["ls-files", "--others", "--exclude-standard", "--", ...manifest.paths],
  { encoding: "utf8" },
).trim();
if (untracked) problems.push("Untracked files in approved design scope");
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    JSON.stringify({
      status: "APPROVED_DESIGN_UNCHANGED",
      approvedCommit: manifest.approvedCommit,
      files: manifest.files.length,
    }),
  );
