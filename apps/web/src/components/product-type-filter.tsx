'use client';

import { useState } from 'react';
import Link from 'next/link';
import { findProductTypes } from '@/lib/product-type-search';
import { productTypeGroups } from '@/data/product-type-taxonomy';

export function ProductTypeFilter({ locale, links, typeLinks }: { locale: string; links: Record<string, string>; typeLinks: Record<string, string> }) {
  const [query, setQuery] = useState('');
  const [groupId, setGroupId] = useState('');
  const ar = locale === 'ar';
  const groups = findProductTypes(query, groupId);
  const count = groups.reduce((n, group) => n + group.types.length, 0);
  return <>
    <div className="cluster" style={{ gap: 16, marginBottom: 16 }}>
      <label>{ar ? 'ابحث عن نوع منتج' : 'Search product types'}
        <input type="search" value={query} maxLength={160} onChange={event => setQuery(event.target.value)} style={{ display: 'block', padding: 10, maxWidth: '100%' }} />
      </label>
      <label>{ar ? 'المجموعة' : 'Group'}
        <select value={groupId} onChange={event => setGroupId(event.target.value)} style={{ display: 'block', padding: 10, maxWidth: '100%' }}>
          <option value="">{ar ? 'جميع المجموعات' : 'All groups'}</option>
          {productTypeGroups.map(group => <option value={group.id} key={group.id}>{ar ? group.ar : group.en}</option>)}
        </select>
      </label>
      <button type="button" className="chip" onClick={() => { setQuery(''); setGroupId(''); }}>{ar ? 'مسح البحث' : 'Clear filters'}</button>
    </div>
    <p aria-live="polite">{count} {ar ? 'نتيجة' : 'matching entries'}</p>
    <nav className="cluster" aria-label={ar ? 'مجموعات التصنيف' : 'Classification groups'} style={{ gap: 8 }}>
      {groups.map(group => <a className="chip" key={group.id} href={'#type-group-' + group.id}>{ar ? group.ar : group.en}</a>)}
    </nav>
    {groups.map(group => <section key={group.id} id={'type-group-' + group.id} style={{ marginTop: 32, scrollMarginTop: 100 }}>
      <h3>{ar ? group.ar : group.en}</h3>
      <ul className="grid-3" style={{ paddingInlineStart: 20, gap: 8 }}>
        {group.types.map(type => <li key={type.id} id={'type-' + type.id}>{typeLinks[type.id] ? <Link href={typeLinks[type.id]}>{ar ? type.ar : type.en}</Link> : (ar ? type.ar : type.en)}</li>)}
      </ul>
      {links[group.id] && <Link href={links[group.id]}>{ar ? 'اقرأ دليل الفئة ذي الصلة' : 'Read the related family guide'}</Link>}
    </section>)}
  </>;
}
