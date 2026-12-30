# Oud Guide • portal review and implementation order
30 December 2026 · baseline 1d242e4

## What a buyer encounters

The English and Arabic homepages combine an encyclopedia, marketplace, price tools and lead intake. The first section alone has ten shortcuts, six category links (wood and incense share a destination), a search form and multiple competing quote prompts. CSS hides the quick form on small screens. The introductory copy tells a reader to start with a material without explaining the differences. The supplier form depends on JavaScript even for a plain lookup. Keyboard users must traverse the shared navigation before reaching the content.

The [oil guide](https://www.oudguide.com/en/guides/buying/choosing-oud-oil) already has a dated review, a direct answer and a practical sample decision. Preserve that distinction between editorial guidance and commercial relationships. The site has 66 page.tsx entries including dynamic routes. This is a template and sampled journey review, not a crawl of every URL.

## Five competing answers to buyer searches

AXO here means accessible interaction and task completion by users and software agents. The comparison uses public page structure, headings, controls and links. GEO observations describe reusable evidence, not measured AI citations. The HTML inventory below records schema presence. Rich-result eligibility, pixel comparisons, field performance and private rankings were not measured.

| Page | Navigation and UI | SEO and answer format | Evidence and attribution | Next action |
|---|---|---|---|---|
| [Agarwood Guide](https://agarwoodguide.com/guides/buying-guide/buying-oud-oil/) | Five main destinations, lead image, jump list | Purchase intent in title, purity and sample sections, FAQ | Fact-check label and specific checks for seller claims | Checklist then seller directory |
| [Al Haramain UAE](https://shop.alharamainperfumes.com/uae/blog/post/dehn-al-oudh-pure-oud-oil-guide) | Grade and origin comparisons before selection advice | Spelling variants, definition and first purchase steps | Maker perspective tied to named lines, avoid generalizing its grade system | Try or compare oils in store |
| [Ensar Oud](https://www.ensaroud.com/blog/how-to-apply-oud/) | Long narrative, author and replies | How-to title and distinct starting recommendations | Named author Adam Coburn, personal experience | Product discovery and comments |
| [NUHOUD](https://nuhoud.com/pages/faq) | Deep FAQ with considerable navigation before answers | Size, use and supply questions broken into subtopics | Separates its own practices from general oil explanations | Resolve sizing and order objections |
| [Oudimentary](https://oudimentary.com/en-ca/pages/faq) | Regional FAQ with product and policy sections | Size and delivery intent | Concrete fill ranges give context to nominal sizes | Check quantity and returns before purchase |
| [Oud Guide](https://www.oudguide.com/en) | Dense first screen, useful comparison tools below | Broad title, reviewed guide pages stronger than home for direct answers | Commercial disclosure and editorial sources | Search, comparison, RFQ and directory compete |

## Release order and checks

1. Home and navigation. Lead with a material decision, editorial image, guide and price paths. Keep directory search and ownership visible. Group secondary tools and quote inputs in native disclosures. Add a skip link across both locales. Check 320–1440 px, keyboard, RTL and image sizing.
2. Search and answers. Align title, lead and structured links with visible choices. Maintain the existing canonical, locale, large-image and review rules. Check the directory GET parameters, private label routing and form labels. Keep public reading separate from private quote submission. Leave GPTBot training restrictions and blocked private paths intact.
3. Editorial depth. For the highest-impression guide in each language, check that the first answer, source, reviewer, date and buyer action agree. Replace generic grade claims with documented lot examples only when evidence is available. Keep unreviewed translations out of indexing. Test links from product to evidence to supplier.
4. Release measurement. Compare 28 days before and after by locale and device. Track home to guide, search to supplier, quote starts to completion and zero-result searches without personal fields. Verify selected canonicals in Search Console. Measure field LCP, INP and CLS at p75. Repeat fixed buyer queries monthly and record actual cited URLs separately from search impressions. Roll back the release if navigation, disclosure, locale or quote paths break.

## Live HTML inventory before release

All 17 requests returned 200. Chromium parsed the response bodies with scripts disabled. Each had one H1, one canonical and one description. Counts include navigation and footer. KiB is decoded HTML only. Missing alt means the attribute was absent, not an assessment of caption quality.

| Page | KiB | H2 | Links | Images / missing alt | hreflang | Selected top-level JSON-LD |
|---|---:|---:|---:|---:|---:|---|
| Home EN |207|10|122|11 / 0|3|WebSite, Organization|
| Home AR |190|10|122|11 / 0|3|WebSite, Organization|
| Choosing oud oil EN |121|6|65|3 / 0|3|Article, BreadcrumbList|
| Directory EN |124|0|70|2 / 0|3|FAQPage, ItemList|
| Oud wood EN |169|8|74|3 / 0|3|Article|
| Oud oil AR |161|8|76|3 / 0|3|Article|
| Market EN |200|4|59|2 / 0|3|Dataset, ItemList|
| RFQ EN |90|1|48|2 / 0|3|None|
| Tools EN |79|3|71|2 / 0|3|None|
| World EN |395|8|778|2 / 0|3|CollectionPage|
| Guides EN |336|3|841|2 / 0|3|ItemList|
| Compare EN |108|4|71|2 / 0|3|None|
| Agarwood Guide |99|9|79|4 / 0|0|FAQPage, ImageObject|
| Ensar Oud |267|4|153|4 / 0|0|Article, Person|
| NUHOUD |653|11|61|10 / 0|3|FAQPage, OnlineStore|
| Al Haramain |212|11|207|75 / 25|8|BlogPosting|
| Oudimentary |347|0|59|2 / 0|3|BreadcrumbList|

Directory questions skipped H2, reused the ranking-policy link for ownership and shared a React key. Correct the heading levels, target and Arabic wording together so the visible answers and schema stay aligned. For Guides and World, measure task success and rendering cost before splitting long lists. Prototype alphabet or region jumps, retain crawlable deep links and compare URL coverage before rollout. Do not add FAQ markup to forms simply to fill empty cells.
