import { productTaxonomyResponse } from '@/lib/product-type-search';

export function GET(request: Request) {
  const url = new URL(request.url);
  return Response.json(productTaxonomyResponse(url.searchParams.get('q') ?? '', url.searchParams.get('group') ?? ''), {
    headers: { 'Cache-Control': 'public, max-age=300', 'X-Robots-Tag': 'noindex', 'Access-Control-Allow-Origin': '*' },
  });
}
