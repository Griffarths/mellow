// After the static export: English goes to the root (it has no prefix), and
// the permanent redirects of next.config.ts become Cloudflare's _redirects.
import fs from "node:fs";
import path from "node:path";
const OUT = "out";
for (const name of fs.readdirSync(path.join(OUT, "en"))) {
  const to = path.join(OUT, name);
  if (fs.existsSync(to) && fs.statSync(to).isDirectory()) fs.cpSync(path.join(OUT, "en", name), to, { recursive: true });
  else { fs.rmSync(to, { force: true }); fs.renameSync(path.join(OUT, "en", name), to); }
}
fs.rmSync(path.join(OUT, "en"), { recursive: true });
fs.renameSync(path.join(OUT, "en.html"), path.join(OUT, "index.html"));
fs.renameSync(path.join(OUT, "en.txt"), path.join(OUT, "index.txt"));
fs.rmSync(path.join(OUT, "_not-found"), { recursive: true, force: true });
for (const f of ["_not-found.html", "_not-found.txt"]) fs.rmSync(path.join(OUT, f), { force: true });
const pairs = [...fs.readFileSync("next.config.ts", "utf8").matchAll(/^\s+\["(\/[^"]+)", "(\/[^"]+)"\],/gm)];
fs.writeFileSync(path.join(OUT, "_redirects"), pairs.filter((m) => !m[1].startsWith("/en/")).map((m) => `${m[1]} ${m[2]} 301`).join("\n") + "\n");
// The trial address (….workers.dev) is a copy of the site: kept out of search engines.
fs.writeFileSync(path.join(OUT, "_headers"), "https://:name.:account.workers.dev/*\n  X-Robots-Tag: noindex\n");
const files = fs.readdirSync(OUT, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).length;
console.log(`static-site: ${files} files, ${pairs.length} redirects`);
