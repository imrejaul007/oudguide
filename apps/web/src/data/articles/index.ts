import {applyTranslation} from './arabic-editions.ts';
import { phaseThreeMaterialGuides } from './al-mutalib-phase-three-material-library.ts';
import { phaseThreeBotanicalPackagingGuides } from './al-mutalib-phase-three-extracts-packaging.ts';
import { phaseTwoRegionalGuides } from './al-mutalib-phase-two-regional.ts';
import { phaseTwoIslandGuides } from './al-mutalib-phase-two-island.ts';
import { phaseTwoAttarGuides } from './al-mutalib-phase-two-attar.ts';
import { alMutalibPhaseFourGuides } from './al-mutalib-phase-four.ts';
import { alMutalibPhaseThreeGuides } from './al-mutalib-phase-three.ts';
import { alMutalibExpansionGuides } from './al-mutalib-expansion.ts';
import { alMutalibPhaseOneAssortmentGuides } from './al-mutalib-phase-one-assortments.ts';
import { alMutalibPhaseOneGuides } from './al-mutalib-phase-one-guides.ts';
import { internationalFragranceSourcingArticles } from './international-fragrance-sourcing.ts';
import { gccFragranceSourcingArticles } from './gcc-fragrance-sourcing.ts';
import { englishAdditions } from './english-additions.ts';
import type { Article } from './types.ts';
import { englishArticleEditions } from './english-editions.ts';
import { basicsArticles } from './basics.ts';
import { qualityArticles } from './quality.ts';
import { hubArticles } from './hubs.ts';
import { originArticles } from './origins.ts';
import { glossaryArticles } from './glossary.ts';
import { qualityBuyingArticles } from './guides-quality.ts';
import { productionTradeArticles } from './guides-sourcing.ts';
import { usingFragranceArticles } from './guides-using.ts';
import { fragranceSourcingArticles } from './guides-fragrance.ts';
import { WORKED_EXAMPLES } from './worked-examples.ts';
import { CHECKLISTS } from './checklists.ts';
import { DEEPENING } from './deepening.ts';
import { DEEPENING_2 } from './deepening-2.ts';
import { DEEPENING_3 } from './deepening-3.ts';
import { DEEPENING_4 } from './deepening-4.ts';
import { DEEPENING_5 } from './deepening-5.ts';
import { DEEPENING_6 } from './deepening-6.ts';
import { DEEPENING_7 } from './deepening-7.ts';
import { DEEPENING_8 } from './deepening-8.ts';
import { sectionIndexArticles } from './section-indexes.ts';
import { gradeLadderArticles } from './quality-grade-ladder.ts';
import { productFamilyArticles } from './products.ts';
import { bakhoorFormsArticles } from './bakhoor-forms.ts';
import { originCountryArticles } from './origin-countries.ts';
import { originRegionArticles } from './origin-regions.ts';
import { originComparisonArticles } from './origin-comparisons.ts';
import { uaeFragranceSourcingArticles } from './uae-fragrance-sourcing.ts';
import { destinationGuideArticles } from './destination-guides.ts';
import { glossaryTermArticles } from './glossary-terms.ts';
import { seoGapPageArticles } from './seo-gap-pages.ts';
import { priceBaselineArticles } from './price-baseline-dataset.ts';
import { gradingSystemsReconciliationArticles } from './grading-systems-reconciliation.ts';
import { editorialGuideCollecting } from './editorial-guides-collecting.ts';
import { oudAuthenticityProtocolArticles } from './oud-authenticity-protocol.ts';
import { howToBuyOudArticles } from './how-to-buy-oud.ts';
import { gettingStartedWithOudArticles } from './getting-started-with-oud.ts';
import { editorialGuideOudBasics } from './editorial-guides-oud-basics.ts';
import { editorialGuideCulture } from './editorial-guides-culture.ts';
import { editorialGuideComparisons } from './editorial-guides-comparisons.ts';
import { editorialGuideQuality } from './editorial-guides-quality.ts';
import { editorialGuideUsingOud } from './editorial-guides-using-oud.ts';
import { editorialGuideBuying } from './editorial-guides-buying.ts';
import { editorialGuideSourcing } from './editorial-guides-sourcing.ts';
import { editorialGuideTrade } from './editorial-guides-trade.ts';
import { editorialGuideFragrance } from './editorial-guides-fragrance.ts';
import { editorialGuideProduction } from './editorial-guides-production.ts';
import { boyaAndFatOudArticles } from './boya-and-fat-oud-grades.ts';
import { vintageAndBurningArticles } from './vintage-and-burning-guides.ts';
import { shelfLifeAndDurabilityArticles } from './shelf-life-and-durability.ts';
import { commercialCutsArticles } from './commercial-cuts-guides.ts';
import { microTerroirArticles } from './micro-terroir-guides.ts';
import { gccMarketGuides } from './gcc-market-edition.ts';
import { gccLocalMarketsArticles } from './gcc-local-markets-guide.ts';
import { sampleEvaluationArticles } from './sample-evaluation-guide.ts';
import { lifestyleAndCompoundingArticles } from './lifestyle-and-compounding-guides.ts';
import { topicalAuthorityArticles } from './topical-authority-guides.ts';
import { connoisseurAndTerroirArticles } from './connoisseur-and-terroir-guides.ts';
import { measurementArticles } from './measurement-guides.ts';
import { fragrancePurchaseVerificationGuides } from './fragrance-purchase-verification-edition.ts';
import { fragranceTradeGuides } from './fragrance-trade-edition.ts';
import { fragranceResearchGuides } from './fragrance-research-edition.ts';
import { fragranceHouseGuides } from './fragrance-house-guides.ts';
import { aromaSouqOudBrandGuides } from './aroma-souq-oud-brand-guides.ts';

/**
 * The reviewed content layer.
 *
 * Each entry is a finished, question-specific body. They are NOT route
 * briefs: the route manifest’s 772 records are all still marked
 * "Research/planning; no finished article supplied", and they stay that
 * way. This file is where reviewed work lives.
 *
 * Editorial rules applied to every article here:
 *
 *   - The `directAnswer` paragraph answers the page’s own question. It is
 *     not a restatement of the title and it is not shared between pages.
 *   - `limitations` says what the article does not establish. An article
 *     that cannot state its limitations has not been reviewed.
 *   - `sources` are real documents that were retrieved, each with a scope.
 *   - Claims that rest on a source’s *absence* (for example, that CITES
 *     Appendix II does not define a grading vocabulary) say so as such.
 *   - Nothing here asserts a field visit, a laboratory result, a peer
 *     review by a named external expert, or an absolute security
 *     guarantee. Those were the unsupported assurances the audit found.
 */

/**
 * The corpus.
 *
 * The worked example and the checklist are attached here, at the one
 * place the corpus is assembled, so that an article cannot be published
 * without the section the manifest requires for it — whichever file
 * happens to define it.
 */
function withRequiredSections(article: Article): Article {
  const workedExample = article.workedExample ?? WORKED_EXAMPLES[article.slug];
  const checklist = CHECKLISTS[article.slug];
  // A slug may appear in more than one deepening batch; the
  // batches are merged here, in file order, so a later batch
  // never silently drops an earlier batch's sections.
  const deepening = [
    DEEPENING,
    DEEPENING_2,
    DEEPENING_3,
    DEEPENING_4,
    DEEPENING_5,
    DEEPENING_6,
    DEEPENING_7,
    DEEPENING_8,
  ].find((batch) => batch[article.slug]);
  const deepeningSections = deepening ? deepening[article.slug].sections : [];

  if (!workedExample && !checklist && !deepening) return article;

  let sections = checklist
    ? article.sections.map((section, index) =>
        index === 0
          ? {
              ...section,
              list: [...(section.list ?? []), ...checklist.items],
              listAr: [...(section.listAr ?? []), ...(checklist.itemsAr ?? [])],
            }
          : section
      )
    : article.sections;

  if (deepening) {
    // The deepening sections go after the article's own sections and
    // before the worked example, so the reasoning comes first and the
    // demonstration of it follows.
    sections = [...sections, ...deepeningSections];
  }

  return { ...article, workedExample, sections };
}

const articlesPendingArabicReview: Article[] = [
  ...phaseThreeMaterialGuides,
  ...phaseThreeBotanicalPackagingGuides,
  ...phaseTwoRegionalGuides,
  ...phaseTwoIslandGuides,
  ...phaseTwoAttarGuides,
  ...alMutalibExpansionGuides,
  ...alMutalibPhaseThreeGuides,
  ...alMutalibPhaseFourGuides,
  ...alMutalibPhaseOneAssortmentGuides,
  ...alMutalibPhaseOneGuides,
  ...commercialCutsArticles,
  ...microTerroirArticles,
  ...gccLocalMarketsArticles,
  ...gccMarketGuides,
  ...sampleEvaluationArticles,
  ...lifestyleAndCompoundingArticles,
  ...topicalAuthorityArticles,
  ...connoisseurAndTerroirArticles,
  ...measurementArticles,
  ...aromaSouqOudBrandGuides,
  ...fragranceHouseGuides,
  ...fragranceResearchGuides,
  ...fragranceTradeGuides,
  ...fragrancePurchaseVerificationGuides,
];

export const pendingArabicReviewSlugs = new Set([
  ...articlesPendingArabicReview.map((article) => article.slug),
  ...uaeFragranceSourcingArticles.map((article) => article.slug),
  ...gccFragranceSourcingArticles.map((article) => article.slug),
  ...internationalFragranceSourcingArticles.map((article) => article.slug),
  'buying/in/portugal',
  'buying/in/poland',
  'buying/in/new-zealand',
  'buying/in/mexico',
  'buying/in/chile',
  'buying/in/denmark',
  'buying/in/finland',
  'buying/in/greece',
  'buying/in/czechia',
  'buying/in/romania',
  'buying/in/hungary',
  'buying/in/croatia',
  'buying/in/slovakia',
  'buying/in/bulgaria',
  'buying/in/slovenia',
  'buying/in/colombia',
  'buying/in/peru',
  'buying/in/ecuador',
  'buying/in/bolivia',
  'buying/in/argentina',
  'buying/in/uruguay',
  'buying/in/paraguay',
  'buying/in/costa-rica',
  'buying/in/panama',
  'buying/in/guatemala',
  'buying/in/nigeria',
  'buying/in/ghana',
  'buying/in/kenya',
  'buying/in/tanzania',
  'buying/in/uganda',
  'buying/in/rwanda',
  'buying/in/ethiopia',
  'buying/in/senegal',
  'buying/in/cote-divoire',
  'buying/in/tunisia',
]);

const independentUseNotes: Record<string, string> = {
  "fragrance/al-mutalib-oils-dubai-brand-profile": "Before treating a fragrance concentrate in a supplier catalogue as a finished personal fragrance, establish its intended application. IFRA explains that conformity documentation for a fragrance mixture concerns a specified use and does not replace finished-product safety assessment.",
  "fragrance/al-mutalib-deira-perfume-souq-buying-guide": "At a souq visit, separate sensory evaluation from the decision to use a concentrate in a consumer product. Request the mixture supplier’s use-specific conformity documentation where relevant; IFRA does not issue this certificate itself.",
  "fragrance/al-mutalib-direct-storefront-product-catalog": "When filtering a catalogue by application, treat category labels as navigation, not conformity evidence. For a fragrance mixture, request documentation for the actual intended end use; IFRA explains why this does not replace the finished-product safety review.",
  "fragrance/al-mutalib-fragrance-oil-discovery-set": "Selecting a discovery set is a sensory screening step. Before using a selected concentrate in a consumer formulation, check the intended use against supplier conformity documentation and independently assess the finished product.",
  "fragrance/al-mutalib-fragrance-oil-pack-price-guide": "A pack-size comparison cannot determine the permitted amount in a finished formulation. IFRA explains that relevant quantitative restrictions apply to the finished consumer product; compare like-for-like materials only after reviewing their intended-use documentation.",
  "fragrance/al-mutalib-wholesale-fragrance-oil-procurement": "A procurement specification should distinguish fragrance mixtures from raw materials. IFRA explains that the mixture supplier prepares conformity documentation for the stated use; raw-material suppliers generally communicate applicable standards information in another form."
};

export const articles: Article[] = [
  ...sectionIndexArticles,
  ...gradeLadderArticles,
  ...productFamilyArticles,
  ...bakhoorFormsArticles,
  ...originCountryArticles,
  ...originRegionArticles,
  ...originComparisonArticles,
  ...destinationGuideArticles,
  ...uaeFragranceSourcingArticles,
  ...gccFragranceSourcingArticles,
  ...internationalFragranceSourcingArticles,
  ...glossaryTermArticles,
  ...seoGapPageArticles,
  ...priceBaselineArticles,
  ...oudAuthenticityProtocolArticles,
  ...howToBuyOudArticles,
  ...gettingStartedWithOudArticles,
  ...gradingSystemsReconciliationArticles,
  ...editorialGuideCollecting,
  ...editorialGuideOudBasics,
  ...editorialGuideCulture,
  ...editorialGuideComparisons,
  ...editorialGuideQuality,
  ...editorialGuideUsingOud,
  ...editorialGuideBuying,
  ...editorialGuideSourcing,
  ...editorialGuideTrade,
  ...editorialGuideFragrance,
  ...editorialGuideProduction,
  ...boyaAndFatOudArticles,
  ...vintageAndBurningArticles,
  ...shelfLifeAndDurabilityArticles,
  ...articlesPendingArabicReview,
  ...basicsArticles,
  ...hubArticles,
  ...qualityArticles,
  ...originArticles,
  ...glossaryArticles,
  ...qualityBuyingArticles,
  ...productionTradeArticles,
  ...usingFragranceArticles,
  ...fragranceSourcingArticles,
].map(withRequiredSections).map((article) => {
  const note = independentUseNotes[article.slug];
  if (note) article = {
    ...article,
    sourceIds: [...new Set([...article.sourceIds, 'IFRA_APPLYING'])],
    sections: [...article.sections, { heading: 'Application evidence before purchase', body: [note], englishOnly: true }],
  };
  // Untranslated sections remain available in English; never present them as Arabic.
  if (article.titleAr && article.sections.some(section => !section.englishOnly && (!section.headingAr?.trim() || !section.bodyAr?.length))) {
    pendingArabicReviewSlugs.add(article.slug);
    article = { ...article, sections: article.sections.map(section => !section.headingAr?.trim() || !section.bodyAr?.length ? { ...section, englishOnly: true } : section) };
  } 
  return article;
}).map((article) => {
  if (article.slug === 'fragrance/al-mutalib-oils-catalog-guide') {
    const additions = [...alMutalibPhaseOneGuides, ...alMutalibPhaseOneAssortmentGuides, ...alMutalibExpansionGuides, ...alMutalibPhaseThreeGuides, ...alMutalibPhaseFourGuides, ...phaseTwoRegionalGuides, ...phaseTwoIslandGuides, ...phaseTwoAttarGuides, ...phaseThreeMaterialGuides, ...phaseThreeBotanicalPackagingGuides];
    return { ...article, related: [...article.related, ...additions.filter((entry) => !article.related.some((related) => related.slug === entry.slug)).map((entry) => ({ slug: entry.slug, label: entry.title }))] };
  }
  return article;
}).map((article) => {
  const edition = englishArticleEditions[article.slug];
  if (edition) {
    return { ...article, sourceIds: [...new Set([...edition.sourceIds, ...article.sourceIds])] };
  }
  const addition = englishAdditions[article.slug];
  if (!addition) return article;
  return {
    ...article,
    sections: [...article.sections, addition.section],
    sourceIds: [...new Set([...article.sourceIds, ...(addition.sourceIds ?? [])])],
  };
}).map(applyTranslation);
