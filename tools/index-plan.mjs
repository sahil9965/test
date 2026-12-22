// Applies tools/index-plan.json (Search Console clean-up of 12 Nov 2026, hide step of 3 Dec 2026):
//  - every page of a "hidden" tool gets <meta name="robots" content="noindex,nofollow,noarchive">, its vercel.json sends
//    X-Robots-Tag: noindex, nofollow, noarchive, its sitemap.xml is removed, and its robots.txt disallows AI crawlers
//    (Googlebot and Bingbot stay allowed so they can read the noindex),
//  - pages listed under "noindex_pages" get the same,
//  - every other page keeps (or gets back) index,follow,
// then rebuilds each site's sitemap.xml (tools/sitemap.mjs skips noindex pages). The cross-site footer links come
// from the same file ("related") via tools/network.mjs. Idempotent; to undo, empty a list and run it again.
// Usage: node tools/index-plan.mjs
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, unlinkSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const plan = JSON.parse(readFileSync(join(root, "tools", "index-plan.json"), "utf8"));
const sites = JSON.parse(readFileSync(join(root, "sites.json"), "utf8")).filter(s => s.live !== false);
const walk = d => readdirSync(d).flatMap(f => {
  const p = join(d, f);
  if (f === "node_modules" || f === "api" || f.startsWith(".")) return [];
  return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
});
const ROBOTS = /<meta[^>]+name=["']robots["'][^>]*>/i;
const INDEX = '<meta name="robots" content="index,follow,max-image-preview:large">';
const NOINDEX = '<meta name="robots" content="noindex,follow">';
const HIDDEN = '<meta name="robots" content="noindex,nofollow,noarchive">';
const HIDDEN_HEADER = "noindex, nofollow, noarchive";
// AI crawlers blocked on hidden tools (3 Dec 2026). Googlebot, Bingbot and the other search engines are NOT listed here.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai", "CCBot", "Bytespider", "Applebot-Extended", "Meta-ExternalAgent", "Amazonbot"];
const HIDDEN_MARK = "# HIDDEN TOOL: tools/index-plan.mjs";
const robotsHidden = () => `${HIDDEN_MARK}. Googlebot and Bingbot stay allowed so they can read the noindex; AI crawlers are blocked.
User-agent: *
Allow: /
Disallow: /api/

${AI_BOTS.map(b => `User-agent: ${b}`).join("\n")}
Disallow: /
`;
const BOTS_WELCOME = ["Googlebot", "Bingbot", "Google-Extended", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended", "DuckDuckBot", "YandexBot"];
const robotsListed = url => `User-agent: *
Allow: /
Disallow: /api/

# Search and AI-answer crawlers are explicitly welcome
${BOTS_WELCOME.map(b => `User-agent: ${b}`).join("\n")}
Allow: /
Disallow: /api/

Sitemap: ${url}/sitemap.xml
`;
let changed = 0, hiddenPages = 0, listed = 0;
for (const s of sites) {
  const dir = join(root, "sites", s.slug);
  if (!existsSync(join(dir, "index.html"))) continue;
  const hidden = plan.hidden.includes(s.slug);
  const pages = new Set(plan.noindex_pages[s.slug] || []);
  let touched = false;
  // Host headers (vercel.json -> _headers via tools/cf-build.mjs): X-Robots-Tag on every path of a hidden tool only.
  const vjPath = join(dir, "vercel.json");
  if (existsSync(vjPath)) {
    const vj = JSON.parse(readFileSync(vjPath, "utf8"));
    const rule = (vj.headers || []).find(r => r.source === "/(.*)");
    if (rule) {
      const have = rule.headers.findIndex(h => h.key === "X-Robots-Tag" && h.value !== "googlebot: noindex");
      if (hidden && have < 0) rule.headers.push({ key: "X-Robots-Tag", value: HIDDEN_HEADER });
      if (hidden && have >= 0) rule.headers[have].value = HIDDEN_HEADER;
      if (!hidden && have >= 0 && rule.headers[have].value === HIDDEN_HEADER) rule.headers.splice(have, 1); // leave the googlebot-only header (tools/google-noindex.mjs)
      const text = JSON.stringify(vj, null, 2) + "\n";
      if (text !== readFileSync(vjPath, "utf8")) { writeFileSync(vjPath, text); changed++; }
    } else if (hidden) { console.error(`index-plan: ${s.slug}/vercel.json has no "/(.*)" header rule`); process.exitCode = 1; }
  }
  // robots.txt and sitemap.xml
  const robotsPath = join(dir, "robots.txt"), mapPath = join(dir, "sitemap.xml");
  const robotsNow = existsSync(robotsPath) ? readFileSync(robotsPath, "utf8") : "";
  if (hidden) {
    if (robotsNow !== robotsHidden()) { writeFileSync(robotsPath, robotsHidden()); changed++; }
    if (existsSync(mapPath)) { unlinkSync(mapPath); changed++; }
  } else if (robotsNow.startsWith(HIDDEN_MARK)) {
    writeFileSync(robotsPath, robotsListed(s.url)); changed++; touched = true; // back from hidden: standard robots.txt, rebuild the sitemap
  }
  for (const f of walk(dir)) {
    const rel = relative(dir, f);
    if (rel === "404.html") continue;
    const html = readFileSync(f, "utf8");
    if (!ROBOTS.test(html)) continue;
    const want = hidden ? HIDDEN : pages.has(rel) ? NOINDEX : INDEX;
    if (want !== INDEX) hidden ? hiddenPages++ : listed++;
    const next = html.replace(ROBOTS, want);
    if (next !== html) { writeFileSync(f, next); changed++; touched = true; }
  }
  for (const p of pages) if (!existsSync(join(dir, p))) { console.error(`index-plan: ${s.slug}/${p} not found`); process.exitCode = 1; }
  if (touched && !hidden) execFileSync("node", [join(root, "tools", "sitemap.mjs"), dir], { stdio: "inherit" });
}
console.log(`index-plan: ${hiddenPages} pages of ${plan.hidden.length} hidden tools and ${listed} listed pages are noindex; ${changed} files changed`);
