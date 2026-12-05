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
const validDay = (s: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  Number.isFinite(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s;
export function applyEvidence(
  b: RawBusinessProfile,
  decisions: Decision[],
  today = new Date().toISOString().slice(0, 10),
): RawBusinessProfile {
  const current = decisions.filter(
    (d) =>
      d.businessId === b.id &&
      d.issuer.trim() &&
      d.reference.trim() &&
      d.summary.trim() &&
      validDay(d.checked) &&
      validDay(d.expires) &&
      d.checked <= today &&
      today < d.expires,
  );
  const fields = [...new Set(current.flatMap((d) => d.scope))];
  const owner = b.is_claimed && fields.includes('account_control');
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
