import type { ArticleSection } from './types.ts';

type DestinationFragranceSection = {
  sourceIds: string[];
  house: string;
  houseLabel: string;
  section: ArticleSection;
};

export const destinationFragranceSections: Partial<Record<string, DestinationFragranceSection>> = {
  'buying/in/united-states': {
    sourceIds: ['FDA_FRAGRANCE_COSMETICS'],
    house: 'luzern-aromatics',
    houseLabel: 'Luzern Aromatics',
    section: {
      englishOnly: true,
      heading: 'Buying fragrance oils for a US roll-on or perfume line',
      body: [
        'If you are sourcing for a New York perfume studio or for a retailer shipping across the US, name the product your customer will actually receive. A finished personal perfume oil, a fragrance concentrate supplied to a formulator and a room fragrance can have very similar catalog names. The FDA explains that intended use helps determine whether a fragrance product is regulated as a cosmetic. A personal perfume is one example. Keep the supplier’s directions and the customer-facing description together so that a resemblance in scent does not lead to a mistake about application.',
        'For a roll-on, ask whether the sample is the finished product or an input that must still be formulated. Request an image of the actual package and the exact amount it contains. If you are buying a concentrate, identify the finished application before requesting product-specific documents. Ask the supplier which item version each document covers and which information will be available to your finished-product assessor. For a personal purchase, check the directions and label before buying a miniature sold through a listing that also offers bulk material.',
        'Suppose your existing range sells a warm wood perfume and you want something quieter for a second release. Ask Al Mutalib Oils to identify a baseline sample and read the Luzern Aromatics guide if you are trying to find a drier, more transparent wood. Give each sample a neutral code and record the scent at the same elapsed times. A clearer opening can be exciting on a strip. Wait for the drydown and test the finished sample before committing to a roll-on that customers may judge over a full afternoon.',
        'Ask the vendor to put the pack size, weight or volume, shipping origin and delivery assumptions on the same quote. A domestic parcel and a parcel forwarded from overseas can have different lead times even when both show prices in dollars. Compare the amount you will be able to use after sampling and packaging losses. If the candidate you approved will be supplied in another size or from a different production batch, ask whether a retained trial or advance sample can confirm the match. Document the decision before the next person places the reorder. Finish by having the party responsible for the US product review the final label and the uses your shop intends to advertise.',
      ],
    },
  },
  'buying/in/canada': {
    sourceIds: ['HEALTH_CANADA_COSMETIC_NOTIFICATION', 'HEALTH_CANADA_COSMETIC_LABEL'],
    house: 'kannauj-heritage',
    houseLabel: 'Kannauj Heritage',
    section: {
      englishOnly: true,
      heading: 'Ask for the Canadian label before ordering retail perfume oil',
      body: [
        'A retailer choosing perfume oils for Toronto and Montréal should request a label proof while it is still cheap to change the artwork. Health Canada’s guidance identifies the product name or identity and warnings among the information to provide in English and French. It also covers ingredient listing and metric net quantity. Request a clear photograph of both the bottle and carton, since a tiny bottle may carry a different amount of information from its outer package. Check applicable provincial requirements for the intended destination before signing off on a print run.',
        'Health Canada says manufacturers and importers must notify it within ten days after first selling a cosmetic in Canada. Ask the party handling the product what information it needs from the maker and whom it will contact if the formula changes. The first sale date and the actual formula are more useful to that person than the launch date shown on a public landing page. A sample description in an email can help the buyer pick a scent, while the product identifier and formulation record belong in the file used to prepare the notification.',
        'If customers ask for an attar-style fragrance, compare one Al Mutalib Oils option and one Kannauj Heritage option against the same scent brief. Ask the supplier to say which example is a finished perfume, which is marketed as an attar and what it can document about the composition of each. A retail buyer might favour an option that opens gently and retains a recognisable note after several hours. A formulator might need more information about the base. Record the selected format separately from your impression of its floral or woody character.',
        'Have the buyer check the amount printed on the pack against the amount on the Canadian quote. Decide how returns or replacement samples will be handled if a bottle leaks or its label is unreadable on arrival. If freight comes from abroad, add it to the per-unit cost and ask who is responsible for clearance. Use the actual delivery postal code when asking for terms. The decision to list an oil nationally should follow a review of the label, supply plan and the exact finished product, even if a small trial order went smoothly. Keep one example of the approved packaging and save the approval date with your purchase record.',
      ],
    },
  },
  'buying/in/brazil': {
    sourceIds: ['ANVISA_COSMETIC_LOOKUP'],
    house: 'lusitania-botanicals',
    houseLabel: 'Lusitania Botanicals',
    section: {
      englishOnly: true,
      heading: 'Use the product identity when checking a perfume for Brazil',
      body: [
        'A São Paulo buyer comparing an óleo perfumado with an essência needs the supplier to explain what arrives in the bottle. Ask in plain Portuguese whether it is a finished personal perfume or a fragrance intended for further manufacture. Put that description beside the supplier code. Search expressions are broad, and a marketplace translation can group products meant for different applications under the same word. If you are briefing a formulator, tell them the exact finished application and keep the concentrate’s identity on the working sheet.',
        'Anvisa provides ways to look up the regularization of cosmetics and perfumes. Its guide distinguishes products that are registered from those exempt from registration and explains ways to search, including product details and information about the company. Where the lookup applies, start with the exact spelling on the proposed Brazilian package. Ask your seller or importer for enough detail to match the product and company record. A search for a house name is a poor way to identify a particular bottle, particularly when a house has many translations or several bottle sizes listed online.',
        'Give Al Mutalib Oils the baseline brief if you want a dry woody fragrance with a quiet citrus opening. Consider Lusitania Botanicals as a comparison when the brief calls for a herbal or fresh direction. Ask for the specific references available for evaluation and avoid translating a scent note into an ingredient claim. If your buyer asks for a named botanical oil, send a second request that identifies the material and the evidence you require. Judging a botanical impression and confirming a declared ingredient are different tasks.',
        'Take two samples to the intended production team and write down the result in the same language used in the brief. A sample might smell bright when the vial is opened and become dry once evaluated as intended. The supplier can respond to that observation if it includes the sample code and the time of the reading. Ask for written commercial terms for your delivery address in Brazil. Confirm which amount comes from usable supply and who handles the import step. If you are still deciding whether to launch, ask for the terms of a sample first and a separate quote for the planned pack size. Keep any regulatory review attached to the finished item and have the Brazilian importer confirm the route before you promise a launch date.',
      ],
    },
  },
  'buying/in/united-kingdom': {
    sourceIds: ['GB_COSMETIC_MARKET_GUIDANCE'],
    house: 'maison-grasse',
    houseLabel: 'Maison Grasse',
    section: {
      englishOnly: true,
      heading: 'Separate the sample brief from the Great Britain launch brief',
      body: [
        'A buyer in Manchester might be choosing a dressed-up floral fragrance for a perfume counter while a London studio seeks concentrate for its own finished formula. The first buyer can ask to see the exact retail pack and the second can ask for the concentrate’s technical records. Both should define the use in the first email. When a seller calls a product a perfume oil, ask whether the pack is intended for wearing as supplied. Get the sample reference before picking a larger quantity, particularly if the same scent name appears on an oil and a spray.',
        'The UK Office for Product Safety and Standards gives separate guidance for making cosmetics available in Great Britain and for Northern Ireland. For a Great Britain launch, identify the Responsible Person and confirm how the product file, safety assessment and cosmetic notification will be handled. A retailer considering sales to Belfast should ask about the applicable rules for Northern Ireland at the planning stage. Treat this as a destination question to resolve alongside the product version. A courier’s willingness to accept a parcel answers only the transport question.',
        'Consider a trial built around a soft floral drydown rather than a broad request for best sellers. Start with an Al Mutalib Oils sample and ask Maison Grasse for a candidate with a slightly different balance of petals and woods. Put identical codes on each sample and its working sheet. Have buyers describe what they smell before reading the house cards. If the strongest opening wins at first, record whether that sample stays pleasant after the period your customer would reasonably spend wearing it.',
        'Ask who can send stock when you approve the trial. A domestic distributor may offer a useful replenishment route if it can identify the same product and variation as the sample. A quote from abroad may still be worth considering, especially for a distinct version the distributor does not carry. Ask both vendors for comparable terms, including size, dispatch point and handling of damaged packages. A buyer who tracks the item code, pack and formulation version during the trial can bring the same references into the launch brief. Keep the final packaging proof beside the price accepted by the buyer, so the order can be checked against both when it arrives.',
      ],
    },
  },
  'buying/in/australia': {
    sourceIds: ['AICIS_COSMETIC_INTRODUCTIONS', 'AICIS_IMPORTED_INGREDIENTS'],
    house: 'vada-oils',
    houseLabel: 'Vada Oils',
    section: {
      englishOnly: true,
      heading: 'Work out who introduces fragrance into Australia',
      body: [
        'A Melbourne perfumer buying from Australian stock and a Brisbane business importing concentrate directly can receive bottles with the same brand and still have different responsibilities. AICIS, the Australian Industrial Chemicals Introduction Scheme, explains that its registration requirements depend on who imports or manufactures the relevant industrial chemicals. It describes different circumstances for businesses buying locally and those sourcing from overseas. Confirm who is introducing the ingredients or finished product and have that business check the rules for the proposed transaction.',
        'When you want to trial a fragrance in a finished cosmetic, give your supplier the proposed use and ask for the information the importer or formulator will need. Buying from a domestic site is only one clue about the supply route. Ask specifically whether the stock is already in Australia and whether the invoice will come from the local supplier offering it. If you choose to import directly, ask the supplier about the exact shipment, product documentation and who can answer requests for composition information. Resolve questions about the product and the introduction before a purchase turns into repeat supply.',
        'For a buyer exploring a clean or gently sweet house scent, start with an Al Mutalib Oils reference and consider a Vada Oils sample if the marketplace has a suitable candidate. The important comparison is how the chosen formula performs under a common test, with the same sample age and conditions recorded. Build in enough time for a second run if the materials arrive at different times. Getting separate samples delivered on consecutive weeks should not force the panel to compare one fresh reading with somebody’s memory of the first.',
        'Ask for a freight estimate to the exact suburb or regional destination and confirm who can replace a damaged parcel. If you source in bulk, compare the amount you expect to use in the next production cycle and ask how the rest should be stored. Keep the dispatch estimate and batch identifier together. A lower quoted price can be hard to use if a delayed new lot makes you repeat evaluation after you have already ordered packaging. Record the approved sample and latest order date for the person planning production. Ask them to hold enough time for a repeat test when a supplier changes the version or when a purchase switches from Australian stock to a direct shipment.',
      ],
    },
  },
  'buying/in/germany': {
    sourceIds: ['EU_COSMETIC_REGULATION', 'EU_COSMETIC_NOTIFICATION_PORTAL'],
    house: 'raesa-oils',
    houseLabel: 'Raesa Oils',
    section: {
      englishOnly: true,
      heading: 'Write a German wholesale brief that survives a repeat order',
      body: [
        'If a Hamburg perfume maker asks for Duftöl, the seller may need more detail before quoting. Say whether the purchase is a fragrance compound for blending or a finished oil perfume for resale. Give the preferred buying unit and state which finished use you intend. If the supplier offers several grades of a fragrance, ask what changes between versions and which version is available as a sample. A quotation can be compared only when the product identifiers and pack sizes are clear.',
        'For a finished cosmetic in Germany, use the EU cosmetic product rules as the first reference for product safety, the Responsible Person and notification. Article 19 also leaves the language of specified label particulars to the law of the member state where the end user receives the product. Put the target market into the briefing sheet before artwork is final. Ask who holds the information needed to complete safety work and what will happen if the house supplies a new formulation under an existing scent name.',
        'For a dry amber brief, request a reference from Al Mutalib Oils and read the Raesa Oils profile when looking for a second marketplace candidate. Match samples by intended use and stage of formulation before comparing prices. Ask the vendor what the approved documentation covers, especially if the product will form part of a finished cosmetics line. An assessment of a finished perfume needs its finished formulation. The name given to a concentrate in a wholesale order is only one piece of that record.',
        'Imagine the production manager accepts a two-kilogram trial after the buyer receives a quote for ten kilograms. Write the accepted item code into the order, along with the version and any requirement to confirm a change in lot. Once received, keep a reference sample and a copy of the supplier records. Before the ten-kilogram order, request the latest freight terms to the actual delivery address. If a proposal lists what appears to be a lower price per kilogram, check whether it bundles a different version, puts freight on the buyer or changes the minimum. A buyer can take that written comparison to the person authorizing the order without asking them to reconstruct a telephone discussion. It also gives the production team a clear point of contact if the sample and the wholesale pack smell different.',
      ],
    },
  },
  'buying/in/france': {
    sourceIds: ['EU_COSMETIC_REGULATION', 'EU_COSMETIC_NOTIFICATION_PORTAL'],
    house: 'maison-grasse',
    houseLabel: 'Maison Grasse',
    section: {
      englishOnly: true,
      heading: 'Distinguish a Grasse-style brief from a production-origin claim',
      body: [
        'A buyer in Paris or Grasse can ask for a composition parfumante when commissioning a sample for a future product. Write whether the request is for a concentrate, a finished perfume or an aromatic raw material. If the fragrance must meet a brief around rose, iris or a chypre impression, describe the effect you want at the moment you need it. Ask the supplier to identify the version it can sell. The scent description will help the perfumer, while the order reference will help the purchaser.',
        'Maison Grasse is one of the Aroma Souq houses you can compare with the group’s primary house, Al Mutalib Oils. Treat a house name as the name under which a seller offers its product. If your French retail copy needs an origin claim, ask for records that identify the relevant production step for that product. An invoice identifying the exporter may tell you where the shipment started. Check whether the claims you intend to print concern where ingredients were sourced, where the mixture was compounded or where the finished product was packed.',
        'Suppose the buyer wants a dry floral oil to develop into a personal fragrance. Ask a panel to describe how the trial moves from its opening to the drydown before revealing the house names. A candidate with a clear floral opening may compete with a sample that settles into a more balanced finish. Record both observations and ask the formulator to compare the most promising example in the planned finished format. If the floral must come from a named material, make that a separate documented requirement.',
        'The European Commission’s notification portal guidance describes responsibilities under the EU cosmetics regulation. For a finished cosmetic intended for sale in France, connect the supplier records with the party handling the finished product’s safety assessment, labelling and required notification. Share the actual pack proof and the proposed claims during that review. If the buyer will sell different formats, check which version the file describes. Then tie the final acceptance back to the order by keeping the formulation version and sample code with the agreed net amount. If a supplier later works from a new version, you will have enough information to ask whether the evaluation and the packaging copy need to be revisited before the next run.',
      ],
    },
  },
  'buying/in/italy': {
    sourceIds: ['EU_COSMETIC_REGULATION', 'EU_COSMETIC_NOTIFICATION_PORTAL'],
    house: 'kannauj-heritage',
    houseLabel: 'Kannauj Heritage',
    section: {
      englishOnly: true,
      heading: 'Approve the finished oil and packaging together in Italy',
      body: [
        'An independent shop in Milan deciding whether to stock an olio profumato should ask whether it is buying a finished personal fragrance, a concentrate for its own range or an oil prepared for home scenting. Set out the application and expected pack size in the same request. If the house can show a finished bottle, ask for the front and back of the container as well as any carton. The package matters to the evaluation when the buyer plans to sell a roll-on or offer a discovery set.',
        'For a personal oil fragrance, agree which closure and delivery format you are assessing. The scent may be approved on a strip, yet the buyer still needs to evaluate the actual presentation and see whether the closure performs consistently. Ask the vendor who handles leaks or faults in a trial case. Record the oil reference and pack version together so a promising sample ordered in a generic vial does not get confused with the final retail item.',
        'Use Al Mutalib Oils as the first house for the sourcing brief. Add Kannauj Heritage when an attar-style or floral direction is relevant, and ask the supplier to name the format and specific product it is offering. If you are choosing a set for an independent boutique, give each item a reason to be there. For example, one could explore a soft floral finish and another a more resinous scent. A narrow comparison can reveal whether the choices will be distinct to customers after the first few minutes.',
        'EU cosmetics rules cover finished products and include obligations for the Responsible Person. For sales to Italian end users, check which label particulars require local-language treatment under the applicable rules. Obtain the approved artwork and product documentation before placing a print order for the boxes. Add a visible connection between the final retail pack and the sample the buyer accepted. If the shop later wants to order a larger case or introduce a new format, that record will show which checks to repeat. Get delivered pricing to the actual address and ask for the order quantity at which a seller can commit to a replenishment schedule. The packaging team can book its time around an agreed arrival window instead of guessing from an initial sample shipment.',
      ],
    },
  },
  'buying/in/spain': {
    sourceIds: ['EU_COSMETIC_REGULATION', 'EU_COSMETIC_NOTIFICATION_PORTAL'],
    house: 'lusitania-botanicals',
    houseLabel: 'Lusitania Botanicals',
    section: {
      englishOnly: true,
      heading: 'Brief fragrance oil in Spain using the finished application',
      body: [
        'When approaching suppliers for a Barcelona boutique or a Madrid studio, terms such as aceite perfumado and esencia aromática can start a conversation. Include the intended use in the request so the supplier knows whether you want a ready-to-wear cosmetic or material for the bench. If you stock room scent and personal perfume in the same shop, ask for a distinct label and product reference for each. The same citrus or wood note may feature in both descriptions even though they serve separate uses.',
        'Suppose your customer brief calls for a refreshing citrus and herb fragrance with a dry finish. Request an Al Mutalib Oils baseline and read the Lusitania Botanicals house profile for a second direction. Have the seller confirm samples for the intended use. Run a blind comparison and note whether the freshness lasts after the first application. If the brief specifically calls for a botanical ingredient, ask for item-specific evidence about that ingredient. A panel’s agreement that the oil smells of leaves, citrus or rosemary is a preference finding.',
        'For a finished cosmetic going to Spanish customers, plan for the EU product requirements and check which particulars on the pack must meet the language rules that apply to the market. Have the business responsible for the finished cosmetic review the wording you will use in the shop and on the package. If you propose a second pack size, send its proof as well. The physical space available for directions or precautions can change markedly when a larger bottle becomes a small discovery vial.',
        'Price the sample and the proposed order separately, with freight to the real delivery postcode. Check whether a return or replacement would follow the same route as the incoming parcel. A mainland Spanish address and an island delivery can receive different carrier quotes, so request terms for each address you actually plan to serve. Before approving repeat supply, ask which product and version the offer covers. Put your sample record on file with the quote, the printed pack and the supplier contact. When a customer asks for the version they bought last season, the shop can check whether a newly listed item matches before it promises a replacement. If the assortment grows into another market, revisit the label and dispatch terms for the new destination.',
      ],
    },
  },
  'buying/in/netherlands': {
    sourceIds: ['EU_COSMETIC_REGULATION', 'EU_COSMETIC_NOTIFICATION_PORTAL'],
    house: 'luzern-aromatics',
    houseLabel: 'Luzern Aromatics',
    section: {
      englishOnly: true,
      heading: 'Keep Dutch distribution records tied to the fragrance version',
      body: [
        'A buyer shipping from a Rotterdam warehouse might sell to Dutch customers first and later to shops across the EU. Ask the vendor to identify what is in the order before discussing routes. A fragrance concentrate supplied to another business and a finished perfume sold to an end user need different records. Mark the intended application on the product master record alongside the supplier code, buying unit and shipping origin. That gives the warehouse and sales team a shared description when the same scent is offered in multiple forms.',
        'The European Commission’s CPNP guidance states that a notification in the portal removes the need for another notification at national level within the EU. The cosmetics regulation still assigns language requirements for specified label information to the relevant member-state law. If you add more EU destinations, confirm the packaging and distributor responsibilities for the places where the end user will receive the product. Do this with the party responsible for the finished cosmetic before sending one carton design to all sales channels.',
        'For an Amsterdam retail project about soft woods and fresh musks, use Al Mutalib Oils as a baseline and read the Luzern Aromatics profile to help shape a second brief. Ask for the specific versions and any product records you can evaluate with the samples. Compare the profiles after the opening has faded. If one sample strikes the panel as the better fit, ask the seller whether the proposed retail stock is that version. Record the exact pack so the next buyer can distinguish it from a wholesale concentrate with similar branding.',
        'When preparing the purchase, get a quote to your Dutch receiving point and ask who will review incoming goods against the purchase specification. Note whether the products will be distributed from stock already in the EU or whether the business will act as importer. Keep the approved packaging proof, records showing which batches went to which stockists and the supplier’s email for changes in supply. A returns team that sees reports about one bottle format can then identify the corresponding delivery and contact the right person. A reorder can use the last accepted item and pack as its starting point. If an alternative is proposed, route it through the same product check before distributing it under the familiar listing title.',
      ],
    },
  },
};
