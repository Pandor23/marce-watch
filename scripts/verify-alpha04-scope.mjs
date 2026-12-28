import fs from "node:fs";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
const baseline = "f250732";
const allowed = [
  "src/components/Chat.tsx",
  "src/config/chat.ts",
  "src/config/site.ts",
];
const scope = [
  "src",
  "public",
  "index.html",
  "vite.config.ts",
  "tsconfig.json",
  "package.json",
  "package-lock.json",
];
const changed = execFileSync(
  "git",
  ["diff", baseline, "--name-only", "--", ...scope],
  { encoding: "utf8" },
)
  .trim()
  .split("\n")
  .filter(Boolean);
const unexpected = changed.filter((p) => !allowed.includes(p));
const protectedPaths = execFileSync(
  "git",
  ["ls-tree", "-r", "--name-only", baseline, "--", ...scope],
  { encoding: "utf8" },
)
  .trim()
  .split("\n")
  .filter((p) => !allowed.includes(p));
const report = {
  baseline,
  allowed,
  changed,
  protectedFiles: protectedPaths.length,
  unexpected,
  pass: unexpected.length === 0,
  css: crypto
    .createHash("sha256")
    .update(fs.readFileSync("src/styles.css"))
    .digest("hex"),
};
fs.writeFileSync(
  "qa/alpha-04/design-scope.json",
  JSON.stringify(report, null, 2) + "\n",
);
console.log(JSON.stringify(report));
if (!report.pass) process.exitCode = 1;
