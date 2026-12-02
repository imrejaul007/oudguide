import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { encryptLeadContact, decryptLeadContact, encryptPrivateJson, decryptPrivateJson } from '../packages/db/src/contact-crypto.ts';

describe('Private data at rest', () => {
  test('buyer details are confidential and round-trip with domain-separated keys', () => {
    const contact = { buyer_name: 'Private Buyer', buyer_email: 'only-buyer@example.test', preferred_channel: 'email' as const };
    const ciphertext = encryptLeadContact(contact);
    assert.ok(ciphertext.startsWith('v1.'));
    assert.ok(!ciphertext.includes(contact.buyer_name) && !ciphertext.includes(contact.buyer_email));
    assert.deepEqual(decryptLeadContact(ciphertext), contact);
    assert.throws(() => decryptPrivateJson(ciphertext, 'review-privacy-v1'));
  });
  test('modified ciphertext is rejected', () => {
    const encrypted = encryptPrivateJson({ subject_email: 'private@example.test' }, 'review-privacy-v1');
    const parts = encrypted.split('.');
    const changed = Buffer.from(parts[3], 'base64url');
    changed[0] ^= 1;
    assert.throws(() => decryptPrivateJson([...parts.slice(0, 3), changed.toString('base64url')].join('.'), 'review-privacy-v1'));
  });
  test('private payload rejects invalid purpose and excessive plaintext', () => {
    assert.throws(() => encryptPrivateJson({x: 1}, 'bad purpose'));
    assert.throws(() => encryptPrivateJson({x: 'a'.repeat(66000)}, 'review-privacy-v1'));
  });
});
