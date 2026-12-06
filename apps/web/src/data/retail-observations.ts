import records from './uae-retail.json' with { type: 'json' };
type Input = (typeof records)[number];
export type RetailRow = Input & { perGram: number };
const fields = [
  'reviewed',
  'basis',
  'seller',
  'market',
  'currency',
  'sku',
  'name',
  'ar',
  'grams',
  'price',
  'source',
  'availability',
];
export function prepareRetail(input: unknown): RetailRow[] {
  if (!Array.isArray(input) || !input.length)
    throw Error('Supply a nonempty array of public observations');
  const rows = input.map((r: Input, i) => {
    const invalid = () => {
      throw Error('Invalid public retail listing at row ' + (i + 1));
    };
    if (
      !r ||
      Object.keys(r).some((k) => !fields.includes(k)) ||
      (r.availability !== undefined &&
        !['InStock', 'OutOfStock', 'Unknown'].includes(r.availability)) ||
      r.market !== 'AE' ||
      r.currency !== 'AED' ||
      !['cached retail listing', 'public retail listing'].includes(r.basis)
    )
      invalid();
    for (const s of [r.seller, r.sku, r.name, r.ar, r.source, r.reviewed])
      if (
        typeof s !== 'string' ||
        !s.trim() ||
        s.trim() !== s ||
        s.length > 1200
      )
        invalid();
    const url = new URL(r.source);
    if (
      url.protocol !== 'https:' ||
      url.password ||
      url.username ||
      url.search ||
      url.hash ||
      !/[\u0600-\u06ff]/.test(r.ar)
    )
      invalid();
    return {
      ...r,
      availability: r.availability ?? 'Unknown',
      perGram: r.price / r.grams,
    };
  });
  histories(rows);
  return rows;
}
export function seriesId(r: RetailRow) {
  return JSON.stringify([r.market, r.currency, r.seller, r.sku, r.grams]);
}
export function histories(rows: RetailRow[]) {
  const groups = new Map<string, RetailRow[]>();
  for (const row of rows) {
    const id = seriesId(row),
      series = groups.get(id) ?? [];
    if (
      !Number.isFinite(row.price) ||
      row.price <= 0 ||
      !Number.isFinite(row.grams) ||
      row.grams <= 0 ||
      !Number.isFinite(row.perGram) ||
      row.perGram <= 0 ||
      row.perGram !== row.price / row.grams ||
      !/^\d{4}-\d{2}-\d{2}$/.test(row.reviewed) ||
      !Number.isFinite(Date.parse(row.reviewed)) ||
      new Date(row.reviewed).toISOString().slice(0, 10) !== row.reviewed ||
      series.some((r) => r.reviewed === row.reviewed)
    )
      throw Error('Invalid or duplicate retail observation ' + id);
    series.push(row);
    groups.set(id, series);
  }
  return [...groups.values()].map((series) =>
    series.sort((a, b) => a.reviewed.localeCompare(b.reviewed)),
  );
}

export const retailObservations = prepareRetail(records);

// Summarise the latest review only. Each listing has equal weight.
export function latestRetailSnapshot(input: RetailRow[]) {
  const reviewed = input.map(r => r.reviewed).sort().at(-1);
  if (!reviewed) return null;
  const edition = input.filter(r => r.reviewed === reviewed);
  const available = edition.filter(r => r.availability === 'InStock');
  const prices = available.map(r => r.price / r.grams).sort((a,b) => a-b);
  const n = prices.length;
  return {
    reviewed,
    included: n,
    excluded: edition.length - n,
    sellers: new Set(available.map(r => r.seller)).size,
    range: n ? {
      low: prices[0],
      median: (prices[Math.floor((n-1)/2)] + prices[Math.floor(n/2)]) / 2,
      high: prices[n-1],
    } : null,
  };
}
