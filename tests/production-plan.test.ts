import test from 'node:test';
import assert from 'node:assert/strict';
import { productionPlan } from '../apps/web/src/lib/production-plan.ts';
import { initialRfqValues, detailedRfqHref } from '../apps/web/src/lib/rfq-context.ts';

test('bottle volume and Arabic numerals',()=>{
  assert.equal(productionPlan('١٠٠٠','٥٠',true)?.litres,50);
  assert.equal(productionPlan('۱۰۰','۲۵',true)?.litres,2.5);
  assert.equal(productionPlan('250','30')?.litres,7.5);
  for(const bad of ['0','1e6','-2','3.2','','12345678']) assert.equal(productionPlan(bad,'50'),null);
});
test('planner sends bottle specifications and sample choice to the matching branch',()=>{
  const p=productionPlan('1000','50')!;
  for (const samples of ['yes','no']) {
    const href=detailedRfqHref('en',{bottles:p.bottles,family:'finished perfume',purpose:'private label',quantity:p.quantity,samples});
    const context=Object.fromEntries(new URL(href,'https://www.oudguide.com').searchParams);
    const v=initialRfqValues(context);
    assert.equal(v.bottle_size_count,'1000 bottles × 50 ml');
    assert.equal(v.quantity,'1000 bottles');
    assert.equal(v.purchase_purpose,'private label');
    assert.equal(v.samples_requested,samples);
    assert(!('bottle_size_count' in initialRfqValues({...context,family:'oud oil'})));
  }
});
