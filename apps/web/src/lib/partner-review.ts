import snapshot from '../data/partner-review.json' with { type: 'json' };
export type Review = typeof snapshot & { failed: string[] };
export const sourcePattern = /^https:\/\/aromasouq\.shop\/product\/[a-z0-9-]+$/;
export function parseReview(input: unknown) {
  const data = input as Omit<Review, 'failed'> & { failed: string[] };
  if (
    data?.source !== 'Aroma Souq' ||
    data.affiliated !== true ||
    !/^\d{4}-\d\d-\d\d$/.test(data.reviewed) ||
    new Date(data.reviewed).toISOString().slice(0, 10) !== data.reviewed ||
    data.reviewed > new Date().toISOString().slice(0, 10) ||
    !Array.isArray(data.offers) ||
    data.offers.length > 1000 ||
    !Array.isArray(data.failed) ||
    data.failed.some((v) => typeof v !== 'string' || !sourcePattern.test(v))
  )
    throw Error('Invalid review');
  const seen = new Set<string>();
  const offers = data.offers.map((r) => {
    const id = JSON.stringify([r.source, r.variant]);
    if (
      !r ||
      seen.has(id) ||
      ![r.source, r.name, r.sku, r.variant, r.availability].every(
        (s) => typeof s === 'string' && s.length <= 400,
      ) ||
      !r.name.trim() ||
      !sourcePattern.test(r.source) ||
      r.currency !== 'AED' ||
      !Number.isFinite(r.listedPrice) ||
      r.listedPrice <= 0 ||
      !['InStock', 'OutOfStock', 'PreOrder', 'BackOrder', 'Unknown'].includes(
        r.availability,
      ) ||
      !Array.isArray(r.issues) ||
      !r.issues.includes('confirm_pack_and_channel') ||
      r.issues.some(
        (k) =>
          ![
            'confirm_pack_and_channel',
            'conflicting_size',
            'conflicting_stock',
          ].includes(k),
      )
    )
      throw Error('Invalid offer');
    seen.add(id);
    return {
      source: r.source,
      name: r.name,
      sku: r.sku,
      variant: r.variant,
      currency: 'AED',
      listedPrice: r.listedPrice,
      availability: r.availability,
      issues: r.issues,
    };
  });
  return { reviewed: data.reviewed, offers, failed: data.failed };
}
