import { marketOptions } from './market-questions.ts';

type Pair = [string,string];
type Check = {title:Pair; steps:Pair[]; next:string; label:Pair; source?:[string,string]; market?:string};

const documents = 'guides/trade/agarwood-documentation';
const compare:Pair = ['Compare delivered costs','قارن التكلفة بعد التوصيل'];
const evidence:Pair = ['Check the lot documents','راجع مستندات الدفعة'];
const kinam:Check = {
  title:['Kinam, Kynam or Kyara?','كينام وكيارا في عروض البيع'],
  steps:[
    ['Kinam and Kynam can be spelling variants. If they have different prices on one list, ask the seller to identify the difference between the two lots.','قد يشير الاسمان Kinam وKynam إلى المصطلح نفسه. إذا اختلف السعر في قائمة واحدة فاسأل البائع عن الفرق بين الدفعتين.'],
    ['Keep Kyara as written on a Japanese label. Record the grading system and the person who assigned the grade before comparing it with a Kinam offer.','احتفظ باسم Kyara كما ورد على الملصق الياباني. سجّل نظام التصنيف واسم من حدّد الدرجة قبل المقارنة بعرض كينام.'],
    ['Example A and B both cost AED 900. At 3 g and 5 g respectively they cost AED 300/g and AED 180/g. Compare samples before treating those prices as comparable quality.','مثال افتراضي لعرضين بسعر ٩٠٠ درهم لكل منهما. إذا كان الوزن ٣ و٥ غرامات فسعر الغرام ٣٠٠ و١٨٠ درهماً على الترتيب. قارن العينتين قبل الحكم على الجودة.']
  ],next:'tools',label:compare
};
export const checks:Record<string,Check> = {
  'glossary/kinam':kinam,'glossary/kynam':kinam,
  'glossary/tola':{
    title:['How many grams are in an oud uqiyah?','كم غراماً في أوقية العود؟'],
    steps:[
      ['Ask for the net weight printed on the pack. If a seller defines an uqiyah as 30 g, half that pack weighs 15 g. An international weight ounce is about 28.35 g.','اطلب الوزن الصافي المدوّن على العبوة. إذا حدّد البائع أوقية العود بثلاثين غراماً فنصفها ١٥ غراماً. أما الأونصة الدولية فتزن نحو ٢٨٫٣٥ غراماً.'],
      ['For a 30 g pack at SAR 450, divide 450 by 30 to get SAR 15/g. Weigh the contents without the bottle.','لعبوة وزنها الصافي ٣٠ غراماً وسعرها ٤٥٠ ريالاً، اقسم ٤٥٠ على ٣٠ لتحصل على ١٥ ريالاً للغرام. استبعد وزن القارورة.']
    ], next:'tools',label:compare
  },
  'using-oud/oud-shelf-life-and-longevity':{
    title:['A storage log for one batch','سجل حفظ لدفعة واحدة'],
    steps:[
      ['Oil • Note the opening date, fill level and condition of the cap. Record wear time separately so a short wear test does not become an expiry date.','الدهن • سجّل تاريخ الفتح ومستوى الدهن وحالة الغطاء. دوّن مدة الثبات على الجلد في خانة مستقلة كي لا تخلط بينها وبين الصلاحية.'],
      ['Wood • Photograph the same face of a chip in the same light. Mark any new damp patches and keep the piece separate while checking the cause.','الخشب • صوّر الوجه نفسه للقطعة تحت الإضاءة ذاتها. حدّد مواضع الرطوبة الجديدة واعزل القطعة إلى أن تعرف السبب.'],
      ['Bakhoor • Save the maker’s label and compare the sealed and opened packs from the same lot. Record changes in scent and texture.','البخور • احتفظ بملصق المنتج وقارن عبوة مغلقة بأخرى مفتوحة من الدفعة نفسها. دوّن تغيّر الرائحة والقوام.']
    ], next:'guides/comparisons/attar-oud-oil-fragrance-oil',label:['Identify your oil','حدّد نوع الدهن']
  },
  'using-oud/how-to-burn-oud-and-bakhoor':{
    title:['Which part is electric?','أي جزء يعمل بالكهرباء؟'],
    steps:[
      ['Never burn charcoal indoors, even beside an open window. A powered fan can still be moving air over burning charcoal.','لا تشعل الفحم داخل المنزل حتى بجوار نافذة مفتوحة. قد تقتصر وظيفة المروحة الكهربائية على تحريك الهواء فوق الفحم المشتعل.'],
      ['Check the parts list for a heating plate or a charcoal tray. If the venue prohibits smoke, compare unheated samples instead.','راجع قائمة الأجزاء بحثاً عن صفيحة تسخين أو وعاء فحم. إذا كان المكان يمنع الدخان فقارن العينات دون تسخين.']
    ],next:'guides/using-oud/oud-shelf-life-and-longevity',label:['Store the remaining chips','حفظ قطع العود المتبقية'],
    source:['https://www.cpsc.gov/content/cpsc-warns-never-use-charcoal-grills-indoors','CPSC']
  },
  'trade/agarwood-documentation':{
    title:['A lot record you can copy','مثال لسجل دفعة يمكنك نسخه'],
    steps:[
      ['Illustrative lot T7 • 2 g oil sample • Bangkok to Singapore • species pending supplier evidence • bottle marked T7.','دفعة افتراضية T7 • عينة دهن بوزن غرامين • من بانكوك إلى سنغافورة • الفصيلة النباتية بانتظار مستند المورد • رمز القارورة T7.'],
      ['Compare the code on the invoice, sample and proposed bulk container. Record any repacking and the link between old and new codes.','طابق الرمز على الفاتورة والعينة وعبوة الجملة المقترحة. سجّل أي إعادة تعبئة والعلاقة بين الرمزين القديم والجديد.'],
      ['Before dispatch, record the authorities consulted at each end, date, document references and open questions. Keep the order on hold while a required check is unresolved.','قبل الشحن دوّن الجهات التي راجعتها في البلدين والتاريخ ومراجع المستندات والأسئلة المعلّقة. أجّل الطلب إلى حين استكمال التحقق المطلوب.']
    ],next:'guides/buying/in/singapore',label:['Check the Singapore side','تحقق من جهة الاستيراد في سنغافورة']
  },
  'buying/in/thailand':{
    title:['Buying in Bangkok or shipping abroad?','شراء في بانكوك أم شحن للخارج؟'],
    steps:[
      ['For local collection, request the distiller, net grams and lot code. Ask whether the stock you can collect comes from the vial you sampled.','للاستلام المحلي اطلب اسم المقطّر والوزن الصافي ورمز الدفعة. اسأل إن كانت البضاعة المتاحة من الدفعة التي جرّبتها.'],
      ['For export, ask which document covers this specific route, species and product form. Send the same description to the destination authority before accepting a certification claim.','للتصدير اسأل عن المستند الذي يغطي المسار والنوع النباتي وشكل المنتج. أرسل الوصف ذاته إلى جهة الاستيراد قبل قبول ادعاء الاعتماد.']
    ],market:'TH',next:documents,label:evidence,source:['https://www.doa.go.th/pvp/','Department of Agriculture · Thailand']
  },
  'buying/in/singapore':{
    title:['Check where the parcel starts','تحقق من نقطة انطلاق الشحنة'],
    steps:[
      ['A Singapore invoice can cover stock dispatched from another country. Ask for the actual dispatch address and who will handle import formalities.','قد تصدر الفاتورة من سنغافورة بينما تنطلق البضاعة من بلد آخر. اطلب عنوان الإرسال الفعلي واسم المسؤول عن إجراءات الاستيراد.'],
      ['For a shipment of chips, describe the botanical material and packaging to NParks. If the seller offers bottled oil instead, repeat the check for that product.','عند شحن رقائق الخشب صف المادة النباتية والتغليف لهيئة الحدائق الوطنية. إذا عرض البائع دهناً معبأً بدلاً منها فتحقق من متطلبات الدهن على حدة.']
    ],next:documents,label:evidence,source:['https://www.nparks.gov.sg/services/import-plant-plant-products','NParks · Singapore']
  }
};
// Match only exact country guides. The seller market never sets the delivery address.
const markets = marketOptions(false).markets;
const arabicMarkets = marketOptions(true).markets;
for (const [code,name,question] of markets) {
  const slug = 'buying/in/' + name.toLowerCase().replaceAll(' ','-');
  const translation = arabicMarkets.find(row => row[0] === code);
  if (!translation || Object.hasOwn(checks,slug)) continue;
  checks[slug] = {
    title:['Questions for a seller in '+name,'أسئلة للبائع في '+translation[1]],
    steps:[[question,translation[2]]],
    market:code,next:'tools',label:compare
  };
}
export function fieldCheck(slug:string) {
  return Object.hasOwn(checks,slug) ? checks[slug] : undefined;
}
