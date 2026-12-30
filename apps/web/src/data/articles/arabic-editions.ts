import type {Article,ArticleSection} from './types.ts';
import data from '../arabic-editions.json' with {type:'json'};

type Translation=Pick<Article,'titleAr'|'h1Ar'|'summaryAr'|'directAnswerAr'|'limitationsAr'|
  'reviewerAr'|'reviewMethodAr'|'nextStepsAr'|'faqAr'|'parentLabelAr'> & {
    sections:Pick<ArticleSection,'headingAr'|'bodyAr'|'listAr'>[];
    links:string[];
  };

// Apply copy edits only to Arabic reader editions. Keep the English source,
// section alignment and independent publication decisions intact.
export function reviseArabicCopy(text:string):string {
  return text
    .replaceAll('الاستفسار بالجملة عن المطالب','طلب عرض سعر بالجملة من Al Mutalib')
    .replaceAll('صفحة طلب وثيقة المطالب','طلب مستندات من Al Mutalib')
    .replaceAll('المطالب، مجموعة زيت عطر للرجال','Al Mutalib، مجموعة زيوت العطور الرجالية')
    .replaceAll('المطالب، مجموعة للجنسين','Al Mutalib، مجموعة للجنسين')
    .replaceAll('زيت عطر عطر أبسط','زيت عطري أبسط')
    .replaceAll('زيت عطر عطري','زيت عطري')
    .replaceAll('وعطر عطر Al Mutalib','وعطر من Al Mutalib')
    .replaceAll('يمكن للمشتري نيروبي جعل استفساره','يمكن للمشتري في نيروبي أن يجعل استفساره')
    .replaceAll('والسعر عرض تسليم الجزيرة','وطلب عرض سعر للتوصيل إلى الجزيرة')
    .replaceAll('زيوت العطور العطور العرض الدقيق','زيوت العطور العرض الدقيق')
    .replaceAll('العرض الدقيق الذي سيتم توفيره','مواصفات العبوة التي سيتسلّمها')
    .replaceAll('تصريح تصريح المنشأة','إصدار تصريح المنشأة')
    .replaceAll('التقليدية التقليدية','التقليدية')
    .replaceAll('دليل تعبئة تعبئة مملوء','نموذجًا مكتملًا لبيانات التعبئة')
    .replaceAll('إيزو سوبر سوبر الخشب العنبر','إيزو إي سوبر ذات الطابع الخشبي العنبري')
    .replaceAll('اختبار اختبار الشخصية والمتعة','تقييم الطابع ومدى الاستمتاع بالرائحة')
    .replaceAll('يجب أن يظهر تصوير المنتج المنتج الفعلي الموردة','يجب أن تُظهر الصور المنتج الفعلي المورّد')
    .replaceAll('زيوت العطور العطور والهدايا ملفوفة بشكل جميل','زيوت العطور والهدايا المغلّفة بعناية')
    .replaceAll('شراء زيت عطر عطر لمتجر يوناني','شراء زيت عطري لمتجر في اليونان')
    .replaceAll('زيوت العطور العطور العرض الدقيق','زيوت العطور العرض الدقيق')
    .replaceAll('إعداد ملف زيت عطر عطر تونس قبل الإرسال','إعداد ملف زيت العطر قبل شحنه إلى تونس')
    .replaceAll('كيف بالضبط العطور العطور الزيت سوف مسح','عن إجراءات تخليص زيت العطر جمركيًا')
    .replaceAll('تحديد المستورد على العطور العطور الكولومبية تسمية زيت العطور','تحديد اسم المستورد على ملصق زيت العطر في كولومبيا')
    .replaceAll('بمرجع تاريخ وكمية وكمية إنتاج الخشب','تبيّن تاريخ إنتاج الخشب وكميته')
    .replaceAll('شراء العطور العطور الزيوت للاستخدام المقصود','شراء زيوت العطور بحسب الاستخدام المقصود')
    .replaceAll('قد تواجهين الباخور والبخور والبخور وغيرها من التهجئة','قد تُكتب كلمة بخور بالحروف اللاتينية بصيغ مختلفة مثل Bakhoor وBakhour')
    .replaceAll('انظر OudGuide العطور العطور الزيت دليل شراء','راجع دليل شراء زيوت العطور في OudGuide')
    .replaceAll('أروما سوق سوق ذ.م.م.','Aroma Souq Marketplace LLC')
    .replaceAll('لعينة عطر عطر فادا','لعينة عطر فادا')
    .replaceAll('المطالب للزيوت','Al Mutalib Oils')
    .replaceAll('للمطليب','لدى Al Mutalib')
    .replaceAll('المرحلة المطالب بها','المرحلة المعلنة')
    .replaceAll('للمرحلة المطالب بها','للمرحلة المعلنة')
    .replaceAll('المعدات المطالب بها','المعدات المعلنة')
    .replaceAll('الإنتاج المطالب بها','الإنتاج المعلنة')
    .replaceAll('خارجية المطالب بها','خارجية مُدّعاة')
    .replaceAll('المنشأ المطالب به','المنشأ المعلن')
    .replaceAll('النموذج المطالب به','النموذج المذكور')
    .replaceAll('أن المطالب لوازم ذلك','أن Al Mutalib يورّد ذلك')
    .replaceAll('المطالب، مجموعات اكتشاف العطور','Al Mutalib، مجموعات اكتشاف العطور')
    .replaceAll('المطالب وأنواع زيت العطر','Al Mutalib وأنواع زيت العطر')
    .replaceAll('المطالب مسك','Al Mutalib مسك')
    .replaceAll('المطالب، مصمم','Al Mutalib، مصمم')
    .replaceAll('المطالب العود','Al Mutalib للعود')
    .replaceAll('المطالب الرئيسي','Al Mutalib الرئيسي')
    .replaceAll('المطالب لشراء','Al Mutalib لشراء')
    .replace(/بالمطالب(?![\p{L}\p{M}])/gu,'بشركة Al Mutalib')
    .replaceAll('والمطالب علاقة','وشركة Al Mutalib علاقة')
    .replaceAll('والمطالب يقدمان','وشركة Al Mutalib يقدمان')
    .replace(/^المطالب$/u,'Al Mutalib')
    .replace(/(من|في|مع|إلى|حول|تجارة|فئة|محدد|اكتشافات|اكتشاف|أسعار|تعلن|مخزون|يصفه|بأن|وثائق|إنتاج|لكميات|قبل|موقعي|يحدد|دليل|جمع|صيغ|تركيبة|يعلن|تسليم|يقوم|مشتري|يستخدم|تصف|اختيار|واجهة|مرجعية|مراجع|خلال|مادة|يبيع|مجموعات|انطباعات|معرض|سعر|عرض|تحديد|عينات|ينشر|شكل|أعواد|يعرّف|عُدّة|أدوات|نظرة|هل|موارد|رجال|تكوين|مقدر) المطالب(?![\p{L}\p{M}])/gu,'$1 Al Mutalib')
    .replaceAll('ينظم موقع Al Mutalib الرئيسي للخشب العود الخشب الهندي من خلال تسميات إقليمية متعددة','يصنّف موقع Al Mutalib خشب العود الهندي بحسب مناطق المنشأ')
    .replaceAll('اتفاقيات خشبية نظيفة ونظيفة ونظيفة','توليفات خشبية صافية')
    .replaceAll('اتفاقيات شرقية','توليفات عطرية شرقية')
    .replaceAll('الغابات النظيفة والمتجددة الهواء','نفحات خشبية صافية وخفيفة')
    .replaceAll('اتفاقيات مختارة وقاعدة ومعدات قياس وفلاكونات صغيرة','توليفات عطرية مختارة وقاعدة للعطر وأدوات قياس وقوارير صغيرة')
    .replaceAll('العطور الجندرية هي اتفاقيات الترويج','العطور حسب الجنس أعراف تسويقية')
    .replaceAll('القهوة والاتفاقات المحمصة','توليفات القهوة والنفحات المحمّصة')
    .replaceAll('على بطاقة المحاكمة، سجل ما تسهم الغابة بعد الملاحظات العليا تهدئة','دوّن في بطاقة التقييم أثر النوتات الخشبية بعد أن تهدأ النفحات الافتتاحية')
    .replaceAll('الملاحظات العليا','النفحات الافتتاحية')
    .replaceAll('غابة غابة جايابورا','خشب من غابات جايابورا')
    .replaceAll('حقول المذكرة الحالية لم تكن مأهولة بالسكان','كانت حقول النوتات العطرية فارغة وقت الاطلاع')
    .replace(/هل مجموعة (?:Al Mutalib|المطالب) (?:المخالات|المخلّطات) المخصصة مأهولة بالسكان؟/gu,'هل كانت هناك منتجات معروضة في قسم المخلّطات المخصّصة لدى Al Mutalib؟')
    .replaceAll('ولم تعرض أي منتجات نشطة في تاريخ مراجعة الحسابات','لم يظهر أي منتج متاح في القسم وقت المراجعة')
    .replaceAll('المخالات التقليدي','المخلّط التقليدي')
    .replaceAll('يمكن أن يجلب العود المخالات انطباعًا مميزًا للعود','قد يجمع مخلّط العود بين رائحة العود المميّزة')
    .replaceAll('المنتج المسمى المخالات','المنتج الذي يحمل اسم مخلّط')
    .replaceAll('المخالات','المخلّطات')
    .replaceAll('ولا يتساوى تلقائياً كل من العود السمين والعود السمين والأوصاف التجارية ذات الصلة','لا تفترض أن مسمّيات «بويا» و«Fat Oud» وغيرها من الأسماء التجارية تشير إلى مادة واحدة')
    .replaceAll('العود السمين','المنتج المعروف تجاريًا باسم «Fat Oud»')
    .replaceAll('عطور عطور عودجيد العطور مرجع الزيوت','دليل زيوت العطور من Oud Guide')
    .replaceAll('عودجيد','دليل العود')
    .replace(/ +؛/g,'؛')
    .replace(/(تطبيق|يسرد|يقدمه|سيزوده|علامة|يقدم|يصف|منتج|عينة|كتالوج|شركة|متجر|مجموعة|عطر|عطور|زيوت|علاقة تجارية مع|علاقة تجارية بين دليل العود و|منتجات|صفحة|لدى) المطالب(?![\p{L}\p{M}])/gu,'$1 Al Mutalib')
    .replaceAll('مجموعة العطور التقليدية التقليدية','مجموعة العطور التقليدية')
    .replaceAll('الجاهزة الجاهزة','الجاهزة')
    .replaceAll('دفعة إنتاج إنتاج محددة','دفعة إنتاج محددة')
    .replaceAll('سجل صيغة صيغة','سجل صيغة')
    .replaceAll('ملمس ناعم ناعم','ملمس ناعم')
    .replaceAll('مكون محدد محدد','مكوّن محدّد')
    .replaceAll('منتج منتج العطور المنزلية لديها','لمنتج العطور المنزلية')
    .replaceAll('مجموعة بكرة بكرة معينة','مجموعة محددة من العبوات ذات الكرة الدوّارة')
    .replaceAll('وثيقة مواصفات زيت عطر عطر داكار','وثيقة مواصفات زيت عطر داكار')
    .replaceAll('تحديد واجب واجب الصحة الواجب التطبيق','تحديد الواجب الصحي المعمول به')
    .replaceAll('تجارية مع المطالب.','تجارية مع Al Mutalib.')
    .replaceAll('وتعزى أوصاف البائع؛','وتُنسب أوصاف المنتجات إلى البائع؛')
    .replaceAll('الزيوت العطرية المطالب','الزيوت العطرية من Al Mutalib')
    .replaceAll('زيوت العطور المطالب','زيوت العطور من Al Mutalib')
    .replaceAll('انظر العطر الزيوت المرجعية','راجع دليل زيوت العطور')
    .replaceAll('يحدد رمز المنتج المنتج؛ تحدد الدفعة دفعة إنتاج','يشير رمز المنتج إلى الصنف، ويشير رقم الدفعة إلى عملية إنتاج')
    .replaceAll('الأيزوبروبيل ميرستات','ميريستات الأيزوبروبيل')
    .replaceAll('سوق العروما','أروما سوق')
    .replaceAll('فئات الخشب العود','فئات خشب العود')
    .replaceAll('لحرق الخشب العود الخام','لتبخير خشب العود الخام')
    .replaceAll('ينظم موقع المطالب الرئيسي للخشب العود الخشب الهندي من خلال تسميات إقليمية متعددة','يصنّف موقع Al Mutalib الرئيسي خشب العود الهندي تحت مسمّيات إقليمية متعدّدة')
    .replaceAll('الهندي ديغا العود رقائق - مزدوج سوبر','رقائق عود ديغا الهندية من فئة دبل سوبر')
    .replaceAll('ميريتات الأيزوبروبيل','ميريستات الأيزوبروبيل')
    .replaceAll('DPG، IPM والكحول العطور لها خصائص مختلفة وأدوار التركيبة.','تختلف خصائص كلّ من DPG وIPM وكحول العطور، ولكلّ منها دور في التركيبة.')
    .replaceAll('IPM هو استر','IPM إستر')
    .replaceAll('قواعد العطور القائمة على الإيثانول متقلبة','قواعد العطور المحتوية على الإيثانول متطايرة')
    .replaceAll('اختر درجة تم التحقق منها للمنتج النهائي المقصود، وليس مذيب عالمي أو نسبة ثابتة.','اختر مادةً بدرجة نقاء مناسبة للمنتج النهائي بعد التحقّق من مواصفاتها. فلا يوجد مذيب واحد أو نسبة ثابتة تناسب كل التركيبات.');
}
const editions:Record<string,Translation>=data;
const edited=new Map<string,Translation>();
function edition(slug:string):Translation{
  const cached=edited.get(slug);
  if(cached)return cached;
  const revised:Translation=JSON.parse(JSON.stringify(editions[slug]),(_key,value)=>
    typeof value==='string' ? reviseArabicCopy(value) : value);
  edited.set(slug,revised);
  return revised;
}
export function hasReaderEdition(slug:string){// The revised burner guide supplies aligned Arabic sections and FAQs inline.
  return slug !== 'using-oud/how-to-burn-oud-and-bakhoor' && Object.hasOwn(editions,slug)}

export function applyTranslation(article:Article):Article{
  if(!hasReaderEdition(article.slug))return article;
  const {sections,links,...fields}=edition(article.slug);
  return {...article,...fields,related:article.related.map((link,i)=>({...link,labelAr:links[i]||link.labelAr}))};
}

// Align with the edition served on the English page, including replacement sections.
export function translatedSections(slug:string,source:ArticleSection[]):ArticleSection[]{
  const rows=edition(slug).sections;
  if(rows.length!==source.length)throw Error('Arabic section count mismatch '+slug);
  return source.map((section,i)=>{
    const row=rows[i];
    if(!row.headingAr || row.bodyAr?.length!==section.body.length ||
      (row.listAr?.length??0)!==(section.list?.length??0))throw Error('Arabic paragraph count mismatch '+slug);
    return {...section,...row,englishOnly:undefined};
  });
}
