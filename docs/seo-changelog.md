# SEO changelog (mini tools)

One dated entry per change: date, tool, page, what, why. Newest first.

## 2026-12-22: Google-only noindex switch, prepared, NOT live (Sahil: "remove them from google completely for now ... let them rely on" Bing and ChatGPT)
- **What:** new tools/google-noindex.mjs, switched by "google_noindex": {"on": true} in tools/index-plan.json and run by finalize.mjs. Every page of the six kept tools (LabelFit, PrepLabel, TicketRun, GoalTally, BellBook, PanelDex) and the hub gets `<meta name="googlebot" content="noindex">` (82 pages), and each site's vercel.json "/(.*)" rule sends `X-Robots-Tag: googlebot: noindex` (covers PDFs and images). index-plan.mjs now leaves that header alone.
- **Not touched:** robots.txt (Google must still crawl to see the noindex), sitemaps, Bingbot/OAI-SearchBot/GPTBot/ChatGPT-User access, hidden tools (already noindex for every crawler), roohsites.com, booking and salon pages (not in this repo's sites/).
- **Data:** Search Console 23 Nov-20 Dec: 0 clicks on every tool subdomain and the hub; property total 1 click, 134 impressions.
- **Undo:** set "on" to false, `node tools/google-noindex.mjs`, commit, push to the live branch; then request indexing in Search Console. Google takes weeks to bring pages back.

## 2026-12-20: links between the kept tools, TicketRun generator page merged into home (Sahil: "Go for it", after the 20 Dec reading)
- **Why:** Search Console (Pages report 14 Dec, Links report) showed only LabelFit (82 internal links) and PrepLabel (72) still indexed; GoalTally 2 pages, TicketRun 3, PanelDex 0, their homes "crawled, currently not indexed". No outside links to any mini tool. Keyword use on dropped pages (0.6-3.7%) is lower than on the indexed ones (1.8-6.4%); no TicketRun duplicates flagged. Crawling healthy (94% 200, no 403/5xx), no manual action.
- **Footer links:** tools/index-plan.json "related" rebalanced so every kept tool gets links from two others: GoalTally <-> BellBook <-> TicketRun, PanelDex <-> LabelFit <-> PrepLabel. GoalTally pages get a contextual BellBook link (tools/toollinks.json).
- **TicketRun 17 -> 16 pages:** /numbered-raffle-ticket-generator (same searches as the home page) 301 to /. Its number formats, seller books and generator-vs-Word sections moved to the home page; home title now "Raffle Ticket Generator: Printable Numbered Tickets, Free"; links, llms.txt, src mirror updated.

## 2026-12-18: quality pass after the November core update (Sahil: "fix these low-quality pages", branch claude/seo-quality-fixes-2026-12, not live)
- **Amazon blocks removed** from the five kept tools and BellBook (67 pages; tools/affiliate.json, _comment says how to restore). Hidden tools unchanged. Gives up any small affiliate income on those pages.
- **FAQPage/HowTo JSON-LD dropped** on kept tools by new tools/schema-trim.mjs, run from finalize.mjs (71 pages incl. BellBook). Visible FAQs and steps stay; BreadcrumbList, WebApplication and Article stay. Google shows neither rich result for sites like these, and identical markup on every page reads as templated.
- **TicketRun 20 -> 17 pages:** /raffle-tickets-1-100 and /raffle-tickets-1-500 (about half their main text shared with 1-1000, Dec audit C4 FAIL) merged into /raffle-tickets-1-1000, rewritten as one page for all three runs (which run, money, odds, seller books, print). /lucky-draw-coupons-1-to-1000 merged into /lucky-draw-coupon-generator (new section "A big draw: 1,000 coupons or more"). 301s in vercel.json; /raffle-tickets-1-250 retargeted to 1-1000 (no chain); 1-100/1-500 PDFs kept with pdf_canonical to the merged page. Links, llms.txt, hub, src mirrors updated. Pinterest pins to the old URLs now redirect.
- **BellBook back in search:** moved from hidden to keep in tools/index-plan.json. Indexable: /, /today, /rotating-schedule-calendar-maker, /about, /privacy; the six planner pages with no impressions are noindex. Robots, X-Robots-Tag and sitemap restored; hub lists it again; GoalTally and BellBook link to each other in the footer; About gets "Who runs it".
- **Not done:** GoalTally merges (no page pair shares more than 20% of its text, so nothing to merge); more text on the GoalTally, PaneldEx and TicketRun homes (1,200 to 1,700 words of unique text already; their problem is trust and links, not length).
- **Why:** indexed pages fell from 160 to 101 by 9 Nov and impressions from ~76 to ~10 a day after the 10 Nov core update; no manual action. These remove the patterns that core updates discount (affiliate boxes on thin tool pages, same-template range pages, identical rich-result markup) and bring back the best performer.

## 2026-12-03: PaneldEx home downloads line, directory example (page map docs/seo-pagemaps/paneldex.md)
- **/ (home):** a "Downloads" line in the first screen naming the PDF, Excel (.xlsx, live per-leg totals), CSV (importable), door directory and label sheet, with a link to the editor. Last-updated 3 Dec.
- **/circuit-breaker-directory-printable:** real example image of the directory PDF made by the tool from its built-in example (img/door-directory-example.png, 605 x 935), with a short explanation. Last-updated 3 Dec.
- **/3-phase-panel-schedule-template:** the one-line Excel mention requested already exists in the quick answer ("Excel with SUMIF totals per phase"), so no change.
- **Correction to Research's audit:** PaneldEx does have an Excel output (button "Excel (.xlsx)" in app.js; home title already says Excel & PDF).

## 2026-11-15 (added 3 Dec, missing entry): PaneldEx examples and steps
- **/42-circuit-panel-schedule** example table from the built-in panel; **/panel-schedule-template-pdf** example figure; **/3-phase-panel-schedule-template** and **/breaker-box-label-template** how-to step lists; dates 15 Nov. Commit fa6efc8. Why: pages lacked a shown example or steps (Assistant brief from the 7 Nov Google-update data).

## 2026-12-03: LabelFit Flipkart indexable, Flipkart and Meesho retitled (approved by Assistant chat, page map docs/seo-pagemaps/labelfit.md)
- **Pages:** labels /flipkart-label-crop-4x6 (noindex removed in tools/index-plan.json, now in the sitemap; was noindex since 12 Nov, ChatGPT landing page, protected so edited in place, URL unchanged) and /meesho-label-crop-4x6 (indexed; URL unchanged).
- **Wording:** titles "Flipkart Label Crop: Print on 4x6 Thermal Labels" and "Meesho Label Crop: Print on 4x6 Thermal Labels"; H1 "... Label Crop Tool for 4x6 Thermal Printers"; descriptions ("Save the crop once ... Free, nothing uploaded"), og tags updated.
- **Why:** the volume query is "flipkart label crop" / "meesho label crop" (10k-100k a month in India, Keyword Planner); the "4x6" variants are 10-100.
- **Not done (held):** SKU sort, A4 4-up, Flipkart/Meesho presets, Amazon India page, the 5 other noindex labelfit pages.

## 2026-12-03: named owner and contact on /about (goaltally, labelfit, paneldex, ticketrun, preplabel)
- **What:** new "Who runs it" section: made and maintained by Sahil Arora at Rooh Sites, Ludhiana, India, contact hello@roohsites.com; byline "Written by Sahil Arora, Rooh Sites"; last-updated 3 Dec 2026. No credentials, reviewers or counts added.
- **Why:** gate T7 (trust); Assistant chat approved the wording.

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

## 2026-12-03: GoalTally content (approved list, Assistant chat)
- **What:** (1) Home: sample ABA graph figure (`img/aba-graph-example.png`, made by the tool from its built-in example) captioned "Sample data, no real student data". (2) `/abc-data-sheet`: "Download PDF: US Letter" and "Download PDF: A4" buttons in the first screen (same PDFs and Umami events as the existing links). (3) `/cold-probe-data-sheet`: filled-in example sheet image (`img/cold-probe-example.png`, rendered by the generator from invented sample data, labelled as such). (4) `/aba-graph-template-excel`: new `aba-graph-template.xlsx` (sample sessions, Baseline/Intervention split columns, line chart, how-to sheet), linked above the existing CSV; CSV kept. Last-updated dates set to 3 Dec on the four pages. Small `.example` and `.hero-dl` rules added to `style.css`.
- **URLs:** none added, removed or redirected. The .xlsx is a new downloadable file, not a page.
- **Why:** page maps `docs/seo-pagemaps/goaltally.md`: give each page something the competing results lack (a real example, a one-click download, a native Excel file).
- **Not verified:** live rendering (agent proxy blocks roohsites.com); the .xlsx was checked by rendering in LibreOffice, not Excel. Cells showing #N/A are deliberate.

## 2026-12-03: TicketRun merge of two permutation pages (decided by Assistant chat, from Search Console Oct 8 to Dec 1)
- **301s (permanent):** `/raffle-tickets-1-250` to `/raffle-tickets-1-500` (4 impressions, 0 clicks, pos 31); `/raffle-tickets-1-2000` to `/raffle-tickets-1-1000` (4 impressions, 0 clicks; target has 1 click, pos 12.4). Their 4 PDFs (`/pdf/raffle-tickets-1-250-{letter,a4}.pdf`, `-2000-`) also 301 to the target page. Rules are in `sites/ticketrun/vercel.json` (cf-build writes them to `_redirects`).
- **Removed:** the two HTML pages, 4 PDFs and 2 preview images; their URLs from sitemap.xml (20 URLs now) and llms.txt; their links from every page's footer; links in the home range table (rows stay as plain text). PDF canonical rules follow automatically (cf-build derives them from the PDFs that exist). Generator source `src/ticketrun/pages.mjs` and `ready-pdfs.mjs` updated so regeneration does not bring them back.
- **Kept untouched:** /raffle-tickets-1-100, 1-500, 1-1000, /how-to-number-raffle-tickets-in-word, /, /numbered-raffle-ticket-generator (no change before the first Search Console reading).
- **Checks:** seo-check 0 errors (20 pages), browser QA clean, no remaining link to a redirected URL inside sites/ticketrun.
- **Open:** Pinterest pin "Raffle Tickets 1-2000" (hub pins schedule day 159, tools/pins-auto.json, marketing/pinterest-pins.csv) still links to the redirected URL; the 301 works, but drop or retarget the pin. Not edited here (hub/marketing files). Do not run `node src/ticketrun/pages.mjs` blindly: its output was already behind the committed HTML (About, analytics and favicon blocks), so the merge was done on the HTML directly and mirrored in the source.

## 2026-12-03: Research live-QA fixes (Assistant chat: TicketRun C4, sitemaps, titles, CLS/LCP, email, pins)
- **TicketRun C4 (commit 0a05fe2):** rewrote the article of `/raffle-tickets-1-100` (who uses it, will-100-be-enough table, two worked money examples, odds table, print/cut, 4 new FAQs) and `/raffle-tickets-1-500` (who runs it, price x sell-through table, prize plan and odds, seller books with an example, print/cut, 4 new FAQs); FAQ JSON-LD updated to match. `/raffle-tickets-1-1000` body untouched. Overlap, same method as Research (main-content 5-word runs, share of the smaller page): 1-100/1-500 49% to **13%**, 1-100/1-1000 49% to **5%**, 1-500/1-1000 50% to **4%**. No page merged, no URL changed.
- **Titles (0a05fe2):** christmas-raffle-tickets 61 to 56 ("with" dropped); how-to-number-raffle-tickets-in-word 62 to 55 ("Fields" dropped, main query first, nothing else changed).
- **Sitemaps (dcc7ac2):** `tools/sitemap.mjs` now writes lastmod from the page's own "Last updated" date (bumped only for real content changes), else its last git commit date, else today. Regenerated goaltally, paneldex, ticketrun, preplabel (labelfit not touched). Footer-link-only edits no longer move lastmod. Note: `tools/index-plan.mjs` also calls it, so a later noindex run keeps these dates.
- **Email (a commit "email_off"):** contact email on the five kept About pages wrapped in `<!--email_off-->...<!--/email_off-->` so Cloudflare does not generate `/cdn-cgi/l/email-protection`.
- **CLS (goaltally):** the graph/sheet tool mounted empty and pushed the article down (local CLS 0.26-0.35 on the home and graph pages, 0.05-0.24 on sheet pages). `style.css` now reserves `min-height:1100px` for `section.tool.card` when scripting is enabled. Local re-measure (desktop 1280 and mobile 390, every page): all <= 0.05, including /aba-graph-template-excel (was 0.261 / 0.306).
- **LCP (ticketrun):** `config.js` was a blocking script in the head; now `defer` on all pages (order with pro.js kept). Not reproducible locally (LCP element is the lead paragraph, about 0.6 s under emulated slow 4G + 4x CPU before and after), so the 2.6 s needs Research's re-run to confirm.
- **Pinterest:** removed the day-159 "Raffle Tickets 1-2000" pin (schedule.json now 158 posts, pins-auto.json, CSV, posts.md, pins index, PNG). It was the last day, so no renumbering.
- **Not done / open:** (a) schedule.json still has 85 of 158 posts linking to hidden tools' (noindex) pages: removing them means renumbering days that Cowork may already track, so this needs Sahil's call; (b) PrepLabel local CLS is 0.2-0.4 on its tool pages (Research passed it); same one-line fix available if wanted.

## 2026-12-03: PrepLabel CLS fix (Assistant chat)
- **Cause:** the label tool (`#pl-tool`) mounts empty and grows to 500-1,950 px once app.js renders, pushing the article down (local CLS 0.2-0.4 on the home and most tool pages).
- **Fix:** each tool page reserves its measured tool height before the script runs: inline `--tool-d` / `--tool-m` on `section.tool` and a `min-height` rule in `style.css` (only when scripting is enabled; about 97% of the measured height, so no big blank gap). No content, URL or title change; no change to Last updated dates.
- **Re-measure (local, 3 runs each, identical):** home 0.015 desktop / 0 mobile / 0.019 tablet; /fnsku-labels-from-csv 0.011 / 0 / 0; /suffocation-warning-label 0.014 / 0 / 0.02. All 10 tool pages at 1280 and 390: <= 0.05. Target 0.1 met locally; Research's live run still needed.

## 2026-12-03: TicketRun LCP, inline the two stylesheets at build time (Assistant chat, from Research's live re-check)
- **Why:** Research live: /how-to-number-raffle-tickets-in-word LCP 2.6 / 2.1 / 2.6 s (limit 2.5); LCP element p.lead, delayed by render-blocking style.css (~870 ms) and base.css (~340 ms).
- **What:** `tools/cf-build.mjs` now inlines base.css + style.css (about 14 KB, no url() or @import) into a `<style>` in every built TicketRun page (20 pages; dist only, the sources in sites/ticketrun keep their links, so editing CSS still works). No text, title, URL or markup change. Page HTML grows from 21.6 KB to 35.4 KB uncompressed; the CSS files stay in place. No CSP on the site.
- **Local measure (slow 4G + 4x CPU, p.lead, 3 runs):** 540 / 624 / 592 ms before, 304 / 316 / 412 ms after. Built output browser QA clean on all 21 pages. Live effect to be confirmed by Research.
- **Also noted:** PrepLabel CLS fix (3534e05) kept: it only sets a min-height before scripts run; Research measured 0.000 live, so it is a harmless safeguard.
