# LabelFit page map and self-score (3 Dec 2026, for Assistant confirmation)

Nothing here is live; no LabelFit file has been changed. Evidence: Research audit 3 Dec, repo code and pages read today. **Competitor features could not be checked first-hand**: the session's network blocks ecropper.in, pdf.pi7.org, sellerbox.in, quicklabelcrop.com and meeship.in (DNS refused), so competitor claims below are from Research's audit section 4 and search-result summaries (their own marketing pages), not tested.

Facts: 12 pages (6 indexable, 6 noindex since 12 Nov). Google: all 6 indexable pages indexed. Clicks Oct 2 / Nov 0; Umami 90d 102 visitors, outputs pdf 276, png 76 (the most-used tool). ChatGPT views: / 23, /vinted-label-thermal-printer 13, /flipkart-label-crop-4x6 3 (noindex page). India demand (Keyword Planner): "flipkart label crop", "meesho label crop", "amazon label crop" each 10k-100k a month; "flipkart label crop 4x6" 10-100.

## What the tool really does today (from sites/labelfit/app.js and core.js)
| Capability | Today | Evidence |
|---|---|---|
| Crop label from an A4 PDF (auto-detect + draggable box) | YES | label-block detection in core.js; box editing in app.js |
| Save crop layout and reuse ("Save layout") | YES | saved `my:` layouts, pages say "set up once" |
| Several files / multi-page PDF in one go | YES | file input `multiple`; pages describe "many orders in one PDF" |
| 4x6 / 100x150 / A6 / 4x4 / 62 mm / 57 mm roll / custom output | YES | SIZE_OPTS |
| **A4 output** | PARTIAL: "A4, 2 per sheet" (and Letter 2 per sheet). No 4-up or custom grid. | SIZE_OPTS "Sheets", core.js slots=2 |
| **Several labels per sheet** | PARTIAL: 2 per sheet only | slots: 2 |
| Packing slip / invoice dropped, kept, or on its own page | YES | slips and customs options |
| **SKU sort** | NO. No SKU code anywhere in the JS. The vendored pdf.js could read a PDF text layer, so it is feasible if Flipkart/Meesho labels are text PDFs (unverified: I have no sample labels). | grep sku/sort in *.js |
| Flipkart / Meesho specific preset | NO (pages use Auto-detect) | no `data-preset` on either page |
| Processing | all in the browser, nothing uploaded | app.js, privacy page |

**Do competitors really lead?** Unverified. Research's audit says the Indian tools each have one page per marketplace plus "SKU sort", "Meesho + Flipkart" and A4/4x6 options. Search summaries mention SKU sorting/pick lists at ShippingLabel.co (Android app), PDF Cropper, Q Crop Label and LabelCrop.io, all from their marketing text. So SKU sort and multi-marketplace pages are plausible differentiators, A4 2-up we already have. Research should open 2-3 competitor pages and confirm SKU sort is free and in-browser before we build.

## Build estimates (proposals, nothing built)
| Item | Estimate | Needs |
|---|---|---|
| SKU sort (group/sort pages by SKU read from the label text, show a count per SKU) | 1.5-2 days incl. testing | Sahil supplies 3-5 real sample Flipkart and Meesho label PDFs (remove customer details); confirm labels are text, not images |
| 4-up / custom grid per A4 sheet | 0.5-1 day | decision whether sellers print on A4 sticker sheets |
| Flipkart and Meesho presets (default size 4x6, saved box) | 2-3 hours | sample PDFs |
| Amazon India page + preset | 0.5 day after SKU/preset work | sample Amazon India label PDFs; without them we would be writing about a layout we have not tested |

## Page map
| Page | Evidence | Verdict | Plan (reason) |
|---|---|---|---|
| / (protected) | indexed, 2 clicks, 62 Umami visits, ChatGPT 23 | KEEP | No change except the links below. |
| /vinted-label-thermal-printer (protected) | indexed, pos 11-24, Umami 34, ChatGPT 13, no tool ranks there | KEEP | Unchanged. |
| /meesho-label-crop-4x6 | indexed, 1,886 words, 7 FAQ | IMPROVE | New title/H1/description around "meesho label crop" (below); first screen already has the quick answer; add the 2-up A4 and multi-file facts only where true. |
| /flipkart-label-crop-4x6 (protected, ChatGPT 3) | noindex since 12 Nov, never known to Google, 1,716 words on the page, 6 FAQ, linked from home and Meesho; text overlap with the Meesho page only 4% | IMPROVE + make indexable (PROPOSAL, goes live only after your OK) | Remove noindex (in index-plan.json), title/H1 as below, add Flipkart-specific wording only from real sample labels. Reason: 10k-100k India demand, already used via ChatGPT. |
| /usps-label-to-4x6 | indexed, US | KEEP | Unchanged. |
| /ebay-half-sheet..., /evri-label-6x4, /royal-mail-label-6x4, /print-shipping-label-from-phone, /split-shipping-label-and-packing-slip | noindex since 12 Nov, 629-748 words | KEEP noindex for now | Not duplicates (overlap ~0%); they are thin-ish single-carrier variants. Decide per page after the first Search Console reading; do not switch on in bulk (scaled-content risk). |
| /about | 333 words, "Rooh Sites team" | IMPROVE | Named owner + contact (needs your OK), same as GoalTally. |
| /privacy | | KEEP | |
| New: Amazon India label crop page | demand 10k-100k, no page, no tested layout | PROPOSAL, not recommended yet | One page only after we have a real Amazon India sample PDF and the tool handles it; otherwise we would publish an untested claim. Recommendation: do Flipkart (index) + Meesho (improve) first, Amazon after samples. |
| MERGE / REMOVE | none | n/a | No duplicates. |

## Wording proposals (title <= 60, description <= 160)
- Flipkart: title "Flipkart Label Crop: Print on 4x6 Thermal Labels" (48); H1 "Flipkart Label Crop Tool for 4x6 Thermal Printers"; description "Crop a Flipkart shipping label from the A4 PDF and print it on 4x6 (100 x 150 mm) thermal labels. Save the crop once. Free, nothing uploaded." (~141). Why: the 4x6 stays, but "Flipkart label crop" comes first because that is the query with volume (10k-100k vs 10-100).
- Meesho: title "Meesho Label Crop: Print on 4x6 Thermal Labels" (47); H1 "Meesho Label Crop Tool for 4x6 Thermal Printers"; description "Crop a Meesho label from the A4 PDF and print it on 4x6 (100 x 150 mm) thermal labels. Save the crop once and reuse it. Free, nothing uploaded." (~144). Meesho is indexed, so this is an in-place title change on an indexed page: do after the Flipkart decision, one change at a time.

## Self-score against gates (my view; Research verifies live)
| Gate | Score | Note |
|---|---|---|
| T1/T2 | pass locally | Flipkart is the only deliberate noindex on a page we want indexed |
| T3 | pass except wording above | titles <= 60 today, but not built around the real query |
| T4/T5 | partial | home links both crop pages; no sibling-link audit |
| T6 | NOT MEASURED | |
| T7 | partial | no named owner/contact |
| T8 | not validated | |
| C1 | partial | Flipkart/Meesho target "...4x6", not the volume query |
| C2 | pass | quick-answer block on both pages |
| C3 | partial | no screenshot of a real Flipkart/Meesho label (privacy; would need a made-up sample, labelled) |
| C4 | pass | max overlap 4% |
| C5 | pass | claims limited to what the code does; competitor claims marked unverified |
| C6 | pass | Flipkart 1,521 words in the article |
| M1 | partial | changelog started |
| I1 | partial | demand measured by Research; no Hindi proposed (not shown) |
| P1 | pass so far | Vinted and home untouched |
Overall: 6/10. The pages are solid; what is missing is proof that we match the Indian competitors on features, which needs sample labels and a first-hand look at them.

## Decisions for Sahil
1. Make /flipkart-label-crop-4x6 indexable and retitle it (and Meesho)?
2. Provide 3-5 real sample Flipkart, Meesho and Amazon India label PDFs (customer details removed)?
3. After samples: build SKU sort (about 2 days)? A4 4-up (about 1 day)?
4. Named owner and contact on /about?
