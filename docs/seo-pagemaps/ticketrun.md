# TicketRun page map and self-score (3 Dec 2026, for Assistant confirmation)

Evidence: repo pages and code read today; the 30-day traffic line in CLAUDE.md (ticketrun is a top-3 tool). **No per-page Search Console or Umami data was available to me in this session**, and competitors cannot be fetched (proxy), so rankings and competitor claims are NOT verified. Sources checked: 4 (21 pages, sitemap, index-plan.json, the playbook).

Facts: 21 pages, all indexable, 25 PDFs (26 with canonical rules) already folded into their pages by `Link: rel=canonical` headers (8fb0a37). Text 540-2,432 words per page. Five near-identical number-range pages: raffle-tickets-1-100/250/500/1000/2000 share about 54% of 5-word runs with each other (including shared boilerplate; the numbers, splits and "what it can raise" sections differ). Tambola is not on the site (India demand per Research; Assistant says next month).

## Page map
| Page | Verdict | Plan (reason) |
|---|---|---|
| / | KEEP | Nothing this round. |
| /raffle-tickets-1-100, 1-500, 1-1000 | KEEP | Distinct literal queries; each has its own PDF and sums. |
| /raffle-tickets-1-250, 1-2000 | **HOLD, merge candidate** | True permutations. Proposed: 301 1-250 to 1-500 and 1-2000 to 1-1000, remove their 4 PDFs, update footers/sitemap/llms.txt. NOT built: no impression data, ~20 pages link to them, and a 301 is slow to undo in Google. Needs per-page impressions from Search Console first. |
| /raffle-ticket-template-8-per-page, /numbered-raffle-ticket-generator | KEEP | 26% overlap, different intent (layout vs tool). |
| /50-50, /christmas, /turkey, /door-prize, /coat-check, /drink, /meal | KEEP | Different tickets. |
| /lucky-draw-coupon-generator, /lucky-draw-coupons-1-to-1000, /diwali-lucky-draw-coupons | KEEP | India-facing; Hindi only if demand is shown. |
| /raffle-winner-picker, /how-to-number-raffle-tickets-in-word | KEEP | |
| /about | IMPROVE (done) | Owner and contact added (see the About pages changelog entry). |
| Tambola generator | LATER | New tool/page, next month, not now. |

No 301 or removal is built in this round. No protected page was touched.

## Self-score
T1/T2 pass locally (seo-check 0 errors). T3 pass. T6 not measured. T7 partial to pass (named owner now). C3 partial (range pages have a table, no filled example image of a ticket sheet beyond the PDF preview). C4 partial: range pages ~54% shared. Rating 5/10: mostly a hold, because the data needed to decide the merge is missing.
