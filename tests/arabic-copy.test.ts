import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviseArabicCopy} from '../apps/web/src/data/articles/arabic-editions.ts';

test('Arabic edition copy edits preserve ordinary claim terms and source names',()=>{
  const original='علاقة تجارية مع المطالب. مراجعة المطالبات ؛ مجموعة العطور التقليدية التقليدية. IFRA';
  const corrected='علاقة تجارية مع Al Mutalib. مراجعة المطالبات؛ مجموعة العطور التقليدية. IFRA';
  assert.equal(reviseArabicCopy(original),corrected);
  assert.equal(reviseArabicCopy(corrected),corrected);
});
