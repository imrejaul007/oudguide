import { publishedKnowledge } from '@/lib/published-knowledge';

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
  const records = publishedKnowledge(locale).filter(r => tokens.every(t => (r.title + ' ' + r.summary + ' ' + r.answer).toLowerCase().includes(t)));
  return Response.json({ version: 1, locale, total: records.length, offset, limit, nextOffset: offset + limit < records.length ? offset + limit : null, provenance: 'Source identifiers refer to the citations on each canonical article. Editorial review is not independent laboratory certification.', records: records.slice(offset, offset + limit) }, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300', 'X-Robots-Tag': 'noindex' } });
}
