# Oud Guide release checks · 15 December 2026

Applies to the public English and Arabic site. Audit IDs match the December findings. A change on main does not establish what a visitor sees. Confirm the production deployment points to the approved commit before collecting new measurements.

## Decisions and remaining verification

| Findings | Implemented behavior | Verification or dependency |
| --- | --- | --- |
| OG01–02 | Separate manual RFQ review from approval to share buyer contact details. Describe actual form collection. | The business owner must supply the legal operator, address and approved retention periods. Verify process and notice together. |
| OG03–06 | Treat seller statements as declarations. Examples have no actions. Both search keys work. Filtered directories omit ItemList. | Check Hojai, Dubai wholesale, Ireland retailers and direct visits to sample profiles. Verify each supplier before upgrading a claim. |
| OG07 | Link contact and perfume manufacturing in both language footers. | Confirm four same-language paths from home. |
| OG08–10 | Keep all regional URLs. Distinguish the regional questions and country evidence. Limit recommendations and language switches to approved Arabic targets. | Have a native editor review terminology. A missing translation should lead to a clearly named hub or English guide. Pending content remains excluded. |
| OG11–13 | Keep arbitrary filter combinations out of search. Exclude private workspaces and journal shells. List the evidence pages for published businesses. | Use local market pages only where actual options exist. Publish only approved seller offers with current batch and price evidence. Never invent inventory to fill empty storefronts. |
| OG14–16 | Use subject-specific illustrations where they match, add intrinsic bounds, align article markup with rendered art and date real answer edits. | Collect original photography and verified publication records. Never substitute a review or deploy date for first publication. |
| OG17–18 | Revalidate public reference detail routes hourly. Keep session behavior separate. Limit repeated comparison options and duplicate hub markup. | Check second requests, locale transitions and content freshness. Compare field p75 by template after sufficient traffic. |
| OG19–22 | Shorten regional answers, remove rotating house links from country suggestions, disclose catalogue examples, publish Arabic hubs in the reading map. | Check the 401/403 source sample in a regular browser. Replace unstable links with the exact authoritative record where one exists. Do not treat bot challenges as proof of deletion. |
| OG23–26 | Generate category preview PNGs. Use one main landmark. Keep the existing search access policy and separate training preference. | Retest apex forwarding at the domain provider. The initial apex-to-www response is upstream of application routing. |

## Evidence from the local production build

Phase 5 at `9ab6df5` passed the following checks with external delivery and database integrations disabled. The figures describe the built revision. Production needs a separate measurement after release.

| Check | Result |
| --- | --- |
| Test suite and pack validation | 521 tests passed. The offline validator passed for 772 named routes, 50 database tables and 25 API operations. |
| Page discovery | 996 sitemap URLs tested, 1,112 distinct linked paths and 836 fragment targets. Zero unexpected redirects or issues reported by the rendered crawl. |
| Language and answer discovery | 612 English and 284 Arabic answer entries. Checked visible text and dates for 170 edited entries. Four UAE drafts remained excluded. |
| Image output | 2,515 image elements had intrinsic dimensions. 445 pages included a hero illustration and 443 used topic preview cards. All five PNGs measured 1200 × 630. |
| Public cache headers | 872 responses had a positive shared-cache lifetime. Verify cache hits at the deployed edge separately. |
| Buyer journeys | 111 HTTP checks, 24 comparison panels, the UAE price feed and both CSV downloads passed. Sample layouts were checked at 360 and 1440 pixels. |

For the 40 rewritten regional guides in each language, the comparison used the rendered short answer and article body. Lowercase the words and compare sets of consecutive five-word sequences using intersection divided by union. Of 780 pairs in each language, none reached the audit threshold of 80%. The highest was 66.57% in English and 63.49% in Arabic. This measures wording overlap only. Geographic evidence still requires editorial review.

Phase 6 passed all 521 tests, the production build and the 111 HTTP checks. The repeat crawl of 996 URLs again reported zero issues and zero redirects. This crawl saw 865 responses with positive shared-cache lifetimes. These counts vary with first requests and revalidation. The browser and content review repeated the overlap check and tested the home, shelf life, documentation, UAE, Thailand, Hojai results, comparison and Tripura pages in Chromium. At both 360 and 1440 pixels, each language had one main landmark and one primary heading per tested page. Neither viewport showed horizontal overflow or a broken loaded image. Both logs downloaded under the expected localized filenames. The final local English guide index measured 273,698 bytes of decoded HTML and the comparison hub measured 90,640 bytes. The December production baseline was approximately 450 and 383 KiB respectively. Actual field performance remains unmeasured.

## Release decisions

- Use the existing UAE guide to compare an offer and reach Dubai listings. Keep empty and filtered results out of search until there is enough verified information for a standalone local guide.
- Provide an inspection sheet on the storage guide, sample checks on the Thailand guide and a document checklist on the trade guide. The CITES PC27 reference now has an additional official meeting index. A reachable index alone cannot establish whether each PDF remains accessible to every reader.
- Use the commercial relationship already on the ownership page in the bilingual footer. Avoid unqualified claims of independence or certification in search descriptions, publisher schema and site navigation. Direct buyers to evidence for their specific lot.
- Keep the existing training opt-out explicit for GPTBot. Search access remains open for public content under the general rule.

## Reproduction

Run from the repository root with the pinned package manager and Node 24.

```sh
pnpm install --frozen-lockfile
npm run validate:pack
npm test
OUDGUIDE_LOW_MEMORY_BUILD=1 pnpm --filter @oudguide/web build
pnpm test:smoke --crawl
```

## Acceptance

Run the test suite, production build and production smoke script from the repository root. On a deployed revision, request /sitemap.xml and validate every locale pair and the ten verification paths. Inspect contact, manufacturing, country and origin URLs in Search Console. Compare 28-day and 56-day periods with URL cohorts held constant. Record web and generative reports separately. Review RFQ consent using controlled test recipients in staging only.
