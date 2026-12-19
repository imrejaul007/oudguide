'use client';
import { useState } from 'react';

export function OfferCost({ ar }: { ar: boolean }) {
  const [fields, setFields] = useState(['','','','','','']);
  const t = (english:string, arabic:string) => ar ? arabic : english;
  const costs = [0,3].map(offset=>{
    const inputs = fields.slice(offset,offset+3);
    const [price, extras, units] = inputs.map(Number);
    const unitCost = (price+extras)/units;
    return inputs.every(x=>x.trim()) && price>0 && extras>=0 && units>0 && Number.isFinite(unitCost) ? unitCost : null;
  });
  const format = new Intl.NumberFormat(ar?'ar':'en',{maximumSignificantDigits:6});
  return <section className="card-frame" style={{padding:20, marginBlock:24}}>
    <h2>{t('Compare delivered costs','قارن تكلفة التسليم')}</h2>
    <p>{t('Use one currency and one unit for both offers. Include shipping and fees once. Enter zero for no extras.','استخدم عملة واحدة ووحدة قياس واحدة للعرضين. احسب الشحن والرسوم مرة واحدة وأدخل صفراً عند غيابها.')}</p>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,215px),1fr))',gap:16}}>
      {costs.map((cost,i)=><fieldset key={i} style={{minWidth:0,padding:12}}>
        <legend>{t('Offer','العرض')} {i+1}</legend>
        {[t('Goods total','ثمن البضاعة'),t('Extra charges','المصاريف الإضافية'),t('Usable quantity','الكمية القابلة للاستخدام')].map((label,j)=>{
          const k=3*i+j;
          return <label key={k} style={{display:'block',marginBlock:8}}>{label}
            <input type="number" min="0" step="any" style={{display:'block',width:'100%',padding:8,fontSize:16}} value={fields[k]}
              onChange={e=>setFields(fields.map((x,n)=>n===k?e.target.value:x))}/>
          </label>;
        })}
        <output>{cost===null?t('Enter a positive price and quantity and nonnegative charges.','أدخل سعراً وكمية أكبر من صفر ومصاريف غير سالبة.'):t('Cost per unit ','تكلفة الوحدة ')+format.format(cost)}</output>
      </fieldset>)}
    </div>
    <p aria-live="polite">{costs[0]!==null && costs[1]!==null && t('Difference per unit ','فرق تكلفة الوحدة ')+format.format(Math.abs(costs[0]-costs[1]))}</p>
    <button type="button" className="btn btn-outline" onClick={()=>setFields(fields.map(()=>''))}>{t('Reset','مسح القيم')}</button>
  </section>;
}
