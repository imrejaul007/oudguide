import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { getSessionSecret, sealSession, openSession, validExpiry } from '../packages/permissions/src/session-token.ts';
import { createOperatorSession, hasOperatorSession, digest } from '../packages/permissions/src/operator-session.ts';
import { encodeInquiry, decodeInquiry, type PersistedInquiry } from '../apps/web/src/lib/inquiry-codec.ts';
import { readJsonBody, readFormBody, RequestBodyError } from '../apps/web/src/lib/request-body.ts';
import { OudGuideDomainService, type RawBusinessProfile } from '../packages/domain/src/index.ts';
import { InMemoryLeadStore } from '../packages/db/src/in-memory-lead-store.ts';
import { PostgresLeadStore } from '../packages/db/src/postgres-lead-store.ts';
import type { Lead, LeadAssignment } from '../packages/db/src/lead-store.ts';
import { OudGuideWorker } from '../apps/worker/src/worker.ts';

function restoreEnv(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name]; else process.env[name] = value;
}
function inquiry(): PersistedInquiry {
  return { id: 'inq_security', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 86400000).toISOString(),
    state: 'pending_verification', verification_token: '374918', channel_verified: false, preferred_channel: 'email',
    buyer_name: 'Private Buyer', buyer_email: 'private@example.test', destination_country: 'AE', product_family: 'Oud oil',
    samples_requested: false, form_values: {}, grants: [], releases: [] };
}

describe('Security audit: authenticated browser state', () => {
  test('production rejects absent or published development signing keys', () => {
    const mode = process.env.NODE_ENV, secret = process.env.SESSION_SECRET;
    try {
      process.env.NODE_ENV = 'production'; delete process.env.SESSION_SECRET;
      assert.throws(() => getSessionSecret(), /SESSION_SECRET/);
      process.env.SESSION_SECRET = 'dev-secret-at-least-32-characters-long';
      assert.throws(() => sealSession({ id: 'victim' }, 'supplier-session'), /SESSION_SECRET/);
      process.env.SESSION_SECRET = 'short';
      assert.throws(() => getSessionSecret(), /SESSION_SECRET/);
    } finally { restoreEnv('NODE_ENV', mode); restoreEnv('SESSION_SECRET', secret); }
  });
  test('cookies encrypt contact/OTP, reject tampering, and cannot cross session purposes', () => {
    const value = inquiry();
    const token = encodeInquiry(value);
    assert.deepEqual(decodeInquiry(token), value);
    const decodedBytes = Buffer.from(token.split('.')[1], 'base64url').toString('utf8');
    assert.ok(!decodedBytes.includes(value.buyer_email!) && !decodedBytes.includes(value.verification_token));
    assert.equal(openSession(token, 'supplier-session'), null);
    const bytes = Buffer.from(token.slice(3), 'base64url'); bytes[30] ^= 1;
    assert.equal(decodeInquiry(`v1.${bytes.toString('base64url')}`), null);
  });
  test('the published legacy secret cannot forge inquiry authorization', () => {
    const value = { ...inquiry(), channel_verified: true, state: 'authorized' };
    const body = Buffer.from(JSON.stringify(value)).toString('base64url');
    const signature = createHmac('sha256', 'dev-secret-at-least-32-characters-long').update(body).digest('base64url');
    assert.equal(decodeInquiry(`${body}.${signature}`), null);
  });
  test('expired and malformed session lifetimes are rejected server-side', () => {
    assert.equal(decodeInquiry(encodeInquiry({ ...inquiry(), expires_at: new Date(Date.now() - 1).toISOString() })), null);
    assert.equal(validExpiry(100, Infinity, 1000, 200), false);
    assert.equal(validExpiry(100, undefined, 1000, 200), false);
    assert.equal(validExpiry(100, 1201, 1000, 200), false);
    assert.equal(validExpiry(100, 900, 1000, 200), true);
  });
  test('operator tokens expire and legacy digest cookies are no longer valid', async () => {
    const prior = process.env.OUDGUIDE_ADMIN_KEY;
    try {
      process.env.OUDGUIDE_ADMIN_KEY = 'test-only-operator-key-not-used-in-production';
      const now = Date.now(); const token = await createOperatorSession(now);
      assert.equal(await hasOperatorSession(token, now), true);
      assert.equal(await hasOperatorSession(token, now + 8 * 3600000), false);
      assert.equal(await hasOperatorSession(await digest(process.env.OUDGUIDE_ADMIN_KEY), now), false);
      assert.equal(await hasOperatorSession(token.replace(/.$/, token.endsWith('0') ? '1' : '0'), now), false);
    } finally { restoreEnv('OUDGUIDE_ADMIN_KEY', prior); }
  });
});

describe('Security audit: request parsing', () => {
  test('rejects null, arrays and primitives as JSON request objects', async () => {
    for (const body of ['null', '[]', '"text"', '5', '{']) {
      await assert.rejects(readJsonBody(new Request('https://oudguide.test/api', { method: 'POST', body })), RequestBodyError);
    }
    assert.deepEqual(await readJsonBody(new Request('https://oudguide.test/api', { method: 'POST', body: '{"query":"oud"}' })), { query: 'oud' });
  });
  test('limits streamed bodies when Content-Length is omitted', async () => {
    let cancelled = false;
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) { controller.enqueue(new Uint8Array(32769)); }, cancel() { cancelled = true; },
    });
    const request = new Request('https://oudguide.test/api', { method: 'POST', body: stream, duplex: 'half' } as RequestInit);
    await assert.rejects(readJsonBody(request), (error: unknown) => error instanceof RequestBodyError && error.status === 413);
    assert.equal(cancelled, true);
  });
  test('form input is parsed once and uses the same streaming size limit', async () => {
    const valid = new Request('https://oudguide.test/api', { method: 'POST', body: new URLSearchParams({ locale: 'ar' }) });
    assert.equal((await readFormBody(valid)).get('locale'), 'ar');
    const huge = new Request('https://oudguide.test/api', { method: 'POST', body: new URLSearchParams({ text: 'x'.repeat(70000) }) });
    await assert.rejects(readFormBody(huge), (error: unknown) => error instanceof RequestBodyError && error.status === 413);
  });
});

function businesses(): RawBusinessProfile[] {
  return [1, 2, 3, 4].map(n => ({ id: `supplier_${n}`, slug: `supplier-${n}`, name: `Supplier ${n}`,
    country_id: 'AE', roles: ['wholesalers'], is_claimed: true, has_active_membership: true,
    contact_display_enabled: false, is_suspended: false, commercial_entitlement: true,
    product_families: ['Oud oil'] } as RawBusinessProfile));
}
function lead(id = 'lead_a', overrides: Partial<Lead> = {}): Lead {
  return { id, source: 'test', locale: 'en', status: 'new', requirement: { product_family: 'Oud oil', samples_requested: false },
    contact: { buyer_name: id, buyer_email: `${id}@example.test`, preferred_channel: 'email' }, consent_to_contact: true,
    consent_to_quote: true, created_at: new Date(), updated_at: new Date(), delete_after: new Date(Date.now() + 86400000), max_recipients: 3, ...overrides };
}
function assignment(id: string, leadId: string, businessId = 'supplier_1'): LeadAssignment {
  return { id, lead_id: leadId, business_id: businessId, state: 'pending', assigned_by: 'operator', assigned_at: new Date() };
}

describe('Security audit: consent and lead confidentiality', () => {
  test('missing consent defaults to false and blocks assignment', async () => {
    const domain = new OudGuideDomainService(businesses(), new InMemoryLeadStore());
    const { lead_id } = await domain.submitLead({ product_family: 'Oud oil', buyer_name: 'Buyer' });
    const saved = await domain.getLeadForOperator(lead_id);
    assert.equal(saved?.consent_to_contact, false);
    assert.equal(saved?.consent_to_quote, false);
    assert.equal((await domain.assignLeadToSupplier(lead_id, 'supplier_1')).success, false);
  });
  test('named supplier consent cannot be reassigned to another business', async () => {
    const domain = new OudGuideDomainService(businesses(), new InMemoryLeadStore());
    const { lead_id } = await domain.submitLead({ product_family: 'Oud oil', buyer_name: 'Buyer', selected_supplier_id: 'supplier-1', consent_to_contact: true, consent_to_quote: true });
    assert.equal((await domain.assignLeadToSupplier(lead_id, 'supplier_2')).success, false);
    assert.equal((await domain.assignLeadToSupplier(lead_id, 'supplier_1')).success, true);
  });
  test('concurrent assignments cannot exceed the recipient cap', async () => {
    const domain = new OudGuideDomainService(businesses(), new InMemoryLeadStore());
    const { lead_id } = await domain.submitLead({ product_family: 'Oud oil', buyer_name: 'Buyer', consent_to_contact: true, consent_to_quote: true });
    const results = await Promise.all([1, 2, 3, 4].map(n => domain.assignLeadToSupplier(lead_id, `supplier_${n}`)));
    assert.equal(results.filter(result => result.success).length, 3);
    assert.equal((await domain.listAssignmentsForLead(lead_id)).length, 3);
  });
  test('expired/closed leads and declined assignments no longer expose contacts', async () => {
    const store = new InMemoryLeadStore(); await store.createLead(lead('lead_a', { requirement: { product_family: 'Oud oil', samples_requested: false, selected_supplier_id: 'supplier_1' } }));
    await store.createAssignment(assignment('a1', 'lead_a'));
    assert.equal((await store.getAssignment('a1', { includeContact: true }))?.contact?.buyer_email, 'lead_a@example.test');
    await store.updateAssignmentState('a1', 'declined');
    assert.equal((await store.getAssignment('a1', { includeContact: true }))?.contact, undefined);
    await store.updateAssignmentState('a1', 'pending'); await store.updateLeadStatus('lead_a', 'closed');
    assert.equal((await store.listAssignmentsForBusiness('supplier_1', { includeContact: true }))[0].contact, undefined);
  });
  test('blanket consent allows matching while buyer identity remains hidden from suppliers', async () => {
    const store = new InMemoryLeadStore(); const domain = new OudGuideDomainService(businesses(), store);
    const { lead_id } = await domain.submitLead({ product_family: 'Oud oil', buyer_name: 'Private', buyer_email: 'private@example.test', consent_to_contact: true, consent_to_quote: true });
    const result = await domain.assignLeadToSupplier(lead_id, 'supplier_1');
    assert.equal(result.success, true);
    assert.equal((await domain.listAssignmentsForBusiness('supplier_1', { includeContact: true }))[0].contact, undefined);
    assert.equal((await domain.getAssignment(result.assignment_id!, { includeContact: true }))?.contact, undefined);
  });
  test('buyer-selected supplier identity release stops when commercial entitlement is revoked', async () => {
    const store = new InMemoryLeadStore(); const domain = new OudGuideDomainService(businesses(), store);
    const { lead_id } = await domain.submitLead({ product_family: 'Oud oil', buyer_name: 'Private', buyer_email: 'private@example.test', selected_supplier_id: 'supplier_1', consent_to_contact: true, consent_to_quote: true });
    await domain.assignLeadToSupplier(lead_id, 'supplier_1');
    assert.equal((await domain.listAssignmentsForBusiness('supplier_1', { includeContact: true }))[0].contact?.buyer_email, 'private@example.test');
    const business = domain.getRawBusiness('supplier_1')!; business.commercial_entitlement = false; business.has_active_membership = false;
    assert.equal((await domain.listAssignmentsForBusiness('supplier_1', { includeContact: true }))[0].contact, undefined);
  });
  test('a closed lead cannot be reopened by posting a quote', async () => {
    const store = new InMemoryLeadStore(); const domain = new OudGuideDomainService(businesses(), store);
    const { lead_id } = await domain.submitLead({ product_family: 'Oud oil', buyer_name: 'Buyer', consent_to_contact: true, consent_to_quote: true });
    const assigned = await domain.assignLeadToSupplier(lead_id, 'supplier_1');
    await store.updateLeadStatus(lead_id, 'closed');
    assert.equal((await domain.postQuote({ assignment_id: assigned.assignment_id!, price: 5 })).success, false);
    assert.equal((await store.getLeadSummary(lead_id))?.status, 'closed');
  });
  test('Postgres projection attaches each assignment to its own buyer contact', async () => {
    const store = new PostgresLeadStore('postgres://test:test@localhost:5432/security_audit');
    const a = assignment('a1', 'lead_a'), b = assignment('a2', 'lead_b'), denied = assignment('a3', 'lead_denied');
    const rows = [lead('lead_a'), lead('lead_b'), lead('lead_denied', { consent_to_quote: false })].map(row => ({
      ...row, ...row.requirement, ...row.contact, selected_supplier_id: 'supplier_1', company_name: null,
    }));
    const originalPool = (store as any).pool;
    (store as any).pool = { query: async (sql: string) => ({ rows: sql.includes('lead_assignments') ? [a, b, denied] : rows }) };
    try {
      const result = await store.listAssignmentsForBusiness('supplier_1', { includeContact: true });
      assert.equal(result[0].contact?.buyer_email, 'lead_a@example.test');
      assert.equal(result[1].contact?.buyer_email, 'lead_b@example.test');
      assert.equal(result[2].contact, undefined);
    } finally { (store as any).pool = originalPool; await store.close(); }
  });
});

describe('Security audit: OTP and dispatch', () => {
  test('verification codes are one-use and have a five-attempt budget', () => {
    const domain = new OudGuideDomainService(businesses(), new InMemoryLeadStore());
    const one = domain.submitInquiry({ product_family: 'Oud oil', destination_country: 'AE' });
    assert.equal(domain.verifyInquiryChannel(one.inquiry_id, one.verification_token).success, true);
    assert.equal(domain.verifyInquiryChannel(one.inquiry_id, one.verification_token).success, false);
    const two = domain.submitInquiry({ product_family: 'Oud oil', destination_country: 'AE' });
    for (let i = 0; i < 5; i++) assert.equal(domain.verifyInquiryChannel(two.inquiry_id, '000000').success, false);
    assert.equal(domain.verifyInquiryChannel(two.inquiry_id, two.verification_token).success, false);
  });
  test('production mock worker never reports a delivery that did not happen', async () => {
    const mode = process.env.NODE_ENV; const original = console.error;
    try {
      process.env.NODE_ENV = 'production'; console.error = () => {};
      const worker = new OudGuideWorker(); worker.enqueue('INQUIRY_VERIFICATION_SENT', { token: '123456', destination: 'private@example.test' });
      const result = await worker.processNext();
      assert.equal(result?.status, 'failed'); assert.equal(result?.processed_at, undefined);
    } finally { restoreEnv('NODE_ENV', mode); console.error = original; }
  });
});
