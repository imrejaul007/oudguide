# Encyclopedia discovery and Arabic coverage, 6 December 2026

## Reader journeys

The header keeps supplier search as the default. Choose Guides to search the encyclopedia. The English and Arabic indexes also work with JavaScript disabled. Each lists every eligible canonical entry in topic groups, with recent reviews and shortcuts to common buying questions.

Search ranks literal terms, alternate spellings, titles and opening answers. Arabic diacritics, elongation and common spelling variants are normalized. A topic filter and 20 results per page keep large sets manageable. Readers can repeat a query in the other language or send it to the supplier directory. This is a keyword search. It does not generate a new answer. Search result URLs are excluded from indexing and point to the main language index as canonical.

## Arabic editorial handoff

The homepage and encyclopedia count only the entries eligible in their own language. The English index currently links 555 entries and the Arabic index links 284. An Arabic page awaiting review explains its status and links to the English original. The review date refers to that original. Pending pages remain outside the Arabic sitemap, answer feed and encyclopedia results.

All 24 GCC sourcing drafts now include Arabic openings, sections, limits, next steps and source descriptions. Start editorial review with [concentrates](https://www.oudguide.com/ar/guides/buying/in/united-arab-emirates/fragrance-oils), [branded wholesale](https://www.oudguide.com/ar/guides/buying/in/united-arab-emirates/wholesale-perfumes), [white label](https://www.oudguide.com/ar/guides/buying/in/united-arab-emirates/white-label-perfume) and [custom manufacturing](https://www.oudguide.com/ar/guides/buying/in/united-arab-emirates/perfume-manufacturing).

The [field inventory](arabic-coverage-2026-12-06.csv) covers all 271 pending entries. Of these, 83 contain the checked Arabic article fields. Another 188 lack even an Arabic opening answer. Missing source translations appear separately. Presence checks cannot assess meaning, accuracy or differences between editions. Review the entire rendered page against its sources before approving it. Record corrections, reviewer and date. Change eligibility only for individually cleared entries and update any draft-specific wording and tests at release.

Generate a fresh inventory with `node scripts/arabic-coverage.mjs > current-coverage.csv`. Keep signed editorial decisions separately so regeneration cannot overwrite them.

## Verification

- Run the test suite, production build and `node scripts/smoke-production.mjs --crawl`.
- Run `node scripts/check-guide-discovery.mjs` against production to compare the two indexes with the answer feeds, check search metadata and pagination, and verify the four draft notices.
- For browser checks start the production build on port 3493 and run `python scripts/check-guide-browser.py` with Playwright. Set CHROMIUM_PATH if using a system browser.
- Compare search impressions, clicks and selected canonical URLs after recrawl. Review mobile field data separately from viewport tests.
