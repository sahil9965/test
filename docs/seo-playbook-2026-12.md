# SEO playbook for the five kept tools (3 Dec 2026)

Scope: goaltally, paneldex, ticketrun, preplabel, labelfit. Free traffic only. Honest framing: no invented stats, reviews or credentials. Work flow and gates live in sahil9965/roohsites `docs/plans/seo-checklist-2026-12.md`; this file is the evidence behind how we apply them.

## Sources checked (11)
Outside (6 web searches; I read the search tool's result summaries, not the full pages; only Google and web.dev pages treated as primary):
1. Google, [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content): self-assessment questions (original value, effort, expertise, "would someone leave satisfied"). The search tool returned only fragments, so the exact wording is unverified; re-read the page before quoting.
2. Google, [Consolidate duplicate URLs / rel=canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls): the `Link: <url>; rel="canonical"` HTTP header works for non-HTML files such as PDFs; absolute URLs; do not give conflicting canonicals. Web search only.
3. Google, [March 2024 core update and spam policies](https://developers.google.com/search/blog/2024/03/core-update-spam-policies): scaled content abuse is judged by intent (many pages made mainly to rank), not by how pages are made. Secondary 2026 commentary on spam updates is unverified.
4. web.dev, [Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds): LCP 2.5 s, INP 200 ms, CLS 0.1 at the 75th percentile.
5. Free-tools SEO commentary (Ahrefs and a German SEO site, vendor-level): tools rank when the output is immediately usable and the result beats single-input widgets; weak evidence, treated as opinion.
6. India label-crop competitors seen in search results: LabelCrop.io, Q Crop Label, ShippingLabel.co, PDF Cropper, EasyCrop, SellerCrop (plus ecropper.in, pi7, sellerbox from the audit). Their own marketing pages; "free" and "SKU sort" claims unverified.
Inside: docs/research/seo-recovery-plan-2026-12.md, seo-tool-ranking-2026-12-03.md, seo-checklist-2026-12.md, seo-tools-briefs-2026-12-03.md and Research's audit (docs/research/seo-audit-2026-12/research.md): Search Console, Umami, Keyword Planner India, top results per query.

## What we take from them
- **Duplicates: canonical, not noindex** (2, checklist rule 1). Done for goaltally and ticketrun PDFs (docs/seo-changelog.md, 8fb0a37). Check in URL Inspection after the next crawl; fall back to X-Robots-Tag noindex on /pdf/* only if Google ignores the header.
- **Fewer, better pages** (1, 3): our text is not near-duplicate (goaltally highest pair overlap 18%, ticketrun 36%), so no re-tagging and no mass removal. Merge only true permutations (ticketrun raffle-tickets-1-100/250/500/1000).
- **Page value beats tags** (1, 5): per kept tool, answer first, a real worked example or output, a short how-to, an honest limits line, FAQ from real queries, and a named owner with a real contact.
- **Trust we can honestly show:** owner and contact, how it works and what stays in the browser, truthful last-updated dates. We do NOT add BCBA/clinician reviewers, awards or counts unless Sahil supplies a real person and credential. Competitors rank on .org/.gov/clinic trust; we cannot copy that, so the lever is usefulness plus mentions.
- **India (6, audit):** real upside is LabelFit (flipkart/meesho/amazon label crop, 10k-100k searches) and TicketRun (tambola, lucky draw); little for GoalTally, PaneldEx, PrepLabel. Hindi only where demand is shown (tambola, lucky draw).
- **Speed (4):** static sites; gate T6 needs PageSpeed Insights field data, which I cannot run from this container (proxy blocks our hosts). Research verifies live.

## Rules for every change
1. One tool at a time, small commits on claude/ecstatic-pascal-yzcrhr, tests green (`node tools/seo-check.mjs`, browser QA).
2. Dated entry in docs/seo-changelog.md for every change.
3. Protected, no URL change or removal without Assistant sign-off: labelfit /vinted-label-thermal-printer, labelfit and goaltally homes, every ChatGPT landing page, any page with clicks.
4. Page changes go live only after the page map and self-score for that tool are confirmed (Assistant/Sahil). Technical header fixes may go first.
5. No new tools or mass pages; new pages only for queries with proven impressions or Sahil-approved proposals.

## Honest rating
6/10. Strong on Google's duplicate and CWV guidance (primary pages) and on our own first-hand data; weak on page-quality specifics because the helpful-content text came back as fragments, tool-page ranking evidence is vendor opinion, India competitor claims come from their own marketing, and I measured no speed or live results.
