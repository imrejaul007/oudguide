import { oudCutsAndGradesEdition } from './oud-cuts-and-grades-edition.ts';
import { oilEvaluationEdition } from './oud-oil-evaluation-edition.ts';

export const englishArticleEditions = {
  ...oilEvaluationEdition,
  ...oudCutsAndGradesEdition,
};
