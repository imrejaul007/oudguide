import assert from 'node:assert/strict';
import {
  languageLinks,
  expectedLanguageLinks,
} from './search-language-links.mjs';

const origin = process.argv[2] || 'https://www.oudguide.com';
async function read(path) {
  const r = await fetch(origin + path, {
    redirect: 'manual',
    signal: AbortSignal.timeout(45000),
  });
  assert.equal(r.status, 200, path);
  return r;
}
const xml = await (await read('/sitemap.xml')).text();
const blocks = new Map(
  [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, body]) => [
    body.match(/<loc>([^<]+)/)[1],
    body,
  ]),
);
const urls = new Set(blocks.keys());
const maps = await Promise.all(
  ['/llms.txt', '/llms-full.txt'].map(async (path) =>
    (await read(path)).text(),
  ),
);
const records = new Map();
for (const locale of ['en', 'ar']) {
  const path = '/data/answers-' + locale + '.json';
  for (const map of maps)
    assert.ok(map.includes(path) && map.includes('/en/about/ownership'), path);
  const response = await read(path);
  assert.match(response.headers.get('x-robots-tag') || '', /noindex/i);
  const feed = await response.json();
  assert.equal(feed.language, locale);
  assert.equal(feed.count, feed.answers.length);
  assert.ok(feed.count > 0);
  for (const row of feed.answers) {
    assert.ok(
      row.url.startsWith('https://www.oudguide.com/' + locale + '/') &&
        urls.has(row.url) &&
        !records.has(row.url),
      row.url,
    );
    assert.ok(row.answer && row.references.length, row.url);
    records.set(row.url, row);
  }
  console.log(locale, feed.count);
}
let edited = 0;
for (const [url, row] of records) {
  const expected = expectedLanguageLinks(url, urls) || {};
  assert.equal(
    row.alternate,
    expected[new URL(url).pathname.startsWith('/en/') ? 'ar' : 'en'],
    url,
  );
  if (row.alternate) assert.equal(records.get(row.alternate)?.alternate, url);
  const block = blocks.get(url);
  assert.deepEqual(
    languageLinks(block.replaceAll('<xhtml:link', '<link')),
    expected,
    url,
  );
  if (!row.answerUpdated) continue;
  edited++;
  assert.ok(block.includes('<lastmod>' + row.answerUpdated), url);
  const html = await (await read(new URL(url).pathname)).text();
  assert.deepEqual(languageLinks(html), expected, url);
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), url);
  const visible = html
    .split('<body')[1]
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replaceAll('&#x27;', "'")
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replace(/\s+/g, ' ');
  assert.ok(
    visible.includes(row.answer) && visible.includes(row.answerUpdated),
    'Missing visible answer or date ' + url,
  );
}
assert.ok(edited > 0);
console.log({
  sitemap: urls.size,
  answers: records.size,
  editedPagesChecked: edited,
});
