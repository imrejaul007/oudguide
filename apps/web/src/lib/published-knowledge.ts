import { buyingGuides, compiledOn, localReferences, localReferencesAr, researchLimit, researchLimitAr } from './local-buying.ts';
import { articleSections, articlePath, articleTitle, articleSummary, articleDirectAnswer, articleLimitations, articleReviewer, articleReviewMethod, isIndexableInLocale, listReviewedArticles, resolvedRelated } from './articles.ts';
import { isPublishedPath } from './route-resolver.ts';
import { SITE_URL } from './metadata.ts';

export function publishedKnowledge(locale: 'en' | 'ar') {
  const articles = listReviewedArticles().filter(a => isIndexableInLocale(a, locale) && isPublishedPath(articlePath(locale, a.slug))).map(a => ({
    id: a.slug,
    kind: a.kind,
    url: SITE_URL + articlePath(locale, a.slug),
    title: articleTitle(a, locale),
    summary: articleSummary(a, locale),
    answer: articleDirectAnswer(a, locale),
    limitations: articleLimitations(a, locale),
    reviewer: articleReviewer(a, locale),
    reviewMethod: articleReviewMethod(a, locale),
    reviewedOn: a.reviewedOn,
    sections: articleSections(a, locale).map(s => ({
      heading: locale === 'ar' ? s.headingAr : s.heading,
      body: locale === 'ar' ? s.bodyAr : s.body,
      list: locale === 'ar' ? s.listAr : s.list,
    })),
    faq: locale === 'ar' ? a.faqAr : a.faq,
    sourceIds: a.sourceIds,
    related: resolvedRelated(a, locale).filter(r => isPublishedPath(r.href)).map(r => ({ id: r.slug, url: SITE_URL + r.href })),
  }));

  // Preserve article order and append only released destination research.
  const ar = locale === 'ar';
  const destinations = buyingGuides
    .filter(g => (!ar || g.indexableAr) && isPublishedPath(ar ? g.hrefAr : g.href))
    .map(g => {
      const question = ar ? g.questionAr : g.question;
      const answer = ar ? g.answerAr : g.answer;
      const example = ar ? g.exampleAr : g.example;
      return {
        id: g.slug, kind: 'destination', iso: g.iso,
        url: SITE_URL + (ar ? g.hrefAr : g.href),
        title: ar ? g.titleAr : g.title, summary: question, answer,
        limitations: ar ? researchLimitAr : researchLimit,
        compiledOn, evidenceType: 'desk-research',
        sections: [{ heading: question, body: example ? [answer, example] : [answer] }],
        references: ar ? localReferencesAr(g) : localReferences(g),
        sourceIds: [], related: [],
      };
    });
  return [...articles, ...destinations];
}
