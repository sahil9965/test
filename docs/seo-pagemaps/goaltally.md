# GoalTally page map and self-score (3 Dec 2026, for Assistant confirmation)

Evidence: Research audit 3 Dec (Search Console Oct-Nov, Umami 90d, ChatGPT landings, top results), repo measurements today (words, titles, overlap, links). Nothing in this file is live; no page content has been changed yet.
Facts: 18 pages in the repo, 24 PDFs. Google: 2 indexed (/abc-data-sheet-checklist and one PDF), 16 pages including / "crawled, not indexed" (last crawl 2 Dec for some). 10 clicks in Nov. Every page is 289-1,520 words, titles 52-59 chars, descriptions <=158, one canonical each; highest text overlap between two pages 18%. ChatGPT sent 43 views to /, plus 4 /iep-progress-monitoring-graph, 2 /iep-data-sheet-generator, 2 /abc-data-sheet, 1 each checklist, partial-interval, whole-interval (all protected).
Competitors (audit): abc data sheet = pbisvermont.org, biasbehavioral.com, mentalyc.com, in.gov (one-click PDFs, institutional trust); aba graph template = practitioner Excel downloads.

## Page map
| Page | Evidence | Verdict | Plan (reason) |
|---|---|---|---|
| / (protected) | 8 clicks, 82 Umami visits, ChatGPT 43, not indexed; was only linked from now-hidden tools | IMPROVE | Add a worked example (sample graph made with the tool, labelled as sample data) above the how-to; owner and contact line; verify hub card links with descriptive anchor (done: hub lists it). Reason: Google judged it "crawled, not indexed", the page is good text but has no output shown. |
| /abc-data-sheet (protected) | 159 impr at pos 48-58, ChatGPT 2 | IMPROVE | Answer first: PDF download button in the first screen with page size choice; keep checklist/narrative split. Reason: top results are one-click PDFs. |
| /abc-data-sheet-checklist (protected) | the only indexed page, ChatGPT 1 | KEEP | No change except canonical-safe small fixes. |
| /aba-graph-template-excel (clicks 5, pos 12-15) | best non-home page | IMPROVE | Offer a real .xlsx template alongside the CSV (PROPOSAL: needs build, ~2 h, awaiting Sahil). Reason: ranking pages are Excel downloads. |
| /cold-probe-data-sheet (pos ~10, 71 impr) | closest to page 1 | IMPROVE | Add a filled-in example image next to the blank sheet; keep text. Reason: quick win from position 10. |
| /trial-by-trial-data-sheet (2 clicks) | | KEEP | Light: nothing needed now. |
| /task-analysis-data-sheet, /duration-recording-..., /frequency-..., /momentary-time-sampling-... (a4 PDF was indexed), /prompt-level-... | each is a distinct measurement type; overlap <=18% | KEEP | Merge nothing (separate real queries). PDFs now canonicalised. |
| /partial-interval-recording-..., /whole-interval-recording-... (ChatGPT 1 each, protected) | | KEEP | Unchanged. |
| /iep-data-sheet-generator, /iep-progress-monitoring-graph (ChatGPT 2 and 4, protected) | | KEEP | Unchanged unless the home change shows a pattern. |
| /phase-change-line-graph | | KEEP | Unchanged. |
| /about | 293 words, "Rooh Sites team", no named owner or contact | IMPROVE | Add a named owner (Sahil Arora, Rooh Sites) and contact email, what it does and does not do (already honest). No credentials we cannot back. |
| /privacy | | KEEP | |
| /pdf/*.pdf (24) | 11 crawled-not-indexed, 1 indexed | CANONICALISED | `Link rel=canonical` to the HTML page, done (8fb0a37). |
| MERGE / REMOVE | none | n/a | No near-duplicates; broken links not yet checked (Search Console shows 19 x 404 network-wide; which tool they belong to is for Research to confirm). |

Internal links: every page has the same sitewide footer (each page has 17 inbound links), so the structure is flat and nothing is orphaned; the home is linked from the hub and from every GoalTally page. No hidden tool links in or out of the kept sites. Open question: the footer links all 12 data sheets from every page; fine for now, review after data.

## Self-score against gates (my view; Research verifies live)
| Gate | Score | Note |
|---|---|---|
| T1 status/canonicals | pass locally | one canonical each, no chains; live check needed (proxy blocks our hosts) |
| T2 indexability | pass locally | no noindex, robots allows Googlebot/Bingbot, sitemap lists the 18 pages |
| T3 titles/descriptions | pass | titles <=59, descriptions <=158; "main query first" not audited per page |
| T4 structure | pass (not audited per page) | one H1, breadcrumbs present; alt text not audited |
| T5 internal links | partial | flat footer, no 3-5 topical sibling links audited; home linked from hub |
| T6 speed | NOT MEASURED | needs PageSpeed Insights field data |
| T7 trust | partial | about/privacy exist, no named owner/contact yet |
| T8 structured data | not validated | JSON-LD present; Rich Results Test not run; FAQ/HowTo no longer a ranking tactic |
| C1 intent fit | partial | one query per page not written down for all 18 |
| C2 answer first | pass | quick-answer block on 16 of 18 pages (not about/privacy) |
| C3 original value | partial | examples (table, image or worked text) on the 16 content pages; the home lacks a shown output |
| C4 unique | pass | max overlap 18% (<30%) |
| C5 honest | pass | no invented stats; dates are the real last edit |
| C6 depth | pass | 16 of 18 pages 570+ words; about/privacy short by design |
| M1 measurement | partial | changelog started; Umami events untouched; Search Console baseline in the audit |
| I1 India | pass (nothing to do) | GoalTally India demand is small (audit); no India pages proposed |
| P1 protected | pass so far | nothing changed on protected pages yet |
Overall self-rating: 6/10. The text is already good; the unproven part is why Google won't index the home. The plan changes little text on purpose.

## Needs a decision before I build
1. Named owner and contact on /about (I can use Sahil Arora and a contact email from the repo if Sahil agrees).
2. .xlsx template for /aba-graph-template-excel (new asset, ~2 h).
3. Whether the sample graph on the home may be a labelled demo (no real student data).
