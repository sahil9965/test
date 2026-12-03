# Handoff: Mini tools chat (3 Dec 2026)

## Done
- Branch `claude/ecstatic-pascal-yzcrhr` only (never main). Booking site published from slotsmith (`d4b9b66`).
- Free-traffic recovery for the five kept tools (goaltally, paneldex, ticketrun, preplabel, labelfit); the other 13 are hidden (noindex, no sitemap, no links from kept sites or the hub). Reversible: empty `hidden` in tools/index-plan.json, rerun index-plan.mjs.
- PDFs get `Link: rel=canonical` headers (cf-build). Named owner and contact on all five About pages; email wrapped in `email_off`.
- GoalTally `249b840` (sample graph, ABC PDF buttons, cold-probe example, .xlsx template); PaneldEx `e28fadf`; LabelFit `1aac44f`; TicketRun `3c8022c` (301 1-250 to 1-500, 1-2000 to 1-1000) and `0a05fe2` (1-100 and 1-500 rewritten, overlap 49% to 13%).
- Post-QA fixes: sitemap lastmod from each page's Last updated date, GoalTally and PrepLabel tool height reserved (CLS), TicketRun CSS inlined at build (`747ba70`, LCP), 1-2000 pin removed.
- Page maps in docs/seo-pagemaps/, per-change log in docs/seo-changelog.md, status in docs/seo-status.md.

## Open
1. Research's last live re-measure of the TicketRun how-to LCP (limit 2.5 s); Assistant chat asks for it.
2. Held by Assistant: LabelFit SKU sort, A4 4-up, Flipkart/Meesho presets, Amazon India page. Tambola generator next month. Ask Sahil before any new tool.
3. First Search Console reading before touching /numbered-raffle-ticket-generator; check PDF canonicals in URL Inspection.
4. 3 Dec decision: compare Search Console before/after 12 Nov, which hidden tools return.
5. Pins: the 85 hidden-tool pins were removed from the schedule (158 to 73); tools/pins.mjs skips hidden tools. Pins already on Pinterest, and any queued in Pinterest itself, must be deleted by hand.

## Know for next time
- The proxy blocks roohsites.com: no live checks here; Research does live QA.
- Do not run `node src/ticketrun/pages.mjs`: its output is behind the committed HTML. Edit the HTML and mirror in src.
- Browser QA: copy tools/qa.mjs, import `/opt/node-tools/node_modules/playwright/index.mjs`, `executablePath:"/opt/pw-browsers/chromium"`; delete the copy.
- Commit page edits before `node tools/sitemap.mjs sites/<slug>` (lastmod uses the page's Last updated date).
- Sending to Assistant/Research chats may fail (`elevated_session_untrusted_device`); receiving works. Ask Sahil before messaging.
- Standing rule: research first, state sources checked, a self-rating /10.
