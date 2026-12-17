import {tradeExport} from '@/lib/local-buying';
import {csv} from '@/lib/buyer-math';
export const dynamic='force-static';
export function GET(){
  return new Response(csv(tradeExport),{headers:{
    'Content-Type':'text/csv; charset=utf-8',
    'Content-Disposition':'attachment; filename="destination-trade-2024.csv"',
    'X-Robots-Tag':'noindex',
  }});
}
