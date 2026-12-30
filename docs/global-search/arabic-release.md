# Arabic destination release · 18 December 2026

The bilingual review sheet contains the 178 December additions. Its 169 buying guides are eligible for individual release after review. The other nine are access advisories and stay outside the sitemap, commercial tools and answer feeds. The separate legacy inventory contains 328 English articles outside this set, including 226 buying-location paths. Of those 328, 245 lack Arabic titles. A populated title alone does not establish translation completeness.

## Editorial review

Open both URLs in each row. Check the local question, full answer, examples, postal references, trade direction, units, source labels, shared product comparison, calculator and limitations. Confirm idiomatic Arabic and right-to-left rendering. Record corrections under corrections and enter revise to hold the edition. Never edit source columns. Apply editorial fixes in the source and regenerate the sheet for another reading.

For approval enter approve, a reviewer identifier, the ISO review date and an auditable evidence reference. Use an internal reference without personal details. Verify the reviewer and evidence before importing. The importer validates the record structure and source match. It cannot authenticate a person. Blank decisions leave existing reviews unchanged. Keep review evidence private.

## Reproduce from the repository root

Use Node 24 and Python 3. Run the import without --apply first. Review the resulting Git diff before publication.

```sh
node --experimental-strip-types scripts/arabic-destination-review.mjs > docs/global-search/arabic-review.csv
node --experimental-strip-types scripts/arabic-destination-review.mjs --backlog > docs/global-search/legacy-arabic-queue.csv
python3 scripts/import-destination-reviews.py completed.csv
python3 scripts/import-destination-reviews.py completed.csv --apply
pnpm test
node --experimental-strip-types scripts/check-local-guides.mjs https://www.oudguide.com
```

Rebuild and deploy before running the last command. Changes to the signed destination record invalidate its approval. Re-review shared template changes separately. Check both canonical URLs, language links, robots, sitemap and answer feeds. The Arabic Research Center offers a localized 521-row CSV. The WITS values remain in thousands of US dollars.

## Compare the bilingual text

From the repository root run `node scripts/arabic-review-pairs.mjs > "$HOME/review-pairs.csv"` with a private output location outside the repository. Filter the worksheet by Arabic URL. Each row pairs English and Arabic text with its field name and a source URL where available. Compare the record digest with a fresh export before applying feedback. Missing counterparts and unusually short passages are prompts for inspection. An empty check column does not establish accuracy.

Keep feedback and reviewer details private. This worksheet cannot approve pages. Use the separate destination decision sheet for the destination importer. Article corrections belong in the corresponding Arabic edition. Preserve the publication hold until the editorial decision has been independently confirmed.
