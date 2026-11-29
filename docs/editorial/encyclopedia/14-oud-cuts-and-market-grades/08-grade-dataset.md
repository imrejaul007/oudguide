# How to build an agarwood grade-label dataset

**Target:** /en/guides/quality/grade-label-dataset

**Meta description:** Record agarwood grades without losing the seller’s wording. Includes fields for form, lot, region, definitions, samples and price basis.

A useful grade-label dataset keeps a merchant’s exact words and the context in which those words were used. A row labeled “Super” should make it possible to find the seller and product, inspect the definition, see the date and distinguish the supplier’s statement from the researcher's interpretation. The collection of rows can then support a glossary, a procurement comparison or a market study. Its value comes from the evidence behind the rows, especially when several merchants use the same language in different ways.

## Define what each row describes

Start with a specific observation, such as an offer made on a date for an identified product and amount. Give the row a stable reference. Store the seller, market, collection method and the original wording. If the same seller revises a listing later, preserve the original row and link a new dated observation. If you sampled the product, give the sample its own identifier and link it to the offer. A dataset of product offers can include multiple samples without treating each sample as a separate sales quote.

Record form before allocating fields that apply only to one type of product. Raw wood can be described by size range, shape, visible condition and declared net mass. An oil may have evidence for distillation and filling and may be offered by volume. A carved object may have a condition report and exact-item photographs. A grade term applied to all three does not supply an equivalent basis for comparison.

If the case is an interview, identify which notes were direct statements and which were interpretations by the interviewer. If the source is a listing, capture the words necessary to reconstruct the claim and link the original source. Observe any applicable access and reuse limits. Preserve a date and enough detail to distinguish a retail listing from a private quotation. Those observations involve different contexts even when the same words appear.

## Separate the seller’s words from comparison fields

Keep the published name or original spelling as a field that stays intact. Add a search field if common spelling variants help users locate related entries. If the same merchant assigns different meanings to two similar words, preserve both. Use a field for the seller’s explicit definition and another for the researcher’s classification of the physical attributes. A missing definition should remain missing, with a note that no definition was supplied if necessary.

For example, one line might record “Super Salla” exactly as the merchant wrote it. The seller might define Salla as a long selection and have no written definition for Super. A researcher can record that the photograph shows a slender group and the written offer gives a net mass. That description does not require inferring that Super is the same as the term used by another merchant. See [seller-defined grades](https://www.oudguide.com/en/guides/quality/seller-defined-super-grades).

For places, use different fields for source, processing, market and dispatch. Ask whether any location was observed, documented or merely stated. An entry for the market in which a product was purchased can remain valuable with no raw-origin evidence. Treat botanical identity the same way. Preserve whether it was stated by the merchant or supported by an identifiable record. A restricted or unverifiable claim has a place in the dataset when its status is explicit.

## Make price data comparable only where it is meant to be

Store the original amount, currency, net quantity and unit. Record the date, quote type and whether delivery and other charges are included. Unit prices can be added where the calculation is meaningful. Retain the amount that was actually quoted and label the calculation as a derived field. A computed unit price does not make a collector’s exact piece comparable to routine chips. Give those different form categories.

For an international comparison, record the exchange-rate basis and time. Keep asked and sold prices distinct, and exclude offers without enough information if forming an aggregate that depends on those fields. If a price range comes from a historical survey, retain the date and method alongside the result. [Gulf price baseline](https://www.oudguide.com/en/guides/quality/gulf-price-baseline) covers the difference between historical and contemporary observations.

Avoid using general market labels to fill another seller’s missing price or specification. A missing quantity prevents some calculations but can leave a record useful for vocabulary. Add explicit rules for which rows are eligible for a particular chart. If you exclude unusual pieces, state why and let readers inspect how the exclusion affects the result. These small details can matter more than the number of rows.

## Test the dataset against a real question

Suppose a buyer wants to know whether Ball Muri is used consistently in three shops. Retrieve the seller definitions, product form and physical evidence for those rows. If one seller describes an assortment and another sells a single object, report the difference. If some rows omit definitions, the correct answer may be that the available records do not support a stronger conclusion. A dataset is useful when it makes gaps searchable as well as when it shows a pattern.

For maintenance, periodically check for obsolete links and update the date and status of the new observation. Preserve earlier versions if they support a claim already published. The W3C’s Data on the Web Best Practices discusses provenance and versioning at a broader level. Apply the parts relevant to your collection and document who is responsible for changes. An editor should be able to recover why two rows differ after the original contributors have moved on. That makes the dataset a research record instead of a list of grade names with unexplained certainty.

Include an example of a corrected row in the documentation for anyone maintaining the data. Say a seller first gives gross weight, then clarifies the net quantity. Keep both dated statements and mark the later observation as the usable source for a net unit price. Charts can then exclude the earlier quantity without erasing why it first appeared. Also identify any records that were manually transcribed for which the original wording should be rechecked before publication. An editor returning to the dataset should have a clear trail from a calculated value to the observation that supports it.

**Sources**

- W3C, [Data on the Web Best Practices](https://www.w3.org/TR/dwbp/).
- TRAFFIC, [Agarwood use and trade](https://www.traffic.org/site/assets/files/9731/agarwood-use-and-trade-and-cites-implementation.pdf), grading and trade terminology.
