# SEO changelog (mini tools)

One dated entry per change: date, tool, page, what, why. Newest first.

## 2026-12-03: PDFs canonicalised to their HTML pages (goaltally, ticketrun)
- **What:** `tools/cf-build.mjs` now writes a `Link: <page>; rel="canonical"` header for every `.pdf` on a listed tool (goaltally 24 PDFs, ticketrun 26; paneldex, preplabel and labelfit have none). Page = PDF name without `-letter`/`-a4`, with trailing segments dropped until a page exists; overrides in `tools/index-plan.json` `pdf_canonical` (goaltally task-analysis-handwashing and -blank to task-analysis-data-sheet; ticketrun raffle-tickets-8-per-page-1-200 to raffle-ticket-template-8-per-page). Rules per site 41 and 38, under Cloudflare's 100.
- **Why:** Assistant chat, from Research's audit: Google crawls goaltally's /pdf/*.pdf as pages (27 URLs in Search Console vs 18 pages), competing with their own HTML pages; momentary-time-sampling-data-sheet-a4.pdf was indexed. PDFs stay downloadable; only their canonical changes.
- **Not done:** noindex fallback (not needed if Google honours the Link header; check in URL Inspection after the next crawl).

## 2026-12-03: hide 13 tools, keep five (Sahil FINAL via Assistant chat)
- **Kept, live and indexable:** goaltally, paneldex, ticketrun, preplabel, labelfit. Hub (tools.roohsites.com) stays live and now lists only these five.
- **Hidden (13):** invoicekit, gradledger, roomproof, collabrate, bellbook, giftstub, streamweek, punchperk, lineupfair, glancesheet, priceboard, scorenight, quotewell. The brief said 14; `sites.json` has 18 tools, so 13 are hidden (the hub is not a tool and was not hidden).
- **What:** every page `noindex,nofollow,noarchive` (meta), `X-Robots-Tag: noindex, nofollow, noarchive` on every path (vercel.json, built into `_headers`), `sitemap.xml` removed, `robots.txt` disallows AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Google-Extended, ClaudeBot, Claude-SearchBot, Claude-User, anthropic-ai, CCBot, Bytespider, Applebot-Extended, Meta-ExternalAgent, Amazonbot). Googlebot and Bingbot stay allowed so they can read the noindex; the full Disallow comes later, only when Sahil says.
- **Links:** no links to hidden tools from the five kept tools (footer and "Related free tools" blocks) or from the hub (cards, lists, structured data, llms.txt, footer). Footer "related" for kept tools now points only at kept tools.
- **Tooling:** `tools/index-plan.json` (keep = five, hidden = rest), `tools/index-plan.mjs` (hidden mode, reversible: empty `hidden` and rerun), `tools/seo-check.mjs` (hidden-tool checks), `tools/network.mjs` (zero related tools allowed), `tools/toollinks.json`.
- **Not touched:** kept tools' page content, URLs, redirects, the 6 labelfit noindex pages from 12 Nov (to be reviewed per tool), `sites/hub/pins/schedule.json` (still names hidden tools' pages).
- **Checks:** seo-check 0 errors on all 19 folders; browser QA clean on the five kept tools, hub and bellbook.
- **Why:** free-traffic recovery plan, docs/research/seo-recovery-plan-2026-12.md in sahil9965/roohsites; the five kept tools compete alone while the others are out of search.
