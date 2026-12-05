import assert from 'node:assert/strict';
import pg from 'pg';
import { createOperatorSession, OPERATOR_COOKIE } from '../packages/permissions/src/operator-session.ts';
const base = 'http://127.0.0.1:3491';
assert.equal(process.env.OUDGUIDE_DISPOSABLE_DB, 'yes');
assert.ok(['localhost', '127.0.0.1'].includes(new URL(process.env.DATABASE_URL).hostname));
const db = new pg.Client({ connectionString: process.env.DATABASE_URL });
await db.connect();
// Identical timestamps deliberately exercise the UUID tie breaker.
await db.query(
  "INSERT INTO og_private.intake_requests(kind,locale,payload_ciphertext,created_at) SELECT 'privacy','ar','fixture',now() FROM generate_series(1,107)",
);
await db.end();
const headers = { cookie: OPERATOR_COOKIE + '=' + (await createOperatorSession()), origin: base };
const api = base + '/api/v1/admin/intake';
const ids = new Set();
let after = '';
do {
  const res = await fetch(api + '?locale=ar&kind=privacy&state=received&after=' + encodeURIComponent(after), {
    headers,
  });
  assert.equal(res.status, 200);
  const page = await res.json();
  for (const row of page.requests) {
    assert.ok(!ids.has(row.id));
    assert.ok(!row.fields && !row.payload_ciphertext);
    ids.add(row.id);
  }
  after = page.next;
} while (after);
assert.equal(ids.size, 107);
for (const q of ['after=bad', 'kind=constructor', 'locale=xx', 'state=unknown'])
  assert.equal((await fetch(api + '?' + q, { headers })).status, 400);
let cookie = '';
async function submit() {
  const response = await fetch(base + '/api/v1/inquiries/form', {
    method: 'POST',
    headers: { cookie, origin: base },
    body: new URLSearchParams({
      locale: 'en',
      buyer_name: 'Test',
      buyer_email: 'private@example.org',
      product_family: 'oud wood',
      destination_country: 'Oman',
      consent_approved: 'true',
    }),
  });
  assert.equal(response.status, 201);
  cookie = response.headers.get('set-cookie').split(';')[0];
  return (await response.json()).inquiry_id;
}
const first = await submit(),
  second = await submit(),
  receipt = base + '/en/inquiries/received?submitted=' + first;
const owned = { cookie };
cookie = '';
await submit();
assert.equal((await fetch(receipt, { headers: { cookie } })).status, 404);
assert.equal((await fetch(receipt, { headers: owned })).status, 200);
const record = (await (await fetch(api + '?id=' + first, { headers })).json()).request;
const change = (state) =>
  fetch(api, {
    method: 'PATCH',
    headers: { ...headers, 'content-type': 'application/json' },
    body: JSON.stringify({ id: first, state, revision: record.revision }),
  });
assert.equal((await change('in_review')).status, 200);
assert.equal((await change('resolved')).status, 409);
for (const locale of ['en', 'ar']) {
  const html = await (await fetch(base + '/' + locale + '/inquiries', { headers: owned })).text();
  assert.ok(html.includes(first) && html.includes(second));
  assert.ok(html.includes(locale === 'en' ? 'Under review' : 'قيد المراجعة'));
  assert.ok(!html.includes('private@example.org'));
}
console.log('107 tied records, filters, receipt isolation, two-language tracking and stale edits passed.');
