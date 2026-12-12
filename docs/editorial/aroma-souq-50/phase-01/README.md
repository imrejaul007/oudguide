# Aroma Souq × Al Mutalib Oils: Phase 1 publication handoff
Date: 2026-12-12

Status: ten complete English editorial drafts committed; not registered in the public article corpus, not indexed and not deployed as articles. The current guide renderer labels any registered Article as reviewed even when its state is draft. Do not register these drafts until a real editorial approval or a separate draft-preview mechanism is available.

## Draft inventory
The word counts below count the article body (headings, lists, tables and FAQ included; front matter and source/disclosure section excluded; HTML tags and link URLs excluded). Minimum 1,203 words, total 13,015 before the final link-only corrections.

| # | Draft | Proposed /en/guides/ suffix | Body words | Primary destination |
|---:|---|---|---:|---|
| 1 | [Catalog architecture](01-al-mutalib-catalog-architecture.md) | fragrance/al-mutalib-oils-catalog-architecture | 1276 | /brands/al-mutalib-oils |
| 2 | [Commercial 30-fragrance range](02-commercial-30-fragrance-range.md) | fragrance/commercial-30-fragrance-range | 1322 | /fragrance-oils/family |
| 3 | [Arabian fragrance architecture](03-arabian-fragrance-architecture.md) | fragrance/arabian-fragrance-oil-architecture | 1203 | /fragrance-oils/family/oud |
| 4 | [Designer vs niche](04-designer-vs-niche-inspired-oils.md) | fragrance/designer-vs-niche-inspired-oil-evaluation | 1219 | /fragrance-oils/compare |
| 5 | [Grade value](05-fragrance-oil-grade-value.md) | fragrance/fragrance-oil-grade-value | 1316 | /brands/al-mutalib-oils |
| 6 | [Gourmand range](06-gourmand-fragrance-range-design.md) | fragrance/gourmand-vanilla-tobacco-range-design | 1326 | /fragrance-oils/family/gourmand |
| 7 | [Fresh range](07-fresh-fragrance-range-design.md) | fragrance/fresh-citrus-aquatic-aromatic-range | 1305 | /fragrance-oils/family/fresh |
| 8 | [Discovery set economics](08-discovery-set-economics.md) | fragrance/discovery-set-economics | 1386 | /discovery-sets |
| 9 | [Blind testing](09-blind-testing-fragrance-oil-houses.md) | fragrance/blind-testing-fragrance-oil-houses | 1289 | /fragrance-oils/houses |
| 10 | [Bulk landed cost](10-bulk-fragrance-oil-landed-cost.md) | fragrance/wholesale-fragrance-oil-landed-cost | 1373 | /brands/al-mutalib-oils |

## Confirmed source review and gap
- Oud Guide main article registry contains existing Al Mutalib, Luzern, seven-house comparison, sample comparison and wholesale guides. Existing internal related slugs used in the drafts were found in fragrance-house-guides.ts.
- Aroma Souq main source: src/app/(storefront)/fragrance-oils/houses/page.tsx identifies nine seller-listed fragrance oil houses: Heritage Oils, Al Mutalib Oils, Luzern Aromatics, Maison Grasse, Lusitânia Botanicals, Kannauj Heritage, Vada Fragrance Oils, Raesa Oils and Al Madina Oils. The existing seven-house title needs reconciliation after live confirmation; do not silently rename historic routes or assert verified factory independence.
- src/app/(storefront)/fragrance-oils/family/[family]/page.tsx contains family definitions; discovery-sets/page.tsx describes 10/15/20 × 12 ml, 50/100 × 5 ml and 15 × 100 ml formats. These are source-code observations, not verified live prices or stock.
- Current source code has product fallback data and broad marketing claims. Do not turn fallback prices, natural ingredient claims, blanket certification, or performance promises into editorial facts.
- Public web retrieval of key Aroma Souq destinations failed on 12 December. This is not proof of an outage. Verify live HTTP status, final canonical destination, availability and SKU-level evidence before publication.
- IFRA guidance checked directly on 12 December: https://ifrafragrance.org/using-the-standards and https://ifrafragrance.org/initiatives-positions/safe-use-fragrance-science/ifra-standards/certification-of-ifra-standards. No product-specific certificates or tests were supplied.

## Required publication gates
1. Check proposed slugs and search intent against the full article corpus, including editorial editions. Merge or redirect where necessary rather than creating duplicate coverage.
2. Check live primary and secondary destinations, canonical URL, product and pack details. If using oils.almutalib.com as an additional direct-store destination, verify that its specific page is relevant and canonical first.
3. Have the actual accountable editor approve body, sources, limitations, commercial relationship, and any product facts. Source-code URLs are internal evidence and may not be accessible to readers; replace with accessible, verified public sources where possible.
4. Convert approved drafts into the existing Article schema with sections, directAnswer, summary, sources, related, real reviewer/date/method, limitations, FAQs rendered visibly, and English-only status pending Arabic review. Avoid creating a competing publishing system. Add to the pending Arabic review set as appropriate.
5. Preserve the explicit commercial disclosure and sponsored qualification in the rendered HTML. The current source renderer qualifies only AFFILIATED_ source IDs; verify the actual renderer for contextual body links and affiliated source IDs before publishing. Do not rely on raw Markdown HTML surviving sanitization.
6. Use the existing article template, breadcrumb and article JSON-LD. Verify metadata, unique headings, key takeaways, real TOC anchors, internal links, responsive images only where genuinely useful, and no unsupported ratings or fabricated reviewer credentials.
7. Run repository typecheck, lint, tests, content integrity, sitemap and locale checks; inspect the live rendered pages and robots/canonical behavior after deployment. Submit only reviewed indexable English pages to the sitemap.
8. Track outbound click destinations and referral conversions with the existing consent-aware analytics.

## Subsequent phases
Phase 2: ten articles on natural oud, agarwood and Arabian perfumery.
Phase 3: ten articles on ingredients and fragrance formulation.
Phase 4: ten articles on packaging, equipment and manufacturing.
Phase 5: ten articles on global wholesale and sourcing.

No publication or SEO ranking claim is made by this handoff.
