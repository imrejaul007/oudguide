// Collect candidates only. An editor must confirm pack identity, weight and availability.
import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import {
  histories,
  retailObservations,
} from '../apps/web/src/data/retail-observations.ts';
const hosts = new Set(['ae.arabianoud.com', 'gulfaroma.ae', 'rasasistore.com']);
export function candidate(html) {
  const products = [];
  function visit(v) {
    if (Array.isArray(v)) {
      v.forEach(visit);
      return;
    }
    if (!v || typeof v !== 'object') return;
    if ([v['@type']].flat().includes('Product')) products.push(v);
    visit(v['@graph']);
    visit(v.mainEntity);
  }
  for (const match of html.matchAll(
    /<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      visit(JSON.parse(match[1]));
    } catch {
      throw Error('Malformed structured data');
    }
  }
  if (products.length !== 1) throw Error('Expected one product');
  const product = products[0],
    offers = [product.offers].flat(),
    o = offers[0];
  if (
    offers.length !== 1 ||
    o?.['@type'] !== 'Offer' ||
    o.priceCurrency !== 'AED' ||
    !['number', 'string'].includes(typeof o.price) ||
    !/^\d+(\.\d{1,2})?$/.test(String(o.price)) ||
    !Number.isFinite(+o.price) ||
    +o.price <= 0 ||
    typeof product.name !== 'string' ||
    !product.name.trim()
  )
    throw Error('Check currency, product or multiple offers manually');
  return {
    name: product.name.slice(0, 250),
    sku: String(product.sku ?? '').slice(0, 100),
    price: +o.price,
    availability: String(o.availability ?? 'unknown').slice(0, 120),
  };
}
export async function collect(row, get = fetch) {
  const u = new URL(row.source);
  if (
    u.protocol !== 'https:' ||
    !hosts.has(u.hostname) ||
    u.port ||
    u.username ||
    u.password ||
    u.search ||
    u.hash
  )
    throw Error('Unapproved listing URL');
  const r = await get(u, {
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
    headers: {
      'User-Agent':
        'OudGuidePriceReview/1.0 (+https://www.oudguide.com/en/contact)',
    },
  });
  if (!r.ok || !r.headers.get('content-type')?.includes('text/html'))
    throw Error('Unavailable HTML ' + r.status);
  let size = 0;
  const parts = [];
  for await (const part of r.body) {
    size += part.length;
    if (size > 4000000) throw Error('Response too large');
    parts.push(part);
  }
  return candidate(Buffer.concat(parts).toString('utf8'));
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const rows = [];
  for (const series of histories(retailObservations)) {
    const previous = series.at(-1);
    try {
      rows.push({
        previous,
        proposal: await collect(previous),
        status: 'needs_editor_review',
      });
    } catch (e) {
      rows.push({ previous, status: 'manual_check', reason: e.message });
    }
    await delay(1500);
  }
  console.log(
    JSON.stringify({ collectedAt: new Date().toISOString(), rows }, null, 2),
  );
  if (rows.every((r) => !r.proposal)) process.exitCode = 1;
}
