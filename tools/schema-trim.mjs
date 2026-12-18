// Remove FAQPage and HowTo nodes from the JSON-LD of the sites listed in tools/index-plan.json "keep".
// Why (18 Dec 2026, Sahil asked to fix low-quality pages): every page carried the same FAQ and HowTo markup.
// Google shows FAQ rich results only for well-known government and health sites and no longer shows HowTo
// results, so the markup added nothing for users and made the pages look templated. The visible FAQ and steps stay.
// The page generators in src/ still emit these nodes; finalize.mjs runs this script afterwards.
// Usage: node tools/schema-trim.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const plan = JSON.parse(readFileSync(join(root, "tools/index-plan.json"), "utf8"));
const DROP = new Set(["FAQPage", "HowTo"]);
const RE = /(<script type="application\/ld\+json">\n?)([\s\S]*?)(\n?<\/script>)/g;
let n = 0;
for (const slug of plan.keep || []) {
  const dir = join(root, "sites", slug);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter(f => f.endsWith(".html"))) {
    const file = join(dir, f);
    const html = readFileSync(file, "utf8");
    const next = html.replace(RE, (all, open, raw, close) => {
      const d = JSON.parse(raw);
      if (Array.isArray(d["@graph"])) {
        d["@graph"] = d["@graph"].filter(x => !DROP.has(x["@type"]));
        if (!d["@graph"].length) return "";
      } else if (DROP.has(d["@type"])) return "";
      return open + JSON.stringify(d) + close;
    });
    if (next !== html) { writeFileSync(file, next); n++; }
  }
}
console.log(`schema-trim: FAQPage/HowTo removed in ${n} pages`);
