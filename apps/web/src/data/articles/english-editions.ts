import type { Article } from './types.ts';
import { agarwoodOriginAtlasEdition } from './agarwood-origin-atlas-edition.ts';
import { oudCutsAndGradesEdition } from './oud-cuts-and-grades-edition.ts';
import { fragranceResearchEdition } from './fragrance-research-edition.ts';
import { fragranceShoppingEdition } from './fragrance-shopping-edition.ts';
import { fragranceTraditionsEdition } from './fragrance-traditions-edition.ts';
import { fragranceTradeEdition } from './fragrance-trade-edition.ts';
import { fragrancePurchaseVerificationEdition } from './fragrance-purchase-verification-edition.ts';
import { fragranceBuyerEvidenceEdition } from './fragrance-buyer-evidence-edition.ts';
import { fragranceProcurementEdition } from './fragrance-procurement-edition.ts';
import { gccMarketEdition } from './gcc-market-edition.ts';
import { oilEvaluationEdition } from './oud-oil-evaluation-edition.ts';

type EnglishArticleEdition = Pick<Article, 'directAnswer' | 'sections' | 'sourceIds' | 'related'> &
  Partial<Pick<Article, 'title' | 'summary'>>;

export const englishArticleEditions: Partial<Record<string, EnglishArticleEdition>> = {
  ...agarwoodOriginAtlasEdition,
  ...oilEvaluationEdition,
  ...gccMarketEdition,
  ...fragranceProcurementEdition,
  ...fragranceBuyerEvidenceEdition,
  ...fragranceResearchEdition,
  ...fragranceShoppingEdition,
  ...fragranceTraditionsEdition,
  ...fragranceTradeEdition,
  ...fragrancePurchaseVerificationEdition,
  ...oudCutsAndGradesEdition,
};
