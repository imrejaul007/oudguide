# Aroma Souq oud and agarwood collection audit

Scope: public HTML at [Aroma Souq oud and agarwood](https://aromasouq.shop/oud-agarwood), November 30, 2026. This was a rendered HTML and link-status review. Checkout, private inventory, product certificates, and lot documents were outside the evidence supplied.

| Priority | Observed | Fix and acceptance check |
|---|---|---|
| High | The title says “100% Authentic CITES Certified” and the meta description promises official export clearance. The collection is a mixed set of formats and houses. | Use a factual title such as “Oud Wood, Dehn Al Oud & Bakhoor in Dubai · Aroma Souq”. Document claims at lot level and check requirements with the applicable authorities before shipment. Never treat collection metadata as a permit. |
| High | The brand tile for Mindanao Mountain Reserves attributes the material to *Gyrinops walla*. Kew lists its native range as southwest India and Sri Lanka. | Investigate the species and source records. Remove the species from the live listing pending evidence, or disclose the documented reason why its origin differs from the native range. |
| High | Several tiles use *Aquilaria agallocha* without a taxonomy note. Kew treats that name as synonymous with *A. malaccensis* in its current record. | Use a consistent accepted-name field, keep the historical supplier label as an alias and retain the exact wording on the original paperwork. |
| High | 13 image elements referenced the same coming-soon artwork. Product thumbnails cannot illustrate the advertised cut, resin distribution or lot. | Keep the placeholder labelled as representative until actual product photos are available. Prioritize lot images with scale and consistent lighting for natural wood. |
| Medium | The meta description says five terroirs, the heading says ten, and the visible house roster has eleven entries including a Dubai master house. | Keep regions of harvest, regional house labels, and Dubai blending or dispatch in separate fields. Generate marketing counts from those fields or omit counts from the copy. |
| Medium | 24 unique product-detail URLs appeared in initial HTML. This is only a crawl observation. | Check pagination and filter behavior, and confirm the remaining assortment is reachable through crawlable product, subcategory and brand links. |
| Medium | Advertised samples and wide price bands repeat across brand tiles, including a common 5 kg raw timber threshold. | Attach stock, sizes, prices and minimum quantities to named products and sales channels. Clarify whether each amount is a sample option, an advertised minimum or a firm quote. |
| Pass | Self-referencing canonical, one visible H1, eleven house links, and collection and breadcrumb schema were present. All eleven house URLs returned HTTP 200. | Retain these and verify structured data against visible products after catalog updates. |

## Brand coverage

The collection presented Oudh Assam, Colaba Oud (Silani Ceylon Division), Nusantara Oudh, Jayapura Wood Atelier, Al Majlis Oud, Siam Royal Oud, Surma Forest Agarwood, Tanah Malaya Oudh, Kachin Forest Reserves, Mindanao Mountain Reserves and Al Mutalib Royal Heritage. OudGuide also includes the owner-supplied Silani Oud Island listing, whose separate collection URL was not verified. The collection's global navigation includes fragrance-oil and attar houses. Those links alone do not put the houses in the oud range.

## References

- [Kew · Plants of the World Online, Gyrinops walla](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:832000-1)
- [Kew · Plants of the World Online, Aquilaria malaccensis](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:830835-1)
- [TRAFFIC · Agarwood use and trade](https://www.traffic.org/site/assets/files/9731/agarwood-use-and-trade-and-cites-implementation.pdf)
- [Al Mutalib · Our brands](https://almutalib.com/about/our-brands/)
