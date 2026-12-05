import type { RetailRow } from '../data/retail-observations.ts';

// Keep sellers, labels, currencies and review dates separate. Equal labels still need a lot check.
export function packGroups(rows: RetailRow[]) {
  const groups = new Map<string, RetailRow[]>();
  for (const row of rows) {
    const key = JSON.stringify([row.market, row.currency, row.seller, row.name, row.reviewed]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(row);
  }
  return [...groups.values()]
    .map((group) => group.sort((a, b) => a.grams - b.grams))
    .filter((group) => new Set(group.map((r) => r.grams)).size > 1);
}
export function packPlans(rows: RetailRow[], grams: number, includeUnavailable = false) {
  if (!Number.isInteger(grams) || grams < 1 || grams > 5000) return [];
  const packs = rows.filter((r) => includeUnavailable || r.availability === 'InStock');
  if (!packs.length) return [];
  const first = packs[0];
  if (
    packs.some(
      (r) =>
        r.market !== first.market ||
        r.currency !== first.currency ||
        r.seller !== first.seller ||
        r.name !== first.name ||
        r.reviewed !== first.reviewed ||
        !Number.isInteger(r.grams) ||
        r.grams <= 0 ||
        !Number.isSafeInteger(Math.round(r.price * 100)) ||
        r.price <= 0,
    )
  )
    return [];
  type Plan = { weight: number; fils: number; counts: number[] };
  // For every remaining weight, choose the lowest whole-pack cost, breaking ties by excess weight.
  const best: Plan[] = [{ weight: 0, fils: 0, counts: packs.map(() => 0) }];
  function extend(base: Plan, index: number, count: number) {
    const pack = packs[index],
      counts = [...base.counts];
    counts[index] += count;
    return {
      weight: base.weight + count * pack.grams,
      fils: base.fils + count * Math.round(pack.price * 100),
      counts,
    };
  }
  const order = (a: Plan, b: Plan) => a.fils - b.fils || a.weight - b.weight;
  for (let n = 1; n <= grams; n++)
    best.push(packs.map((r, i) => extend(best[Math.max(0, n - r.grams)], i, 1)).sort(order)[0]);
  const choices = [best[grams], ...packs.map((r, i) => extend(best[0], i, Math.ceil(grams / r.grams)))];
  return choices
    .filter((p, i) => choices.findIndex((q) => q.counts.join() === p.counts.join()) === i)
    .sort(order)
    .map((p) => ({
      weight: p.weight,
      extra: p.weight - grams,
      price: p.fils / 100,
      lines: packs.flatMap((row, i) => (p.counts[i] ? [{ row, count: p.counts[i] }] : [])),
    }));
}
