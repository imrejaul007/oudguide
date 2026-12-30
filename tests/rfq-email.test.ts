import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sendReceipt} from '../apps/web/src/lib/rfq-email.ts';
test('Receipts are private, bilingual, limited and fail independently of intake',async()=>{
 const saved=process.env;
 try{
  process.env={RESEND_API_KEY:'mock',RFQ_FROM_EMAIL:'qa@example.com'};
  const r={kind:'quick' as const,id:'private-id-123456',ip:'127.0.0.1',email:'user@example.com',locale:'ar'};
  const yes=async()=>true;
  let calls=0;
  const mock:typeof fetch=async(_,init)=>{
    calls++;
    const mail=JSON.parse(String(init?.body));
    assert.deepEqual(mail.to,[r.email]);
    assert.ok(mail.text.includes('123456')&&!mail.text.includes('private-id'));
    assert.ok(mail.subject.includes(calls===1?'دليل':'Guide'));
    return new Response('ok');
  };
  assert.equal(await sendReceipt(r,yes,mock),'accepted');
  assert.equal(await sendReceipt({...r,kind:'detailed',locale:'en'},yes,mock),'accepted');
  assert.equal(await sendReceipt(r,async()=>false,mock),'limited');
  assert.equal(await sendReceipt({...r,email:'a@b.co,c@d.co'},yes,mock),'skipped');
  assert.equal(await sendReceipt(r,yes,async()=>{throw Error()}),'failed');
  delete process.env.RESEND_API_KEY;
  assert.equal(await sendReceipt(r,yes,mock),'unconfigured');
  assert.equal(calls,2);
 }finally{process.env=saved}
});