import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
const checks = [];
function assert(v, m) {
  if (!v) throw Error(m);
}
const base = "http://127.0.0.1:4174/marce-watch/";
const r = await fetch(base);
assert(r.ok, "Portable page failed");
const text = await r.text();
assert(text.includes("/marce-watch/assets/"), "Base path missing");
checks.push({ name: "Portable compiled page and base path", status: "PASS" });
const range = await fetch(base + "media/sakura-demo.webm", {
  headers: { Range: "bytes=100-199" },
});
assert(range.status === 206, "Range response missing");
assert((await range.arrayBuffer()).byteLength === 100, "Range length");
checks.push({ name: "Portable video byte-range support", status: "PASS" });
const head = await fetch(base + "media/sakura-demo.webm", { method: "HEAD" });
assert(
  head.ok && head.headers.get("content-type") === "video/webm",
  "HEAD MIME",
);
checks.push({ name: "Portable HEAD and WebM MIME", status: "PASS" });
const b = await chromium.launch({
  executablePath:
    process.env.MARCE_BROWSER ||
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
try {
  const p = await b.newPage();
  await p.goto(base, { waitUntil: "networkidle" });
  await p.getByRole("button", { name: "Reproducir", exact: true }).click();
  await p.waitForFunction(
    () => document.querySelector("video").currentTime > 0.2,
  );
  checks.push({ name: "Portable actual video playback", status: "PASS" });
} finally {
  await b.close();
}
const gallery = await fs.readFile("qa/alpha-021/gallery.html", "utf8");
for (const m of gallery.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (m[1].startsWith("http")) continue;
  await fs.access(path.resolve("qa/alpha-021", m[1]));
}
checks.push({ name: "All gallery file links exist", status: "PASS" });
const { getKickChatUrl } = await import("../src/config/chat.ts");
assert(
  getKickChatUrl(null) === null && getKickChatUrl("../invalid") === null,
  "Invalid chat channel accepted",
);
assert(
  getKickChatUrl("qa_placeholder") ===
    "https://chat.kick.cx/embed/qa_placeholder?readonly=true",
  "Chat URL mismatch",
);
checks.push({
  name: "Public chat URL validation, no remote request",
  status: "PASS",
});
const audit = JSON.parse(
  (await fs.readFile("qa/dependency-audit.json", "utf8")).replace(
    /^\uFEFF/,
    "",
  ),
);
assert(audit.metadata.vulnerabilities.total === 0, "Known advisories");
checks.push({
  name: "npm audit all dependencies",
  status: "PASS",
  advisories: 0,
});
await fs.writeFile(
  "qa/alpha-021/delivery-checks.json",
  JSON.stringify({ utc: new Date().toISOString(), checks }, null, 2),
);
console.log(JSON.stringify(checks));
