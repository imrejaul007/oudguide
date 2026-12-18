import {buyingGuides} from '../apps/web/src/lib/local-buying.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findGuides,
  guideIndex,
  pageSize,
} from '../apps/web/src/lib/guide-search.ts';
import { answerFeed } from '../apps/web/src/lib/answer-feed.ts';
import { isIndexableInLocale } from '../apps/web/src/lib/articles.ts';
import { uaeFragranceSourcingArticles } from '../apps/web/src/data/articles/uae-fragrance-sourcing.ts';

for (const locale of ['en', 'ar'] as const) {
  test(
    locale + ' topic lists cover canonical answers and Arabic reader editions exactly once',
    () => {
      const { groups } = guideIndex(locale);
      const links = groups.flatMap((g) => g.items.map((r) => r.href)).sort();
      assert.deepEqual(
        links,
        answerFeed(locale)
          .answers.map((a) => new URL(a.url).pathname)
          .concat(locale==='ar'?buyingGuides.filter(g=>!g.indexableAr).map(g=>g.hrefAr):[])
          .sort(),
      );
    },
  );
  test(
    locale + ' ranks exact terms, Arabic variants and buyer questions',
    () => {
      for (const [query, slug] of [
        ['كم غرام في التُّولَة؟', 'glossary/tola'],
        ['Kinam', 'glossary/kinam'],
        ['Muri', 'glossary/muri'],
        ['How long does oudh last?', 'using-oud/oud-shelf-life-and-longevity'],
        ['وثائق العود', 'trade/agarwood-documentation'],
      ]) {
        assert.equal(
          findGuides(locale, query, '', '1').items[0]?.slug,
          slug,
          query,
        );
      }
      assert.equal(findGuides(locale, '%%%', '', '1').total, 0);
      assert.equal(findGuides(locale, 'nonsense-no-match', '', '1').total, 0);
    },
  );
  test(locale + ' topic pagination is bounded and exhaustive', () => {
    const first = findGuides(locale, '', 'buying', '-1');
    assert.equal(first.current, 1);
    assert.equal(first.items.length, pageSize);
    const rows = Array.from({ length: first.pages }, (_, i) =>
      findGuides(locale, '', 'buying', String(i + 1)),
    ).flatMap((p) => p.items);
    assert.ok(rows.every((r) => r.group === 'buying'));
    assert.equal(new Set(rows.map((r) => r.href)).size, first.total);
    assert.equal(
      findGuides(locale, '', 'buying', '99999').current,
      first.pages,
    );
    assert.equal(findGuides(locale, '', '__proto__', 'x').topic, '');
  });
}
test('UAE sourcing drafts cover every section and remain outside Arabic discovery pending review', () => {
  for (const a of uaeFragranceSourcingArticles) {
    assert.ok(
      a.titleAr &&
        a.directAnswerAr &&
        a.summaryAr &&
        a.limitationsAr &&
        a.nextStepsAr?.length,
    );
    for (const s of a.sections) {
      assert.ok(s.headingAr);
      assert.equal(s.bodyAr?.length, s.body.length);
    }
    assert.equal(isIndexableInLocale(a, 'ar'), false);
  }
});
