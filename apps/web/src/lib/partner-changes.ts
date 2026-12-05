import type { parseReview } from './partner-review.ts';
type Report = ReturnType<typeof parseReview>;
type Offer = Report['offers'][number];
const key = (r: Offer) => JSON.stringify([r.source, r.variant]);
export function partnerChanges(base: Report, current: Report) {
  if (current.reviewed < base.reviewed) throw Error('Choose a report at least as recent as the baseline');
  const before = new Map(base.offers.map((r) => [key(r), r])),
    after = new Map(current.offers.map((r) => [key(r), r]));
  return [...new Set([...before.keys(), ...after.keys()])].map((id) => {
    const old = before.get(id),
      now = after.get(id),
      r = (now ?? old)!;
    const identityChanged = !!old && !!now && (old.sku !== now.sku || old.name !== now.name);
    const comparable =
      !!old &&
      !!now &&
      !identityChanged &&
      !!old.sku &&
      !!old.variant &&
      ![...old.issues, ...now.issues].includes('conflicting_size');
    const changed =
      !!old &&
      !!now &&
      (old.listedPrice !== now.listedPrice ||
        old.availability !== now.availability ||
        [...old.issues].sort().join() !== [...now.issues].sort().join());
    const status = !old
      ? 'added'
      : !now
        ? current.failed.includes(r.source)
          ? 'failed'
          : 'absent'
        : identityChanged
          ? 'identity'
          : changed
            ? 'changed'
            : 'same';
    return {
      status,
      source: r.source,
      variant: r.variant,
      name: r.name,
      sku: r.sku,
      baseline: base.reviewed,
      reviewed: current.reviewed,
      previousSKU: old?.sku ?? '',
      previousName: old?.name ?? '',
      previousAED: old?.listedPrice ?? '',
      observedAED: now?.listedPrice ?? '',
      differenceAED: comparable ? Number((now!.listedPrice - old!.listedPrice).toFixed(2)) : null,
      previousStock: old?.availability ?? '',
      observedStock: now?.availability ?? '',
      previousFlags: old?.issues.join('|') ?? '',
      flags: now?.issues.join('|') ?? '',
    };
  });
}
