// Disposable local database only. Run migrations, set OUDGUIDE_ADMIN_KEY and start Next first.
import assert from 'node:assert/strict';
import {
  createOperatorSession,
  OPERATOR_COOKIE,
} from '../packages/permissions/src/operator-session.ts';
const base = process.argv[2] || 'http://127.0.0.1:3000';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const privateText = 'Private editorial material ' + crypto.randomUUID();
const email = crypto.randomUUID() + '@example.org';
const data = {
  email,
  category: 'question',
  locale: 'en',
  text: privateText,
  disclosure: 'None',
  consent: 'true',
};
const admin = {
  cookie: OPERATOR_COOKIE + '=' + (await createOperatorSession()),
};
const send = (path, body, headers = {}) =>
  fetch(base + path, {
    method: path.includes('/admin/') ? 'PATCH' : 'POST',
    headers: { 'content-type': 'application/json', origin: base, ...headers },
    body: JSON.stringify(body),
    redirect: 'manual',
  });
const api = '/api/v1/community',
  queue = '/api/v1/admin/intake';
assert.equal((await send(api, { ...data, consent: 'false' })).status, 400);
assert.equal(
  (await send(api, data, { origin: 'https://example.org' })).status,
  403,
);
const result = await send(api, data);
assert.equal(result.status, 201);
const { request_id: id } = await result.json();
const page = async (locale = 'en') =>
  (await fetch(base + '/' + locale + '/community')).text();
assert.ok(!(await page()).includes(privateText));
const headline = 'Sample comparison ' + crypto.randomUUID().slice(0, 7);
const publication = {
  headline,
  body: 'Compare equivalent net weights from the same lot.',
  disclosure: 'No relationship',
};
assert.ok([401, 403].includes((await send(queue, { id, publication })).status));
assert.equal(
  (
    await send(
      queue,
      { id, publication: { ...publication, body: email } },
      admin,
    )
  ).status,
  400,
);
assert.equal((await send(queue, { id, publication }, admin)).status, 200);
const html = await page();
assert.ok(html.includes(headline));
assert.ok(!html.includes(privateText) && !html.includes(email));
assert.ok(!(await page('ar')).includes(headline));
assert.equal((await send(queue, { id, state: 'rejected' }, admin)).status, 200);
assert.ok(!(await page()).includes(headline));
assert.equal((await send(queue, { id, state: 'resolved' }, admin)).status, 200);
assert.ok(!(await page()).includes(headline));
console.log(
  'Consent, origin, authentication, moderation, language isolation, privacy and withdrawal passed.',
);
