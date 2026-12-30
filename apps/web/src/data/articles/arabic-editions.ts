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
