import { gulfDrafts } from './gcc-arabic-drafts.ts';
import type { Article, ArticleSource } from './types.ts';

const checkedOn = '2026-12-02';
const saNotification = 'SFDA_COSMETIC_GHAD_NOTIFICATION';
const saCustoms = 'ZATCA_COMMERCIAL_IMPORT_INSTRUCTIONS';
const omPermit = 'OMAN_CUSTOMS_COSMETIC_PERMIT';
const omBayan = 'OMAN_CUSTOMS_BAYAN_DECLARATION';
const saRaw = 'SFDA_COSMETICS_RAW_MATERIAL_CLEARANCE';

const arabicSources: Record<string, [string,string,string]> = {
  SFDA_COSMETIC_GHAD_NOTIFICATION: ['إدراج منتجات التجميل','الهيئة العامة للغذاء والدواء السعودية','توضح متطلبات الإدراج. تحقّق من حالة كل منتج على حدة.'],
  ZATCA_COMMERCIAL_IMPORT_INSTRUCTIONS: ['تعليمات الاستيراد التجاري','هيئة الزكاة والضريبة والجمارك','تشرح خطوات الاستيراد وكيفية التحقق من متطلبات السلعة. تختلف الرسوم بحسب الشحنة.'],
  SFDA_COSMETICS_RAW_MATERIAL_CLEARANCE: ['فسح منتجات التجميل وموادها الخام','الهيئة العامة للغذاء والدواء السعودية','تشرح إجراءات الفسح للمواد المشمولة. يحتاج كل مركّز إلى تحديد تصنيفه.'],
  OMAN_CUSTOMS_COSMETIC_PERMIT: ['تصريح استيراد المنتجات الكيميائية ومستحضرات التجميل','الإدارة العامة للجمارك في عُمان','تعرض إجراءات التصريح والمطابقة للمنتجات المشمولة دون ضمان قبول شحنة محددة.'],
  OMAN_CUSTOMS_BAYAN_DECLARATION: ['تقديم بيان جمركي في نظام بيان','الإدارة العامة للجمارك في عُمان','تشرح الخدمة والمرفقات. يعتمد التصنيف والتكلفة على تفاصيل الطلب.'],
  QATAR_CUSTOMS_COMMERCIAL_IMPORT: ['إجراءات الاستيراد التجاري','الهيئة العامة للجمارك في قطر','تشرح إجراءات الاستيراد والوثائق العامة. راجع متطلبات المادة الفعلية.'],
  QATAR_CUSTOMS_HS_GUIDE: ['دليل التصنيف الجمركي','الهيئة العامة للجمارك في قطر','يشرح تنظيم التعرفة. يحتاج تحديد البند والرسم إلى وصف الشحنة.'],
  KUWAIT_PAI_IMPORTED_CONFORMITY: ['خدمة المطابقة للسلع المستوردة','الهيئة العامة للصناعة في الكويت','تعرض إجراءات المطابقة والمستندات. تحقّق من شمول الصنف المطلوب.'],
  KUWAIT_CUSTOMS_COMMERCIAL_ENTRY: ['الدليل الموحد للإجراءات الجمركية في منافذ الدخول الأولى','الإدارة العامة للجمارك في الكويت','يشرح إجراءات الدخول التجاري والبيان دون تحديد تكلفة شحنة بعينها.'],
  BAHRAIN_MOH_COSMETICS_IMPORT: ['تراخيص مستحضرات التجميل واستيرادها','وزارة الصحة البحرينية','تعرض معلومات الترخيص وتصاريح الاستيراد. تحقّق من تصريح المنتج المحدد.'],
  BAHRAIN_OFOQ_COSMETICS_CLEARANCE: ['متطلبات التخليص لمستحضرات التجميل','شؤون الجمارك ووزارة الصحة في البحرين','تشرح وثائق التخليص للمنتجات المشمولة. راجع تصنيف المواد الخام وحالة الشحنة بشكل مستقل.'],
};

function source(id: string, label: string, publisher: string, url: string, scope: string): ArticleSource {
  const [labelAr, publisherAr, scopeAr] = arabicSources[id];
  return { id, label, publisher, url, scope, labelAr, publisherAr, scopeAr, retrievedOn: checkedOn, kind: 'regulatory' };
}

export const gccFragranceSources = [
  source(saNotification, 'Cosmetic product notification requirements', 'Saudi Food and Drug Authority',
    'https://sfda.gov.sa/sites/default/files/2025-03/GRCPN.pdf',
    'Explains GHAD notification and its supporting documents. It does not establish that any particular SKU was notified.'),
  source(saCustoms, 'Commercial import instructions', 'Saudi Zakat, Tax and Customs Authority',
    'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/customs-bussiness/import-pages/Import-Instructions.aspx',
    'Describes customs documentation and how to check commodity-specific requirements. It does not establish a tariff or clearance result for a particular order.'),
  source(saRaw, 'Clearance of cosmetic products and their raw materials', 'Saudi Food and Drug Authority',
    'https://oldsfda.sfda.gov.sa/sites/default/files/2025-01/Conditions%20of%20cosmetic%20products%20clearance%20and%20raw%20materials%20used%20in%20their%20manufacturing_compressed.pdf',
    'Describes SFDA clearance procedures for cosmetics and raw materials in its scope. It does not classify any concentrate offered by a merchant.'),
  source(omPermit, 'Permit to import chemical and cosmetic products', 'Oman Directorate General of Customs',
    'https://www.customs.gov.om/en/business-services/permit/permit-to-import-chemical-and-cosmetic-products',
    'Describes the permit and conformity evidence for imports in its scope. It does not establish that a specific fragrance is eligible for release.'),
  source(omBayan, 'Applying for a customs declaration in Bayan', 'Oman Directorate General of Customs',
    'https://customs.gov.om/en/business-services/procedural_services/request-to-apply-a-custom-declaration/',
    'Identifies the declaration service and supporting documents. It does not establish the commodity classification or final cost of a shipment.'),
];

export type Entry = Pick<Article, 'title' | 'summary' | 'directAnswer' | 'sourceIds' | 'nextSteps'> & {
  service: string;
  sections: [heading: string, ...body: string[]][];
};

const saudi: Entry[] = [
  {
    service: 'fragrance-oils',
    title: 'How to source fragrance concentrates for Saudi perfumery',
    summary: 'Compare trial and production packs and brief your Saudi importer on the actual concentrate.',
    directAnswer: 'Send the supplier your application, base and target strength. Trial a coded concentrate in that base, then ask for the same reference at the net production quantity and get the Saudi importer to review its classification before dispatch.',
    sections: [
      ['Evaluate the oil in the formula you will produce',
        'A Riyadh laboratory developing a spray can test a candidate in its alcohol base while a second evaluator checks its drydown on a timed blotter. Describe the actual finished application to the supplier. Request the concentrate identifier and revision on the sample and quote so a scent name shared by several grades cannot carry the approval to the wrong product.',
        'If suppliers quote one pack by millilitres and another by kilograms, ask for density and net contents. Calculate cost at your successful trial loading and ask whether the first production pack can be matched to the trial or requires another sample.'],
      ['Prepare the clearance description before booking',
        'SFDA publishes guidance on cosmetics clearance and raw materials used in their manufacture. Give the importer the safety data sheet, product description, end use, billed quantity and packaging format. Ask which procedure applies to the trial and which applies to a commercial pack. ZATCA’s import instructions explain how to check commodity-specific conditions.',
        'State whether the quotation is delivered to the Riyadh workshop or to an earlier handoff. Keep clearance and inland transport separate if the importer must book either one.'],
    ],
    sourceIds: [saRaw, saCustoms],
    nextSteps: ['Send the workshop delivery city, trial quantity, target production pack and intended formulation.'],
  },
  {
    service: 'wholesale-perfumes',
    title: 'How to buy original branded perfume wholesale for Saudi Arabia',
    summary: 'Compare exact retail SKUs, batch evidence and landed cost for a Saudi perfume order.',
    directAnswer: 'Compare domestic stock and imported cartons by the same barcode, concentration, fill and number of sealed retail units. Before committing to import, have the Saudi importer check the exact presentation against SFDA notification requirements.',
    sections: [
      ['Quote a Jeddah replenishment by sellable unit',
        'Give the bidder a picture of the barcode on your current carton. Ask for the retail version and number of boxed bottles, then list testers and promotional bundles separately. Request the seller’s invoice description and available distribution records so the receiver can reconcile the cartons against the purchase order.',
        'Price a local restock at the store and a Dubai-sourced order at the same delivery point. Include clearance and inland charges for the import. Assign responsibility for broken seals, missing retail cartons and any offer to substitute another regional presentation.'],
      ['Match the SKU to the importer’s file',
        'SFDA’s guidance describes GHAD notification before import or trade of cosmetics in scope. Send the importer the product and packaging identifier before releasing payment. Give its broker the commercial invoice information needed for ZATCA’s declaration process.',
        'Record incoming batch identifiers alongside the invoice. This helps isolate the affected units if complaints or damaged cases are reported after the carton is split across branches.'],
    ],
    sourceIds: [saNotification, saCustoms],
    nextSteps: ['Send a barcode-level list with required retail units, city and desired replenishment date.'],
  },
  {
    service: 'white-label-perfume',
    title: 'White-label perfume sourcing for Saudi brands',
    summary: 'Approve an existing scent, stock bottle and Saudi retail artwork before placing a first order.',
    directAnswer: 'Select a proven scent and stock bottle, then have the Saudi business responsible for notification review the finished packaging and authorization documents before committing to printed components.',
    sections: [
      ['Lock the components before pricing a retail launch',
        'A Riyadh brand can compare a stock spray bottle with an applied label against the same bottle and a custom carton. Ask which quantity applies per scent and which applies per print design. Evaluate a filled proof so the designer checks readability and fit on the chosen bottle, carton and any insert.',
        'Keep the scent reference and design files on the purchase brief. Price a repeat purchase of one scent and ask whether the factory will hold packaging after the first order.'],
      ['Get the filing and clearance files ready together',
        'SFDA’s GHAD guidance identifies artwork, product photographs, ingredient information and evidence of authorization or contract manufacture as relevant documentation. Agree with the brand owner, supplier and importer who provides each record before the final print proof.',
        'Use the approved finished description when briefing the broker. SFDA’s clearance guidance gives the importer a separate reference for getting the commercial shipment into the country.'],
    ],
    sourceIds: [saNotification, saRaw],
    nextSteps: ['Share the stock scent direction, bottle size, print requirements, first order quantity and intended Saudi retail channel.'],
  },
  {
    service: 'perfume-manufacturing',
    title: 'How to commission custom perfume manufacturing for Saudi Arabia',
    summary: 'Define formula rights, formula revisions, pilot acceptance and technical records for a Saudi launch.',
    directAnswer: 'Commission a formula against a written brief and approve a filled pilot. Agree in advance who can access or transfer the formula and who must provide technical records when the Saudi filing entity requests them.',
    sections: [
      ['Define approval at each development stage',
        'A Dammam brand can brief an evening spray with a dry wood finish, a target fill and a ceiling cost per boxed unit. Quote the first trials, included revisions and pilot separately. Record the approved formula version and evaluate it in the intended pump and bottle.',
        'Ask who owns the formula, whether a future factory can reproduce it and what triggers reapproval. Use the contract to set how a material substitution or packaging change is documented and who signs off before a batch is filled.'],
      ['Check document handover before the commercial order',
        'SFDA’s notification guidance identifies a contract manufacturing agreement or authorization and formula-related documentation. Ask the manufacturer which records it will share with the Saudi filer, how confidentiality will be preserved and when the file will be available.',
        'If you are comparing local filling and imported finished stock, have the broker assess the clearance file for each scenario using SFDA’s guidance on raw materials and finished cosmetics. Put batch identifiers on your pilot release criteria so your receiving team can trace the first lot.'],
    ],
    sourceIds: [saNotification, saRaw],
    nextSteps: ['Share the scent brief, revision budget, planned quantity and the party handling the Saudi product file.'],
  },
];

const oman: Entry[] = [
  {
    service: 'fragrance-oils',
    title: 'How to source perfumery concentrates in Oman',
    summary: 'Compare fragrance oil for a Muscat lab trial and a separate Omani production shipment.',
    directAnswer: 'Identify the oil as a formulation input or a finished product, price an evaluation pack and a production pack separately, and ask the Omani importer to check the permit path against the exact product and end use.',
    sections: [
      ['Match the laboratory trial to the reorder',
        'A Muscat studio building a frankincense-style fragrance can test a concentrate for the intended perfume base and request evidence separately if it needs actual frankincense as an ingredient. Keep the material claim, trial code and dilution record together so purchasing can re-order the approved reference.',
        'Ask for pack closure, net quantity and available lot size. Quote the trial to the lab and the commercial pack to the actual receiving point, such as a workshop in Rusayl. Compare usable quantity at the dilution selected by your formulator.'],
      ['Present the actual shipment to the importer',
        'Oman Customs lists a permit for chemical and cosmetic products and describes conformity evidence for cosmetics in scope. Give the importer the technical description and safety data for the oil so it can assess applicability before cost and timing are confirmed.',
        'For a commercial volume, agree who files the Bayan declaration and provides matching invoice details. Check carrier acceptance again if the bulk package or product description differs from the trial.'],
    ],
    sourceIds: [omPermit, omBayan],
    nextSteps: ['Send the finished application, approved sample code, trial and bulk amounts, and the receiving location in Oman.'],
  },
  {
    service: 'wholesale-perfumes',
    title: 'How to source original branded perfumes wholesale in Oman',
    summary: 'Compare original sealed cartons and confirm shipment-level documentation for Omani wholesale perfume.',
    directAnswer: 'Request the exact retail barcode and sellable units per carton. Compare local replenishment with imported stock at the same Omani address and identify who obtains any applicable shipment conformity evidence.',
    sections: [
      ['Benchmark local stock against the same imported case',
        'A Sohar retailer stocking a wood fragrance can ask a domestic wholesaler and an overseas vendor to quote the identical boxed EDP. Get the retail barcode, size, unit count and lot marking. Keep tester bottles off the sellable-unit total and agree how cartons with damaged retail packaging are credited.',
        'Separate the supplier’s dispatch point from your receiving address. When an offer delivers to a forwarding hub, add the remaining transport, broker charges and import handling before comparing it with a local restock.'],
      ['Link the purchase to the declaration and conformity file',
        'Oman Customs explains that conformity approval for in-scope imported cosmetics is shipment-specific. Ask the importer what evidence it can obtain for this exact lot and check that the product description and amounts reconcile with the commercial invoice used in Bayan.',
        'Ask the receiver to photograph the shipping carton and batch marking on arrival. Store the record beside the invoice so individual stock lines can be traced after splitting up the delivery.'],
    ],
    sourceIds: [omPermit, omBayan],
    nextSteps: ['Provide the retail barcodes and required saleable units, plus the final store or warehouse address.'],
  },
  {
    service: 'white-label-perfume',
    title: 'White-label perfume sourcing for Omani brands',
    summary: 'Choose a stock scent and bottle, price printed packaging and prepare the first Omani shipment.',
    directAnswer: 'Select an existing scent and standard packaging and have the Omani importer review the exact filled presentation. Price the first launch and each scent reorder separately, including documentation and decorated components.',
    sections: [
      ['Approve the pack before buying decoration',
        'A Salalah hospitality buyer can request one stock scent in a travel-size spray with its own name. Ask whether the order is for guest use, sale or both and share that intended use with the importer. Approve the whole sample so the card, label and sprayer can be checked together.',
        'Ask whether the minimum applies to the filled bottle, the label run or the carton print. Price a second small seasonal run and confirm who will retain artwork or unused components between orders.'],
      ['Confirm what the finished shipment needs',
        'Oman Customs lists conformity documentation among permit conditions for imported cosmetics in scope. Send the importer the finished product identity, expected box count and proposed certificate or report before the print order. Have the forwarder check that invoice descriptions will match the approved product and the Bayan declaration.',
        'Record the supplier’s stock scent name and reference, label revision and pack configuration on the approved proof. Use it to check the first delivery and any repeat purchase.'],
    ],
    sourceIds: [omPermit, omBayan],
    nextSteps: ['Send the target use, Omani delivery city, sample size, initial quantity and proposed artwork.'],
  },
  {
    service: 'perfume-manufacturing',
    title: 'How to commission custom perfume manufacturing for Oman',
    summary: 'Scope formula development, boxed pilot approval and documentation for an Omani perfume launch.',
    directAnswer: 'Split development, filling and documentation into priced stages. Approve a pilot in the intended bottle and make the Omani importer part of the document handover before accepting the commercial schedule.',
    sections: [
      ['Plan origin, filling and sale as separate decisions',
        'A Muscat brand developing a signature incense spray can ask a factory to quote an approved bulk blend and a separate finished boxed production run. Specify formulation, filling and dispatch locations for each proposal. If you plan local filling, assign the party responsible for component sourcing and final inspection.',
        'Approve a reference pilot with the actual pump and closure and specify the criteria for fill and batch labelling. Agree the number of included revisions, rights to reproduce the formula and who approves ingredient or package substitutions.'],
      ['Set the documentation deadline before production',
        'Oman Customs describes a declaration of conformity and product test evidence under its cosmetics import permit. For an overseas finished run, ask what the factory will deliver to the importer and when. Have the importer check the pathway for a bulk-input quote separately.',
        'Align the commercial invoice, consignee and manufacturer details used for Bayan with the agreed handoff. Ask your receiver to retain a pilot and a coded sample from the commercial lot for a repeat-order comparison.'],
    ],
    sourceIds: [omPermit, omBayan],
    nextSteps: ['Send the scent brief, pilot format, launch quantity and who will handle manufacturing and import responsibilities.'],
  },
];

const qaImport = 'QATAR_CUSTOMS_COMMERCIAL_IMPORT';
const qaTariff = 'QATAR_CUSTOMS_HS_GUIDE';
const kwPai = 'KUWAIT_PAI_IMPORTED_CONFORMITY';
const kwCustoms = 'KUWAIT_CUSTOMS_COMMERCIAL_ENTRY';
const bhMoh = 'BAHRAIN_MOH_COSMETICS_IMPORT';
const bhOfoq = 'BAHRAIN_OFOQ_COSMETICS_CLEARANCE';

gccFragranceSources.push(
  source(qaImport, 'Commercial importation procedures', 'Qatar General Authority of Customs',
    'https://customs.gov.qa/English/Procedures/UnifiedGuide/Pages/Importation.aspx',
    'Explains commercial entry, documents and approvals for restricted goods. It does not establish which approvals apply to a particular perfume.'),
  source(qaTariff, 'HS classification user manual', 'Qatar General Authority of Customs',
    'https://customs.gov.qa/English/Tariff/Pages/HS-Guide.aspx',
    'Explains how the tariff is organized. It does not establish the applicable code or duty for an individual shipment.'),
  source(kwPai, 'Imported conformity clearance service', 'Kuwait Public Authority for Industry',
    'https://ksm.pai.gov.kw/sites/cm/en/Pages/ImportedConformity.aspx',
    'Describes the imported conformity workflow and supporting records. It does not establish that every fragrance reference is subject to that workflow.'),
  source(kwCustoms, 'Unified Guide for Customs Procedures at First Points of Entry', 'Kuwait General Administration of Customs',
    'https://www.customs.gov.kw/Content/Files/Unified%20Guide%20for%20Customs%20Procedures%20at%20FPoE.pdf',
    'Describes commercial import procedures and declaration evidence. It does not establish clearance or a tariff for an individual shipment.'),
  source(bhMoh, 'Cosmetics licensing and import requirements', 'Bahrain Ministry of Health',
    'https://www.moh.gov.bh/OtherPages/Faq?lang=en',
    'Describes cosmetics licensing and import permit information. It does not establish that any specific product holds an import permit.'),
  source(bhOfoq, 'Customs clearance requirements for cosmetics', 'Bahrain Customs Affairs and Ministry of Health',
    'https://www.ofoq.gov.bh/pdf/Cosmetics_Detergent2021.pdf',
    'Describes clearance documents and checks for cosmetics in scope. It does not classify raw concentrates or establish that a consignment has cleared.'),
);

const qatar: Entry[] = [
  {
    service: 'fragrance-oils',
    title: 'How to source fragrance oil concentrates in Qatar',
    summary: 'Specify the concentrate, compare trial and bulk packs, and prepare a Qatar import brief.',
    directAnswer: 'For a Doha perfumery trial, specify your finished application and request the same concentrate reference for both the sample and production quote. Give the importer the technical description before agreeing a bulk shipping route.',
    sections: [
      ['Write the trial around the intended format', 'A Doha studio choosing a concentrate for a spray should test it in the intended base and record the sample reference, formulation version and result. For an oil roll-on, evaluate the intended carrier separately. Ask suppliers to quote the production amount by net weight or provide density when comparing it with a volume quote.'],
      ['Describe the goods before asking for a delivered price', 'Give the broker the concentrate description and technical documents so it can use the Qatar tariff guide to assess classification. Qatar Customs describes commercial import controls and says it may ask for Arabic translations of foreign documents. Confirm the consignee and quote to the workshop address, then check whether the trial courier can also handle the commercial pack.'],
    ],
    sourceIds: [qaImport, qaTariff],
    nextSteps: ['Specify the end use, sample size, production quantity and Doha-area receiving address.'],
  },
  {
    service: 'wholesale-perfumes',
    title: 'How to buy original branded perfume wholesale in Qatar',
    summary: 'Compare original retail cases for Qatar using exact barcode, saleable units and delivered cost.',
    directAnswer: 'Compare domestic and imported stock using the exact boxed retail SKU. Ask your Qatar importer to confirm declaration details and any applicable approval before paying for an overseas case.',
    sections: [
      ['Replenish by boxed SKU', 'A Doha retailer should ask bidders to quote the same concentration, fill, barcode and retail presentation. Separate testers and gifts from saleable stock. Ask the seller for a sample invoice description and its available provenance records, then divide the total delivered cost by the retail units you can sell.'],
      ['Assign the commercial import file', 'Qatar Customs identifies importer eligibility evidence and approvals for restricted goods in its commercial import guidance. Have the importer check the tariff entry for the finished fragrance and confirm what the broker needs for that route. Match batch markings at receiving and document substitutions or damaged cases before breaking cartons for distribution.'],
    ],
    sourceIds: [qaImport, qaTariff],
    nextSteps: ['Provide exact barcodes, case quantities, delivery city and replenishment deadline.'],
  },
  {
    service: 'white-label-perfume',
    title: 'White-label perfume sourcing for Qatar brands',
    summary: 'Approve a ready-made scent, stock glass and artwork for a Qatar retail or gifting project.',
    directAnswer: 'Choose an existing fragrance and a standard bottle, then request a filled proof with your proposed branding. Confirm who reviews the pack and handles the applicable Qatar import documents before ordering decoration.',
    sections: [
      ['Cost the event order and the reorder separately', 'A Lusail hospitality team can request a small stock spray for a launch and a second quote for branded retail packaging. Ask whether decorated cartons and applied labels have different minimums. Inspect the label position, readable type and sprayer on the filled proof, then document which packaging components can be repeated.'],
      ['Prepare the importer brief from the finished proof', 'Share the intended use, ingredients documentation available from the supplier and carton images with the local reviewer. Qatar Customs describes approvals for restricted goods and the possibility of Arabic translations for customs documents. Have the broker classify this exact finished presentation before the goods and artwork are invoiced together.'],
    ],
    sourceIds: [qaImport, qaTariff],
    nextSteps: ['Send the stock scent brief, bottle size, artwork status, sales channel and initial quantity.'],
  },
  {
    service: 'perfume-manufacturing',
    title: 'How to commission custom perfume manufacturing for Qatar',
    summary: 'Price development, pilot approval and technical handover for a custom perfume destined for Qatar.',
    directAnswer: 'Agree who controls the formula, how many revisions are included and who checks the technical file in Qatar. Approve a filled pilot before fixing a commercial production and delivery schedule.',
    sections: [
      ['Plan final filling before signing the development quote', 'A Qatar founder can compare a factory-filled retail spray with a bulk blend sent to a local filler. Price development separately from filling and packaging, and have the pilot evaluated in the production bottle. Specify which party can reproduce the formula and which substitutions require written approval.'],
      ['Distinguish the shipments in the broker brief', 'Use separate descriptions and supporting records for the proposed bulk blend and finished boxed product. Qatar Customs provides a tariff reference and commercial entry guidance. Ask the broker to review both offers and any approval requirements, then add batch identification and technical handover to the factory acceptance terms.'],
    ],
    sourceIds: [qaImport, qaTariff],
    nextSteps: ['Share your formula brief, pilot format, filling location, launch quantity and importer responsibilities.'],
  },
];

const kuwait: Entry[] = [
  {
    service: 'fragrance-oils',
    title: 'How to source fragrance concentrates for Kuwait perfumery',
    summary: 'Compare concentrate performance, pack sizes and import evidence for a Kuwait workshop.',
    directAnswer: 'Give the supplier your intended formulation and ask for a coded trial and a separate net-weight bulk quote. Ask the Kuwait consignee to check the exact concentrate against its customs and conformity procedures before dispatch.',
    sections: [
      ['Compare the material used in the trial', 'A Kuwait City perfumer developing an amber accord can record the concentration and elapsed evaluation times in the production base. Ask the supplier which bulk pack corresponds to the trial code. Have the supplier state whether the item is an input for further manufacture or a finished wearable oil.'],
      ['Agree how the workshop will receive it', 'Give the broker the safety data, intended end use, package details and invoice description. Kuwait’s published customs guide supplies the entry framework, and PAI describes an imported conformity service for goods in scope. Ask the buyer’s liaison to determine whether that service applies before adding overseas freight to the order.'],
    ],
    sourceIds: [kwPai, kwCustoms],
    nextSteps: ['Send the base, evaluation quantity, replenishment target and Kuwait receiving postcode.'],
  },
  {
    service: 'wholesale-perfumes',
    title: 'How to source original perfume cartons wholesale in Kuwait',
    summary: 'Check the exact retail presentation, batch evidence and costs for branded perfume resale in Kuwait.',
    directAnswer: 'Request a barcode-level list and sealed retail quantities, then compare domestic stock with an import quote delivered to the same receiving point. Have the Kuwait importer check any clearance requirements for the exact assortment.',
    sections: [
      ['Keep variant and packaging differences visible', 'A Salmiya buyer can compare two quotes for a boxed 50 ml spray by asking for front and barcode photos and the number of saleable bottles per case. Request invoices and batch identifiers. Set a written rule for tester substitutions, cancelled lines and cartons that arrive with torn retail packaging.'],
      ['Make a separate cost line for the border and local handoff', 'Use Kuwait’s customs guide to brief the broker. PAI’s imported conformity service describes the clearance workflow and inspection material for goods it covers. Have the importer confirm applicability for each retail variant before booking freight and quote the final store delivery alongside the domestic alternative.'],
    ],
    sourceIds: [kwPai, kwCustoms],
    nextSteps: ['Send an assortment sheet with EAN, concentration, size, sealed retail units and the Salmiya or other delivery point.'],
  },
  {
    service: 'white-label-perfume',
    title: 'White-label perfume sourcing for Kuwait brands',
    summary: 'Approve a ready-made scent and branded pack with a Kuwait buyer before commissioning print.',
    directAnswer: 'Choose a stock scent and bottle, then price labels and cartons by design. Give the importer the final mock-up early so it can identify the clearance evidence connected to the exact pack.',
    sections: [
      ['Price a small first run and one realistic reorder', 'A Hawalli gifting business can request two scents in the same glass and compare one common carton with a separate art file per scent. Ask who holds excess components and whether the scent reference and decoration will be available for a repeat order. Use the filled proof to check the label on the actual glass.'],
      ['Assign the approvals before print', 'Give the Kuwait business the final bottle and carton proofs and supplier product records. Have its broker check the customs description and whether any PAI imported conformity documents apply. Record who approves the artwork, books clearance and pays if printed packs need to change.'],
    ],
    sourceIds: [kwPai, kwCustoms],
    nextSteps: ['Send the stock scent, bottle format, design count, first and repeat order estimates and Kuwait retail channel.'],
  },
  {
    service: 'perfume-manufacturing',
    title: 'How to commission custom perfume manufacturing for Kuwait',
    summary: 'Specify formula rights, pilot acceptance and importer handover for a Kuwait launch.',
    directAnswer: 'Split the quotation into development, pilot, filling and pack costs. Decide who controls the formula and require the manufacturer to deliver agreed records to the Kuwait importer before the first commercial shipment.',
    sections: [
      ['Use the pilot to test the manufacturing agreement', 'A Kuwait City founder commissioning a woody extrait should define revision rounds and approve the pilot in the intended pump and bottle. Agree how factory substitutions are reported and whether a second plant can reproduce the blend. Identify who controls retention samples and output specifications.'],
      ['Schedule documentary sign-off alongside production', 'Have the customs broker compare the entry documentation for bulk blend and finished products if both production options are under consideration. PAI’s service explains how in-scope imported goods can obtain conformity clearance. Add a deadline for required supplier records so the pilot and paperwork can be approved before production release.'],
    ],
    sourceIds: [kwPai, kwCustoms],
    nextSteps: ['Provide the scent brief, intended filling location, batch size, pilot criteria and the Kuwait receiving party.'],
  },
];

const bahrain: Entry[] = [
  {
    service: 'fragrance-oils',
    title: 'How to source fragrance concentrates in Bahrain',
    summary: 'Compare matched trials and commercial concentrate packs for a Bahrain formulation project.',
    directAnswer: 'Request the oil’s intended application and test a coded trial before committing to the bulk pack. Have the Bahrain importer confirm whether the exact item enters as a formulation input or a finished cosmetic.',
    sections: [
      ['Compare oils at the dose your formula needs', 'A Manama maker can trial two woody concentrates in the same perfume base and record which concentration meets the brief at drydown. Ask the supplier to identify the replenishment grade, batch availability and net contents so you can compare usable cost per run.'],
      ['Sort the product identity before booking freight', 'Bahrain’s Ministry of Health and OFOQ publish cosmetics permit and clearance guidance. Give the importer the actual description and safety data before it checks whether that pathway applies to the concentrate. Ask for trial and repeat pack quotes to the workshop, with separate terms for clearance and inland delivery.'],
    ],
    sourceIds: [bhMoh, bhOfoq],
    nextSteps: ['Send the formulation purpose, Bahrain delivery address, sample reference and bulk quantity.'],
  },
  {
    service: 'wholesale-perfumes',
    title: 'How to source original branded perfumes wholesale in Bahrain',
    summary: 'Compare local and imported original retail cases with the exact SKU and Bahrain clearance evidence.',
    directAnswer: 'Order by retail barcode and sealed saleable units. Ask the Bahraini importer to identify the relevant cosmetics licensing or release records for each incoming brand and presentation.',
    sections: [
      ['Make Bahrain warehouse quotes comparable', 'A Riffa retailer can compare a domestic refill order with a mixed case from another Gulf market using the identical concentration, barcode, net fill and number of sealed boxes. Confirm invoice wording, lot records and who pays for units the warehouse rejects. Price testers and gift bundles separately.'],
      ['Match the imported carton to its permit records', 'The Bahrain Ministry of Health identifies manufacturer, origin and product names among cosmetics permit information, and OFOQ publishes clearance requirements. Ask the importer to review the actual finished SKU against the applicable documentation before reserving the shipment. Link the arrival lot to the invoice for later stock checks.'],
    ],
    sourceIds: [bhMoh, bhOfoq],
    nextSteps: ['Share the boxed SKU list, sellable quantities, invoice currency and Bahrain receiving location.'],
  },
  {
    service: 'white-label-perfume',
    title: 'White-label perfume sourcing for Bahrain brands',
    summary: 'Price an existing scent and branded stock pack for a Bahrain hospitality or retail launch.',
    directAnswer: 'Choose a ready-made scent and stock packaging, then review the filled proof with the Bahrain party that will handle import paperwork. Get pricing by scent and decorated component before ordering the first run.',
    sections: [
      ['Test the stock pack in its intended setting', 'A Muharraq hospitality buyer can choose a travel spray for a named house fragrance and request separate pricing for a retail carton. Ask for a proof with the label in place and verify fit, readability and sprayer function. Estimate a second run using actual component lead times.'],
      ['Reconcile the printed product name with the import file', 'Bahrain’s Ministry of Health lists product names, manufacturing company and country of origin among permit information. Have the responsible business check the chosen commercial presentation and the OFOQ clearance records before approving final print. Record who holds unused labels and who checks a packaging revision.'],
    ],
    sourceIds: [bhMoh, bhOfoq],
    nextSteps: ['Send the stock scent, fill, artwork versions, initial quantity and customer use in Bahrain.'],
  },
  {
    service: 'perfume-manufacturing',
    title: 'How to commission custom perfume manufacturing for Bahrain',
    summary: 'Set formula handover, pilot release and product records for a custom Bahrain perfume range.',
    directAnswer: 'Define your scent brief and the files the factory must provide. Approve an actual production-format pilot and have the Bahrain importer check the application and clearance trail before the first batch ships.',
    sections: [
      ['Tie the factory quote to a repeatable pilot', 'A Manama founder can set a target fill and boxed cost for an incense-led spray, then quote development separately from production. Set the approval process for the actual pump and bottle, retained pilot, formula version and any later substitutions. Include who can access the formula to commission a reorder.'],
      ['Agree who owns the production and import records', 'Align factory identity, origin and product naming with the information the Bahrain Ministry of Health lists for cosmetics import permits. Have the importer confirm the supporting records needed for the OFOQ release and set a deadline for the factory to provide them. Evaluate any local-filling alternative as a distinct product and supply route.'],
    ],
    sourceIds: [bhMoh, bhOfoq],
    nextSteps: ['Send the development brief, proposed factory, final filling plan, quantity and party handling Bahrain import records.'],
  },
];


export function makeArticles(country: string, entries: Entry[]): Article[] {
  const parent = `buying/in/${country}`;
  return entries.map(({ service, sections, ...entry }) => {
    const draft = gulfDrafts[`${parent}/${service}`];
    if (draft && draft.sections.length !== sections.length) throw Error('Review Arabic sections for ' + parent + '/' + service);
    return {
    ...draft,
    ...(draft ? {
      reviewerAr: 'فريق تحرير دليل العود',
      reviewMethodAr: 'تستند النسخة الإنجليزية إلى المراجع المذكورة. الصياغة العربية قيد المراجعة التحريرية.',
      limitationsAr: 'تختلف متطلبات المنتج والنقل بحسب المادة والعبوة والمسار. راجع الجهات المختصة والناقل قبل تأكيد الطلب.',
    } : {}),
    ...entry,
    slug: `${parent}/${service}`,
    h1: entry.title,
    kind: 'destination',
    state: 'reviewed',
    sections: sections.map(([heading, ...body], i) => ({ heading, body, ...draft?.sections[i] })),
    parent,
    reviewer: 'OudGuide editorial review',
    reviewedOn: checkedOn,
    reviewMethod: 'Checked the sourcing workflow against the cited notification, conformity or customs guidance.',
    limitations: 'Confirm the classification, local filing requirements and carrier acceptance for the exact goods and route.',
    related: [
      { slug: parent, label: 'Destination oud buying guide', labelAr: 'دليل شراء العود في البلد' },
      ...entries.filter((candidate) => candidate.service !== service).map((candidate) => ({
        slug: `${parent}/${candidate.service}`,
        label: candidate.title,
        labelAr: gulfDrafts[`${parent}/${candidate.service}`]?.titleAr,
      })),
    ],
    };
  });
}

export const gccFragranceSourcingArticles = [
  ...makeArticles('saudi-arabia', saudi),
  ...makeArticles('oman', oman),
  ...makeArticles('qatar', qatar),
  ...makeArticles('kuwait', kuwait),
  ...makeArticles('bahrain', bahrain),
];
