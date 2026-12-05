// Use only with an isolated disposable local database.
import assert from 'node:assert/strict';
import {
  createOperatorSession,
  OPERATOR_COOKIE,
} from '../packages/permissions/src/operator-session.ts';
import candidates from '../apps/web/src/data/supplier-candidates.json' with { type: 'json' };
import { checks } from '../apps/web/src/lib/supplier-research.ts';
const base = process.argv[2] || 'http://127.0.0.1:3000';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const api = base + '/api/v1/admin/research';
const headers = {
  cookie: OPERATOR_COOKIE + '=' + (await createOperatorSession()),
  'content-type': 'application/json',
  origin: base,
};
const id = candidates[0].id,
  notes = 'Private evidence ' + crypto.randomUUID();
const input = {
  id,
  notes,
  reviewer: 'test',
  state: 'ready',
  source: 'https://example.org/source',
  reviewBy: '2099-12-31',
  revision: 0,
  checks,
};
const send = (body, extra = {}) =>
  fetch(api, {
    headers: { ...headers, ...extra },
    method: 'POST',
    body: JSON.stringify(body),
    redirect: 'manual',
  });
assert.ok([401, 403].includes((await fetch(api)).status));
assert.ok([401, 403].includes((await send(input, { cookie: '' })).status));
assert.equal(
  (await send(input, { origin: 'https://example.org' })).status,
  403,
);
assert.equal((await send({ ...input, checks: [] })).status, 400);
assert.equal((await send(input)).status, 201);
assert.equal((await send(input)).status, 409);
assert.equal(
  (await send({ ...input, state: 'hold', revision: 1 })).status,
  201,
);
const history = await (await fetch(api + '?id=' + id, { headers })).json();
assert.deepEqual(
  history.rows.map((x) => x.state),
  ['hold', 'ready'],
);
assert.equal(history.rows[0].notes, notes);
assert.ok(!(await (await fetch(api, { headers })).text()).includes(notes));
const directory = await (
  await fetch(base + '/api/v1/directory/businesses')
).text();
assert.ok(
  !directory.includes(notes) && !directory.includes(candidates[0].name),
);
const page = await fetch(base + '/en/admin/suppliers/research', { headers });
assert.equal(page.status, 200);
assert.ok((await page.text()).includes(candidates[0].name));
console.log(
  'Research access, evidence, conflict, history and public isolation passed.',
);
for (const locale of ['en', 'ar']) {
  for (const suffix of ['', '/inquiries']) {
    const url = base + '/' + locale + '/admin' + suffix;
    const anonymous = await fetch(url, { redirect: 'manual' });
    assert.ok([302, 303, 307, 308, 401, 403].includes(anonymous.status));
    const res = await fetch(url, { headers });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(!html.includes(notes));
    assert.ok(!html.includes('inq_assamm_wood_01'));
    assert.ok(!html.includes('dispatch-form'));
    assert.ok(!html.includes('Database totals unavailable'));
    assert.ok(!html.includes('Queue unavailable'));
    assert.ok(
      html.includes(suffix ? 'BOYA-RRES-MASTER' : '/admin/suppliers/research'),
    );
  }
}
console.log('Protected dashboard and partner review passed in both languages.');
for (const locale of ['en', 'ar']) {
  const path = base + '/' + locale + '/admin/suppliers/research';
  const marker = 'Match the LLC in the terms';
  const denied = await fetch(path, { redirect: 'manual' });
  assert.ok([302, 303, 307, 308, 401, 403].includes(denied.status));
  assert.ok(!(await denied.text()).includes(marker));
  assert.ok((await (await fetch(path, { headers })).text()).includes(marker));
  const html = await (await fetch(base + '/' + locale + '/sourcing')).text();
  assert.ok(!html.includes(marker));
  assert.ok(html.includes('id="brief"'));
}
