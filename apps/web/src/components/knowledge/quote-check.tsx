'use client';
import {useState} from 'react';
import {deliveredCost} from '@/lib/quote-check';
export function QuoteCheck({ar,code,defaultCurrency,name,initialUnit='g'}:{ar:boolean;code:string;defaultCurrency:string;name:string;initialUnit?:string}){
 const [values,setValues]=useState(['','','','','']);
 const [currency,setCurrency]=useState(defaultCurrency);
 const [unit,setUnit]=useState(initialUnit);
 const [show,setShow]=useState(false);
 const unitLabel=ar?(unit==='ml'?'مل':'غ'):unit;
 const labels=ar?['الكمية المطلوبة','صافي العبوة','سعر العبوة','شحن الطلب','رسوم إضافية للطلب']:['Target quantity','Net per pack','Price per pack','Order freight','Other order charges'];
 const result=deliveredCost(values,currency);
 const reset=()=>{setShow(false);setValues(['','','','','']);setCurrency(defaultCurrency);setUnit(initialUnit)};
 return <div>
  <p>{ar?'استخدم وحدة قياس واحدة وعملة الفاتورة. اترك الرسوم المجهولة فارغة ولا تُدخل صفرًا إلا إذا تأكدت من الإعفاء منها.':'Use one unit and invoice currency throughout. Enter zero only for costs confirmed to be zero. Leave unknown charges blank.'}</p>
  <div className="og-grid">
   <label>{ar?'العملة':'Invoice currency (ISO)'}<input value={currency} maxLength={3} onChange={e=>{setCurrency(e.target.value.toUpperCase());setShow(false)}} /></label>
   <label>{ar?'الوحدة':'Net unit'}<select value={unit} onChange={e=>{reset();setUnit(e.target.value)}}><option value="g">{ar?'غرام':'g'}</option><option value="ml">{ar?'ملليلتر':'ml'}</option></select></label>
   {labels.map((l,i)=><label key={i}>{l} ({i<2?unitLabel:currency})<input inputMode="decimal" value={values[i]} maxLength={12} onChange={e=>{setValues(values.map((v,k)=>k===i?e.target.value:v));setShow(false)}}/></label>)}
  </div>
  <output aria-live="polite">{result?(ar?'عدد العبوات':'Whole packs')+' '+result.packs+' · '+result.net+' '+unitLabel+' · '+result.total+' '+currency:(ar?'أكمل الحقول لحساب الإجمالي.':'Enter all five amounts and a three-letter currency to estimate the total.')}</output>
  <div className="cluster">
    <button type="button" onClick={reset}>{ar?'مسح':'Reset'}</button>
    {result&&<button type="button" aria-expanded={show} onClick={()=>setShow(!show)}>{show?(ar?'إلغاء المعاينة':'Cancel preview'):(ar?'معاينة طلب السعر':'Preview quote request')}</button>}
  </div>
  {result&&show&&<div className="og-panel"><p>{ar?'الوجهة':'Destination'} · {name} ({code}) · {result.net} {unitLabel} · {result.packs} × {values[1]} {unitLabel}</p>
    <p>{ar?'يبقى تقدير التكلفة خاصًا بك. تنتقل الوجهة والكمية فقط إلى نموذج الطلب، ولا يُرسل شيء من هنا.':'Your estimated costs stay here. Only destination and quantity carry over. Nothing has been sent.'}</p>
    <a href={'/'+(ar?'ar':'en')+'/rfq?'+new URLSearchParams({country:name,quantity:result.net+' '+unit})}>{ar?'متابعة تحرير الطلب':'Continue editing the request'}</a></div>}
 </div>
}
