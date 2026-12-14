import { articleSections, articlePath, articleTitle, articleSummary, articleDirectAnswer, articleLimitations, articleReviewer, articleReviewMethod, isIndexableInLocale, listReviewedArticles, resolvedRelated } from './articles.ts';
import { isPublishedPath } from './route-resolver.ts';
import { SITE_URL } from './metadata.ts';

export function publishedKnowledge(locale: 'en' | 'ar') {
  return listReviewedArticles().filter(a => isIndexableInLocale(a, locale) && isPublishedPath(articlePath(locale, a.slug))).map(a => ({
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
}
