import assert from 'node:assert/strict';
const base = process.argv[2] || 'https://www.oudguide.com';
async function read(path) {
  const r = await fetch(base + path, {
    redirect: 'manual',
    signal: AbortSignal.timeout(45000),
  });
  assert.equal(r.status, 200, path);
  return r;
}
for (const locale of ['en', 'ar']) {
  const path = '/' + locale + '/guides';
  const feed = await (await read('/data/answers-' + locale + '.json')).json();
  const html = (await (await read(path)).text()).replace(
    /<script\b[^>]*>[\s\S]*?<\/script>/gi,
    '',
  );
  const links = new Set(
    [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]),
  );
  for (const row of feed.answers)
    assert.ok(links.has(new URL(row.url).pathname), row.url);
  const term =
    locale === 'ar' ? 'كم غرام في التُّولَة' : 'how many grams in one tola';
  const query = await (
    await read(path + '?q=' + encodeURIComponent(term))
  ).text();
  assert.match(query, /<meta[^>]*name="robots"[^>]*content="noindex/);
  assert.ok(
    query.includes(
      'rel="canonical" href="https://www.oudguide.com' + path + '"',
    ),
  );
  assert.ok(query.includes('href="/' + locale + '/glossary/tola"'));
  const next = await (await read(path + '?topic=buying&page=2')).text();
  assert.ok(next.includes('rel="prev"'));
  console.log(
    locale,
    feed.count,
    'canonical guides linked and search verified',
  );
}
for (const service of [
  'fragrance-oils',
  'wholesale-perfumes',
  'white-label-perfume',
  'perfume-manufacturing',
]) {
  const path = '/ar/guides/buying/in/united-arab-emirates/' + service;
  const html = await (await read(path)).text();
  assert.match(html, /<meta[^>]*name="robots"[^>]*content="noindex/);
  // The pending reader may be a clearly labelled summary or a full machine-assisted
  // translation. Accept either precise notice, while retaining the index, English
  // counterpart, Arabic heading and approved-badge assertions below.
  assert.ok(
    html.includes('ملخص عربي قيد المراجعة التحريرية · النص الكامل بالإنجليزية') ||
      html.includes('أُعدّت هذه الترجمة بمساعدة آلية، وهي بانتظار المراجعة التحريرية البشرية.'),
    'Missing explicit pending editorial review notice: ' + path,
  );
  assert.ok(html.includes('href="' + path.replace('/ar/', '/en/') + '"'));
  assert.match(html, /<h1[^>]*>[^<]*[ء-ي]/u);
  assert.ok(!html.includes('مقال تحريري مُراجَع'));
}
console.log('Four UAE Arabic drafts remain marked for review');
