import test from 'node:test';
import assert from 'node:assert/strict';
import { publishableBusinesses } from '../apps/web/src/lib/data.ts';
import { supplierDescription, supplierStatus } from '../apps/web/src/lib/supplier-search.ts';

test('public supplier snippets distinguish profiles in both languages and hide fixtures', () => {
  for (const ar of [true, false]) {
    const seen = new Set<string>();
    for (const record of publishableBusinesses) {
      const text = supplierDescription(record, ar);
      if (!record.publishable) {
        assert.equal(text, supplierDescription(undefined, ar));
        continue;
      }
      assert.ok(text.includes(record.displayTitle));
      assert.ok(text.includes(supplierStatus(record.verificationState, ar)));
      assert.ok(!seen.has(text));
      seen.add(text);
    }
    assert.notEqual(supplierStatus('owner_verified', ar), supplierStatus('seller_declared', ar));
    assert.equal(supplierStatus('expired', ar), supplierStatus('unverified', ar));
  }
});

import { destinationAnswers } from '../apps/web/src/data/articles/destination-answers.ts';
import { articleDirectAnswer, articleSummary, listReviewedArticles } from '../apps/web/src/lib/articles.ts';
import { answerUpdated } from '../apps/web/src/lib/search-copy.ts';

test('destination answers and snippets remain distinct and English edits preserve Arabic dates', () => {
  const articles = listReviewedArticles().filter(a => destinationAnswers[a.slug]);
  assert.equal(articles.length, Object.keys(destinationAnswers).length);
  const openings = new Set<string>(), snippets = new Set<string>();
  for (const a of articles) {
    const answer = articleDirectAnswer(a, 'en');
    assert.doesNotMatch(answer, /Start by identifying the product/);
    openings.add(answer.slice(0, 80));
    snippets.add(articleSummary(a, 'en'));
    const revisedArabic = ['saudi-arabia','qatar','kuwait','bahrain','oman'].includes(a.slug.split('/').at(-1)!);
    assert.equal(answerUpdated(a.slug, 'ar') === '2026-12-06', revisedArabic);
    if (revisedArabic) assert.match(articleDirectAnswer(a, 'ar'), /[ء-ي]/);
  }
  assert.equal(openings.size, articles.length);
  assert.equal(snippets.size, articles.length);
});

import { weight, quote } from '../apps/web/src/lib/buyer-math.ts';
import { retailObservations, latestRetailSnapshot } from '../apps/web/src/data/retail-observations.ts';

test('seller fill affects input mass only and volume requires measured density', () => {
  assert.equal(weight(2, 'tola', undefined, 12), 24);
  assert.equal(weight(2, 'tola', undefined, 0), null);
  assert.equal(weight(2, 'ml', undefined, 12), null);
  assert.equal(weight(2, 'ml', 0.9, 12), 1.8);
  assert.equal(quote(2, 'tola', 0, 220, 20, 1, 12)?.perGram, 10);
});

test('latest retail summary excludes other dates and unavailable stock before computing the median', () => {
  const row = retailObservations[0];
  const available = { ...row, reviewed: '2026-11-30', availability: 'InStock', grams: 2 };
  const unavailable = { ...available, availability: 'OutOfStock' };
  const data = [2, 10, 6, 22].map(price => ({ ...available, price }));
  assert.deepEqual(latestRetailSnapshot([...data, unavailable, {...available, reviewed:'2026-10-01'}]), {
    reviewed: available.reviewed, included: 4, excluded: 1, sellers: 1,
    range: { low: 1, median: 4, high: 11 },
  });
  assert.equal(latestRetailSnapshot([unavailable])?.range, null);
  assert.equal(latestRetailSnapshot([]), null);
});

import { destinationLinks } from '../apps/web/src/lib/destination-links.ts';
import { articlePath, isIndexableInLocale } from '../apps/web/src/lib/articles.ts';

test('destination navigation uses only eligible URLs, labels language switches and skips self links', () => {
  const records = listReviewedArticles();
  const allowed = new Set(['en','ar'].flatMap(lang => records.filter(a => isIndexableInLocale(a,lang)).map(a => articlePath(lang,a.slug))));
  for (const a of records) for (const lang of ['en','ar']) {
    const links = destinationLinks(a.slug, lang);
    assert.equal(new Set(links.map(l => l.href)).size, links.length);
    for (const link of links) {
      assert.ok(allowed.has(link.href), link.href);
      assert.notEqual(link.href, articlePath(lang,a.slug));
      if (lang !== link.lang) assert.match(link.label, /بالإنجليزية/);
    }
  }
  assert.equal(destinationLinks('buying/in/united-states','en').length, 4);
});

import { saudiRows } from '../apps/web/src/data/saudi-wood.ts';

test('Saudi edition preserves pack evidence, unconfirmed availability and separate product identities', () => {
  assert.equal(saudiRows.length,20);
  assert.equal(new Set(saudiRows.map(r => r.source + ':' + r.grams)).size,20);
  assert.deepEqual(saudiRows.filter(r => r.grams === 12).map(r=>r.price),[125,125,244,269]);
  for (const r of saudiRows) {
    assert.equal(new URL(r.source).hostname,'al7adi15.com');
    assert.equal(r.availability,'Unknown');
    assert.equal(r.perGram,Number((r.price/r.grams).toFixed(4)));
  }
});

import { gccFragranceSourcingArticles } from '../apps/web/src/data/articles/gcc-fragrance-sourcing.ts';
import { resolveSources } from '../apps/web/src/data/articles/sources.ts';
import { articleReviewer } from '../apps/web/src/lib/articles.ts';

test('Gulf service drafts have Arabic answers, sections and source descriptions without automatic publication', () => {
  assert.equal(gccFragranceSourcingArticles.length,20);
  const answers = new Set<string>();
  for (const a of gccFragranceSourcingArticles) {
    assert.equal(isIndexableInLocale(a,'ar'),false);
    assert.equal(articleReviewer(a,'en'),a.reviewer);
    const fields = [a.titleAr,a.summaryAr,a.directAnswerAr,a.limitationsAr,a.reviewMethodAr,
      ...a.nextStepsAr!, ...a.sections.flatMap(s=>[s.headingAr,...s.bodyAr!]),
      ...resolveSources(a.sourceIds).flatMap(s=>[s.labelAr,s.publisherAr,s.scopeAr])];
    for (const field of fields) assert.match(field ?? '', /[ء-ي]/, a.slug);
    answers.add(a.directAnswerAr!);
  }
  assert.equal(answers.size,20);
});
