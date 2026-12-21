import {createHash} from 'node:crypto';
import ledger from '../data/destination-reviews.json' with {type:'json'};

type Decision={digest:string;reviewer:string;date:string;evidence:string};
const reviews:Record<string,Decision>=ledger;
export function reviewStatus(iso:string,content:unknown,review:unknown=reviews[iso]){
  const digest=createHash('sha256').update(JSON.stringify(content)).digest('hex');
  if(!review || typeof review!=='object') return {digest,approved:false};
  const row=review as Partial<Decision>;
  if(row.digest!==digest || typeof row.date!=='string' || typeof row.reviewer!=='string' || typeof row.evidence!=='string') return {digest,approved:false};
  const {date,reviewer,evidence}=row;
  const time=Date.parse(date);
  const approved=Boolean(reviewer?.trim() && evidence?.trim() && Number.isFinite(time)
    && new Date(time).toISOString().slice(0,10)===date && date>='2026-12-17' && time<=Date.now());
  return {digest,approved};
}
