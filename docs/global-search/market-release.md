# Oud Guide market releases

Use the reviewed destination guide for buying intent and the origin guide for provenance. The territory record remains available for a cost check while further evidence is gathered. The world index lists the available guides and all territory records separately.

## Routine review

1. Run the priority and knowledge checks after a deployment. Use the production origin for the latter. Run the browser test on a local production server with CHECK_ORIGIN and CHROMIUM_PATH. No form should be submitted.
2. Inspect the UAE market report, Deira buying guide and US sample guide in Search Console. Record crawl date, selected canonical and coverage. Reinspect after a new crawl. Check the Thailand answer against the version Google last saw before changing it.
3. Compare equivalent 28-day windows following a confirmed recrawl. Record clicks, impressions and click-through rate for each guide and language. Track searcher country separately. Report AI feature impressions and clicks independently.
4. Review unanswered buyer questions weekly. Keep private enquiry content and buyer identities out of published records. Route corrections to the source editor and update linked answers when a source changes.
5. For each price edition record the date, sample selection, stock rule and limitations. Recheck monthly. Preserve the dated study and add a new version rather than changing its denominators. Review stable guides quarterly and check official claims whenever authorities publish changes.

## Ten briefs for the next destination review

| Market | Specific buying decision | Evidence to obtain before publication |
| --- | --- | --- |
| Brazil | Compare a domestic concentrate sample with a delivered import in BRL. | Matched net quantities, Portuguese supplier descriptions and a dated freight breakdown. |
| Pakistan | Decide whether a Karachi sample is drawn from the same lot offered for wholesale. | Two coded labels and written confirmation of repacking. Check both language editions. |
| Singapore | Compare local pickup and courier delivery for the same unopened bottle. | Two dated totals in SGD and evidence of dispatch location. |
| Canada | Identify whether a sample is finished perfume or fragrance concentrate. | English and French product descriptions, intended use, package and a matched quote. |
| Libya | Determine whether Arabic enquiries concern local oud shops or importing wood. | Anonymized intent counts and an identified local source. Hold a shipping guide without route evidence. |
| Russia | Clarify which translated terms describe distilled oil, blends and incense. | Native review of actual labels, source dates and official route checks. |
| Sri Lanka | Distinguish domestic buying from origin research. | Compare seller location, intake location and regional origin documentation separately. |
| Ukraine | Compare small samples where dispatch and delivery dates are uncertain. | Dated carrier availability and a quote with an expiry date. |
| Philippines | Explain how a Mindanao origin claim relates to a Manila delivery. | Batch record, dispatch evidence and buyer-side delivery terms. |
| Hong Kong | Separate local purchase from goods intended for re-export. | Two documented scenarios, current authority references and specialist review. |

## Reproducible citation checks

For each of the six pilot markets use all four questions below, substituting the market name. Keep the full wording, platform, interface language, date and response URL in a private results log. Retain the actual links cited. Mark incorrect claims separately from mentions.

- Where can I compare oud offers for delivery to this market?
- What evidence connects an oud sample to the batch I would receive in this market?
- What dated price information exists for this market, and what are its limits?
- How do I prepare a private wholesale quote request for this market without sending my details to a supplier?

Score a citation only after checking the linked passage. A correct response may say that no local prices are available. Do not substitute regional figures for local observations.

## Data provenance

Geographic labels and M49 references use the United Nations Statistics Division overview in English and Arabic. Omit missing values. Currency references use Unicode CLDR 49 territory records current on 17 December 2026, restricted to tender entries with a code in the ISO 4217 List One edition dated 17 September 2026. Confirm the invoice currency with the seller. No exchange rates, duties, shipment eligibility or seller availability are inferred.

## Release verification on 17 December 2026

The production app was built from bfaaa0e1bf0d0e437f5b02eec752cbb68e187ae5. Vercel uses apps/web as the root and .next as the output, with shared workspace packages available. The initial preview revealed a doubled output path. Check those settings before the next release.

- All 525 tests passed. The local Next.js production build and the Vercel deployment both completed with type checking.
- The local rendered crawl checked 1,000 sitemap entries, 1,520 linked paths, 1,029 fragment targets and 2,523 images. It reported no issues or internal redirect hops.
- Both languages passed the 249-record territory check. Mobile Chromium verified collection search, deep links, cost calculations, missing fee handling and private quote previews. No data was submitted.
- Public-domain checks covered four center pages, all territory links, twelve pilot territory pages, thirteen priority routes and a 31-row CSV export.
- Search Console had no crawl record yet for the two new English centers, UAE report, Deira guide or US fragrance oil guide. A successful deployment cannot establish search inclusion.

Run the following from the repository root. The browser test requires Python Playwright and a working Chromium installation. Set CHROMIUM_PATH if needed.

```sh
pnpm test
pnpm build
pnpm test:smoke --crawl
node scripts/check-priority-routes.mjs
node scripts/check-knowledge.mjs https://www.oudguide.com
# With a local production server running on port 3000
CHECK_ORIGIN=http://127.0.0.1:3000 python3 scripts/check-knowledge-browser.py
```
