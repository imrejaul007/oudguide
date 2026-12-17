import { studyRows } from '@/lib/market-study';
import { csv } from '@/lib/buyer-math';
export const dynamic='force-static';
export function GET() {
  return new Response(csv(studyRows),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="oud-pack-study-2026-12.csv"','X-Robots-Tag':'noindex'}});
}
