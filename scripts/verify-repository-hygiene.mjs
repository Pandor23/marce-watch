import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
export function credentialShaped(text) {
  return /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|(?:AKIA|ASIA)[A-Z0-9]{16})\b|-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/.test(
    text,
  );
}
export function inspectPaths(paths, approvedPublic) {
  const problems = [];
  const roots = new Set([".github", "docs", "public", "scripts", "src"]);
  for (const p of paths) {
    const parts = p.split("/"),
      name = parts.at(-1);
    if (
      p.includes("\\") ||
      path.posix.normalize(p) !== p ||
      p.startsWith("/") ||
      parts.includes("..")
    ) {
      problems.push({ path: p, reason: "noncanonical-path" });
      continue;
    }
    if (
      parts.length === 1 &&
      !/^(?:\.gitattributes|\.gitignore|\.prettierignore|\.env\.example|README\.md|index\.html|package(?:-lock)?\.json|tsconfig\.json|vite\.config\.ts|ABRIR_MARCE_WATCH\.cmd|MARCE_WATCH_[A-Z0-9_]+\.md)$/.test(
        p,
      )
    )
      problems.push({ path: p, reason: "unapproved-root-file" });
    if (
      parts.length > 1 &&
      !p.startsWith("public/") &&
      !/\.(?:md|json|ya?ml|[cm]?js|tsx?|css|html|txt|cmd|ps1)$/.test(name)
    )
      problems.push({ path: p, reason: "non-source-file" });
    if (parts.length > 1 && !roots.has(parts[0]))
      problems.push({ path: p, reason: "nonproduction-tree" });
    if (
      parts.some(
        (x) =>
          /^(?:node_modules|dist|\.local|\.cache|qa|lab|vendor|backups|recordings|segments|hls|screenshots|captures|profiles|browser-profiles|playwright-report|test-results|coverage|obs-studio)$/i.test(
            x,
          ) || /-browser-profile$/i.test(x),
      )
    )
      problems.push({ path: p, reason: "temporary-or-lab-data" });
    if (
      (/^\.env(?:\.|$)/i.test(name) && name !== ".env.example") ||
      /^(?:Cookies(?:-journal)?|Login Data|Local State|storage[-_]?state.*\.json|auth[-_]?state.*\.json|service\.json)$/i.test(
        name,
      )
    )
      problems.push({ path: p, reason: "private-state" });
    if (
      /\.(?:zip|7z|tar|gz|bundle|sha256|log|tmp|bak|dpapi|har|pem|key|pfx|p12|exe|dll|msi|map|png|jpe?g|gif|mp4|webm|mkv|mov|m3u8|m4s)$/i.test(
        p,
      ) &&
      !approvedPublic.has(p)
    )
      problems.push({ path: p, reason: "archive-media-or-secret-file" });
    if (p.startsWith("public/") && !approvedPublic.has(p))
      problems.push({ path: p, reason: "unapproved-public-resource" });
  }
  for (const p of approvedPublic)
    if (!paths.includes(p))
      problems.push({ path: p, reason: "missing-approved-public-resource" });
  return problems;
}
export function verifyRepository() {
  const manifest = JSON.parse(
    fs.readFileSync(".github/pages-assets-manifest.json", "utf8"),
  );
  const approved = new Set(
    manifest.files
      .filter((f) => !f.file.startsWith("assets/") && f.file !== "index.html")
      .map((f) => "public/" + f.file),
  );
  const paths = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
    .split("\0")
    .filter(Boolean);
  const problems = inspectPaths(paths, approved);
  for (const p of paths) {
    const stat = fs.lstatSync(p);
    if (stat.isSymbolicLink()) {
      problems.push({ path: p, reason: "tracked-link" });
      continue;
    }
    if (
      /\.(?:json|[cm]?js|tsx?|ya?ml|md|html|css|txt|ini|env)$/.test(p) &&
      credentialShaped(fs.readFileSync(p, "utf8"))
    )
      problems.push({ path: p, reason: "credential-shaped-content" });
  }
  if (problems.length) {
    for (const p of problems) console.error(p.reason + ": " + p.path);
    throw Error("Repository hygiene failed; values suppressed");
  }
  console.log(
    "Repository hygiene PASS: " +
      paths.length +
      " tracked files; approved public resources only.",
  );
}
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  verifyRepository();
