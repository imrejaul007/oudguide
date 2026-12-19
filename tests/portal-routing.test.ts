import test from 'node:test';
import assert from 'node:assert/strict';
import { supplierReference } from '../apps/web/src/lib/quote-selection.ts';
import { quoteDestinations } from '../apps/web/src/data/quote-destinations.ts';
import { initialRfqValues, detailedRfqHref } from '../apps/web/src/lib/rfq-context.ts';
import registry from '../apps/web/src/data/country_registry.json' with { type:'json' };
import guidance from '../apps/web/src/data/local-buying.json' with { type:'json' };

const records=[{id:'A',slug:'alpha'}, {id:'B',slug:'beta'}, {id:'C',slug:'demo',demo:true}];
test('general intake requires no supplier selection',()=>{
  assert.equal(supplierReference(records,undefined,undefined),undefined);
  assert.equal(supplierReference(records,'A','alpha'),'alpha');
  assert.equal(supplierReference(records,undefined,'beta'),'beta');
});
test('invalid or conflicting references cannot fall through to matching',()=>{
  for (const bad of ['C','demo','unknown','constructor','', ['alpha','beta']]) {
    assert.equal(supplierReference(records,bad),null);
  }
  assert.equal(supplierReference(records,'alpha','B'),null);
});
test('commercial selectors mirror the register, excluding access advisories',()=>{
  const expected=registry.filter(c=>guidance[c.iso2 as keyof typeof guidance]?.product!=='hold');
  assert.deepEqual(quoteDestinations,expected.map(c=>[c.english_seed,c.arabic_seed]));
  assert.equal(new Set(quoteDestinations.map(([en])=>en)).size,expected.length);
});
test('sample and supplier context survive changing forms for every destination',()=>{
  for (const [destination] of quoteDestinations) {
    const u=new URL(detailedRfqHref('ar',{family:'Oud oil',destination,quantity:'5 kg',supplier:'alpha',samples:'yes'}),'https://www.oudguide.com');
    const v=initialRfqValues(Object.fromEntries(u.searchParams));
    assert.equal(u.pathname,'/ar/rfq');
    assert.equal(v.samples_requested,'yes');
    assert.equal(v.selected_supplier_id,'alpha');
    assert.equal(v.destination_country,destination);
    assert.equal(v.quantity,'5 kg');
    assert.equal(v.product_family,'oud oil');
  }
});
