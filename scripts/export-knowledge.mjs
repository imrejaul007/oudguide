import { publishedKnowledge } from '../apps/web/src/lib/published-knowledge.ts';

// Output data only. The exporter has neither a database connection nor a network.
for (const locale of ['en', 'ar']) {
  const seen = new Set();
  for (const row of publishedKnowledge(locale)) {
    const url = new URL(row.url);
    if (url.origin !== 'https://www.oudguide.com' || !url.pathname.startsWith('/' + locale + '/') ||
        !row.id || !row.title || !row.answer || seen.has(row.id)) {
      throw new Error('Invalid or duplicate ' + locale + ' article: ' + row.id);
    }
    seen.add(row.id);
    process.stdout.write(JSON.stringify({locale, path: url.pathname, row}) + '\n');
  }
  if (!seen.size) throw new Error('No reviewed articles for ' + locale);
}
