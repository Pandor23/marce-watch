import fs from "node:fs/promises";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
const baseline = "b6866ec",
  scope = [
    "src",
    "public",
    "index.html",
    "vite.config.ts",
    "tsconfig.json",
    "package.json",
    "package-lock.json",
  ];
const git = (args) => execFileSync("git", args, { encoding: "utf8" });
const changed = git(["diff", baseline, "--name-only", "--", ...scope])
  .trim()
  .split("\n")
  .filter(Boolean);
const before = git(["show", baseline + ":src/styles.css"]),
  after = await fs.readFile("src/styles.css", "utf8");
const collect = (s, re) =>
  [...s.matchAll(re)].map((x) => x[0].toLowerCase()).sort();
const colorsBefore = collect(before, /#[0-9a-f]{3,8}\b/gi),
  colorsAfter = collect(after, /#[0-9a-f]{3,8}\b/gi);
const fontBefore = collect(before, /font-family\s*:[^;]+;/g),
  fontAfter = collect(after, /font-family\s*:[^;]+;/g);
const artBefore = collect(before, /url\([^)]*\)/g),
  artAfter = collect(after, /url\([^)]*\)/g);
const files = git(["ls-tree", "-r", "--name-only", baseline, "--", ...scope])
  .trim()
  .split("\n");
const result = {
  baseline,
  changedRuntimeFiles: changed,
  protectedFiles: files.filter((f) => f !== "src/styles.css").length,
  onlyAuthorizedCSS: changed.every((f) => f === "src/styles.css"),
  paletteUnchanged:
    JSON.stringify(colorsBefore) === JSON.stringify(colorsAfter),
  fontFamiliesUnchanged:
    JSON.stringify(fontBefore) === JSON.stringify(fontAfter),
  artReferencesUnchanged:
    JSON.stringify(artBefore) === JSON.stringify(artAfter),
  publicAssetsUnchanged: !changed.some((f) => f.startsWith("public/")),
  playerAndLogoUnchanged: !changed.some((f) => /Player|Brand/.test(f)),
  authenticationCodeUnchanged: !changed.some((f) => /Chat|config/.test(f)),
};
result.pass = Object.entries(result)
  .filter(([k]) => /Unchanged$|onlyAuthorizedCSS/.test(k))
  .every(([, v]) => v === true);
await fs.writeFile(
  "qa/alpha-04-responsive/integrity.json",
  JSON.stringify(result, null, 2),
);
console.log(JSON.stringify(result));
if (!result.pass) process.exitCode = 1;
