import type { RawBusinessProfile } from '../../../../packages/permissions/src/contact-policy.ts';

// Only reviewed public summaries belong here. Store private evidence separately.
export type Decision = {
  businessId: string;
  issuer: string;
  reference: string;
  checked: string;
  expires: string;
  scope: string[];
  summary: string;
};
const validDay = (s: unknown): s is string =>
  typeof s === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  Number.isFinite(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s;
const nonblank = (s: unknown): s is string =>
  typeof s === 'string' && Boolean(s.trim()) && s.length <= 4000;

// A persisted review may be malformed even when its TypeScript shape is valid.
// Fail closed rather than deriving a verified field from an invalid decision.
function validDecision(d: unknown, businessId: string, today: string): d is Decision {
  if (!d || typeof d !== 'object') return false;
  const row = d as Partial<Decision>;
  return row.businessId === businessId &&
    nonblank(row.issuer) && nonblank(row.reference) && nonblank(row.summary) &&
    validDay(row.checked) && validDay(row.expires) &&
    row.checked <= today && today < row.expires &&
    Array.isArray(row.scope) && row.scope.length > 0 &&
    row.scope.every(field => nonblank(field) && field === field.trim());
}

export function applyEvidence(
  b: RawBusinessProfile,
  decisions: unknown,
  today = new Date().toISOString().slice(0, 10),
): RawBusinessProfile {
  const current = Array.isArray(decisions) && validDay(today)
    ? decisions.filter((d): d is Decision => validDecision(d, b.id, today))
    : [];
  const fields = [...new Set(current.flatMap((d) => d.scope))];
  const owner = b.is_claimed === true && fields.includes('account_control');
  return {
    ...b,
    facilities: (b.facilities ?? []).map((f) => ({
      ...f,
      documented: fields.includes(
        'facility:' + JSON.stringify([f.country_id, f.region, f.city, f.type]),
      ),
    })),
    verification: {
      state: owner
        ? 'owner_verified'
        : b.verification?.state === 'unverified' && !fields.length
          ? 'unverified'
          : 'seller_declared',
      fields,
      evidence:
        current
          .map((d) =>
            [
              d.issuer,
              d.reference,
              d.summary,
              d.scope.join(', '),
              d.checked + ' – ' + d.expires,
            ].join(' · '),
          )
          .join(' / ') || null,
      checked_on:
        current
          .map((d) => d.checked)
          .sort()
          .at(-1) ?? null,
    },
  };
}
