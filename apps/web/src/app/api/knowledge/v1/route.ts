import { createHash } from 'node:crypto';
import { publishedKnowledge } from '../../../../lib/published-knowledge.ts';

// A server instance uses a single immutable registry for its deployment.
function registry(locale: 'en' | 'ar') {
  const rows = publishedKnowledge(locale);
  const snapshot = createHash('sha256').update(JSON.stringify(rows)).digest('hex');
  return { rows, snapshot };
}
let cache: ReturnType<typeof createRegistry> | undefined;

function createRegistry() {
  const en = registry('en');
  const ar = registry('ar');
  const release = createHash('sha256').update(en.snapshot + ar.snapshot).digest('hex');
  return { en, ar, release };
}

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
  cache ??= createRegistry();
  const { rows, snapshot } = cache[locale];
  const records = rows.filter(r => tokens.every(t => (r.title + ' ' + r.summary + ' ' + r.answer).toLowerCase().includes(t)));
  return Response.json({ version: 1, locale, release: cache.release, snapshot, total: records.length, offset, limit, nextOffset: offset + limit < records.length ? offset + limit : null, provenance: 'Destination records provide direct research references. Article source identifiers refer to the citations on each canonical article. Editorial review is not independent laboratory certification.', records: records.slice(offset, offset + limit) }, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300', 'X-Robots-Tag': 'noindex' } });
}
