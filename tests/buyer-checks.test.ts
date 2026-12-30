import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checks, fieldCheck } from '../apps/web/src/lib/field-checks.ts';
import { marketQuestions } from '../apps/web/src/lib/market-questions.ts';

test('Every country action has valid oil questions in both languages',()=>{
  const markets=new Set<string>();
  for(const check of Object.values(checks)){
    for(const [en,ar] of [check.title,check.label,...check.steps]){
      assert.match(en,/[A-Za-z]/);
      assert.match(ar,/[\u0600-\u06ff]/);
    }
    if(check.market){
      markets.add(check.market);
      for(const ar of [false,true]) assert.ok(marketQuestions(ar,check.market,'oud oil'));
    }
  }
  assert.ok(markets.size>=24);
  assert.equal(fieldCheck('buying/in/thailand')?.market,'TH');
  assert.equal(fieldCheck('buying/in/india/fragrance-oils'),undefined);
  assert.equal(fieldCheck('constructor'),undefined);
});

test('Buyer checks retain safety and separate weight from volume',()=>{
  const warning=fieldCheck('using-oud/how-to-burn-oud-and-bakhoor')!.steps[0];
  assert.match(warning[0],/Never burn charcoal indoors/);
  assert.match(warning[1],/لا تشعل الفحم/);
  assert.match(fieldCheck('glossary/tola')!.steps[0][0],/28.35/);
  assert.equal(fieldCheck('glossary/kinam'),fieldCheck('glossary/kynam'));
});
