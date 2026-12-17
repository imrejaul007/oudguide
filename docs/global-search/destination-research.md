# Oud Guide destination audit · 17 December 2026

At commit 67f7bbf, 71 of the 249 ISO records had a country buying guide. We checked the missing slugs against the article collection, including unpublished bodies, before adding 178 distinct English records. The country register remains separate and excluded from indexing.

| Reader need | New pages | Publication |
| --- | ---: | --- |
| Compare a finished fragrance | 63 | English buying guide |
| Check an oil or attar | 57 | English buying guide |
| Compare incense or bakhoor | 31 | English buying guide |
| Identify and document wood | 18 | English buying guide |
| Check restricted or uncertain access | 9 | Reference only, outside sitemap |

The [destination register](destination-evidence.csv) gives the exact URL, question, subject, search directive and sources for each record. A blank trade field means no value was used. It carries no implication about demand or availability. The geographic examples draw on the [UN/LOCODE country list](https://unece.org/trade/cefact/unlocode-code-list-country-and-territory) and [code list mirror](https://github.com/datasets/un-locode). Place names illustrate decisions. They do not identify verified stores or transport services.

## Source review

- We checked 150 country or territory address sheets from the [Universal Postal Union](https://www.upu.int/en/postal-solutions/programmes-services/addressing-solutions). Address examples support recipient and locality checks only. Some sheets predate recent postal changes. Confirm the actual code and operator for each parcel.
- We examined partner tables from [World Bank WITS](https://wits.worldbank.org/) for 2024 using HS 330300 and 330741. Of 274 retained product and destination combinations, 159 use destination imports and 115 use exports reported by trading partners. They cover 145 destinations. The remaining 24 buyer guides contain a second local comparison scenario. Calculations and scenarios are illustrative.
- To reproduce, open the linked table, verify the country label and year, and read the trade value in thousands of USD. Prefer imports when the destination is a reporter for that product. Otherwise check exports by partner to the destination. Discard nonpositive or missing amounts, regional aggregates, world totals and unspecified partners. Keep the first two named partners in descending value order where available. Never aggregate both reporting directions. The code mapping uses ZAR for the Democratic Republic of the Congo, MNT for Montenegro and SUD for Sudan. Some combined, ambiguous or narrower territories were left out. Do not assign parent-country values to a dependency.
- These are desk studies of purchasing decisions. The categories include other scents and cannot measure oud-specific consumption, current supply, stock, raw wood imports, freight, product safety, legal status or local retail prices. There were no shop visits, buyer interviews or test shipments. Update the underlying record when evidence changes.
- Geography and currency references follow the [market release notes](market-release.md). No currency conversion is implied. The editorial scenarios and the trade values are separate.

## Advisory decisions

Antarctica, Bouvet Island, British Indian Ocean Territory, French Southern Territories, Heard Island and McDonald Islands, South Georgia and the South Sandwich Islands, and US Minor Outlying Islands have special site or expedition considerations. North Korea needs a separate eligibility review. Western Sahara lacks verified route and receiving evidence in this edition. Those nine pages retain an explicit noindex instruction and omit the cost form. These decisions reflect the scope of the available evidence.

## Verification and refresh

Use Node 24 from the repository root. Rebuild the CSV on any source or route change. Run the application tests and production build, then run the checks against a locally served production build. The public check also works with the production origin. No quote is submitted.

```sh
node --experimental-strip-types scripts/destination-evidence.mjs > docs/global-search/destination-evidence.csv
node --experimental-strip-types --test tests/local-buying.test.ts tests/route-resolver.test.ts
node --experimental-strip-types scripts/check-local-guides.mjs http://127.0.0.1:3000
node scripts/smoke-production.mjs --crawl
```

Recheck operator guidance when a service changes. Keep 2024 as a historical edition until any new year is audited. When a local-language edition is ready, review it before declaring a translation or including it in alternate links. Search engines independently choose whether to crawl and index the English guides.

## Discovery and language follow-up

The 169 eligible guides are now searchable in the English guide library by destination, ISO code, buying question and local words. Arabic searches can also find the English reference. The FAQ and Research centers carry Arabic buyer summaries. The nine advisories have Arabic notes on their territory pages. These summaries have no independent native-language sign-off. No new Arabic guide canonical is declared.

The English answers feed distinguishes desk research by evidenceType and compiledOn. Its new entries omit reviewer, reviewedOn and alternate fields. The two text maps list the same eligible guides. Advisory entries stay outside all three exports. The English and Arabic research filter can find a market by name, partner or HS code. A CSV download at /data/destination-trade.csv exposes 521 selected observations with original reporting direction, values in thousands of USD, and underlying source links.
