'use client';
import { useState } from 'react';
import { quoteDestinations } from '@/data/quote-destinations';
import { productionPlan } from '@/lib/production-plan';
import { detailedRfqHref } from '@/lib/rfq-context';

export function ProductionPlanner({locale}:{locale:string}) {
  const ar=locale==='ar';
  const [count,setCount]=useState('');
  const [size,setSize]=useState('');
  const [destination,setDestination]=useState('');
  const [purpose,setPurpose]=useState('private label');
  const [samples,setSamples]=useState(true);
  const plan=productionPlan(count,size,ar);
  const href=plan && destination ? detailedRfqHref(locale,{
    purpose, family:'finished perfume',destination,quantity:plan.quantity,
    samples:samples?'yes':'no',bottles:plan.bottles
  }) : '';
  return <section className="card-frame" style={{padding:24,marginBlock:26}}>
    <h2 className="h2">{ar?'احسب حجم الدفعة':'Calculate the fill volume'}</h2>
    <p>{ar?'احسب كل تركيبة وحجم عبوة على حدة. النتيجة للعطر النهائي قبل احتساب فاقد التعبئة والعيّنات الإضافية.':'Calculate each formula and bottle size separately. The result covers finished perfume and excludes filling losses and extra samples.'}</p>
    <div style={{display:'grid',gap:14,marginBlock:18,gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,210px),1fr))'}}>
      <label>{ar?'نوع المشروع':'Project type'}
        <select className="form-select" value={purpose} onChange={e=>setPurpose(e.target.value)}>
          <option value="private label">{ar?'علامة خاصة':'Private label'}</option>
          <option value="manufacturing">{ar?'تصنيع تعاقدي':'Contract manufacturing'}</option>
        </select>
      </label>
      <label>{ar?'عدد القوارير':'Bottles'}<input className="form-input" inputMode="numeric" maxLength={7} value={count} onChange={e=>setCount(e.target.value)} placeholder="1000" /></label>
      <label>{ar?'سعة القارورة بالملليلتر':'Fill per bottle (ml)'}<input className="form-input" inputMode="numeric" maxLength={4} value={size} onChange={e=>setSize(e.target.value)} placeholder="50" /></label>
      <label>{ar?'بلد التسليم':'Destination'}
        <select className="form-select" style={{width:'100%',minWidth:0}} value={destination} onChange={e=>setDestination(e.target.value)}>
          <option value="">{ar?'اختر البلد':'Select country'}</option>
          {quoteDestinations.map(([en,arabic])=><option key={en} value={en}>{ar?arabic:en}</option>)}
        </select>
      </label>
    </div>
    <label><input type="checkbox" checked={samples} onChange={e=>setSamples(e.target.checked)} /> {ar?'أطلب عيّنة قبل الإنتاج':'Request a pre-production sample'}</label>
    <p aria-live="polite" style={{marginBlock:16}}>{plan ? plan.bottles+' = '+plan.litres+(ar?' لتر':' L') :
      (ar?'أدخل عدد القوارير وسعتها بأعداد صحيحة موجبة.':'Enter a positive whole number for each field.')}</p>
    {href ? <a className="btn btn-primary" href={href}>{ar?'مراجعة تفاصيل الطلب':'Review request details'}</a> :
      <p>{ar?'أكمل الحقول واختر الوجهة للمتابعة.':'Complete the fields and choose a destination to continue.'}</p>}
    <p style={{marginTop:14}}>{ar?'تنتقل اختياراتك إلى نموذج الطلب عبر الرابط. لا يُرسل الطلب إلا بعد مراجعته وتقديمه.':'These selections travel in the link to the request form. You can review and edit them before submitting.'}</p>
  </section>;
}
