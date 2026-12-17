'use client';
import { useEffect, useState } from 'react';
import styles from './center.module.css';

export type Entry = {id:string; group:string; market?:string; text:string; content:React.ReactNode};
function normalize(s:string) {
  return s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/\b(oudh?|agarwood|gaharu)\b|العود|عود/g,'oud').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
export function LibraryFilter({ar,entries}:{ar:boolean;entries:Entry[]}) {
  const [query,setQuery]=useState(''), [group,setGroup]=useState(''), [market,setMarket]=useState('');
  const markets = [...new Set(entries.map(e=>e.market).filter(Boolean))];
  const groups = [...new Set(entries.map(e=>e.group))];
  const reset=()=>{setQuery('');setGroup('');setMarket('')};
  useEffect(()=>{
    function reveal() {
      const target=document.getElementById(location.hash.slice(1));
      if(target instanceof HTMLDetailsElement)target.open=true;
      if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
    }
    reveal();window.addEventListener('hashchange',reveal);
    return ()=>window.removeEventListener('hashchange',reveal);
  },[]);
  const words=normalize(query).split(' ');
  const matches=entries.filter(e=>{
    const text=normalize([e.text,e.group,e.market].join(' '));
    return (!group||group===e.group)&&(!market||market===e.market)&&words.every(w=>text.includes(w));
  });
  return <>
    <div className={styles.tools}>
      <label>{ar?'ابحث في المكتبة':'Search the collection'}<input type="search" value={query} placeholder={ar?'مثلاً عود أو آسام':'Try oud, gaharu or Assam'} onChange={e=>setQuery(e.target.value)}/></label>
      <label>{ar?'الموضوع':'Topic'}<select value={group} onChange={e=>setGroup(e.target.value)}><option value="">{ar?'كل الموضوعات':'All topics'}</option>{groups.map(g=><option key={g}>{g}</option>)}</select></label>
      <label>{ar?'المكان':'Location'}<select value={market} onChange={e=>setMarket(e.target.value)}><option value="">{ar?'كل الأماكن':'All locations'}</option>{markets.map(m=><option key={m}>{m}</option>)}</select></label>
      <button type="button" onClick={reset}>{ar?'مسح':'Reset'}</button>
    </div>
    <p role="status">{matches.length} {ar?'من':'of'} {entries.length}</p>
    {!matches.length&&<p>{ar?'جرّب كلمة أخرى أو ':'Try a broader term or '}<a href={ar?'/ar/contact':'/en/contact'}>{ar?'تواصل معنا':'ask a question'}</a></p>}
    {matches.map(e=><div key={e.id}>{e.content}</div>)}
  </>;
}
