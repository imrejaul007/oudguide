'use client';
import { buyerEvent } from '../BuyerEvents';
import { useState } from 'react';

export function LotCheck({ar}:{ar:boolean}) {
  const t=(en:string,arabic:string)=>ar?arabic:en;
  const [fields,setFields]=useState(['','','']);
  const [sample,lot,report]=fields.map(s=>s.trim());
  const [saved,setSaved]=useState(false);
  const mismatch=Boolean(sample && lot && sample!==lot);
  const linked=Boolean(sample && lot && sample===lot);
  const request=[
    t('Please confirm the following before I approve a bulk order.','يرجى تأكيد التفاصيل التالية قبل اعتماد طلب الجملة.'),
    t('Sample lot','دفعة العينة')+' — '+(sample||t('please provide','يرجى التحديد')),
    t('Offered lot','الدفعة المعروضة')+' — '+(lot||t('please provide','يرجى التحديد')),
    t('Test report reference','مرجع تقرير الفحص')+' — '+(report||t('please provide if available','يرجى إرفاقه إن توفر')),
    mismatch?t('The codes differ. Please send a sample from the offered lot and its supporting record.','الرمزان مختلفان. أرجو إرسال عينة من الدفعة المعروضة مع سجلها.'):t('Please provide a dated record connecting the sample, report and stock on offer.','أرجو تزويدي بسجل مؤرّخ يربط العينة والتقرير بالمخزون المعروض.'),
    t('Please include net quantity, price, delivery cost, quote validity and your substitution policy.','يرجى تحديد الكمية الصافية والسعر وتكلفة التوصيل ومدة صلاحية العرض وسياسة الاستبدال.')
  ].join('\n');
  const locale=ar?'ar':'en';
  return <section className="og-panel" id="lot-check" style={{marginBlock:24,padding:18,scrollMarginTop:'6rem',minWidth:0}}>
    <h2>{t('Does the sample match the quoted lot?','هل العينة من الدفعة المعروضة؟')}</h2>
    <p>{t('Compare the two batch codes exactly, including case. A report has its own reference. Matching codes cannot establish authenticity. Use product codes only. Nothing is sent to a supplier.','قارن رمزي الدفعة حرفياً، بما في ذلك حالة الأحرف. للتقرير مرجع مستقل. تطابق الرمزين لا يثبت الأصالة. أدخل رموز المنتجات فقط. لا تُرسل أي بيانات إلى المورّد.')}</p>
    {[t('Batch on sample','رمز دفعة العينة'),t('Batch in quote','رمز الدفعة في العرض'),t('Report number (optional)','رقم التقرير (اختياري)')].map((label,i)=>
      <label key={i} style={{display:'block',marginBlock:12}}>{label}
        <input autoComplete="off" dir="auto" maxLength={64} value={fields[i]} onChange={e=>{setFields(fields.map((v,k)=>k===i?e.target.value:v));setSaved(false)}} style={{display:'block',width:'100%',maxWidth:440,padding:10,boxSizing:'border-box',border:'1px solid #817865',fontSize:16}}/>
      </label>)}
    <p role="status"><strong>{mismatch?t('Different codes. Request a new sample.','الرمزان مختلفان. اطلب عينة جديدة.'):linked?t('Same code. Check the supporting record.','الرمز متطابق. راجع السجل المؤيد.'):t('Enter both codes to compare.','أدخل الرمزين للمقارنة.')}</strong></p>
    <label>{t('Editable request to copy','نص الطلب للنسخ والتعديل')}
      <textarea key={request} defaultValue={request} rows={9} onChange={()=>setSaved(false)} style={{display:'block',width:'100%',boxSizing:'border-box',padding:10,fontSize:16,marginBlock:12}}/>
    </label>
    <small>{t('Changing a code rebuilds the draft. Save your edits before changing codes.','يُعاد إنشاء المسودة عند تغيير رمز. احفظ تعديلاتك قبل تغيير الرموز.')}</small>
    <div style={{display:'flex',gap:12,flexWrap:'wrap',marginBlock:12}}>
      <button type="button" className="btn btn-primary" onClick={async e=>{
        const draft=e.currentTarget.closest('section')?.querySelector('textarea');
        if (!draft) return;
        try {await navigator.clipboard.writeText(draft.value);setSaved(true);buyerEvent("draft_copied")}
        catch {draft.focus();draft.select()}
      }}>{saved?t('Copied','تم النسخ'):t('Copy request','نسخ الطلب')}</button>
      <button type="button" className="btn" onClick={e=>{const draft=e.currentTarget.closest('section')?.querySelector('textarea');if(draft)draft.value=draft.defaultValue;setFields(['','','']);setSaved(false)}}>{t('Clear','مسح')}</button>
    </div>
    <a href={'/'+locale+'/research#sample-evidence'}>{t('See the Thai and Vietnamese sample comparison','قارن بين العينة التايلاندية والفيتنامية')}</a> · <a href={'/'+locale+'/rfq'}>{t('Start a quote request','بدء طلب عرض سعر')}</a>
  </section>
}
