import {buyingGuides,compiledOn,localReferences,researchLimit} from './local-buying.ts';
import {
  articleDirectAnswer,
  articleLimitations,
  articlePath,
  articleReviewer,
  articleTitle,
  isIndexableInLocale,
  listReviewedArticles,
} from './articles.ts';
import { resolveSources } from '../data/articles/sources.ts';
import { SITE_URL } from './metadata.ts';
import { answerUpdated } from './search-copy.ts';

export function answerFeed(locale: 'en' | 'ar') {
  const other = locale === 'en' ? 'ar' : 'en';
  const articles = listReviewedArticles()
    .filter((a) => isIndexableInLocale(a, locale))
    .map((a) => ({
      url: SITE_URL + articlePath(locale, a.slug),
      alternate: isIndexableInLocale(a, other)
        ? SITE_URL + articlePath(other, a.slug)
        : undefined,
      title: articleTitle(a, locale),
      answer: articleDirectAnswer(a, locale),
      limitations: articleLimitations(a, locale),
      reviewer: articleReviewer(a, locale),
      reviewedOn: a.reviewedOn,
      answerUpdated: answerUpdated(a.slug, locale),
      references: resolveSources(a.sourceIds).map((s) => ({
        title: (locale === 'ar' && s.labelAr) || s.label,
        scope: (locale === 'ar' && s.scopeAr) || s.scope,
        publisher: (locale === 'ar' && s.publisherAr) || s.publisher,
        url: s.url,
        retrievedOn: s.retrievedOn,
      })),
    }));
  const destinations = locale==='en' ? buyingGuides.map(g=>({
    url:SITE_URL+g.href, title:g.title, question:g.question, answer:g.answer,
    limitations:researchLimit, compiledOn, evidenceType:'desk-research',
    references:localReferences(g), alternate:undefined,
  })) : [];
  const answers=[...articles,...destinations];
  return {
    language: locale,
    ownership: SITE_URL + '/' + locale + '/about/ownership',
    corrections: SITE_URL + '/' + locale + '/corrections',
    count: answers.length,
    answers,
  };
}

export function answerResponse(locale: 'en' | 'ar') {
  return Response.json(answerFeed(locale), {
    headers: {
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'public, max-age=3600, must-revalidate',
    },
  });
}
