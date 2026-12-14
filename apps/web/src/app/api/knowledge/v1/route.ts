import { articleSections, articlePath, articleTitle, articleSummary, articleDirectAnswer, articleLimitations, articleReviewer, articleReviewMethod, isIndexableInLocale, listReviewedArticles, resolvedRelated } from '@/lib/articles';
import { isPublishedPath } from '@/lib/route-resolver';
import { SITE_URL } from '@/lib/metadata';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const locale = params.get('lang') ?? 'en';
  if (locale !== 'en' && locale !== 'ar') return Response.json({ error: 'Unsupported language' }, { status: 400 });
  const query = (params.get('q') ?? '').trim().slice(0, 200).toLowerCase();
  const tokens = query.split(/\s+/).filter(Boolean);
  const rawOffset = Number(params.get('offset') ?? 0);
  const rawLimit = Number(params.get('limit') ?? 20);
  const offset = Number.isSafeInteger(rawOffset) && rawOffset >= 0 ? rawOffset : 0;
  const limit = Number.isSafeInteger(rawLimit) ? Math.min(50, Math.max(1, rawLimit)) : 20;
  const records = listReviewedArticles().filter(a => isIndexableInLocale(a, locale) && isPublishedPath(articlePath(locale, a.slug))).map(a => ({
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
  })).filter(r => tokens.every(t => (r.title + ' ' + r.summary + ' ' + r.answer).toLowerCase().includes(t)));
  return Response.json({ version: 1, locale, total: records.length, offset, limit, nextOffset: offset + limit < records.length ? offset + limit : null, provenance: 'Source identifiers refer to the citations on each canonical article. Editorial review is not independent laboratory certification.', records: records.slice(offset, offset + limit) }, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300', 'X-Robots-Tag': 'noindex' } });
}
