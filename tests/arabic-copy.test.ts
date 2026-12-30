import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviseArabicCopy} from '../apps/web/src/data/articles/arabic-editions.ts';

test('Arabic edition copy edits preserve ordinary claim terms and source names',()=>{
  const original='علاقة تجارية مع المطالب. مراجعة المطالبات ؛ مجموعة العطور التقليدية التقليدية. IFRA';
  const corrected='علاقة تجارية مع Al Mutalib. مراجعة المطالبات؛ مجموعة العطور التقليدية. IFRA';
  assert.equal(reviseArabicCopy(original),corrected);
  assert.equal(reviseArabicCopy(corrected),corrected);
});

test('Supplier citations, repeated words and original names',()=>{
  assert.equal(reviseArabicCopy('صفحة طلب وثيقة المطالب'),'طلب مستندات من Al Mutalib');
  assert.equal(reviseArabicCopy('زيت عطر عطر أبسط'),'زيت عطري أبسط');
  for(const name of ['Plants of the World Online','Jean Paul Gaultier Le Beau Paradise Garden','Giardini di Toscana Oro E Miele','المطالبات التجارية']){
    assert.equal(reviseArabicCopy(name),name);
  }
});

test('Catalogue availability is phrased as a product question',()=>{
 for(const brand of ['Al Mutalib','المطالب']){
   assert.match(reviseArabicCopy('هل مجموعة '+brand+' المخالات المخصصة مأهولة بالسكان؟'),/هل كانت هناك منتجات معروضة/);
 }
});
