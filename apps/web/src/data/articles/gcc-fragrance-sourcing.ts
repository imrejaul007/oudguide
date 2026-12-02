import type { Article, ArticleSource } from './types.ts';

const checkedOn = '2026-12-02';
const saNotification = 'SFDA_COSMETIC_GHAD_NOTIFICATION';
const saCustoms = 'ZATCA_COMMERCIAL_IMPORT_INSTRUCTIONS';
const omPermit = 'OMAN_CUSTOMS_COSMETIC_PERMIT';
const omBayan = 'OMAN_CUSTOMS_BAYAN_DECLARATION';
const saRaw = 'SFDA_COSMETICS_RAW_MATERIAL_CLEARANCE';

function source(id: string, label: string, publisher: string, url: string, scope: string): ArticleSource {
  return { id, label, publisher, url, scope, retrievedOn: checkedOn, kind: 'regulatory' };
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

type Entry = Pick<Article, 'title' | 'summary' | 'directAnswer' | 'sourceIds' | 'nextSteps'> & {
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

function makeArticles(country: string, entries: Entry[]): Article[] {
  const parent = `buying/in/${country}`;
  return entries.map(({ service, sections, ...entry }) => ({
    ...entry,
    slug: `${parent}/${service}`,
    h1: entry.title,
    kind: 'destination',
    state: 'reviewed',
    sections: sections.map(([heading, ...body]) => ({ heading, body })),
    parent,
    reviewer: 'OudGuide editorial review',
    reviewedOn: checkedOn,
    reviewMethod: 'Checked the sourcing workflow against the cited notification, conformity or customs guidance.',
    limitations: 'Confirm the classification, local filing requirements and carrier acceptance for the exact goods and route.',
    related: [
      { slug: parent, label: 'Destination oud buying guide' },
      ...entries.filter((candidate) => candidate.service !== service).map((candidate) => ({
        slug: `${parent}/${candidate.service}`,
        label: candidate.title,
      })),
    ],
  }));
}

export const gccFragranceSourcingArticles = [
  ...makeArticles('saudi-arabia', saudi),
  ...makeArticles('oman', oman),
];
