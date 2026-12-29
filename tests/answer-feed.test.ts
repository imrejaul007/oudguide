import {buyingGuides} from '../apps/web/src/lib/local-buying.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import { answerResponse } from '../apps/web/src/lib/answer-feed.ts';
import {
  articlePath,
  articleDirectAnswer,
  isIndexableInLocale,
  listReviewedArticles,
} from '../apps/web/src/lib/articles.ts';
import { SITE_URL } from '../apps/web/src/lib/metadata.ts';
import { isPublishedPath } from '../apps/web/src/lib/route-resolver.ts';
import { buildJsonLd } from '../apps/web/src/lib/jsonld.ts';

for (const locale of ['en', 'ar'] as const) {
  test(
    locale +
      ' answers match eligible articles, with reciprocal translations and traceable edits',
    async () => {
      const other = locale === 'ar' ? 'en' : 'ar';
      const response = answerResponse(locale);
      assert.equal(response.headers.get('x-robots-tag'), 'noindex');
      const feed = await response.json();
      const eligible = listReviewedArticles().filter((a) =>
        isIndexableInLocale(a, locale) && isPublishedPath(articlePath(locale, a.slug)),
      );
      const extra=buyingGuides.filter(g=>isPublishedPath(locale==='ar'?g.hrefAr:g.href));
      const expected=eligible.length+extra.length;
      assert.equal(feed.count,expected);
      assert.deepEqual(feed.answers.slice(eligible.length).map(r=>r.url),extra.map(g=>SITE_URL+(locale==='ar'?g.hrefAr:g.href)));
      for(const [i,g] of extra.entries()){
        const r=feed.answers[eligible.length+i];
        assert.equal(r.answer,locale==='ar'?g.answerAr:g.answer);
        const alternate=locale==='ar'?g.href:g.hrefAr;assert.equal(r.alternate,isPublishedPath(alternate)?SITE_URL+alternate:undefined);
        assert.ok(r.references.length && !r.reviewer);
      }
      assert.equal(feed.answers.length, expected);
      assert.equal(
        new Set(feed.answers.map((a) => a.url)).size,
        expected,
      );
      for (const [i, a] of eligible.entries()) {
        const row = feed.answers[i],
          path = articlePath(locale, a.slug);
        assert.equal(row.url, SITE_URL + path);
        assert.equal(
          row.alternate,
          isIndexableInLocale(a, other) && isPublishedPath(articlePath(other,a.slug))
            ? SITE_URL + articlePath(other, a.slug)
            : undefined,
        );
        assert.equal(row.answer, articleDirectAnswer(a, locale));
        assert.ok(
          row.references.length &&
            row.references.every((s) => s.url && s.title && s.scope),
        );
        assert.equal(row.reviewedOn, a.reviewedOn);
        if (a.slug === 'trade/agarwood-documentation') {
          const schema = buildJsonLd(
            {
              path,
              locale,
              article: a,
              title: row.title,
              description: row.answer,
            },
            SITE_URL,
          ).find((x) => x['@type'] === 'Article') as any;
          assert.equal(schema.abstract, row.answer);
          assert.equal(schema.dateModified, locale === 'en' ? '2026-12-27' : '2026-12-05');
          assert.equal(schema.dateModified, row.answerUpdated);
          assert.equal(schema.mainEntityOfPage.lastReviewed, row.reviewedOn);
          assert.deepEqual(
            schema.citation.map((s) => s.name),
            row.references.map((s) => s.title),
          );
        }
      }
    },
  );
}
