/**
 * Offline editorial report for reviewed public price observations.
 * node scripts/market-report.mjs observations.json > report.json
 * Never pass buyer submissions or private quotations to this tool.
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const dimensions = [
  'country',
  'city',
  'origin',
  'material',
  'grade',
  'channel',
  'quantityTier',
  'delivery',
  'currency',
  'unit',
];
const required = ['date', 'seller', 'listing', 'source', ...dimensions];
const median = (sorted) =>
  (sorted[Math.floor((sorted.length - 1) / 2)] +
    sorted[Math.floor(sorted.length / 2)]) /
  2;
export function marketReport(input) {
  if (!Array.isArray(input) || !input.length)
    throw Error('Supply a nonempty JSON array');
  const groups = new Map(),
    seen = new Set();
  for (const [i, r] of input.entries()) {
    const invalid = () => {
      throw Error('Invalid or duplicate public observation at row ' + (i + 1));
    };
    if (
      !r ||
      Object.keys(r).some(
        (k) => ![...required, 'price', 'basis'].includes(k),
      ) ||
      required.some(
        (k) => typeof r[k] !== 'string' || !r[k].trim() || r[k] !== r[k].trim(),
      ) ||
      r.basis !== 'reviewed_public_listing' ||
      !Number.isFinite(r.price) ||
      r.price <= 0 ||
      !['retail', 'wholesale'].includes(r.channel) ||
      !['g', 'ml', 'kg', 'tola'].includes(r.unit) ||
      !/^[A-Z]{2}$/.test(r.country) ||
      !/^[A-Z]{3}$/.test(r.currency) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(r.date) ||
      !Number.isFinite(Date.parse(r.date)) ||
      new Date(r.date).toISOString().slice(0, 10) !== r.date
    )
      invalid();
    const url = URL.parse(r.source);
    if (!url || url.protocol !== 'https:' || url.username || url.password)
      invalid();
    const id = JSON.stringify([
      r.date,
      r.seller.toLowerCase(),
      r.listing.toLowerCase(),
      r.channel,
      r.quantityTier,
    ]);
    if (seen.has(id)) invalid();
    seen.add(id);
    const key = JSON.stringify(dimensions.map((k) => r[k]));
    if (!groups.has(key)) groups.set(key, new Map());
    const history = groups.get(key);
    if (!history.has(r.date)) history.set(r.date, []);
    history.get(r.date).push(r);
  }
  return [...groups.values()].map((history) => {
    let previous;
    const periods = [...history.keys()].sort().map((date) => {
      const rows = history.get(date),
        prices = rows.map((r) => r.price).sort((a, b) => a - b);
      const sellers = new Set(rows.map((r) => r.seller.toLowerCase()));
      const sample = {
        date,
        observations: rows.length,
        sellers: sellers.size,
        sources: [...new Set(rows.map((r) => r.source))],
      };
      // A changing basket can look like price movement. Require matched listings.
      const basket = JSON.stringify(
        rows
          .map((r) =>
            JSON.stringify([r.seller.toLowerCase(), r.listing.toLowerCase()]),
          )
          .sort(),
      );
      const stats =
        sellers.size >= 2
          ? {
              min: prices[0],
              max: prices.at(-1),
              mean: prices.reduce((a, b) => a + b / prices.length, 0),
              median: median(prices),
            }
          : null;
      const change =
        stats && previous?.stats && previous.basket === basket
          ? {
              since: previous.date,
              medianPercent: (stats.median / previous.stats.median - 1) * 100,
            }
          : null;
      previous = { date, basket, stats };
      return { ...sample, stats, change };
    });
    const first = history.values().next().value[0];
    return {
      ...Object.fromEntries(dimensions.map((k) => [k, first[k]])),
      periods,
    };
  });
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  console.log(
    JSON.stringify(
      marketReport(JSON.parse(readFileSync(process.argv[2], 'utf8'))),
      null,
      2,
    ),
  );
}
