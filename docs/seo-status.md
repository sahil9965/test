# SEO recovery status, 3 Dec 2026 (Mini tools chat)

Branch `claude/ecstatic-pascal-yzcrhr`. Nothing verified live: the agent proxy blocks roohsites.com, so Research's live QA is still needed. Details per change: docs/seo-changelog.md; page maps: docs/seo-pagemaps/.

- **GoalTally:** done, `249b840`; CLS fix after Research QA (tool height reserved, local CLS <= 0.05 on all pages) (home sample graph, ABC PDF buttons, cold-probe example, .xlsx template); About `02445c6`. Open: live check, first Search Console reading of the PDF canonicals.
- **PaneldEx:** done, `e28fadf` (downloads line, directory example image). Open: protect pages unchanged; 0 pages indexed is a site-level call.
- **LabelFit:** done, `1aac44f` (Flipkart indexable and retitled, Meesho retitled). Held by Assistant: SKU sort, A4 4-up, Flipkart/Meesho presets, Amazon India page.
- **TicketRun:** done, `3c8022c` (301 1-250 to 1-500 and 1-2000 to 1-1000, 4 PDFs also 301). Fixes after Research QA: `0a05fe2` (1-100 and 1-500 rewritten: overlap 49% to 13%/5%/4%, two titles shortened), config.js deferred for LCP. Open: LCP 2.6 s not reproducible locally (re-run needed); no change to /numbered-raffle-ticket-generator until the first Search Console reading; tambola next month.
- **PrepLabel:** no content changes (Assistant decision), page map `1ffe467`; About `02445c6`. Open: protect /suffocation-warning-label, /, /sold-as-set-label.
- **All:** 13 tools hidden; PDFs canonicalised; hub lists only the five. Open: `sites/hub/pins/schedule.json` still names hidden tools' pages; hidden-tool noindex headers and PDF Link headers need live confirmation.
- **Messaging:** sending to the Assistant chat failed with `elevated_session_untrusted_device`; the one message to the Research chat (session_01LcdyBRGiYv2npFLLsUqQtJ) has NOT been sent, waiting for Sahil's confirmation here.

- **Post-QA fixes (this round):** sitemap lastmod from each page's Last updated date (`dcc7ac2`); email_off on the five About pages; 1-2000 pin removed. Pins: reversed later the same day (Assistant decision): the 85 hidden-tool pins were removed from the schedule (158 to 73 posts); pins.mjs skips hidden tools; published pins stay on Pinterest. PrepLabel local CLS 0.2-0.4 FIXED (see below).
- **PrepLabel CLS fix:** tool height reserved per page; local CLS now <= 0.02 on home and two inner pages at 3 widths, <= 0.05 on all pages. Live re-run needed.
- **TicketRun LCP (live 2.1-2.6 s on the how-to page):** base.css + style.css inlined at build time (cf-build), local LCP about 590 to 340 ms; confirm live. PrepLabel CLS fix `3534e05` kept (Research live CLS 0.000; it only reserves height).
