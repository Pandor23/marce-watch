import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { credentialShaped } from "./verify-repository-hygiene.mjs";
export function inspectArtifact(directory, manifest) {
  const root = path.resolve(directory),
    problems = [],
    actual = [];
  if (fs.lstatSync(root).isSymbolicLink())
    return [{ path: ".", reason: "artifact-root-link" }];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name),
        rel = path.relative(root, p).split(path.sep).join("/");
      if (e.isSymbolicLink()) {
        problems.push({ path: rel, reason: "artifact-link" });
        continue;
      }
      if (e.isDirectory()) walk(p);
      else if (e.isFile()) actual.push(rel);
      else problems.push({ path: rel, reason: "special-file" });
    }
  };
  walk(root);
  const expected = new Map();
  for (const f of manifest.files) {
    if (
      !f.file ||
      f.file.includes("\\") ||
      path.posix.normalize(f.file) !== f.file ||
      f.file.startsWith("/") ||
      f.file.split("/").includes("..") ||
      expected.has(f.file)
    ) {
      problems.push({ path: "manifest", reason: "invalid-manifest-path" });
      continue;
    }
    expected.set(f.file, f);
  }
  for (const p of actual) {
    const f = expected.get(p);
    if (!f) {
      problems.push({ path: p, reason: "unapproved-artifact-file" });
      continue;
    }
    const body = fs.readFileSync(path.join(root, p));
    const sha = crypto.createHash("sha256").update(body).digest("hex");
    const exact = body.length === f.bytes && sha === f.sha256;
    const publishedHtml =
      p === "index.html" &&
      f.publishedSha256 &&
      body.length === f.publishedBytes &&
      sha === f.publishedSha256;
    if (!exact && !publishedHtml)
      problems.push({ path: p, reason: "approved-content-changed" });
    if (
      /\.(?:html|js|css|svg|txt|json)$/.test(p) &&
      credentialShaped(body.toString("utf8"))
    )
      problems.push({ path: p, reason: "credential-shaped-content" });
  }
  for (const p of expected.keys())
    if (!actual.includes(p))
      problems.push({ path: p, reason: "missing-approved-artifact" });
  return problems;
}
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const manifest = JSON.parse(
    fs.readFileSync(".github/pages-assets-manifest.json", "utf8"),
  );
  const problems = inspectArtifact("dist", manifest);
  if (problems.length) {
    for (const p of problems) console.error(p.reason + ": " + p.path);
    process.exitCode = 1;
  } else
    console.log(
      "Pages artifact PASS: " +
        manifest.files.length +
        " approved files; exact SHA-256.",
    );
}
