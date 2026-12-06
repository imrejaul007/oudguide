# oud guide Global seo plan

6 December 2026 · OudGuide.com · English and Arabic

## Objective and baseline

Help visitors identify oud, compare evidence and prices, locate a documented supplier and submit a private requirement. Measure qualified enquiries, non-brand discovery and independent citations by language and market. Keep paid visibility separate from editorial judgments. Preserve existing useful URLs.

At 4c0ffb6 the audit found 931 sitemap entries, 555 reviewed English records and 284 Arabic equivalents eligible for indexing. Of 249 territories, 71 had exact English buying hubs, 36 Arabic hubs and 45 four-service English sets. Registry-only entries stay excluded. The 70-query retrieval panel surfaced Oud Guide seven times by query, six after removing the name-like query. Retrieval alone cannot establish answer citations or global rankings.

## Delivery sequence

1. **Trust and measurement, weeks 1–2.** Correct supplier labels, counts, metadata, authorship and dates. Establish search baselines. Preserve contact privacy.
2. **Country answers and technical checks, weeks 1–4.** Rewrite 70 repeated introductions using country-specific records. Check locale eligibility, sitemap, structured data and internal paths. Protect Assam, tola, age, Boya, Dubai pricing and India comparisons.
3. **Buyer tools and market evidence, weeks 2–5.** Connect price, sample and weight questions. Separate historical observations from current availability. Build reproducible comparisons.
4. **Directory and subject depth, weeks 3–6.** Prioritise Dubai, Riyadh and London. Link documented profiles, samples, authenticity, grades and origin evidence. Keep retailer website links off profiles and route wholesale contacts through private requirements.
5. **Arabic and international services, weeks 3–10.** Review GCC translations first. Audit 45 sets of oils, wholesale perfume, white label and manufacturing. Review the other 26 hub markets for distinct service demand. Expand beyond the initial US, UK, India, Germany and Gulf cohort using measured demand. Require local evidence for new territory coverage.
6. **Research and evaluation, weeks 6–12 and ongoing.** Publish versioned evidence and corrections. Compare changed and unchanged pages after 28 and 56 days. Reprioritise at day 90. Track actual cited answers separately from discovery, mentions and referral traffic.

Run the repository tests and web type checks for code releases. Inspect representative rendered pages in both languages. Record any unavailable checks and evidence dependencies here. Never invent a supplier, field visit, price, review or translation approval.

## Implementation register · 6 December

The plan was committed first in f69be9b. The following changes are on main. A phase stays open until its remaining checks and evidence are available.

| Phase | Delivered | Still open |
|---|---|---|
| 1 · 7dc8268 | Bilingual supplier status and snippets. Unknown queue totals suppressed. Dataset date fallback removed in phase 2. | Confirm per-article credits and review dates. Obtain Search Console, Bing and verified crawler logs. |
| 2 · bf3e9ba | Replaced all 70 repeated source answers. Thailand keeps its separate published wording, so 69 visible English answers change. English edits have separate update dates. | Recheck search engine selected canonicals and compare country performance. |
| 3 · 9b230c7 | Latest UAE edition separates available listings, reports median and range, seller count and exclusions. Tools accept the actual seller fill weight. | Obtain fresh independent quotes and Saudi observations. Existing listing prices are historical asking prices. |
| 4 · fe50bb8 | Linked directory profiles, evidence records and private quote pages. Added a bilingual comparison of wood, oil, attar and bakhoor. | Collect field records, independent lot photographs, branch checks and consented reviews. |
| 5 · c7a55bc | Updated Arabic buying answers for Saudi Arabia, Qatar, Kuwait, Bahrain and Oman. Added links between country and service pages. English fallbacks are labelled in Arabic. | Native editorial review and release of pending translations. No new locale or unverified listing was published. |
| 6 · measurement | Added the [70-query panel](global-search/queries.csv), [249-market inventory](global-search/markets.csv) and reproducible reporting commands below. | Collect independent answer captures, referral outcomes and repeat observations. No citation uplift has been measured. |

## Measurement and release commands

Run from the repository root with Node 22.6+ and Python 3. Keep answer screenshots and private analytics outside the public repository.

```sh
node --experimental-strip-types scripts/global-market-coverage.mjs > docs/global-search/markets.csv
node --experimental-strip-types scripts/arabic-coverage.mjs > /tmp/oud-arabic-review.csv
python3 scripts/search-citations.py > /tmp/oud-answer-runs.csv
python3 scripts/search-citations.py /tmp/oud-answer-runs.csv
python3 tests/test_search_citations.py
npm test
(cd apps/web && OUDGUIDE_LOW_MEMORY_BUILD=1 npm run build)
```

The market inventory checks exact article paths and language eligibility. An absent hub does not imply absent regional or origin content. The query panel preserves retrieval URLs from one search exercise. Suggested variants are untested. For each valid fresh answer record the date, actual market, language, model and search mode, a yes/no brand mention, space-separated citation URLs and a private evidence reference. Set valid to yes or no. Blank runs are ignored. Score separate periods separately. Mentions and linked answers have independent numerators. An answer citing multiple Oud Guide pages counts once. A related store citation does not count as an Oud Guide citation.

## Work packages

### 1. Correct supplier verification claims

P0 · Week 1 · Directory editor + engineering

Both titles imply verification. All five effective public profiles are seller-declared. The earlier audit counted a raw owner flag before the application applied its current evidence rules. The publication flag only excludes demos. The research count compares two identical flags.

Use Listed wholesale suppliers and مورّدو الجملة المدرجون. Separate identity, ownership and lot evidence. Require source, scope and expiry for each badge. Read queue counts from actual review state or omit them.

**Acceptance** — Fixtures for declared, expired, owner-confirmed, pending and demo. Check cards, metadata, directory, structured data and feeds in EN and AR. Never disclose private contacts.

Relevant area — `app/[locale]/b2b/suppliers/page.tsx 17–24, lib/data.ts 82–384 and 476–500` (source paths relative to apps/web/src).

### 2. Establish actual discovery baseline

P0 · Week 1 · Analytics + engineering

Public robots permits content. Search retrieval already finds Oud Guide. Index coverage and bot HTTP responses remain unknown.

Export 90 days of Search Console queries by country, device and landing page. Inspect 30 representative URLs. Check verified OAI-SearchBot, Bing and Google requests at CDN and origin. Preserve training preference and private exclusions.

**Acceptance** — Record selected canonical, last crawl, blocked or challenged responses and referral conversions. Investigate non-200s by template. Submit canonical sitemap to Google and Bing.

Relevant area — `app/robots.txt, app/sitemap.ts, lib/metadata.ts, production logs` (source paths relative to apps/web/src).

### 3. Replace generic destination answers

P0 · Week 1–2 · Editorial + data

70 English answers start identically. US, UK, Saudi, India and Germany show the pattern live. This concerns the introduction only.

Start with US, UK, Saudi Arabia, India and Germany. Give a local purchasing decision, dated evidence, currency and uncertainty in the first paragraph. Continue through all 70. Keep existing paths.

**Acceptance** — Native or local reviewer signs each. Reject repeated first 80 characters after removing place names. Check links to material, market and supplier records.

Relevant area — `data/articles/destination-guides.ts 888` (source paths relative to apps/web/src).

### 4. Make attribution and commercial interests precise

P0 · Week 1–2 · Editor + engineering

Global reviewer attribution can obscure who checked individual lots. Dataset dates can fall back to a review date or fixed date. Existing ownership disclosure is valuable.

Store actual author, reviewer, evidence date and substantive update separately. Omit unknown dates. Show commercial relationships beside recommendations, identify paid placement and separate it from editorial selection.

**Acceptance** — Visible credits and dates agree with JSON-LD, sitemap and downloads. Review five commercial and five independent articles. No synthetic dates or ratings.

Relevant area — `lib/jsonld.ts 188–212 and 433–434, lib/reviewer-register.ts, lib/articles.ts 314–327, app/[locale]/about/ownership` (source paths relative to apps/web/src).

### 5. Refresh UAE evidence and start Saudi series

P1 · Weeks 2–4 · Market researcher

General market snapshot names 26 October. UAE report includes unavailable packs. Oud Index exposes convenient units.

Keep historical editions. Record date, source, stock, grade as sold, channel, currency, mass, shipping and lot. Split asking prices from paid transactions. Show median, min, max, n, seller count and exclusions. Offer CSV and a version URL.

**Acceptance** — Recalculate ten rows. Never pool wood and oil or retail and bulk. Withhold national claims on sparse evidence. Monthly refresh or mark stale.

Relevant area — `app/[locale]/market, data/market-editions.json, data/retail-observations.ts, app/data` (source paths relative to apps/web/src).

### 6. Build usable local directories

P1 · Weeks 2–4 · Field research

Five listed records globally. Dubai and Riyadh already have procurement guides. Local results include actual shops and branches.

Pilot Dubai, Riyadh and London. Verify product, district, hours where permitted, sample terms and last check. Add city pages only with distinctive records. Link guide to profile to private RFQ. Keep wholesale contacts private and omit retailer outbound shop links.

**Acceptance** — First milestone of five documented options per pilot where evidence allows. Label incomplete coverage. Separately test enquiry success and privacy on mobile.

Relevant area — `app/[locale]/directory, app/[locale]/b2b/suppliers, lib/directory-evidence.ts` (source paths relative to apps/web/src).

### 7. Own definitions, authenticity and comparisons

P1 · Weeks 2–5 · Materials editor

Agarwood Guide spans beginner answers, grading, price and listings. Oud Guide already has strong technical coverage.

Update existing definition, grade and authenticity owners. Add original images with scale, blind notes, a three-way oud/attar/bakhoor comparison and explicit limits. Separate oil, chips and spray intent. Connect to glossary and calculator.

**Acceptance** — Each core claim has a nearby source, measured observation or explicit uncertainty. No universal grade or home authenticity guarantee. Check rendered answer without JavaScript.

Relevant area — `app/[locale]/guides/[...slug], data/articles, lib/search-copy.ts` (source paths relative to apps/web/src).

### 8. Recover missing language coverage selectively

P1 · Weeks 3–5 · Arabic desk

271 reviewed English records lack an eligible Arabic counterpart, including all 180 service records. This is an eligibility gap. Draft status varies.

First review Dubai and Riyadh city guides and GCC service pages. Use native terms for تولة، دهن، مروكي and بخور. Add local evidence. Retain individual review gates.

**Acceptance** — Only release approved equivalents with reciprocal canonicals per language and reciprocal hreflang plus x-default. Unready pages stay outside sitemap. Check RTL tables and numerals.

Relevant area — `lib/articles.ts 251–258, app/sitemap.ts 141–167, guide metadata 96–97` (source paths relative to apps/web/src).

### 9. Improve conversion and comparison tools

P1 · Weeks 3–5 · Engineering + editor

The tola glossary appears in retrieval. Existing tools compare weight and quotes. A volume answer requires more input.

Add deep links and server-rendered worked examples. Show seller mass and distinguish g from ml. Link comparison outputs to anonymised RFQ fields with consent.

**Acceptance** — Test conflicting seller weights, missing density, currencies, zero and decimal quantities. Keep personal quote parameters out of indexed URLs.

Relevant area — `app/[locale]/tools, compare, glossary/[slug], lib/buyer-math.ts` (source paths relative to apps/web/src).

### 10. Separate overlapping page purposes

P1 · Weeks 3–6 · SEO engineer

Every public supplier gets two page types. Several storage, price and grade pages also overlap in wording. Cannibalisation requires query evidence.

Directory owns identity and verification. Storefront owns MOQ, sample terms and quote. Compare query overlap over 8 weeks. Merge true duplicates with 301 and updated internal links. Preserve winning URLs.

**Acceptance** — One primary answer per intent, documented exceptions, no redirect chains. Protect Assam, Dubai pricing, age, tola, India comparison and Boya.

Relevant area — `app/sitemap.ts 148–157, directory/[slug], b2b/suppliers/[slug], guides and glossary` (source paths relative to apps/web/src).

### 11. Test release integrity and page usefulness

P1 · Weeks 3–6 · Engineering

Research territory exclusion is deliberate. Empty community and personal collection are sitemap candidates. Lowercase US resolves with uppercase canonical on a noindex page.

Keep registry excluded. Standardise case. Evaluate utility shells for noindex until useful independently. Add route tests for headers, HTML alternates, canonical, sitemap, schema and private endpoints. Check mobile field performance.

**Acceptance** — No sitemap redirects, noindex or broken alternates. Nonexistent routes return 404. Track p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 by template where data permits.

Relevant area — `app/sitemap.ts 36–125, lib/metadata.ts 43–87, app/[locale]/world/[iso2]/page.tsx 55, app/[locale]/community and collection` (source paths relative to apps/web/src).

### 12. Differentiate 180 service guides

P2 · Weeks 5–8 · Trade desk

45 destinations each cover four services in English. More combinations alone will not establish local supply.

Oils need evaluation lots. Wholesale perfume needs SKU and carton evidence. White label needs stock pack options. Manufacturing needs development terms and pilot approval. Add dated local quotes, cost examples and evidence of delivery scope.

**Acceptance** — Audit one complete country per region. Split further only with distinct demand and evidence. Record qualified RFQs by service and destination.

Relevant area — `data/articles, app/[locale]/for-businesses, sourcing and rfq` (source paths relative to apps/web/src).

### 13. Pilot native markets beyond English and Arabic

P2 · Weeks 5–10 · International editor

Metadata helper assumes two locales and a single opposite language. German, French and Asian queries surfaced native competitors.

Select the next locale using impressions, qualified leads and reviewer access. Pilot German or French, then Bahasa Indonesia or Japanese. Replace binary locale logic with per-record translation map before launch.

**Acceptance** — Ten reviewed pages per pilot if justified, correct language tags and navigation, self canonical, all equivalents reciprocal. No automatic country redirects.

Relevant area — `app/[locale], lib/metadata.ts, app/sitemap.ts, lib/route-resolver.ts` (source paths relative to apps/web/src).

### 14. Earn independent references

P2 · Weeks 6–12 · Research + partnerships

Publications, authorities and forums answer different questions. Independent mentions and backlink strength were not measured.

Release a reusable dated price dataset, photo atlas and bilingual trade glossary with methodology, licensing, stable citations and correction history. Invite specialist review. Publish consented sample reports and disclose affiliations.

**Acceptance** — Log external citations, corrections and referral leads. Avoid paid editorial rankings, fabricated testimonials and self-referential networks.

Relevant area — `app/data, app/[locale]/editorial-policy, corrections and community` (source paths relative to apps/web/src).

### 15. Decide what to scale

P2 · Weeks 8–12 · Search lead

Retrieval order changes by language, location and time. No fixed ChatGPT ranking exists.

Repeat prompts in fresh search-enabled sessions with recorded locale. Separate mentions, linked citations, referrals and accepted enquiries. Review lost queries and newly appearing hosts monthly.

**Acceptance** — Compare matched cohorts after 28 and 56 days. Expand only when local evidence and buyer outcomes justify maintenance. Archive superseded datasets.

Relevant area — `Search panel and query briefs in this workbook` (source paths relative to apps/web/src).

### 16. Differentiate supplier snippets

P1 · Week 2 · Engineering

Five storefronts repeat one English description. The five Arabic versions repeat another.

Generate a concise description from approved business name, region, material and sample status. Omit unavailable fields. Keep private contact details out.

**Acceptance** — Ten distinct descriptions, matched to visible facts. Check truncation and RTL display. Search engines may rewrite snippets.

Relevant area — `app/[locale]/b2b/suppliers/[slug]/page.tsx` (source paths relative to apps/web/src).

### 17. Audit search paths and markup by template

P1 · Weeks 2–4 · Engineering + editor

Search and metadata helpers exist. Script counts alone cannot establish validity. Country hubs and service pages need contextual links beyond the search form.

Crawl rendered anchors from both homepages. Flag unreachable records and pages only accessible through filters. Link origin to comparison to local evidence. Validate Article, BreadcrumbList and Dataset where applicable. Use business markup only for the represented entity.

**Acceptance** — Sample all templates in both languages. Zero invalid required fields or misleading offers. Priority pages reachable within three meaningful selections. Retest after a release.

Relevant area — `lib/jsonld.ts, lib/guide-search.ts, app/[locale]/guides and directory` (source paths relative to apps/web/src).
