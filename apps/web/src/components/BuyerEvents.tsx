'use client';
import { useEffect } from 'react';

type Step = 'guide_to_supplier' | 'guide_to_tool' | 'guide_to_evidence' | 'supplier_link' | 'quote_link' | 'quote_start' | 'quote_accepted' | 'manual_review' | 'draft_copied';
type Area = 'guides' | 'glossary' | 'products' | 'tools' | 'directory' | 'b2b' | 'rfq' | 'research' | 'sourcing' | 'market' | 'compare' | 'other';
function area(path:string):Area {
  const group=path.split('/')[2];
  return ['guides','glossary','products','tools','directory','b2b','rfq','research','sourcing','market','compare'].includes(group) ? group as Area : 'other';
}
// Browser-only event for a consent-aware listener. No IDs, URLs, text, storage or network calls.
export function buyerEvent(step:Step) {
  if (typeof window==='undefined') return;
  const path=window.location.pathname;
  window.dispatchEvent(new CustomEvent('oudguide:buyer',{detail:{
    step, area:area(path), language:path.startsWith('/ar/')?'ar':'en'
  }}));
}

export function BuyerEvents() {
  useEffect(()=>{
    const started=new WeakSet<HTMLFormElement>();
    function start(event:Event) {
      const form=event.target instanceof Element ? event.target.closest('form.rfq-wizard') : null;
      if (!(form instanceof HTMLFormElement) || started.has(form)) return;
      started.add(form);
      buyerEvent('quote_start');
    }
    function click(event:MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const link=event.target.closest('a[href]');
      if (!(link instanceof HTMLAnchorElement) || link.origin!==location.origin) return;
      const target=area(link.pathname);
      const guide=['guides','products','glossary'].includes(area(location.pathname));
      if (target==='rfq' || /^\/(en|ar)\/b2b\/quote$/.test(link.pathname)) buyerEvent('quote_link');
      else if (guide && target==='research') buyerEvent('guide_to_evidence');
      else if (guide && (target==='tools'||target==='compare')) buyerEvent('guide_to_tool');
      else if (target==='directory'||/^\/(en|ar)\/b2b\/suppliers/.test(link.pathname)) {
        if (guide) buyerEvent('guide_to_supplier');
        else if (/^\/(en|ar)\/(directory|b2b\/suppliers)\/(?!brands$|map$|how-it-works$|ranking-policy$)[^/]+$/.test(link.pathname)) buyerEvent('supplier_link');
      }
    }
    document.addEventListener('input',start);
    document.addEventListener('click',click,true);
    return ()=>{document.removeEventListener('input',start);document.removeEventListener('click',click,true)};
  },[]);
  return null;
}
