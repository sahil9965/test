# PaneldEx page map and self-score (3 Dec 2026, for Assistant confirmation)

Nothing here is live. Evidence: Research audit 3 Dec, repo pages and code read today. Competitor claims come from Research's audit only (competitor sites cannot be fetched from this session).

Facts: 9 pages, all indexable, **0 indexed in Google** (all 9 "crawled, not indexed", last crawls 10 Nov / 16 Oct). Clicks Oct 1 / Nov 5; best pages /3-phase-panel-schedule-template (2 clicks, pos 9.5) and /breaker-box-label-template (2 clicks). Umami 90d 34 visitors (home 24; US 20, CA 11); real events: 5 exports. India demand is small (panel schedule, electrical panel schedule: 10-100 a month), so this is a US-led tool. Page text: 247-1,798 words; highest text overlap between two pages 11% (42-circuit vs 3-phase). Titles <= 60 (the home's "&amp;" only inflates my raw count; real length 59), descriptions <= 158. Each page has 8 inbound links (same sitewide footer).
Competitors (audit): template.net, renderdraw.com (Excel), panellabel.com (online generator + PDF, closest rival), Pinterest, bellevuewa.gov, kopperfield.com.

**Correction to the audit:** it says we lack an Excel output. We do not: the editor has an Excel (.xlsx) button (app.js, `data-a="xlsx"`, per-phase SUMIF totals), the home title is "Electrical Panel Schedule Template (Excel & PDF)", and the 42-circuit/3-phase pages describe it. What is missing is visibility in the first screen of the other pages, not the feature.

## Page map
| Page | Evidence | Verdict | Plan (reason) |
|---|---|---|---|
| / | not indexed, 24 of 34 visits, hub links it | IMPROVE | Show the three downloads (PDF, Excel, CSV) with one line each in the first screen; keep the worked example image. Reason: competitors lead with downloads; ours is easy to miss. |
| /3-phase-panel-schedule-template | 2 clicks, pos 9.5, closest to page 1 | KEEP (improved 15 Nov: example + steps) | Only a one-line mention of the Excel download near the top. |
| /breaker-box-label-template | 2 clicks | KEEP (improved 15 Nov) | None. |
| /42-circuit-panel-schedule | (improved 15 Nov: example table) | KEEP | None. |
| /panel-schedule-template-pdf | improved 15 Nov (example figure) | KEEP | None. |
| /circuit-breaker-directory-printable | in the hub's popular list | KEEP | Add a worked example image if it lacks one (no example image today). |
| /panel-load-balancing-calculator | 754 words | KEEP | Check the on-page calculation against the tool before any change. |
| /about | 307 words, "Rooh Sites team" | IMPROVE | Named owner + contact (needs Sahil's OK), the "labelling tool only, ask an electrician" limits line stays. |
| /privacy | | KEEP | |
| MERGE / REMOVE | none | n/a | No duplicates (<=11%), no thin pages (all >= 247, privacy/about by design). |

Internal links: the hub and labelfit link to the home; no hidden tool links in or out. Honest read: the text is already solid, so why Google has indexed nothing is a site-level quality/trust call (Search Console shows "crawled, not indexed"), not something page edits alone will fix. Expect this to move with outside mentions, which is not a code change.

## Self-score (my view; Research verifies live)
| Gate | Score | Note |
|---|---|---|
| T1/T2 | pass locally | |
| T3 | pass | titles <= 60, descriptions <= 158 |
| T4/T5 | partial | one H1 each; flat footer links, no topical sibling audit |
| T6 | NOT MEASURED | |
| T7 | partial | no named owner/contact |
| T8 | not validated | |
| C1 | partial | one query per page not written down |
| C2 | pass | quick-answer block on every content page |
| C3 | partial | every content page has an image or a table; the directory and calculator pages have a table but no filled-in example image |
| C4 | pass | max overlap 11% |
| C5 | pass | the electrical limits line is on every page; no invented claims |
| C6 | pass | |
| M1 | partial | changelog entry for the 15 Nov example/steps changes still to add |
| I1 | pass (nothing to do) | India demand tiny |
| P1 | pass | no protected page touched |
Overall 6/10: content is good, evidence of why Google rejects it is thin, and the likely fix (site trust, mentions) is outside the code.

## Decisions for Sahil
1. Named owner and contact on /about (same as GoalTally and LabelFit).
2. Approve the small home change (downloads visible in the first screen).
