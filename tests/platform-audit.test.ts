import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { homeArticlePreviews } from '../apps/web/src/lib/article-preview.ts';
import { listReviewedArticles, articlePath, articleSummary } from '../apps/web/src/lib/articles.ts';
import { checkRequestSafety, MAX_API_BODY_BYTES } from '../apps/web/src/lib/request-security.ts';

describe('Bounded homepage article payload', () => {
  test('ships six cards without serializing the article corpus or its body fields', () => {
    const articles = listReviewedArticles();
    const cards = homeArticlePreviews(articles, 'en');
    assert.equal(cards.length, 6);
    assert.ok(Buffer.byteLength(JSON.stringify(cards)) < 12_000);
    for (const card of cards) {
      assert.deepEqual(Object.keys(card).sort(), ['href', 'reviewedOn', 'slug', 'summary', 'title']);
      assert.equal(card.href, articlePath('en', card.slug));
      assert.ok(!card.href.includes('/guides/products/'));
      assert.ok(!card.href.includes('/guides/glossary/'));
    }
  });

  test('uses the visible language and edition and never previews a draft', () => {
    const articles = listReviewedArticles();
    const source = articles.find((article) => article.kind !== 'hub')!;
    const cards = homeArticlePreviews([{ ...source, state: 'brief' } as typeof source, source], 'ar');
    assert.equal(cards.length, 1);
    assert.equal(cards[0].summary, articleSummary(source, 'ar'));
    assert.equal(cards[0].href, articlePath('ar', source.slug));
  });
});

describe('API mutation request boundary', () => {
  const make = (headers: Record<string, string>, method = 'POST') =>
    new Request('https://www.oudguide.com/api/v1/admin/session', { method, headers });

  test('rejects foreign origins, sibling origins, null origins and cross-site form posts', () => {
    for (const headers of [
      { origin: 'https://example.org' },
      { origin: 'https://other.oudguide.com' },
      { origin: 'null' },
      { 'sec-fetch-site': 'cross-site' },
    ]) {
      assert.equal(checkRequestSafety(make(headers))?.status, 403);
    }
  });

  test('accepts same-origin browser requests and authenticated nonbrowser API callers', () => {
    assert.equal(checkRequestSafety(make({ origin: 'https://www.oudguide.com', 'sec-fetch-site': 'same-origin' })), null);
    // Authentication is still required by the protected handler.
    assert.equal(checkRequestSafety(make({})), null);
  });

  test('enforces the declared body limit and rejects malformed lengths', () => {
    assert.equal(checkRequestSafety(make({ 'content-length': String(MAX_API_BODY_BYTES + 1) }))?.status, 413);
    assert.equal(checkRequestSafety(make({ 'content-length': 'invalid' }))?.status, 400);
    assert.equal(checkRequestSafety(make({ 'content-length': String(MAX_API_BODY_BYTES) })), null);
  });

  test('uses the public request authority when Next binds to an internal hostname', () => {
    const request = new Request('http://localhost:3191/api/v1/admin/session', {
      method: 'POST',
      headers: { host: 'www.oudguide.com', 'x-forwarded-proto': 'https', origin: 'https://www.oudguide.com' },
    });
    assert.equal(checkRequestSafety(request), null);
    request.headers.set('origin', 'http://localhost:3191');
    assert.equal(checkRequestSafety(request)?.status, 403);
  });

  test('does not block ordinary read-only navigation', () => {
    assert.equal(checkRequestSafety(make({ origin: 'https://example.org' }, 'GET')), null);
  });
});
