import { saudiRows } from '../../../data/saudi-wood.ts';
export function GET() {
  return Response.json(saudiRows, {
    headers: {
      'Content-Disposition':
        'attachment; filename="saudi-wood-2026-12-06.json"',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
