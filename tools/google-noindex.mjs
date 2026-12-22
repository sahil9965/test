// Google-only noindex switch (Sahil, 22 Dec 2026: "remove them from google completely for now ... let them rely on" Bing
// and ChatGPT). Controlled by "google_noindex" in tools/index-plan.json. When "on" is true, every page of every live tool
// that is not hidden, plus the hub (tools.roohsites.com), gets <meta name="googlebot" content="noindex">, and every path gets
// the header "X-Robots-Tag: googlebot: noindex" (covers PDFs and images too). Only Googlebot reads these: Bingbot,
// OAI-SearchBot, GPTBot and ChatGPT-User keep indexing; robots.txt and sitemaps are not touched, so Google can still
// crawl and see the noindex. Hidden tools are skipped (already noindex for every crawler). roohsites.com, booking and the
// salon pages live outside sites/ and are never touched.
// Undo: set "on" to false, run `node tools/google-noindex.mjs`, commit and push to the live branch.
// Usage: node tools/google-noindex.mjs   (finalize.mjs runs it too, so new pages follow the switch)
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const plan = JSON.parse(readFileSync(join(root, "tools", "index-plan.json"), "utf8"));
const on = plan.google_noindex?.on === true;
const slugs = JSON.parse(readFileSync(join(root, "sites.json"), "utf8"))
  .filter(s => s.live !== false && !plan.hidden.includes(s.slug)).map(s => s.slug).concat("hub");
const META = '<meta name="googlebot" content="noindex">';
const META_RE = /<meta name="googlebot" content="noindex">\n?/g;
const HEADER = { key: "X-Robots-Tag", value: "googlebot: noindex" };
const walk = d => readdirSync(d).flatMap(f => {
  const p = join(d, f);
  if (f === "node_modules" || f === "api" || f.startsWith(".")) return [];
  return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
});
let pages = 0, files = 0;
for (const slug of slugs) {
  const dir = join(root, "sites", slug);
  if (!existsSync(join(dir, "index.html"))) continue;
  for (const f of walk(dir)) {
    const html = readFileSync(f, "utf8");
    let next = html.replace(META_RE, "");
    if (on) {
      const robots = next.match(/<meta[^>]+name=["']robots["'][^>]*>\n?/i);
      const at = robots ? next.indexOf(robots[0]) + robots[0].length : next.search(/<\/head>/i);
      if (at < 0) continue;
      const nl = robots && robots[0].endsWith("\n") ? "\n" : "";
      next = next.slice(0, at) + META + nl + next.slice(at);
      pages++;
    }
    if (next !== html) { writeFileSync(f, next); files++; }
  }
  const vjPath = join(dir, "vercel.json");
  if (!existsSync(vjPath)) continue;
  const raw = readFileSync(vjPath, "utf8"), vj = JSON.parse(raw);
  const rule = (vj.headers || []).find(r => r.source === "/(.*)");
  if (!rule) { console.error(`google-noindex: sites/${slug}/vercel.json has no "/(.*)" header rule`); process.exitCode = 1; continue; }
  rule.headers = rule.headers.filter(h => !(h.key === HEADER.key && h.value === HEADER.value));
  if (on) rule.headers.push({ ...HEADER });
  const text = JSON.stringify(vj, null, 2) + "\n";
  if (text !== raw) { writeFileSync(vjPath, text); files++; }
}
console.log(`google-noindex: ${on ? "ON" : "off"}, ${pages} pages with the googlebot meta on ${slugs.length} sites; ${files} files changed`);
