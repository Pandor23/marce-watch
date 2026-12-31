import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  inspectPaths,
  credentialShaped,
} from "./verify-repository-hygiene.mjs";
import { inspectArtifact } from "./verify-pages-artifact.mjs";
const manifest = JSON.parse(
  fs.readFileSync(".github/pages-assets-manifest.json", "utf8"),
);
const approved = new Set(
  manifest.files
    .filter((f) => !f.file.startsWith("assets/") && f.file !== "index.html")
    .map((f) => "public/" + f.file),
);
const good = ["src/main.tsx", ".github/workflows/pages.yml", ...approved];
let checks = 0;
const check = (name, value) => {
  assert.ok(value, name);
  checks++;
};
check(
  "production source and approved resources accepted",
  inspectPaths(good, approved).length === 0,
);
const forbidden = [
  "qa/result.json",
  "lab/stream.mjs",
  "vendor/lab.mjs",
  "node_modules/x/index.js",
  "tmp-browser-profile/Default/Cookies",
  "src/profiles/state.json",
  "docs/screenshots/capture.png",
  "capture.mp4",
  "public/media/capture.webm",
  "backup.zip",
  "backup.bundle",
  "key.dpapi",
  "trace.har",
  ".env",
  "src/auth-state.json",
  "docs/service.json",
  "dist/index.html",
  "src/extra.js.map",
  "extra.bin",
  "scripts/movie.avi",
];
for (const p of forbidden)
  check(
    "repository rejects " + p,
    inspectPaths([...good, p], approved).length > 0,
  );
check(
  "missing required public resource rejected",
  inspectPaths(
    good.filter((x) => x !== "public/media/sakura-demo.webm"),
    approved,
  ).length > 0,
);
check(
  "TypeScript is not mistaken for MPEG-TS",
  inspectPaths([...good, "src/hooks/example.ts"], approved).length === 0,
);
const ignored = forbidden.filter(
  (p) =>
    ![
      "src/extra.js.map",
      "extra.bin",
      "scripts/movie.avi",
      "vendor/lab.mjs",
    ].includes(p),
);
const actualIgnored = execFileSync(
  "git",
  ["check-ignore", "--no-index", "--stdin"],
  { input: ignored.join("\n") + "\n", encoding: "utf8" },
)
  .trim()
  .split("\n");
check(
  "ignore rules cover temporary and sensitive paths",
  ignored.every((p) => actualIgnored.includes(p)),
);
let approvedIgnored = false;
try {
  execFileSync(
    "git",
    [
      "check-ignore",
      "--no-index",
      "public/media/sakura-demo.webm",
      "src/main.tsx",
    ],
    { stdio: "pipe" },
  );
  approvedIgnored = true;
} catch (e) {
  if (e.status !== 1) throw e;
}
check("approved media and source remain trackable", !approvedIgnored);
check(
  "credential rule identifies shaped dummy data",
  credentialShaped("gh" + "p_" + "A".repeat(36)),
);
fs.mkdirSync(".local", { recursive: true });
const base = fs.mkdtempSync(path.resolve(".local/cleanup-guards-"));
const artifact = path.join(base, "artifact"),
  safe = path.join(base, "safe");
function remove(p) {
  const full = path.resolve(p);
  if (!full.startsWith(base + path.sep) && full !== base)
    throw Error("Unsafe fixture cleanup refused");
  fs.rmSync(full, { recursive: true, force: true });
}
const entries = [
  {
    file: "index.html",
    body: Buffer.from("<!doctype html><title>authorized fixture</title>"),
  },
  {
    file: "assets/main.js",
    body: Buffer.from('console.log("authorized fixture");'),
  },
];
const description = () => ({
  files: entries.map((e) => ({
    file: e.file,
    bytes: e.body.length,
    sha256: crypto.createHash("sha256").update(e.body).digest("hex"),
  })),
});
function reset() {
  remove(artifact);
  fs.mkdirSync(path.join(artifact, "assets"), { recursive: true });
  for (const e of entries)
    fs.writeFileSync(path.join(artifact, e.file), e.body);
}
try {
  reset();
  check(
    "clean artifact accepted",
    inspectArtifact(artifact, description()).length === 0,
  );
  const variant = description();
  const html = Buffer.concat([entries[0].body, Buffer.from("\n")]);
  variant.files[0].publishedBytes = html.length;
  variant.files[0].publishedSha256 = crypto
    .createHash("sha256")
    .update(html)
    .digest("hex");
  fs.writeFileSync(path.join(artifact, "index.html"), html);
  check(
    "only explicitly recorded published HTML variant accepted",
    inspectArtifact(artifact, variant).length === 0,
  );
  for (const p of ["qa/result.json", "assets/main.js.map", "recording.webm"]) {
    reset();
    fs.mkdirSync(path.dirname(path.join(artifact, p)), { recursive: true });
    fs.writeFileSync(path.join(artifact, p), "fixture");
    check(
      "artifact rejects " + p,
      inspectArtifact(artifact, description()).length > 0,
    );
  }
  reset();
  fs.appendFileSync(path.join(artifact, "assets/main.js"), "change");
  check(
    "changed approved resource rejected",
    inspectArtifact(artifact, description()).some(
      (x) => x.reason === "approved-content-changed",
    ),
  );
  reset();
  fs.unlinkSync(path.join(artifact, "index.html"));
  check(
    "missing artifact rejected",
    inspectArtifact(artifact, description()).some(
      (x) => x.reason === "missing-approved-artifact",
    ),
  );
  reset();
  const text = "gh" + "p_" + "A".repeat(36);
  fs.writeFileSync(path.join(artifact, "assets/main.js"), text);
  const desc = description();
  desc.files[1] = {
    file: "assets/main.js",
    bytes: Buffer.byteLength(text),
    sha256: crypto.createHash("sha256").update(text).digest("hex"),
  };
  check(
    "credential shaped file rejected even with matching hash",
    inspectArtifact(artifact, desc).some(
      (x) => x.reason === "credential-shaped-content",
    ),
  );
  reset();
  fs.mkdirSync(safe, { recursive: true });
  fs.symlinkSync(safe, path.join(artifact, "junction"), "junction");
  check(
    "artifact links rejected without traversal",
    inspectArtifact(artifact, description()).some(
      (x) => x.reason === "artifact-link",
    ),
  );
  reset();
  check(
    "manifest path traversal rejected",
    inspectArtifact(artifact, {
      files: [{ file: "../outside", bytes: 0, sha256: "0".repeat(64) }],
    }).some((x) => x.reason === "invalid-manifest-path"),
  );
} finally {
  remove(base);
}
console.log(
  "Cleanup guard tests PASS: " + checks + " checks; fixture residue removed.",
);
