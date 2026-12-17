import { retailObservations, latestRetailSnapshot } from '../data/retail-observations.ts';
import { saudiRows } from '../data/saudi-wood.ts';
// Pin the historical comparison even when a new observation arrives.
export const emirates = retailObservations.filter(row=>row.reviewed==='2026-12-05');
export const uaeSummary = latestRetailSnapshot(emirates);
export const sallaPacks = emirates.filter(r=>r.name==='Hindi Salla'&&r.availability==='InStock').sort((a,b)=>a.grams-b.grams);
export const saudiEdition = saudiRows.filter(row=>row.reviewed==='2026-12-06');
export const studyRows = [...emirates.map(x=>({...x,product:x.name})),...saudiEdition].map(x=>({
  date:x.reviewed,market:x.market,seller:x.seller,label:x.product,grams:x.grams,currency:x.currency,
  pack_price:x.price,price_per_gram:(x.price/x.grams).toFixed(4),stock_at_review:x.availability,source:x.source,
}));
