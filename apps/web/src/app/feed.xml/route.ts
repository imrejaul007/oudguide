import { SITE_URL } from '@/lib/metadata';
import { articlePath, articleTitle, articleSummary, isIndexableInLocale, listReviewedArticles } from '@/lib/articles';
import { isPublishedPath, normalizePath } from '@/lib/route-resolver';

const xml = (text: string) => text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"','&quot;');

export function GET() {
  const items = listReviewedArticles()
    .filter(a => isIndexableInLocale(a, 'en') && isPublishedPath(normalizePath(articlePath('en', a.slug)) || '/__missing'))
    .sort((a,b) => (b.reviewedOn || '').localeCompare(a.reviewedOn || ''))
    .slice(0,50).map(a => {
      const link = xml(SITE_URL + normalizePath(articlePath('en', a.slug)));
      return `<item><title>${xml(articleTitle(a,'en'))}</title><link>${link}</link><guid>${link}</guid><description>${xml(articleSummary(a,'en') || '')}</description></item>`;
    });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Oud Guide</title><link>${xml(SITE_URL)}/en</link><language>en</language><description>Recently reviewed guides, glossary entries and product explainers</description>${items.join('')}</channel></rss>`, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=300, must-revalidate' }
  });
}
