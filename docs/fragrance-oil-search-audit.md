# OudGuide fragrance oil SEO, AEO and GEO audit

Production baseline checked December 2, 2026 against `https://www.oudguide.com`. OudGuide publishes material guides, supplier records and request forms. Sellers own their SKU data, availability, purchase terms, fulfillment and checkout. Review covered the public route resolver, sitemap, robots.txt, locale metadata, structured data, product-family pages, supplier register, quote entry points and partner handoff.

| # | Finding and implementation | Verification or owner dependency |
| --- | --- | --- |
| 1 | The homepage, products index, fragrance oils, sample sets, oud oil, B2B, quick quote and RFQ returned HTTP 200 with the expected declared canonical. The root redirected to English. | Use Search Console URL Inspection for selected canonicals, indexing and recent Google crawls. HTTP checks establish crawl access only. |
| 2 | The live sitemap contained 741 distinct URLs, including both oil and sample guides. The generator resolves reviewed articles and published profiles. Sitemap, robots.txt and metadata now share the canonical origin. | Run the production smoke crawl on each release to catch redirects, non-200 responses, noindex, canonical drift or invalid JSON-LD. |
| 3 | Directory filters keep the directory canonical and now declare noindex, follow. Search and filter URLs stay out of XML. Tracking parameters inherit the clean canonical. Main directory pages and guides are reachable through links in the initial HTML. | The directory currently shows a filterable register. If server pagination is added, give each result page a stable URL, a self-canonical and links to adjacent pages. |
| 4 | Material descriptions, sample and RFQ links and the affiliated seller link are in the initial HTML. The home/B2B material explorer no longer prints hard-coded stock, samples or minimum orders. | For actual offer prices and stock use the seller's catalog. |
| 5 | The fragrance oil guide answers the concentrate and ready-to-wear distinction. Wholesale and detailed RFQ metadata describe their respective sourcing and submission intent. | Check live titles and snippets after release. |
| 6 | The material explorer now links to the fragrance oil family. The buying guide asks for application, scent family and size and directs readers to the seller catalog. | Application and pack-size collections require actual seller inventory and product assignments. |
| 7 | The buying guide lists the application, carrier, concentration, restrictions and documentation to confirm for the exact batch or formulation. | Request a seller specification for each product and use case. |
| 8 | The sample CTA prefills the RFQ oil family and sample preference. The buyer can edit both. Quantity accepts the buyer's unit and amount. | Variant selection, availability and cart consistency are seller checkout checks. |
| 9 | Product-family guides now emit editorial Article and breadcrumb data without Product or Offer markup. | Validate the seller's SKU-specific Product/Offer markup against its active variant, shipping and returns. |
| 10 | The sample guide links to the actual seller sample page and the prefilled request. It tells buyers to confirm vial count, volume, scent selection, total price, delivery and any credit. | Each seller supplies the final sample offer and terms. |
| 11 | The oil guide links to the detailed RFQ and lists formulation minimums, minimum order value, tiers, lead time and sample terms to ask for. Removed unsupported instant, fixed minimum and generalized lab-verification claims from wholesale entry points. | Production submission and seller response require the live intake configuration and operator review. |
| 12 | Buyer answers and next actions appear near the top of oil and sample pages. Supporting links lead to material guidance and requests. | Check that recurring buyer questions are answered on the page that targets them. |
| 13 | The oil guide asks for formulation-specific IFRA conformity, SDS and batch COA where applicable. The existing guide carries technical references. | Attach actual seller-supplied documents to their matching SKU and batch. |
| 14 | Affiliated retail links identify Aroma Souq and carry sponsored attribution. Material-family listings label supplier-wide minimums as such. The guide asks buyers to confirm manufacturer and dispatch location. | Confirm per-product manufacturing, packaging and fulfillment evidence with each seller. |
| 15 | Oil and sample pages direct buyers to confirm dispatch, transit, quote or freight cost, duties and taxes at the requested destination. | Seller, destination and batch determine the applicable delivery terms. |
| 16 | The updated English and Arabic pages use the same localized routes and existing hreflang logic. The thin UAE territory registry URL declares noindex. The existing reviewed UAE buying guide provides market guidance. | A purchase market needs real seller coverage and destination-specific terms. |
| 17 | Oil and samples cross-link. The skin-intended oils guide links back to both. The material explorer and brand directory give alternate entry points. | Recheck guide-to-SKU links on the seller when catalogue URLs change. |
| 18 | Production-mode tests cover canonical/sitemap behavior, the initial buyer links and schema. RFQ tests verify prefill. Illustrated material cards now use lazy loading. | Capture field Core Web Vitals where data is available. Complete the seller-side variant/cart path and a staged quote submission before claiming end-to-end completion. |
| 19 | The material page identifies its reviewer, review method and technical sources. Decorative illustrations are presented without product-photo claims. | Product photos, batch results, customer reviews and showroom listings require verifiable seller evidence. |
| 20 | Measure each channel using the templates below. | Search Console, conversion event data and repeated AI answer samples are needed for trend reporting. |

## Measurement

| Channel | Capture weekly | What to compare |
| --- | --- | --- |
| SEO | Search Console non-brand impressions and clicks by query, landing page, country and device. Count approved aggregate events for sample handoffs and successfully accepted RFQs. Record date range and deployment version. | Compare the last 28 days with the preceding 28 at the same market and device breakdown. Track click-to-RFQ separately from seller conversion. |
| AEO | Ask fixed questions such as “How do I order a 100 ml perfumery concentrate in the UAE?” and “Can I sample a fragrance oil batch before ordering wholesale?” Log the landing page, answer and source. | Score whether the answer correctly distinguishes the format, names the next action and avoids unsupported prices or shipping guarantees. |
| GEO | Run the same prompts on each AI search product with the same market/language settings. Store date, engine, cited URL, answer excerpt and observed seller details. | Count citation frequency separately from accuracy. Check product, seller, currency, origin, availability and delivery claims against the seller page or quote. |

## Release checks

The production build passed 464 automated tests and 815 HTTP checks. The local production crawl checked all 741 sitemap URLs for status, declared canonical, robots directives and parseable JSON-LD.

Run `pnpm test`, `pnpm build` and `pnpm test:smoke --crawl`. After deployment, inspect the homepage, fragrance oil guide, sample guide, RFQ and one supplier in Search Console. For a UAE mobile check, follow the oil guide to the seller, pick an in-stock oil and a size, and verify displayed price and availability in the seller cart. Follow the sample guide to the sample offer and to the prefilled RFQ. Use a staging destination when exercising quote submission and payment.

Run `node scripts/check-search-production.mjs` after a release to record live HTTP status, declared canonicals and sitemap membership for the English and Arabic buying entry points. Add `--field` for mobile PageSpeed field metrics. Provide `PAGESPEED_API_KEY` in the environment if the public quota is unavailable. The script reports page and origin values separately and leaves missing data blank. Use URL Inspection for Google's selected canonical. For AEO and GEO, retain the prompt, engine, market, answer, cited URL and accuracy alongside each observation.
