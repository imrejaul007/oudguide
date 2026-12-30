const observations = [
  {sku:'AHP1647',name:'Cambodi',path:'haramain-dehn-al-oudh-cambodi-3ml',aed:135,ml:3},
  {sku:'AHP1190',name:'Maliki Ateeq',path:'haramain-dehnal-oudh-maliki-ateeq-12ml',aed:1580.25,ml:12},
  {sku:'AHP1413',name:'Bormi Ateeq',path:'haramain-denhal-oudh-bormi-ateeq-3ml',aed:210,ml:null}
];
export function EvidenceNotes({locale}:{locale:string}) {
 const ar=locale==='ar', t=(en:string,arabic:string)=>ar?arabic:en;
 const link=(slug:string)=>'/'+locale+'/guides/'+slug;
 return <section id="evidence" style={{overflowWrap:'anywhere',scrollMarginTop:'6rem'}}>
 <h2>{t('What does a millilitre of oud cost in the UAE?','كم يبلغ سعر ملليلتر دهن العود في الإمارات؟')}</h2>
 <p>{t('Two Al Haramain UAE listings worked out to AED 45.00 and AED 131.69 per ml. The larger pack cost more per ml. The products differ, so this comparison cannot measure a bulk discount or establish a market average.','بلغ سعر الملليلتر في عرضين من متجر الحرمين الإماراتي 45.00 و131.69 درهماً. كان سعر الملليلتر أعلى في العبوة الأكبر. المنتجان مختلفان ولذلك لا تصلح المقارنة لقياس خصم الكمية أو تحديد متوسط السوق.')}</p>
 <p><time dateTime="2026-12-30">{t('30 December 2026','30 ديسمبر 2026')}</time> · {t('Retail listings reviewed by Oud Guide. Open a product name to recheck it.','راجع دليل العود عروض التجزئة. افتح اسم المنتج للتحقق من بياناته الحالية.')}</p>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,220px),1fr))',gap:12}}>
 {observations.map(r=><article className="og-panel" key={r.sku} style={{padding:16}}>
 <a href={'https://shop.alharamainperfumes.com/uae/'+r.path+'.html'}><bdi>{r.name} · {r.sku}</bdi></a>
 <p dir="ltr">{r.ml ? 'AED '+r.aed.toFixed(2)+' ÷ '+r.ml+' ml' : 'AED 210.00'}</p>
 <strong>{r.ml ? <bdi>AED {(r.aed/r.ml).toFixed(2)}/ml</bdi> : t('Excluded from unit prices','مستبعد من حساب سعر الوحدة')}</strong>
 {!r.ml && <p>{t('The description said 3 ml and the details field said 100 ml. Confirm the net fill with the seller first.','ورد في الوصف 3 مل وفي حقل التفاصيل 100 مل. تأكّد من الحجم الصافي مع البائع أولاً.')}</p>}
 </article>)}
 </div>
 <p>{t('We divided listed AED by declared liquid volume and rounded once to two decimals. Shipping is excluded. Pack weight includes packaging. We did not purchase or test these oils. Product names do not verify origin or purity.','قسمنا السعر المعلن بالدرهم على حجم السائل وقرّبنا الناتج إلى منزلتين عشريتين دون الشحن. وزن العبوة يشمل التغليف. لم نشترِ هذه الزيوت أو نفحصها، ولا تثبت الأسماء منشأها أو نقاءها.')}</p>
 <p><a href={link('buying/oud-oil-price-framework')}>{t('How to compare oil prices','طريقة مقارنة أسعار الدهن')}</a> · <a href={'/'+locale+'/tools#lot-check'}>{t('Check a supplier quote','راجع عرض المورّد')}</a> · <a href={'/'+locale+'/market/uae'}>{t('UAE price study','دراسة أسعار الإمارات')}</a></p>
 <h2 id="sample-evidence" style={{scrollMarginTop:'6rem'}}>{t('Can one GC–MS peak identify the country of origin?','هل تكفي قمة واحدة في تحليل GC–MS لتحديد بلد المنشأ؟')}</h2>
 <p>{t('No. In a published comparison of Aquilaria crassna oils, the authors reported jinkoeremol at 5.02% in the Vietnamese sample and 5.31% in the Thai sample. The difference was only 0.29 percentage points. A new sample reading 5.2% would sit between them. Assigning it to the nearer value would ignore variation within each origin.','لا. في دراسة منشورة عن زيوت Aquilaria crassna بلغت نسبة الجينكويريمول 5.02٪ في العينة الفيتنامية و5.31٪ في العينة التايلاندية. الفارق 0.29 نقطة مئوية فقط. لو بلغت النسبة في عينة جديدة 5.2٪ لوقعت بين القيمتين. ونسبتها إلى البلد الأقرب رقمياً تتجاهل التباين بين عينات البلد الواحد.')}</p>
 <p>{t('The researchers distilled the Phu Quoc sample and obtained the Thai oil from the Vietnam Agarwood Association. The samples have different collection histories. We analysed the published numbers and did not run a new laboratory test.','قطّر الباحثون عينة فو كوك وحصلوا على الزيت التايلاندي من جمعية العود الفيتنامية. تختلف طريقة الحصول على العينتين. حلّلنا الأرقام المنشورة ولم نجرِ فحصاً مخبرياً جديداً.')}</p>
 <p><a href="https://asianpubs.org/index.php/ajchem/article/download/32_1_8/2081#page=2">{t('Asian Journal of Chemistry, 2020, methods and results (PDF, page 2)','مجلة الكيمياء الآسيوية، 2020، المنهج والنتائج (صفحة 2)')}</a> · <a href={link('quality/lab-report-reading')}>{t('Read a laboratory report','قراءة تقرير المختبر')}</a> · <a href={link('origins/thailand')}>{t('Thai sourcing records','سجلات المنشأ التايلاندي')}</a></p>
 <p><a href={'/'+locale+'/site-index'}>{t('Explore all topics and published studies','تصفّح الموضوعات والدراسات المنشورة')}</a></p>
 </section>
}
