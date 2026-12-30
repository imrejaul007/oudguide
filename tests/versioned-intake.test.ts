import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {encryptPrivateJson,decryptPrivateJson} from '../packages/db/src/contact-crypto.ts';
import {isRfqIntakeConfigured} from '../apps/web/src/lib/rfq-availability.ts';

test('new submissions can be read independently of historical data',()=>{
  const saved=process.env;
  try {
    const key=()=>randomBytes(48).toString('hex');
    process.env={NODE_ENV:'production',SESSION_SECRET:key(),DATABASE_URL:'postgres://localhost/test'};
    assert.equal(isRfqIntakeConfigured(),false);
    const oldKey=key();
    process.env.PRIVATE_DATA_KEY=oldKey;
    const original=encryptPrivateJson({lot:1},'review-rfq-v1');
    delete process.env.PRIVATE_DATA_KEY;
    process.env.PRIVATE_DATA_KEY_V2=key();
    assert.ok(isRfqIntakeConfigured());
    const current=encryptPrivateJson({lot:2},'review-rfq-v1');
    assert.match(current,/^v2\./);
    assert.deepEqual(decryptPrivateJson(current,'review-rfq-v1'),{lot:2});
    assert.throws(()=>decryptPrivateJson(original,'review-rfq-v1'));
    process.env.PRIVATE_DATA_KEY=oldKey;
    assert.deepEqual(decryptPrivateJson(original,'review-rfq-v1'),{lot:1});
    assert.deepEqual(decryptPrivateJson(current,'review-rfq-v1'),{lot:2});
  } finally {process.env=saved;}
});
