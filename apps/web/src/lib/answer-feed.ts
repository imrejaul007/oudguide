import {localGuides,compiledOn,localReferencesAr,researchLimitAr,localReferences,researchLimit} from './local-buying.ts';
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
import { isPublishedPath } from './route-resolver.ts';
import { answerUpdated } from './search-copy.ts';

export function answerFeed(locale: 'en' | 'ar') {
  const other = locale === 'en' ? 'ar' : 'en';
  const articles = listReviewedArticles()
    .filter((a) => isIndexableInLocale(a, locale) && isPublishedPath(articlePath(locale, a.slug)))
    .map((a) => ({
      url: SITE_URL + articlePath(locale, a.slug),
      alternate: isIndexableInLocale(a, other) && isPublishedPath(articlePath(other, a.slug))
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
  const destinations = localGuides.filter(g=>isPublishedPath(locale==='ar'?g.hrefAr:g.href)).map(g=>locale==='ar'?{
    url:SITE_URL+g.hrefAr,title:g.titleAr,question:g.questionAr,answer:g.answerAr,
    limitations:g.retail?researchLimitAr:'معلومات عن قيود الوصول إلى الوجهة فقط. لا تعني توافر خدمة الشحن أو البيع.',compiledOn,evidenceType:g.retail?'desk-research':'access-advisory',
    references:localReferencesAr(g),alternate:g.indexable && isPublishedPath(g.href)?SITE_URL+g.href:undefined,
  }:({
    url:SITE_URL+g.href, title:g.title, question:g.question, answer:g.answer,
    limitations:researchLimit, compiledOn, evidenceType:'desk-research',
    references:localReferences(g), alternate:g.indexableAr && isPublishedPath(g.hrefAr)?SITE_URL+g.hrefAr:undefined,
  }));
  const answers=[
    ...articles.map(row=>({...row,answerUrl:row.url+'#answer',
      referencesUrl:row.references.length ? row.url+'#references' : undefined})),
    ...destinations.map(row=>({...row,answerUrl:row.url+'#answer',referencesUrl:row.url+'#sources'})),
  ];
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
