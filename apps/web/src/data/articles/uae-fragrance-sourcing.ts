import { uaeDrafts } from './uae-fragrance-ar.ts';
import type { Article, ArticleSource } from './types.ts';

const checkedOn = '2026-12-02';
const parent = 'buying/in/united-arab-emirates';
const dubaiGuide = 'DUBAI_FRAGRANCE_PRODUCTS';
const federalGuide = 'UAE_PERFUME_CONFORMITY';
const catalogue = 'VEDAOILS_UAE_CATALOGUE';

export const uaeFragranceSources: Record<string, ArticleSource> = {
  [dubaiGuide]: {
    id: dubaiGuide,
    labelAr: 'الإرشادات الفنية لمنتجات العطور',
    publisherAr: 'بلدية دبي',
    scopeAr: 'تشرح التسجيل والتعديلات والتتبع للمنتجات المشمولة في دبي، ولا تثبت تسجيل صنف بعينه.',
    label: 'Technical Guidelines for Fragrance Products',
    publisher: 'Dubai Municipality',
    url: 'https://www.dm.gov.ae/wp-content/uploads/2024/07/DM-HSD-GU117-FP2_Technical-Guidelines-for-Fragrance-Products_V2.0.pdf',
    retrievedOn: checkedOn,
    scope: 'Dubai guidance on fragrance product registration, amendments and traceability for products in scope. It does not establish registration for a particular SKU.',
    kind: 'regulatory',
  },
  [federalGuide]: {
    id: federalGuide,
    labelAr: 'بطاقة خدمة شهادة المطابقة لمنتجات العطور',
    publisherAr: 'وزارة الصناعة والتكنولوجيا المتقدمة',
    scopeAr: 'تبيّن الفئات وأمثلة المستندات ولا تثبت حصول منتج بعينه على الشهادة.',
    label: 'Conformity certificate service card for perfume products',
    publisher: 'UAE Ministry of Industry and Advanced Technology',
    url: 'https://eservices.moiat.gov.ae/backend/api/v1.1/UploadAttachment/GetAttachmentByRecordId?download=true&recordAttachmentId=645147',
    retrievedOn: checkedOn,
    scope: 'Lists the product categories and example documentation for the perfume conformity service. It does not establish that a particular product was certified.',
    kind: 'regulatory',
  },
  [catalogue]: {
    id: catalogue,
    labelAr: 'كتالوج الزيوت العطرية بالجملة للإمارات',
    publisherAr: 'فيدا أويلز',
    scopeAr: 'مثال تجاري موجّه للمشترين في الإمارات ولا يثبت توفر المخزون أو التوصيل إلى عنوان محدد.',
    label: 'UAE wholesale fragrance oils catalogue',
    publisher: 'VedaOils',
    url: 'https://www.vedaoils.com/pages/wholesale-fragrance-oils-in-uae',
    retrievedOn: checkedOn,
    scope: 'Commercial example of an online catalogue marketed to UAE buyers. It does not establish stock or delivery to any particular UAE address.',
    kind: 'trade',
  },
};

const entries = [
  {
    service: 'fragrance-oils',
    title: 'How to source fragrance oil concentrates in the UAE',
    summary: 'Compare evaluation packs and bulk fragrance oil quotes for a UAE formulation project.',
    directAnswer: 'For a UAE perfume-making order, request a trial and a bulk quote for the same concentrate reference. State the intended application and the delivery emirate. Confirm the amount, application documents and whether the sample represents the lot the supplier can reserve.',
    sections: [
      { heading: 'Compare the product behind each listing', body: [
        'A UAE-targeted catalogue such as VedaOils gives you one way to shortlist concentrates. Ask each supplier to say whether the reference is sold as an input for further formulation or as a finished oil for personal use. Record the catalogue code, stated application and the supplier’s recommended way to evaluate it before comparing the offers.',
        'For a Sharjah blending workshop buying a 100 ml trial and a 1 kg production pack, ask for net quantity and density at the relevant measurement conditions before converting the price. Run the trial in the actual base. Write down the sample reference and the result before asking for a lot to be reserved.',
      ] },
      { heading: 'Make the delivered quote comparable', body: [
        'Ask for the AED amount delivered to the workshop and list taxes, carrier charges and special handling separately. A website’s UAE landing page is a starting point for a quote. Confirm its checkout currency, delivery location and parcel terms for the selected reference.',
        'Ask for the current safety and application records for the exact product. The MoIAT perfume service card lists concentrated oils among its categories. Give the UAE importer the product description and intended use so it can check which procedure applies to the actual item.',
      ] },
    ],
    sourceIds: [catalogue, federalGuide],
    nextSteps: ['Send the delivery emirate, intended application and sample and production quantities with your requirements.'],
  },
  {
    service: 'wholesale-perfumes',
    title: 'How to source original branded perfumes wholesale in the UAE',
    summary: 'Compare identical finished SKUs, traceability and saleable case cost for UAE perfume resale.',
    directAnswer: 'Request a wholesale quote by brand, concentration, bottle size and EAN. Set the number of sealed retail units per case and ask the seller to identify the invoice and batch records it can supply. Have the local buyer check the finished item before scheduling delivery.',
    sections: [
      { heading: 'Use saleable units to price the case', body: [
        'An Abu Dhabi retailer restocking a 100 ml eau de parfum should send the barcode from the current retail box. Ask rival bidders for the exact case composition, including any tester or promotional bundle. Divide the delivered case total by the actual retail units you can sell.',
        'Request a photo of the case and the retail box and decide how discrepancies will be recorded at receiving. Packaging photos help identify which SKU was quoted. Ask which invoice and source records the seller can provide to support its claim that the stock is original.',
      ] },
      { heading: 'Give the importer the exact product identifiers', body: [
        'Dubai Municipality’s fragrance guidance covers product registration and batch or barcode traceability. For a Dubai assortment also sold in another emirate, give the responsible business the finished SKU and proposed channel so it can review the applicable records for the route. The MoIAT service card is a separate reference for the categories covered by federal conformity checks.',
        'Put damaged cartons, substitutions and short shipments in the quote acceptance terms. Keep incoming lots linked to the invoiced items so the retailer can identify affected stock if a complaint arises.',
      ] },
    ],
    sourceIds: [dubaiGuide, federalGuide],
    nextSteps: ['Send the exact SKU list, destination emirate and expected number of sealed retail units for each line.'],
  },
  {
    service: 'white-label-perfume',
    title: 'White-label perfume sourcing for UAE brands',
    summary: 'Price an existing scent, stock bottle, Arabic artwork and reorder terms for a UAE launch.',
    directAnswer: 'For a first UAE white-label release, select an existing scent and a stock pack, then ask who supplies each decorated component and who will handle the applicable finished-product paperwork. Approve a filled sample with the final artwork before ordering printed stock.',
    sections: [
      { heading: 'Price the scent and packaging as separate commitments', body: [
        'A Dubai gifting team can compare one stock glass bottle with an applied label against the same bottle with a printed carton. Ask which minimum applies per scent, label design and carton artwork. Include the price to replace a single scent after launch when evaluating the first order.',
        'Request a filled proof in the selected bottle and inspect the label edges, spray and legibility. Ask for a list of components the supplier expects to stock for reorders and who owns any paid print tooling.',
      ] },
      { heading: 'Assign the filing before artwork approval', body: [
        'Dubai Municipality’s guidance discusses changes to registered fragrance product particulars. Have the responsible business review the exact label and outer pack and confirm the applicable registration process before printing. Ask who will assess the effect of a future brand, pack or formula change.',
        'Save the confirmed scent reference, decoration artwork and component specifications together. Use that record to check the first run and to brief a future reorder.',
      ] },
    ],
    sourceIds: [dubaiGuide, federalGuide],
    nextSteps: ['Send the desired scent direction, fill size, quantity, artwork status and target sales emirate.'],
  },
  {
    service: 'perfume-manufacturing',
    title: 'How to commission custom perfume manufacturing in the UAE',
    summary: 'Write a formulation brief, approve a filled pilot and assign manufacturing responsibilities for a UAE perfume launch.',
    directAnswer: 'Commission a custom fragrance in stages. Specify the scent brief and target cost, agree how many revisions are included, and approve the fragrance in its production bottle. Put formula rights, conformity documentation and first-batch acceptance in the agreement.',
    sections: [
      { heading: 'Agree what happens after the first sample', body: [
        'An Emirati founder commissioning a signature spray can brief two fragrance directions using the intended retail segment, wear profile and target cost per finished unit. Price the development samples and their revisions independently from the filling run. Ask who can reuse the formula and what happens if the project changes factory.',
        'Approve a pilot in the actual sprayer and glass. Record the formula revision, net fill, packaging components, how you evaluated the sample and when the factory needs your written acceptance.',
      ] },
      { heading: 'Name the document owner and the release check', body: [
        'MoIAT’s perfume conformity service card lists records such as a manufacturer formula declaration, test documentation and representative artwork. Ask the factory which records it provides and ask the responsible UAE business to confirm what applies to this product.',
        'Put batch identification and acceptance criteria on the manufacturing order. Ask how the supplier will communicate a change to the formula, packaging or manufacturing site and give the buyer time to review it before production resumes.',
      ] },
    ],
    sourceIds: [federalGuide, dubaiGuide],
    nextSteps: ['Share the scent brief, initial quantity, target unit cost, destination and required launch date with your sourcing request.'],
  },
];

export const uaeFragranceSourcingArticles: Article[] = entries.map(({ service, ...entry }) => ({
  ...entry,
  ...uaeDrafts[service],
  h1Ar: uaeDrafts[service].titleAr,
  sections: entry.sections.map((section, i) => ({ ...section, ...uaeDrafts[service].sections[i] })),
  reviewerAr: 'فريق تحرير دليل العود',
  reviewMethodAr: 'قارن الفريق خطوات التوريد بالإرشادات الإماراتية أو المرجع التجاري المذكور في النسخة الإنجليزية. الترجمة العربية قيد المراجعة.',
  limitationsAr: 'تحقّق من تصنيف المنتج وتوفره وشروط توصيل طلبك مع الجهات المعنية والمورد.',
  slug: `${parent}/${service}`,
  kind: 'destination',
  state: 'reviewed',
  h1: entry.title,
  reviewer: 'OudGuide editorial review',
  reviewMethod: 'Compared the product and sourcing workflow with the cited UAE guidance or commercial reference.',
  reviewedOn: checkedOn,
  limitations: 'Confirm product classification, merchant availability and delivery terms for the exact order with the responsible parties.',
  parent,
  related: [
    { slug: parent, label: 'UAE oud buying guide', labelAr: 'دليل شراء العود في الإمارات' },
    ...entries.filter((candidate) => candidate.service !== service).map((candidate) => ({
      slug: `${parent}/${candidate.service}`,
      label: candidate.title,
      labelAr: uaeDrafts[candidate.service].titleAr,
    })),
  ],
}));
