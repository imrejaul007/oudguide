import {topics,guideLink,type Topic} from './knowledge.ts';
import {getArticle,isIndexableInLocale} from './articles.ts';
import countries from '../data/country_registry.json' with {type:'json'};

// Keep IDs stable when editing the wording. Each new answer points to its supporting guide.
type Card=[id:string, topic:Topic, question:string, answer:string, questionAr:string, answerAr:string, country?:string, guide?:string];
const cards:Card[]=[
['oil','materials','Is every oud perfume distilled from wood?','The name can describe a scent. Ask whether you are buying a wood distillate, a blend containing it or a composed fragrance.','هل كل عطر عود مقطّر من الخشب؟','قد يصف الاسم الرائحة فقط. اسأل هل المنتج دهن مقطّر من الخشب أم خلطة تحتويه أم تركيبة عطرية.'],
['attar','materials','How do I compare attar with oud oil?','Record the carrier, concentration if disclosed and intended use. Compare equal measured samples at the same intervals.','كيف أقارن العطر الزيتي بدهن العود؟','سجّل الزيت الحامل والتركيز المعلن والاستخدام، وقارن كميتين متساويتين في الأوقات نفسها.'],
['label','materials','What belongs on my oud sample label?','Record the supplier, lot reference, material, date and net quantity. Keep a photo beside the quote so you can identify a reorder.','ماذا أكتب على ملصق عينة العود؟','اكتب المورد ورقم الدفعة والمادة والتاريخ والكمية الصافية. احفظ صورة مع العرض لتحديد طلبك التالي.'],
['gaharu','materials','What should I ask for when a listing says gaharu?','Ask whether the seller offers chips, powder or oil. A material name alone leaves grade, treatment and quantity open.','ماذا أسأل عند رؤية اسم غاهارو؟','استفسر عن شكل المادة، رقائق أم مسحوق أم دهن، ثم اسأل عن الدرجة والمعالجة والكمية.'],
['assam','origin','What evidence links an oil to Assam?','Ask for the harvest district, intake record and distillation batch. If wood from several places was pooled, ask which locations the batch record covers.','كيف أربط الدهن بآسام؟','اطلب منطقة الحصاد وسجل استلام الخشب ورقم التقطير. إذا خُلطت مصادر عدة فاسأل عن المناطق التي يغطيها السجل.','IN','origins/india/assam'],
['trat','origin','Does a Trat distillery establish Thai harvest origin?','Check the wood intake record separately. A distillery location identifies a processing step and leaves the harvest site to be documented.','هل يثبت موقع التقطير في ترات منشأ الخشب؟','راجع سجل استلام الخشب بشكل منفصل. يوضح موقع التقطير مكان المعالجة ويبقى توثيق مكان الحصاد مطلوباً.','TH','origins/thailand/trat'],
['range','origin','Can a species map verify my batch?','Use the map to check geographic plausibility. To identify your batch, follow the records from harvest through processing and sale.','هل تثبت خريطة الأنواع منشأ دفعتي؟','تفيد الخريطة في تقدير الاحتمال الجغرافي. لتحديد دفعتك تتبع سجلات الحصاد والمعالجة والبيع.'],
['wild','origin','What supports a plantation claim?','Ask for the growing site, harvest records and lot identifiers on the processor’s intake sheet. Keep the seller’s description separate from documented facts.','كيف أتحقق من ادعاء الزراعة في مزرعة؟','اطلب موقع الزراعة وسجل الحصاد ومعرّف الدفعة في سجل استلام المصنع. افصل وصف البائع عن البيانات الموثقة.',undefined,'sourcing/wild-and-cultivated-oud'],
['super','grade','Do two sellers mean the same thing by Super?','Request each grading rule in writing. Compare piece size, sorting, treatments and an actual sample before comparing the price.','هل درجة سوبر واحدة عند كل البائعين؟','اطلب معايير التصنيف مكتوبة من كل بائع. قارن حجم القطع والفرز والمعالجة والعينة قبل السعر.'],
['chips','grade','How can I check a mixed chip lot?','Ask for views of several parts of the lot with a scale, then compare a representative sample with the delivery.','كيف أفحص دفعة رقائق مختلطة؟','اطلب صوراً لأجزاء مختلفة بجوار مقياس للحجم، ثم قارن عينة ممثلة بالشحنة.'],
['dust','grade','Should I count dust in a chip quote?','Agree how much fine material is acceptable and how it will be weighed. Compare the cost per usable gram on that basis.','كيف أحسب المسحوق في عرض الرقائق؟','اتفق على نسبة المواد الناعمة المقبولة وطريقة وزنها. قارن تكلفة الغرام القابل للاستخدام على هذا الأساس.'],
['cut','grade','Can the cut name alone establish resin content?','Ask what the cut describes and how resin was assessed. Keep shape, seller grade and measured properties in separate fields.','هل يحدد اسم القطع محتوى الراتنج؟','اسأل عما يصفه الاسم وكيف قيس الراتنج. سجّل الشكل ودرجة البائع والخواص المقاسة كلّاً على حدة.'],
['still','storage','Can a distillation method predict the scent?','Compare samples made from similar feedstock. Ask about soaking, the still and the fraction collected before attributing a difference to the method.','هل تتنبأ طريقة التقطير بالرائحة؟','قارن عينات من خشب متقارب واسأل عن النقع وجهاز التقطير والجزء المجموع قبل تفسير الاختلاف.',undefined,'production/oud-extraction-methods'],
['wear','storage','Is wear time the same as shelf life?','Wear time measures the scent after application. Storage life concerns changes in the container. Record the opening date separately from each wear test.','هل الثبات هو مدة الصلاحية؟','الثبات يتعلق ببقاء الرائحة بعد الاستخدام، أما الحفظ فيتعلق بتغير المنتج في العبوة. سجّل تاريخ الفتح منفصلاً عن تجارب الثبات.'],
['thai-doc','trade','How do I check a “CITES certified” Thai oil offer?','Ask which document covers the proposed shipment. Match material, parties, quantity and route, then confirm requirements with the relevant authorities before paying.','كيف أتحقق من عرض دهن تايلاندي يحمل وصف سايتس؟','اطلب تحديد المستند الذي يغطي الشحنة. طابق المادة والأطراف والكمية والمسار وراجع الجهات المختصة قبل الدفع.','TH','buying/in/thailand'],
['uk','trade','What should a UK buyer clarify before comparing imports?','Give the exact destination and dispatch location. Ask who handles entry and which charges are included in the delivered total. Check the relevant authority for that route.','ماذا يوضح المشتري في المملكة المتحدة قبل مقارنة الاستيراد؟','حدّد مكان التسليم والإرسال بدقة. اسأل عمن يتولى إجراءات الدخول والرسوم المشمولة وراجع الجهة المختصة بالمسار.','GB','buying/in/united-kingdom'],
['saudi','prices','How should I compare a Saudi tola quote with grams?','Ask for the actual net grams in each pack. Divide the SAR price by that weight, then compare enough whole packs to cover the order.','كيف أقارن التولة بالغرام في السعودية؟','اطلب الوزن الصافي بالغرام لكل عبوة. اقسم السعر بالريال على الوزن ثم احسب عدد العبوات الكاملة اللازمة.','SA','buying/in/saudi-arabia'],
['dubai','prices','Which packs cover 50 g in the UAE example?','On 5 December 2026, a 22 g and a 32 g Hindi Salla pack totalled AED 825 for 54 g before delivery. Confirm the batch and stock before using those prices.','ما العبوات التي تكفي لطلب ٥٠ غراماً في المثال الإماراتي؟','في ٥ ديسمبر ٢٠٢٦ بلغ مجموع عبوتي هندي سلا ٢٢ و٣٢ غراماً ٨٢٥ درهماً مقابل ٥٤ غراماً قبل التوصيل. تحقق من الدفعة والتوفر.','AE','buying/in/united-arab-emirates'],
['volume','prices','How many millilitres are in a tola of oud oil?','Request net mass and the density of that oil, or a measured fill volume. A bottle described in tolas does not by itself give a reliable volume.','كم مل في تولة دهن العود؟','اطلب الكتلة الصافية وكثافة الدهن أو الحجم المقاس. وصف العبوة بالتولة وحده لا يحدّد حجمها بدقة.',undefined,'glossary/tola'],
['bakhoor','incense','How does bakhoor differ from raw chips?','Ask what forms the base and what fragrance or treatment was added. Compare blended incense separately from untreated wood.','ما الفرق بين البخور والرقائق الخام؟','اسأل عن المادة الأساسية والعطر أو المعالجة المضافة. قارن البخور المخلوط بشكل منفصل عن الخشب غير المعالج.'],
['journal','incense','What should go in a bakhoor comparison log?','Record batch, piece size, heat source and observation times. Change one factor at a time so you can interpret differences.','ماذا أسجل عند مقارنة البخور؟','سجّل الدفعة وحجم القطعة ومصدر الحرارة وأوقات الملاحظة. غيّر عاملاً واحداً كل مرة.'],
['aroma','incense','Does a strong opening aroma prove higher grade?','Ask about added fragrance and compare the aroma at several intervals. A single impression cannot verify the wood’s origin or grading.','هل قوة الرائحة الأولى دليل على الجودة؟','اسأل عن العطر المضاف وقارن الرائحة في أوقات مختلفة. لا يكفي الانطباع الأول للتحقق من المنشأ أو الدرجة.'],
['us','fragrance','How do US buyers compare domestic and imported fragrance samples?','Request the same formula reference, intended use and net quantity. Add freight and any quoted entry costs, and flag costs the seller left open.','كيف يقارن مشتري الولايات المتحدة العينات المحلية والمستوردة؟','اطلب مرجع التركيبة والاستخدام والكمية نفسها. أضف الشحن وتكاليف الدخول المعلنة وحدد أي تكلفة غير مؤكدة.','US','buying/in/united-states'],
['concentrate','fragrance','Can I treat a fragrance concentrate as finished perfume?','Confirm the product form and intended use with the supplier. Obtain the relevant use documentation before choosing a formulation.','هل المركّز العطري عطر جاهز؟','تحقق من شكل المنتج والاستعمال المقصود لدى المورد واطلب وثائق الاستخدام قبل اختيار التركيبة.'],
['pilot','fragrance','What should I retain from a perfume pilot?','Keep the coded sample, packaging specification, acceptance criteria and written approval so the production batch can be compared with them.','ماذا أحتفظ به من تجربة التصنيع؟','احتفظ بالعينة المرمّزة ومواصفات العبوة ومعايير القبول والموافقة المكتوبة لمقارنة دفعة الإنتاج.'],
['listing','supplier','Does a directory profile verify my specific lot?','Check the scope of the profile review. Ask for documents and samples tied to the actual batch before ordering.','هل يثبت ملف المورد صحة الدفعة؟','راجع نطاق التحقق من الملف واطلب مستندات وعينات مرتبطة بالدفعة قبل الطلب.'],
['switch','supplier','What if the supplier changes the sample code?','Ask for a written mapping between the codes. If the lot changed, repeat approval against the replacement sample.','ماذا أفعل عند تغيير رمز العينة؟','اطلب الربط المكتوب بين الرمزين. إذا تغيّرت الدفعة فأعد اعتماد العينة البديلة.'],
['quote','supplier','Which terms should appear on a wholesale quote?','Request material, batch, net unit, pack count, currency, validity, delivery terms and the process for rejecting a mismatch.','ما بنود عرض الجملة؟','اطلب المادة والدفعة ووحدة الوزن أو الحجم وعدد العبوات والعملة والصلاحية وشروط التسليم وإجراء رفض الصنف المخالف.'],
];
// Reuse source Q&A in both languages. Do not silently substitute unreviewed translations.
const existing:[Topic,string,number[]][]=[
 ['testing','quality/sinking-claims',[0,1,2]],['testing','quality/lab-report-reading',[0,1,2]],
 ['storage','using-oud/oud-shelf-life-and-longevity',[0,1,2]],
 ['prices','quality/gulf-price-baseline',[0,1,3]],
];
export function buyerQuestions(locale:string) {
 const ar=locale==='ar';
 const result=cards.map(([id,key,q,a,qa,aa,iso,slug])=>{
   const topic=topics.find(t=>t[0]===key)!;
   const country=countries.find(c=>c.iso2===iso);
   return {id,key,group:topic[ar?2:1],question:ar?qa:q,answer:ar?aa:a,
     market:country?(ar?country.arabic_seed:country.english_seed):'',iso,slug:slug||topic[3]};
 });
 for(const [key,slug,indices] of existing) {
   const article=getArticle(slug)!;
   if(!isIndexableInLocale(article,locale))continue;
   const list=ar?article.faqAr:article.faq;
   for(const i of indices)if(list?.[i])result.push({...list[i],id:slug.split('/')[1]+'-'+i,key,
      group:topics.find(t=>t[0]===key)![ar?2:1],market:'',iso:undefined,slug});
 }
 return result.map(row=>({...row,link:guideLink(row.slug,locale)!,guideDate:getArticle(row.slug)!.reviewedOn}));
}
