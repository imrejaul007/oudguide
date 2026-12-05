import { retailObservations } from '@/data/retail-observations';
export const dynamic = 'force-static';
export function GET() {
  return Response.json(
    {
      scope:
        'Cached UAE retail listings. Review date is not a transaction date. Stock, origin and grade are unverified. Delivery excluded.',
      unit: 'AED per gram',
      observations: retailObservations,
    },
    {
      headers: {
        'Content-Disposition': 'attachment; filename="uae-retail-prices.json"',
        'X-Robots-Tag': 'noindex',
      },
    },
  );
}
