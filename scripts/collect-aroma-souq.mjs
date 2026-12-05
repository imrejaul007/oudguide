import { appendFileSync } from 'node:fs';
import baseline from '../apps/web/src/data/partner-review.json' with { type: 'json' };
import { parseReview } from '../apps/web/src/lib/partner-review.ts';
import { partnerChanges } from '../apps/web/src/lib/partner-changes.ts';
// Public storefront observations only. Never treat variant IDs as pack sizes.
import { pathToFileURL } from 'node:url';
import { setTimeout as wait } from 'node:timers/promises';
const origin = 'https://aromasouq.shop';
const index = origin + '/oud-agarwood';
async function html(url) {
  const u = new URL(url);
  if (
    u.origin !== origin ||
    u.username ||
    u.password ||
    u.search ||
    u.hash ||
    !(u.href === index || /^\/product\/[a-z0-9-]+$/.test(u.pathname))
  )
    throw Error('Unexpected source');
  const r = await fetch(url, {
    redirect: 'error',
    signal: AbortSignal.timeout(25000),
    headers: {
      'User-Agent':
        'OudGuideMarketReview/1.0 (+https://www.oudguide.com/en/contact)',
    },
  });
  if (!r.ok || !r.headers.get('content-type')?.includes('text/html'))
    throw Error('Source unavailable');
  let n = 0;
  const parts = [];
  for await (const part of r.body) {
    n += part.length;
    if (n > 4500000) throw Error('Oversized source');
    parts.push(part);
  }
  return Buffer.concat(parts).toString('utf8');
}
export function discover(s) {
  return [
    ...new Set(
      [...s.matchAll(/href="(\/product\/[a-z0-9-]+)"/g)].map(
        (m) => origin + m[1],
      ),
    ),
  ].slice(0, 100);
}
export function inspect(s, url) {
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
  for (const m of s.matchAll(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  ))
    visit(JSON.parse(m[1]));
  const p = products[0];
  if (
    products.length !== 1 ||
    p.url !== url ||
    typeof p.name !== 'string' ||
    !p.name.trim()
  )
    throw Error('Check product identity');
  const visible = s
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ');
  return [p.offers].flat().map((o) => {
    if (
      o?.['@type'] !== 'Offer' ||
      o.priceCurrency !== 'AED' ||
      !/^\d+(\.\d{1,2})?$/.test(String(o.price)) ||
      !Number.isFinite(+o.price) ||
      +o.price <= 0
    )
      throw Error('Check offer and currency');
    const u = new URL(o.url ?? url);
    if (
      u.origin !== origin ||
      u.pathname !== new URL(url).pathname ||
      u.username ||
      u.password
    )
      throw Error('Unexpected offer source');
    const stock = String(o.availability ?? '')
      .split('/')
      .pop();
    const availability = [
      'InStock',
      'OutOfStock',
      'PreOrder',
      'BackOrder',
    ].includes(stock)
      ? stock
      : 'Unknown';
    const variant = u.searchParams.get('variant') ?? '';
    const issues = ['confirm_pack_and_channel'];
    if (
      availability !== 'InStock' &&
      /in stock\s*[—-]\s*ready to dispatch/i.test(visible)
    )
      issues.push('conflicting_stock');
    if (
      /\d+ml\b/i.test(variant) &&
      /\/\s*1L Bottle/i.test(visible) &&
      !/(?:^|-)1000ml\b/i.test(variant)
    )
      issues.push('conflicting_size');
    return {
      source: url,
      name: p.name.slice(0, 180),
      sku: String(p.sku ?? '').slice(0, 100),
      variant: variant.slice(0, 130),
      currency: 'AED',
      listedPrice: +o.price,
      availability,
      issues,
    };
  });
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const urls = discover(await html(index)),
    offers = [],
    failed = [];
  for (const url of urls) {
    await wait(800);
    try {
      offers.push(...inspect(await html(url), url));
    } catch {
      failed.push(url);
    }
  }
  const report = {
    source: 'Aroma Souq',
    affiliated: true,
    reviewed: new Date().toISOString().slice(0, 10),
    scope: 'Public oud category links. Operator review only.',
    offers,
    failed,
  };
  const comparison = partnerChanges(parseReview(baseline), parseReview(report));
  console.log(
    JSON.stringify(
      { ...report, baseline: baseline.reviewed, comparison },
      null,
      2,
    ),
  );
  if (
    process.env.GITHUB_ACTIONS === 'true' &&
    process.env.GITHUB_STEP_SUMMARY
  ) {
    const counts = [
      'added',
      'changed',
      'identity',
      'absent',
      'failed',
      'same',
    ].map(
      (status) =>
        status + ' ' + comparison.filter((r) => r.status === status).length,
    );
    appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '## Affiliated listing review\n\nCompared with ' +
        baseline.reviewed +
        '. ' +
        counts.join(', ') +
        '. ' +
        failed.length +
        ' source checks failed. Missing listings do not establish sales or availability. Inspect the comparison in partner-review.json before making any editorial changes.\n',
    );
  }
  if (!offers.length || failed.length) process.exitCode = 1;
}
