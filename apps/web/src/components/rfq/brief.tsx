'use client';

import { useState } from 'react';

type Entry = [string, unknown];

export function Brief({ar, rows}: {ar: boolean; rows: Entry[]}) {
  const [copied, setCopied] = useState('');
  const [failed, setFailed] = useState(false);
  const content = rows.filter(([,v]) => v != null && String(v).trim())
    .map(([label,value]) => label + ' — ' + String(value).replace(/[\r\n]+/g,' ')).join('\n');
  const text = content || (ar ? 'المادة المطلوبة\nالكمية والوحدة\nبلد التسليم\nهل أحتاج إلى عينة؟' :
    'Material requested\nQuantity and unit\nDelivery country\nSample needed?');
  return (
    <details data-request-brief="true" style={{marginBlock:16}} data-nosnippet="">
      <summary style={{cursor:'pointer'}}>{ar ? 'مراجعة موجز الطلب ونسخه' : 'Review and copy a request brief'}</summary>
      <p>{ar ? 'راجع النص واحذف أي بيانات شخصية قبل نسخه. أرسله بنفسك عبر البريد الإلكتروني. لا يُحفظ النص هنا.' :
        'Review the text and remove any personal information before copying. Send it yourself by email. This preview is not saved.'}</p>
      <textarea aria-label={ar ? 'موجز الطلب' : 'Request brief'} readOnly dir="auto" rows={5}
        style={{width:'100%',fontSize:16}} value={text} onFocus={event=>event.currentTarget.select()} />
      <button className="btn btn-outline btn-sm" type="button" onClick={async()=>{
        try { await navigator.clipboard.writeText(text); setCopied(text); setFailed(false); }
        catch { setCopied(''); setFailed(true); }
      }}>{ar ? 'نسخ النص' : 'Copy text'}</button>
      <span role="status">{failed ? (ar ? ' حدّد النص وانسخه يدوياً' : ' Select the text and copy manually.') :
        copied === text ? (ar ? ' تم النسخ فقط' : ' Copied. Nothing sent.') : ''}</span>
    </details>
  );
}
