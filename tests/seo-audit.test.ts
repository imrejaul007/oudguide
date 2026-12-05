import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { GET as getDataset } from '../apps/web/src/app/data/[slug]/route.ts';
import { DATASET_SLUGS } from '../apps/web/src/data/datasets/index.ts';
import { englishArticleEditions } from '../apps/web/src/data/articles/english-editions.ts';
import { articleSummary, articleTitle, getArticle } from '../apps/web/src/lib/articles.ts';
import { buildJsonLd, jsonLdScript, serializeJsonLd } from '../apps/web/src/lib/jsonld.ts';
import { resolvePublishedPath, resolveRedirect } from '../apps/web/src/lib/route-resolver.ts';

import { detailedRfqHref, initialRfqValues } from '../apps/web/src/lib/rfq-context.ts';

import { isRfqIntakeConfigured } from '../apps/web/src/lib/rfq-availability.ts';

const SITE = 'https://www.oudguide.com';

describe('SEO and public data audit regressions', () => {
  test('production quote forms require storage, encryption and receipt signing configuration', (t) => {
    const fixture = {
      NODE_ENV: 'production',
      DATABASE_URL: 'postgresql://localhost/fixture',
      SESSION_SECRET: 's'.repeat(40),
      PRIVATE_DATA_KEY: 'k'.repeat(40),
    };
    const previous = Object.entries(fixture).map(([key]) => [key, process.env[key]] as const);
    t.after(() => {
      for (const [key, value] of previous) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    });
    Object.assign(process.env, fixture);
    assert.equal(isRfqIntakeConfigured(), true);

    process.env.PRIVATE_DATA_KEY = '';
    assert.equal(isRfqIntakeConfigured(), false);
    process.env.PRIVATE_DATA_KEY = 'k'.repeat(40);
    process.env.SESSION_SECRET = '';
    assert.equal(isRfqIntakeConfigured(), false);
  });

  test('service-specific quote links carry a valid purchase purpose into the wizard', () => {
    const url = new URL(detailedRfqHref('en', {
      family: 'finished perfume', destination: 'Costa Rica', purpose: 'private label',
    }), SITE);
    const values = initialRfqValues(Object.fromEntries(url.searchParams));
    assert.equal(values.product_family, 'finished perfume');
    assert.equal(values.destination_country, 'Costa Rica');
    assert.equal(values.purchase_purpose, 'private label');
    assert.equal(initialRfqValues({ purpose: 'unknown' }).purchase_purpose, undefined);
  });

  test('sample links open the localized RFQ with the oil family and sample preference selected', () => {
    for (const locale of ['en', 'ar']) {
      const url = new URL(detailedRfqHref(locale, { family: 'perfume oil', samples: 'yes' }), SITE);
      assert.equal(url.pathname, `/${locale}/rfq`);
      const values = initialRfqValues(Object.fromEntries(url.searchParams));
      assert.equal(values.product_family, 'perfume oil');
      assert.equal(values.samples_requested, 'yes');
    }
    assert.equal(initialRfqValues({ samples: 'invalid' }).samples_requested, undefined);
  });

  test('JSON-LD strings cannot terminate an inline script, and retain their original data', () => {
    const name = '</script><script>alert("stored HTML")</script><!--';
    const payload = jsonLdScript({
      path: '/en/directory/example', title: name, description: 'Example',
      business: { name },
    }, SITE)!;
    assert.ok(!payload.includes('<'));
    assert.equal(JSON.parse(payload).name, name);
    const graph = { '@graph': [{ name, description: 'Arabic العربية < English' }] };
    assert.deepEqual(JSON.parse(serializeJsonLd(graph)), graph);
    assert.ok(!serializeJsonLd(graph).includes('<'));
  });

  test('dataset routes reject inherited Object prototype names as unknown slugs', async () => {
    for (const slug of ['constructor', '__proto__', 'toString', 'hasOwnProperty', 'not-published']) {
      const response = await getDataset(new Request(`${SITE}/data/${slug}`), { params: Promise.resolve({ slug }) });
      assert.equal(response.status, 404, slug);
      assert.equal((await response.json()).error, 'not_found');
    }
    for (const slug of DATASET_SLUGS) {
      const response = await getDataset(new Request(`${SITE}/data/${slug}`), { params: Promise.resolve({ slug }) });
      assert.equal(response.status, 200, slug);
      assert.match(response.headers.get('content-type')!, /application\/json/);
      assert.ok(await response.json());
    }
  });

  test('dataset schema exposes a Schema.org DataDownload with its content URL', () => {
    const dataset = buildJsonLd({
      path: '/en/guides/quality/gulf-price-baseline', title: 'Baseline', description: 'Dated data',
      dataset: { name: 'Baseline', description: 'Dated data', downloadUrl: `${SITE}/data/gulf-price-baseline` },
    }, SITE).find((item) => item['@type'] === 'Dataset')!;
    const [download] = dataset.distribution as Record<string, unknown>[];
    assert.equal(download['@type'], 'DataDownload');
    assert.equal(download.contentUrl, `${SITE}/data/gulf-price-baseline`);
    assert.equal(download.encodingFormat, 'application/json');
    assert.equal(download.downloadType, undefined);
  });

  test('article schema describes the same localized or revised summary as the page', () => {
    const revisedSlug = Object.keys(englishArticleEditions).find((slug) => englishArticleEditions[slug]?.summary)!;
    assert.ok(revisedSlug, 'at least one revised English summary exists');
    for (const [slug, locale] of [[revisedSlug, 'en'], ['oud-basics/what-is-agarwood', 'ar']]) {
      const article = getArticle(slug)!;
      const schema = buildJsonLd({
        path: `/${locale}/guides/${slug}`, article, locale,
        title: articleTitle(article, locale), description: articleSummary(article, locale),
      }, SITE).find((item) => item['@type'] === 'Article')!;
      assert.equal(schema.description, articleSummary(article, locale));
      assert.equal(schema.inLanguage, locale);
    }
  });

  test('legacy brand URLs and Arabic aliases resolve to the actual published destination', () => {
    for (const locale of ['en', 'ar']) {
      assert.equal(resolveRedirect(`/${locale}/brands`, locale), `/${locale}/directory/brands`);
      assert.equal(resolvePublishedPath(`/${locale}/brands`, locale), `/${locale}/directory/brands`);
      assert.equal(resolveRedirect(`/${locale}/guides/cites-regulations`, locale), `/${locale}/guides/trade/agarwood-documentation`);
      assert.equal(resolvePublishedPath(`/${locale}/request-quote`, locale), `/${locale}/rfq`);
    }
    assert.equal(resolveRedirect('/fr/brands', 'en'), null);
  });
});
