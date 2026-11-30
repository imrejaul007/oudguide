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
  "buying/in/switzerland": {
    "sourceIds": [
      "SWISS_COSMETIC_IMPORTS"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Buying fragrance oil for an assortment in Zürich or Geneva",
      "body": [
        "A Swiss retailer comparing suppliers should start with the intended use and the actual pack. For a finished perfume oil, ask for images of the container and outer packaging, the net amount and the directions that will accompany it. For a concentrate, ask which version is offered for formulation and who can provide information to the team preparing the finished product. The same woody scent name can appear on a sample, a concentrate and a retail bottle. Keep a separate reference for each in the purchasing system.",
        "The Swiss Federal Food Safety and Veterinary Office explains how the Cassis de Dijon principle can apply to imported cosmetics. Its guidance also addresses the languages used for safety warnings and directions where products are placed on the Swiss market. If the planned assortment will reach both German- and French-speaking customers, identify the places of sale before approving artwork. Ask the Swiss business handling the import to establish which route and records apply to the exact finished item, including when it is already sold somewhere in the EU.",
        "Start with an Al Mutalib Oils reference and consider Luzern Aromatics for a comparative brief around a soft, airy wood. If a buyer needs to advertise a Swiss manufacturing claim, ask the supplier to document the production step described by the claim. A house name is useful for keeping your sample request straight. Your claim about where a concentrate or finished bottle was made relies on records that identify the actual product and relevant production stage.",
        "In a trial for two boutiques, ask each shop to assess the same version and describe the finish before seeing the supplier name. If one shop evaluates a vial and the other tests a finished roller, record the difference and repeat the trial with matching samples before combining the results. Then request a delivered quote to each receiving point with the pack, currency and delivery terms stated. Keep the accepted sample code with the artwork proof. If replenishment will come from a different warehouse or batch, the buyer can check both the price and the product version before quoting a launch date."
      ]
    }
  },
  "buying/in/sweden": {
    "sourceIds": [
      "SWEDEN_MPA_COSMETICS",
      "EU_COSMETIC_REGULATION"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Check the Swedish product information before ordering cartons",
      "body": [
        "A buyer selecting perfume oils for Stockholm can use an online catalogue to narrow the scent brief, then ask to see the exact packs that will go on the shelf. If the order is for a roller designed to be worn, confirm it has its own directions and label. If the business needs a fragrance input for a future perfume, request the material by code and specify the intended finished application. The requirements to approve and buy the two items should be documented separately, even if the vendor uses the same profile description.",
        "The Swedish Medical Products Agency oversees cosmetics and checks whether contents and labelling comply with applicable rules. Under the EU cosmetics regulation, the language of specified label particulars follows the rules of the member state where the item reaches the end user. Ask the party responsible for the finished cosmetic to confirm the Swedish particulars on the actual packaging proof. The review should take place before ordering bottles and cartons, especially if the photographed example was designed for another market.",
        "For a clean musk brief, make Al Mutalib Oils the starting point and use the Vada Oils guide to plan a second trial if there is a suitable candidate. A first reading might favour the most obvious opening. Check the samples again on the same schedule and note whether the quieter example gives a more consistent impression in the chosen finished format. Be precise about what you tested. If a candidate has only been assessed as supplied to the lab, schedule the finished-product trial before the buyer signs the release.",
        "For a trial shared between Stockholm and Malmö, send identical coded examples and agree on the evaluation time before the parcels leave. Get each shop to record leaking or illegible packs by batch and size, alongside its observations about fragrance. That can expose a packaging problem even when the fragrance itself is well received. Confirm where a replacement would ship from and who has the accepted artwork. During a later reorder, ask whether the same closure, label and fragrance version are still available. A supplier who can answer those questions clearly gives the warehouse a way to recognise a changed item before it reaches customers."
      ]
    }
  },
  "buying/in/austria": {
    "sourceIds": [
      "AUSTRIA_AGES_COSMETICS",
      "EU_COSMETIC_REGULATION"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Coordinate the Austrian label and the perfume buyer's brief",
      "body": [
        "For a Vienna shop planning a small floral range, order an evaluation pack before promising a retail format. Ask whether the vial contains finished perfume oil or a concentrated ingredient for development. Then request the corresponding paperwork and agree on the item’s reference. A concentrate that arrives in a sample bottle can be useful on the bench, while a finished roller is evaluated as a product with its own packaging and directions. An instruction sheet from one should never be assigned to the other because the names sound alike.",
        "Austria’s Agency for Health and Food Safety reports on inspections of imported cosmetics. Its published results include problems with intended use or precautionary statements that were missing in German. For an Austrian launch, ask the business responsible for the finished item to check the applicable language particulars and safety information. Give it the actual proof for the bottle and carton. A label on a full-size tester should be checked alongside any smaller discovery format you intend to sell.",
        "Al Mutalib Oils is the primary house to use for a benchmark. For a floral brief, a buyer can consult the Maison Grasse profile and ask for a comparable variation, such as one that finishes drier or feels less powdery. Give the evaluator a specific contrast to look for over time. A clear difference on a strip may become subtle in the final product. Record the sample version, the point at which the difference was noticeable and what the team would need to reproduce it in a second test.",
        "Imagine a Vienna retailer and a Graz stockist want to share one order. Ask the seller whether both deliveries will contain the same filling and artwork. Write down what happens if one carton has a changed pack or a different batch. Have the sales team confirm the exact description printed on that format before preparing its store listing. The buyer can then compare a single consolidated shipment with two separate fulfilled orders on the basis of the real delivery and handling costs. Keep the quote, approved versions and contact details together so a shop that reorders independently can identify the same product and check any proposed change."
      ]
    }
  },
  "buying/in/belgium": {
    "sourceIds": [
      "EU_COSMETIC_REGULATION",
      "EU_COSMETIC_NOTIFICATION_PORTAL"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Plan Belgian distribution around the places where customers buy",
      "body": [
        "Consider a retailer testing perfume oil in Brussels before expanding to a second region. The first order should identify the product, format and proposed places of sale. A shop may order a complete private-label roller or pay a laboratory to turn a fragrance compound into a finished product. These are distinct projects for the purchasing team. In the first, the buyer can ask to see finished packaging. In the second, the formulator needs records that connect the input to the version eventually used.",
        "The European cosmetics regulation leaves the language of certain label particulars to member-state law. For Belgium, describe the actual sales footprint to the person working on the label and ask what language treatment applies in the places served. A label proof for a launch in Brussels may prompt different questions from an order drafted for a retailer operating in several locations. The European Commission explains that notification through CPNP removes the need for a further national notification in the EU. Keep the applicable packaging review in the launch file alongside that regulatory work.",
        "Start the shortlist with Al Mutalib Oils and consider a Lusitania Botanicals candidate if you need a brighter botanical impression beside it. Write that effect into the brief before choosing examples. A tester in a busy shop could find one scent sharper while a quieter evaluation favours the other. When interpreting the first trial, note whether that difference came from location, timing, sample version or the product itself. A repeat reading under comparable conditions can answer the narrower question about scent.",
        "When the assortment is agreed, prepare a pack and dispatch table with a row for each version you intend to sell. Give each stockist the corresponding version and an intake reference for reporting damage or a label problem. Ask the supplier when replenishments change lot and who can check an updated ingredient or safety record. If a retailer joins later, check its locations before reusing the same artwork. Agree the destination-specific quote and routing in writing. That gives the buyer a practical way to identify which customers received which product when different packs move through one warehouse."
      ]
    }
  },
  "buying/in/ireland": {
    "sourceIds": [
      "IRELAND_HPRA_RESPONSIBLE_PERSON",
      "EU_COSMETIC_REGULATION"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Assign the finished-product file before an Irish perfume launch",
      "body": [
        "An Irish independent brand evaluating a private-label perfume oil should ask the supplier to name the trial formulation and pack. If the offered sample is a concentrate, introduce the intended formulator early and tell the vendor how the sample will be used. If the product is already finished, ask for the exact presentation intended for sale and the details that will appear on its label. Both requests benefit from an order code, but the work each buyer does after receiving the sample differs.",
        "Ireland’s Health Products Regulatory Authority explains that the Responsible Person for a cosmetic has ongoing obligations, including maintaining the Product Information File. Before an Irish launch, establish who takes that role and how changes from the perfume supplier reach that person. A buyer planning to distribute a house’s retail product should ask who is already responsible for the proposed version. For a private-label product, include the relevant people in the order discussion before asking for printed packaging.",
        "For a warm amber brief, use Al Mutalib Oils as the benchmark and consider Raesa Oils as a second search direction. Tell the buyer what it should compare, such as whether the amber is soft at the end of the trial or stays sweet enough to dominate the fragrance. Set the time for the second reading before distributing samples. When the test is complete, identify the leading product by code and version so that the supplier can answer questions about a repeat batch.",
        "A Dublin buyer might receive a trial with a presentation label while the proposed retail stock is to be packed after the order. Obtain an artwork proof and a quote that identifies the route to the actual Irish destination. Agree who will be told if the oil, pack or marketing claims change between sample and order. Then ask the party handling the finished product to review those changes before launch. If the shop sells to Northern Ireland as well, identify that destination separately so the business can check the applicable arrangements for that market. Save the initial quote with the file contact and the acceptance date. A discount or a last-minute substitution can then be considered with the same records that justified the original purchase."
      ]
    }
  },
  "buying/in/india": {
    "sourceIds": [
      "INDIA_CDSCO_COSMETICS"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Quote attar, fragrance compound and finished perfume separately in India",
      "body": [
        "A buyer in Mumbai who asks for attar might receive an offer for a traditional perfume, a modern blend positioned as an attar or a concentrate for use in a separate product. Explain the intended use first and ask the supplier for its precise description. If a floral distillation or a specific receiver really matters to the purchase, make that a separate requirement and ask what can be documented for the batch. Familiar descriptions such as rose and sandalwood can help shortlist a style while leaving the actual ingredients unresolved.",
        "The Central Drugs Standard Control Organisation describes how imported cosmetics are registered and how domestic manufacturing is regulated under a different licensing structure. Before buying from overseas for a commercial project, tell the Indian importer the material, intended use and exact finished format. Ask them to establish the applicable classification and paperwork. If you are comparing a domestic sample with an imported ready-to-sell perfume, use separate columns for the amount, dispatch point and product evidence. The price alone cannot show whether the buyer is comparing the same commercial arrangement.",
        "Use Al Mutalib Oils as the primary reference for a woody or amber brief and read the Kannauj Heritage guide if you want to compare an attar-style presentation. Request the same information for each sample. Name the supplier, note whether the example is finished and save the code alongside the observed scent. If the fragrance must have a specific botanical ingredient, ask whoever supplies it to clarify that claim while the sample identity is still available.",
        "Imagine a buyer outside Delhi approves one finished trial for a small shop and sends another to the production team as a concept. Enter these as two distinct approvals so that one is never accidentally ordered as the other. Ask for pack quantities using explicit units and include the actual delivery point on both quotes. If you must compare a seller's tola offer with an offer in millilitres, ask which unit the net contents have actually been measured in. Store the result with the sample and the written purchase decision. The person ordering a second case will then know whether they are buying a ready-to-sell bottle, a concentrate or a fresh sample for product development."
      ]
    }
  },
  "buying/in/malaysia": {
    "sourceIds": [
      "MALAYSIA_NPRA_COSMETIC_NOTIFICATION"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Tie the Malaysian retail order to the notified product",
      "body": [
        "A Kuala Lumpur buyer can get better samples by saying whether the project is a personal fragrance for resale or an oil for use by a manufacturer. Ask for the product version, the pack size and the use the vendor intends for it. When dealing with a finished oil, get the photographs for the exact pack to be stocked. A group listing can be helpful for finding a scent direction, but a business needs a stable identifier for its own order and finished-product records.",
        "Malaysia’s National Pharmaceutical Regulatory Agency describes the cosmetic notification process and the responsibilities of the Cosmetic Notification Holder. A distributor planning a cosmetic launch should identify that holder early, establish which product and variants the arrangement covers and agree who will provide supporting information. Ask which supplier contact handles updates if the formula or pack changes. If one purchase order carries samples for separate uses, ask your local party to check how each should be handled before the goods move.",
        "For a brief that needs a warm woody base, put Al Mutalib Oils first and consider Raesa Oils for a second candidate. Ask the supplier to explain the difference it expects the buyer to notice. Put the samples in order of test result before disclosing names or prices. A deeper opening may impress somebody evaluating it quickly, while a softer finish can be more useful for a planned range. State which outcome matters and repeat the trial with the finished presentation where appropriate.",
        "Suppose a retailer wants to use a sample pack for buyer meetings and then distribute a larger bottle. Record the sample and proposed finished order as separate entries. Ask who is responsible for reconciling the proposed pack with the product information before sales begin. Obtain freight terms for the actual destination. If your offer covers the Klang Valley and a later order will go to Sabah or Sarawak, ask for the quote and lead time for that route instead of carrying over the first estimate. Save the final supplier contact and lot on the intake sheet. When the customer later requests the same fragrance, that sheet makes it possible to ask for the correct version and check a replacement against the right package."
      ]
    }
  },
  "buying/in/singapore": {
    "sourceIds": [
      "SINGAPORE_HSA_COSMETIC_NOTIFICATION"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Separate a Singapore perfumery trial from a retail launch",
      "body": [
        "A Singapore studio ordering a fragrance for evaluation should say whether the samples are for product development, retail assessment or another purpose. Put that on the request together with the intended finished use. A small vial can contain an ingredient that needs further work or a finished fragrance supplied in a small format. The manufacturer who receives it should know which was ordered and where to find the directions and applicable product documentation.",
        "Singapore’s Health Sciences Authority describes cosmetic notification before supply by manufacturers and importers and explains how it handles different variants. Its guidance also identifies specified circumstances when notification is not required, including certain research and development samples, while other requirements can still apply. If you intend to move from lab evaluation to a retail launch, identify which party will check the change in activity and what it needs from the supplier. Record the finished versions you intend to sell before reusing a sample order as the basis for a launch.",
        "Start with Al Mutalib Oils when building a woody or clean fragrance reference and use the Vada Oils guide to decide whether to ask for a contrasting candidate. Test whether the sample gives the intended effect under the proposed use. If you discover that one example is finished and another is a compound, ask for equivalent versions or redesign the test. Otherwise a difference in the amount or nature of material can be mistaken for a distinction in the underlying scent brief.",
        "A small business may want to sell one formulation locally and keep stock for regional enquiries. Ask the vendor for the delivery terms into Singapore and specify the exact amount taken for trials. Keep the proposed local retail stock traceable by lot, pack and item code, and treat any onward sale as a separate destination decision. The importer can then check its records when a shop asks whether the next delivery is the same version. Ask what will happen if the first trial is discontinued before the launch order. A written substitution rule can give the buyer room to evaluate an alternative before the team orders packaging or communicates a launch date."
      ]
    }
  },
  "buying/in/japan": {
    "sourceIds": [
      "JAPAN_JETRO_COSMETIC_IMPORT"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Review the Japanese retail pack before relying on an imported sample",
      "body": [
        "A shop in Tokyo planning to stock a perfume oil should first ask whether its sample is a ready-to-use fragrance or a concentrate. If the supplier can offer both, write the exact use and amount beside each reference in the purchase brief. Have the team verify what comes sealed in the package and who prepared it for sale. A bench evaluation can tell you whether a rosy finish is promising, while a finished-product evaluation can also answer questions about the dispenser, packaging and directions.",
        "The Japan External Trade Organization publishes a guide to procedures for importing cosmetics into Japan. It discusses the roles and authorisations relevant to importing for commercial sale. Identify the local party handling those procedures before treating sample delivery as evidence that finished stock can be sold. Ask for its review of the proposed retail product and packaging. Include images of every pack size and tell the reviewer whether you plan to use a Japanese-language label applied locally or packaging printed by the manufacturer.",
        "Use Al Mutalib Oils as the primary baseline and consider a Maison Grasse example for a comparative floral trial. Pick one axis for the comparison, such as how long a dry floral impression remains distinct once the opening has settled. Keep the evaluation conditions consistent and leave space on the score sheet for other observations. Those notes can help a supplier propose an alternative if the first choice is not available, especially if the person following up was absent from the original trial.",
        "A buyer sending trial examples to teams in Tokyo and Osaka should ensure both samples represent the same version and are accompanied by the same directions. Ask them to record the amount delivered, whether the closure arrived intact and the reference printed on the product. Discuss any variation before ordering, and ask the supplier which pack it can regularly replace. Get a quote for the actual dispatch route to Japan and keep the importer contact next to the formulation reference. If the same title appears again in a refreshed bottle, check whether the change is limited to presentation or also affects the contents. That decision determines which documentation and sample checks should be repeated before a new order can be approved."
      ]
    }
  },
  "buying/in/south-korea": {
    "sourceIds": [
      "KOREA_COSMETICS_ACT"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Connect the Seoul buyer and the responsible distributor",
      "body": [
        "A Seoul buyer looking at perfume oils should decide early whether it wants market-ready personal fragrance, a fragrance ingredient for a local product or samples to compare with an existing range. Ask the house to name the exact version and the purpose for which it is supplied. If you are arranging a commercial launch, tell the party handling the Korean product which formats and claims you have in mind while the brief can still be changed. The sales description, purchase specification and package artwork may come from different teams.",
        "Korea’s Cosmetics Act sets out the registration of businesses that manufacture cosmetics or conduct responsible cosmetic distribution. Work with the local business handling the proposed product to establish who takes the relevant role and what information is needed for the actual pack. A completed sample test does not answer how the finished stock will be handled. Ask the distributor to review the current rules for that item and make sure it knows whether a later order would introduce a new formulation, supplier or pack size.",
        "For an understated woody range, give Al Mutalib Oils the first brief and consider Luzern Aromatics for a second direction. Ask each supplier for the exact sample and write down how much of the opening you want to retain in the finished product. A contrast between dry and creamy woods can help a buyer choose even where both oils sound similar in translation. Repeat the promising comparison in the approved finished presentation and record the version evaluated at each stage.",
        "Suppose a shop reviews a trial at its office and will later send retail stock to several locations. Get the proposed delivery details before promising a date to staff and confirm who can replace a damaged unit. Ask the supplier for a schedule that leaves time for translation and pack review. Keep the first order tied to the item code, acceptance date and actual quantities. The distributor should be able to trace which pack went to each shop if a later delivery changes. When the team uses a description in Korean, ask the person who reviews the finished product to check that it accurately describes the use and agrees with the approved materials. This makes the description useful even if the sample and finished pack have different outward designs."
      ]
    }
  },
  "buying/in/saudi-arabia": {
    "sourceIds": [
      "SAUDI_SFDA_COSMETICS"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Prepare a Saudi perfume oil brief before requesting retail cartons",
      "body": [
        "A Riyadh shop deciding between an oud-style roller and a fragrance concentrate should ask which example will reach the customer as supplied. A vendor may offer the same fragrance direction in both formats. Tell the seller whether the buyer is putting a finished personal perfume on a shelf or sending a material to a laboratory for development. Request the exact sample code and the applicable directions. A name that evokes agarwood does not disclose whether the agreed formulation contains it, so ask separately if actual agarwood is material to the purchase.",
        "The Saudi Food and Drug Authority’s cosmetic notification guidance describes choosing the applicable regulatory pathway and using the GHAD system for cosmetics. A commercial buyer should ask its Saudi partner which product will be described in the notification and which details the maker must supply. Give that partner the proposed label and pack sizes early enough to review them. If the product changes after a trial, ask whether the documents or the proposed submission also need to change. This is easier while the carton is still a proof than after it has been printed for several branches.",
        "Ask Al Mutalib Oils for the primary sample and consider Maison Grasse for a rose-led contrast if the brief calls for one. If the aim is a woody perfume in which rose becomes noticeable midway through the wear, write that into the brief. Have testers describe the drydown without seeing the names. Once the team chooses a direction, request the actual stock reference and ask whether the version evaluated will be supplied.",
        "For a launch serving Riyadh and Jeddah, record the receiving locations separately from the intended points of sale. Ask for a quote with quantity, dispatch terms and responsibility for the import step. If a carton is damaged, the receiving team should be able to name the exact size, lot and packaging proof when it asks for a replacement. Link all three to the approval date and save the Saudi partner’s contact with the record. A later buyer will be able to tell whether an offered change affects price, the retail pack or the perfume itself."
      ]
    }
  },
  "buying/in/qatar": {
    "sourceIds": [
      "QATAR_CUSTOMS_IMPORT"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Quote Doha fragrance samples separately from the stock order",
      "body": [
        "A Doha buyer looking for a restrained signature scent should decide how the finished product will be used before comparing oils. A perfume for wearing, a concentrate used by a formulator and a product for scenting an interior can share a fragrance name. Ask the vendor to describe the delivered item in words the buyer can use on a purchase order. If the business will sell a finished oil, review the bottle and carton as well as the fragrance. If it is commissioning a blend, make the material version visible to the formulator.",
        "Qatar’s General Authority of Customs publishes import procedures covering declarations and accompanying paperwork. Give the commercial importer the item description, shipping origin and proposed invoice well before the order is ready. Ask what the importer needs to confirm the applicable requirements for that format. The documentation for a commercial order should be checked against the proposed supply, even when a sample reached Doha on a straightforward parcel service. Agree who will correct the paperwork if a supplier revises the product description just before dispatch.",
        "Start the scent trial with Al Mutalib Oils and request a Luzern Aromatics comparison if a dry wood or airy musk would help define the brief. Use the same sample presentation for both and ask people to describe when the wood becomes noticeable and whether it remains clear later. If the preferred oil came in a lab vial, ask for a finished sample before ordering retail stock. The buyer can document the approved formula and the approved pack separately while keeping them tied to the same release.",
        "When arranging a shipment to West Bay or elsewhere in Doha, give the seller the complete commercial receiving address and ask who can accept delivery. Request distinct quotes for the evaluation quantity and later order. The order might arrive at a warehouse even if samples were delivered directly to the shop. Use the receiving team’s reference on every carton so it can match the goods to the accepted quote. Save the lot and the date of receipt with the test record. If a sample or pack changes in the next offer, the purchaser can check the specific difference instead of starting from a scent name alone."
      ]
    }
  },
  "buying/in/kuwait": {
    "sourceIds": [
      "KUWAIT_PAI_IMPORTED_CONFORMITY"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Record which pack the Kuwaiti importer is reviewing",
      "body": [
        "For a Kuwait City boutique, a fragrance oil trial should answer a particular buying question. If you plan to sell a roller, check what is supplied for wearing and request the exact size and label. If you plan to take a fragrance compound to a studio, ask the vendor to identify it for that purpose and obtain the applicable records. Even when two examples are both described as amber, the terms of approval and the people who need the records can differ.",
        "Kuwait’s Public Authority for Industry describes its imported conformity service for products following that clearance route. Ask the importer to classify the offered item and establish whether that service or another procedure applies to the purchase. The supplier can help by giving a clear product description, photographs of the proposed stock and its best point of contact for supporting records. Bring those into the discussion while you are still choosing a vendor, especially if the range includes home fragrance alongside personal perfume. Each item should be identified on its own merits.",
        "Start a trial around a smooth amber base with Al Mutalib Oils. Consider a Raesa Oils option if you want to see whether a brighter opening makes the range easier to distinguish. Ask the people assessing the sample to record when both oils smell most similar and when the contrast becomes useful. Use the version they preferred to request the repeat supply quote. If the house offers a change in pack size, confirm whether the filling will remain the same and obtain the updated packaging proof.",
        "For a shop delivering around Kuwait City and an independent stockist in another governorate, request one schedule that lists each receiving point. Decide who checks the quantity and the visible product code once the cartons arrive. Ask the supplier to identify the minimum for each exact variant and the lead time for a replacement parcel. A lower line price may become less compelling if you need to buy more than you can use or have a separate freight charge for every variant. Compare all of those costs against the actual order size. Record the importer’s document review separately from the buyer’s scent decision so both approvals can be found when the next order comes up."
      ]
    }
  },
  "buying/in/bahrain": {
    "sourceIds": [
      "BAHRAIN_MOH_COSMETIC_IMPORT"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Make the Manama invoice agree with the product and manufacturer",
      "body": [
        "A Manama buyer can ask for a finished oil perfume, a fragrance compound or small samples for assessment. Start by telling the vendor which of those describes the intended order. Request the sample and quotation under the same code. If the label gives a trade name that differs from the description on the invoice, ask the seller to identify both in writing. This helps the buyer, the receiving team and the person reviewing documents recognise the same item even if they see it at different stages.",
        "Bahrain’s Ministry of Health points importers to customs clearance and prior licensing requirements and describes the information requested for cosmetic import permits, including manufacturer, origin and the products involved. Ask the commercial importer to confirm the process for the actual order. If all you have is an outer carton photograph and the house name, request the missing manufacturer and exact product information before booking freight. Confirm who can revise a mistaken invoice and who will hold the supporting records once the delivery reaches Bahrain.",
        "If the project calls for a fresh herbal opening with a gentle base, start with Al Mutalib Oils and use Lusitania Botanicals to frame a second request. Ask which product and form can be sampled. Try each under the conditions intended for the final use. Note whether the herbal impression carries through and whether any other note becomes stronger than the brief allows. If the brief asks for a particular botanical ingredient, ask about it explicitly and save the response against the sample code.",
        "Suppose an independent perfume counter wants a few bottles of a seasonal oil and a small reserve it can reorder later. Ask the vendor which exact version will be available after the trial and how it handles a new batch. Start the quote with the number of sellable units, volume per bottle, dispatch point and the confirmed receiving address. Agree how damage will be reported and what the shipper will do if the declared quantity is wrong. At acceptance, attach the packaging proof and the sample record to the purchase order. If a replacement comes later, the buyer can identify whether it matches the approved product rather than trying to reconstruct the order from a display label."
      ]
    }
  },
  "buying/in/oman": {
    "sourceIds": [
      "OMAN_CUSTOMS_COSMETIC_IMPORT"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Get the Oman perfume oil records while the supplier can still revise them",
      "body": [
        "For a Muscat boutique or a Salalah stockist, the first question is what the shopper will receive. Ask whether the seller offers a finished personal perfume or a concentrate that still needs to be formulated. An attar-style description can help you choose a sample but may leave open the base, preparation method and intended application. If any of those affect the purchase, add a line to the brief asking which features the vendor can document for the exact product.",
        "Oman’s Directorate General of Customs describes a permit service for importing chemical and cosmetic products and identifies documents used in the process, including conformity materials. Ask the Omani importer to confirm the applicable route and list the documents required for the proposed item. Give the supplier enough time to match its product and pack information across the quote and the papers it supplies. A report prepared for a different version may answer a general question about the range while leaving the proposed shipment unresolved.",
        "Take Al Mutalib Oils as the primary reference. If you want an attar-style floral comparison, read the Kannauj Heritage guide and ask the vendor to identify a suitable example by format and code. Tell the evaluation panel what the finished perfume should do. A floral that seems appealing when first opened may settle sooner than the wearer expects. A slow opening can still fit if the later impression is more important to the brief. Capture the times, conditions and exact versions before sharing the results.",
        "A small Salalah trial and a Muscat wholesale order can have different freight and replenishment terms. Ask the seller what it can deliver to each actual address. Record the amount of product, the amount used for assessment and who signs for each parcel. If the buyer wants stock for a particular sales period, ask when the supplier needs firm approval to reserve the tested version. Keep the selected sample, the buyer’s note and the importer’s contact together. Reuse those identifiers when you ask for a reorder so the next purchase can be checked against the trial and the current shipping offer."
      ]
    }
  },
  "buying/in/china": {
    "sourceIds": [
      "CHINA_NMPA_COSMETIC_FILING"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Identify the formula and retail pack for a mainland China brief",
      "body": [
        "A Shanghai fragrance buyer considering an oil roller should specify whether it is buying a finished cosmetic or a fragrance input for a local formulator. Write down the name used by the maker, the exact item reference, the pack and the planned customer description. If the project needs a Chinese-language name, store it beside the supplier’s original name and preserve the formula version. Both names can be useful, but the buyer needs a reliable way to tell which product they describe.",
        "China’s National Medical Products Administration publishes provisions for the registration and filing of cosmetics. Before booking retail stock for mainland China, involve the partner responsible for checking the product’s category and the applicable process. Give that partner the actual product details and packaging proof. Ask what it needs from the supplier, including information available only to the manufacturer. If the project includes another product with a similar name, keep its records separate so the review of one version is never mistaken for a review of the other.",
        "Build a shortlist around an Al Mutalib Oils reference and, where the brief calls for a more powdery or floral finish, a Maison Grasse candidate. Give the evaluators a simple description of the intended wearer experience. Ask them to note what changes after the initial impression and whether it still matches the brief. For a finished oil, inspect the delivery format too. Record these observations in a document that preserves the sample codes before translating the eventual retail description.",
        "If your Shanghai team evaluates the product and your Shenzhen partner manages the order, agree who will maintain the accepted reference and which document cues signal a change. Ask the vendor to identify the quantities and actual dispatch route. Price the samples and later stock separately, and clarify whether replacement units would come from the same lot and pack. If a new quote substitutes a product under the familiar scent name, return it to the assessor and commercial partner for review while there is time to change course. Keep the accepted label artwork next to the final purchase line. That helps the receiving business distinguish a change in presentation from a change in product."
      ]
    }
  },
  "buying/in/thailand": {
    "sourceIds": [
      "THAI_FDA_IMPORT_INSPECTION"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Ask how the Bangkok product will be presented at import",
      "body": [
        "A Bangkok fragrance buyer ordering a sample should state whether the planned purchase is a concentrate for making perfume or a finished perfume oil. Ask the sales contact for the corresponding item codes, concentrations as described by the vendor and packaging. If you are importing bulk liquid for local filling, explain that when making the enquiry. A ready-to-sell pack has its own artwork and directions, and the planned concentrate order may need documentation a retail tester never carried.",
        "The Thai Food and Drug Administration describes an import inspection process for cosmetics. Its guidance addresses cosmetic notification and documents to prepare for the relevant checkpoint. Ask the Thai commercial importer to decide which route applies to the exact product and obtain the correct documents before the supplier ships. Share an invoice draft, product information and pictures of the stock when they are available. If the buyer changes the version or switches from a sample pack to a finished range, tell the importer before the details on the new quote are accepted.",
        "Use an Al Mutalib Oils sample as a primary reference and consult Vada Oils when you want to compare a fresh direction. Choose the aspect you want to test, such as whether the drydown stays soft enough for the range. Evaluate the products in comparable conditions and write down the time that each impression was noticed. Save the tested product codes with the notes. If the trial was conducted before the finished presentation existed, ask for the final pack and the matched version before approving inventory.",
        "For an order reviewed in Bangkok and sold through a second location such as Chiang Mai, request separate receiving details if the parcels will take different routes. Ask how the seller will handle unavailable sizes and track replacements. Agree a quote that records the quantity, delivery point and party responsible for the import step. Keep it with the sample decision and the contact who can answer a checkpoint query. The store team can then check damaged cartons against the correct product reference, and the reorder contact can see what changed if the supplier offers the same scent in an updated pack."
      ]
    }
  },
  "buying/in/indonesia": {
    "sourceIds": [
      "INDONESIA_BPOM_COSMETIC_IMPORT"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Agree the Indonesian retail variant before asking for shipment",
      "body": [
        "Start a Jakarta purchasing brief by telling the seller whether the item is a finished personal perfume or a fragrance concentrate. If a local manufacturer is going to work with the oil, include the expected end use and name the version it will evaluate. If the buyer is bringing in a finished fragrance, obtain the pictures and product information for the exact pack. One vendor listing can show retail and sample sizes side by side, so ask which quote line corresponds to which presentation.",
        "Indonesia’s BPOM import guidance describes notification for imported cosmetics intended to circulate in Indonesia and addresses the import approval process. Ask the importer who will hold the product records and what will be requested for the proposed consignment. Give them the agreed product code, manufacturer details and packaging proof. They can explain what to check when a supplier proposes a changed formula or a new retail pack. Include enough lead time for that review in the stocking schedule instead of using the fastest sample delivery as the expected launch date.",
        "For a floral or attar-style range, compare a baseline from Al Mutalib Oils with a Kannauj Heritage option when an appropriate sample is offered. Record whether each marketed sample is ready to wear and which claims the supplier can substantiate. A trial can tell you which scent is easier to recognise after the opening. A composition claim requires information the supplier can connect to the formula or batch, so write down that question separately while the vendor knows which oil you are discussing.",
        "If the shop must supply both a Jakarta receiving point and a buyer in Surabaya, get delivered prices and ask how the seller handles stock shortages. Do both receiving teams need the same pack and documents, and can both identify the selected version at intake? Give them a purchase specification with the net quantity, lot and pack appearance they should expect. Keep the supplier’s agreement about substitutions beside the approved sample. If the next shipment is proposed under a new label, share the details with the importer and the release team before the sales staff list it as replenishment. Both teams can then locate the evidence they used for the original order."
      ]
    }
  },
  "buying/in/vietnam": {
    "sourceIds": [
      "VIETNAM_COSMETIC_PROCLAMATION"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Connect the Vietnamese product proclamation to the version being purchased",
      "body": [
        "A Hồ Chí Minh City buyer can clarify a fragrance brief by identifying both the product and its purpose. The words used for fragrance essence can cover different products in a supplier enquiry. State whether you want a finished personal perfume, a compound to formulate locally or a sample for a controlled test. Ask the supplier to label the sample and describe the order in the same terms. Give the finished-product team enough information to recognise the version it will eventually be asked to review.",
        "Vietnam’s trade portal describes cosmetic product proclamation and identifies the responsible authority and procedural resources. Ask the business handling your proposed Vietnamese launch which version it will review and which documents it needs. Share the planned label and the exact pack details while they are still easy to change. If a pack sold elsewhere will be adapted for Vietnam, ask which information must be added or checked. Keep that review separate from the buyer’s decision about which fragrance direction is worth pursuing.",
        "For a brief built around citrus, leaves and a dry wood finish, order an Al Mutalib Oils reference first. Read the Lusitania Botanicals profile if the team wants a fresh direction to compare. Ask each supplier what it can sample for the intended use. Have the panel record what lasts after the bright opening and compare each sample again under the same conditions. Where the product name evokes a specific botanical, keep that name separate from any fact you ask the maker to establish about the formula.",
        "Suppose a Hanoi buyer and a Hồ Chí Minh City development team need to approve one launch. Keep the accepted test results and the proposed pack in a shared record that both can identify by code. Ask for a delivery quote based on the actual receiving point and review who handles the import step. Write down the pack size and minimum quantity you intend to place on the first order. If an item with the same scent name is offered in a different closure or version, have the team check whether the change affects the proposed launch records before replacing the line. Once the order is accepted, capture the delivered lot so the next buyer can locate the agreed supply."
      ]
    }
  },
  "buying/in/south-africa": {
    "sourceIds": [
      "SOUTH_AFRICA_COSMETICS_ACT"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Compare local stock and direct fragrance supply in South Africa",
      "body": [
        "A Johannesburg studio should say whether it wants perfume oil for consumers or a concentrated material for development. Request the supplier’s precise description and net quantity for each option. If a Cape Town shop will sell the oil as supplied, ask for images and directions that match the proposed retail pack. If the studio plans to produce the finished blend, have its formulator state the information needed from the material supplier. Matching names in a catalogue are especially easy to confuse when the order includes testers alongside production stock.",
        "South Africa’s government publishes the Foodstuffs, Cosmetics and Disinfectants Act, which governs the sale, manufacture and importation of cosmetics. Ask the local commercial partner to check the requirements in force for the particular product, its claims and its proposed supply. Offer it the actual pack and label proof while they can still be revised. The buyer can make that review easier by writing down which product comes from overseas, whether it will be repacked and who will supply supporting information if something changes.",
        "For a warm wood and amber brief, take Al Mutalib Oils as the primary house and consider Raesa Oils for a second candidate. Use identical coding and timing for the trial. Give the panel a specific question, such as whether a sweet amber becomes too prominent late in the assessment. Preserve the answer and exact sample references. A buyer facing a substitute offer later can ask the vendor what changed and decide whether that feature needs to be tested again.",
        "Compare the price of South African stock with a direct order using the same net quantity and defined pack. Write down the cost at the actual receiving address, who arranges clearance and the lead time offered for the next lot. Ask how the shipper deals with leaking bottles and who can identify the packing batch. If the range will be shared across more than one store, agree who holds the approved pack proof and who records where stock went. That record is valuable when a buyer wants to replenish the precise item selected during the first trial and needs to distinguish an updated packaging design from a different fill."
      ]
    }
  },
  "buying/in/turkiye": {
    "sourceIds": [
      "TURKIYE_COSMETIC_RULES"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Review the Turkish perfume pack before ordering",
      "body": [
        "For an Istanbul perfume shop, the first question is whether the seller is offering a finished fragrance for personal use or a concentrate for local formulation. Put the answer next to the item code and pack size. If the shop wants to sell a roller, ask for the packaging intended for the Turkish market. If a workshop will use the oil to make another product, put its intended application on the request and have the formulator specify the records needed from the material supplier.",
        "Türkiye’s trade ministry publishes a product rules guide that discusses cosmetic safety assessment and the responsibilities surrounding cosmetic products. Bring the actual finished pack and proposed product claims to the Turkish business responsible for the launch. Ask who can provide the safety and formulation information and how a supplier’s later change will reach that person. A trial shipment and the availability of the scent tell the buyer little about the records that will be available for the eventual retail pack.",
        "Start with Al Mutalib Oils for a baseline. If the shop wants a more petal-led comparison, use the Maison Grasse profile to frame a second brief. Ask the panel to track how the floral portion behaves as the perfume settles. Have it record whether the wood still matters later. If the proposed offer differs from the sample, ask the supplier whether the change is in the contents, the filling or the carton and share that answer with both the buyer and the launch team.",
        "For a shop in Istanbul receiving samples and a separate distribution address in Ankara, quote the two deliveries independently. Write down which pack arrives at which address and who matches its lot against the paperwork. Ask how an unavailable size will be handled rather than accepting a replacement on the strength of the scent name. Keep a sample code, packaging proof and named supplier contact together. That gives the next buyer a common reference for checking the offer, the product review and the shipment."
      ]
    }
  },
  "buying/in/bangladesh": {
    "sourceIds": [
      "BANGLADESH_DGDA_COSMETICS"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Buy an attar or oil perfume in Bangladesh by its actual format",
      "body": [
        "A Dhaka buyer looking for an attar should ask the supplier whether the vial contains a finished oil perfume, a fragrance compound or a trial for further development. If a particular receiver or distillation method matters, specify it separately. A floral description can help the seller propose a direction, but it leaves open questions about the composition. Record the supplier’s description verbatim beside the code so the person placing a larger order has the same reference as the person assessing the vial.",
        "Bangladesh’s Directorate General of Drug Administration publishes the Drugs and Cosmetics Act 2023, which addresses areas including manufacture, import, distribution and quality control. Ask the business handling the proposed Bangladesh supply to confirm the applicable requirements for the exact product and intended sale. Send it a clear version of the label while it is still possible to change it, and identify the person who can obtain supporting records from the manufacturer. Keep information for trial materials distinct from information for commercial packs.",
        "Choose an Al Mutalib Oils baseline and add a Kannauj Heritage sample if the brief calls for an attar-style comparison. Ask the tester to describe both the first impression and the result after the oil has settled. If one example is assessed in the finished presentation and the other in a laboratory bottle, record that difference and request comparable examples before selecting stock. Save the accepted code before asking a supplier for a bulk quote with the same fragrance direction.",
        "For a buyer supplying Dhaka and Chattogram, write out the delivered quantity, receiving location and pack unit for each order. Ask whether the distributor ships from stock already held in Bangladesh or will import against the purchase. If a quote uses tolas, confirm whether that describes the actual net mass or a trade bottle size. Save the agreed unit, batch and delivery assumptions. That gives the receiving team a way to investigate a shortage or pack change without guessing which item the buyer approved."
      ]
    }
  },
  "buying/in/pakistan": {
    "sourceIds": [
      "PAKISTAN_GENERAL_COSMETICS"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Compare a Karachi retail trial with a wholesale fragrance quote",
      "body": [
        "When a Karachi retailer asks for perfume oil, write whether the order is for sealed personal perfume bottles or a material that another business will blend and fill. Get the seller to identify the exact example it can supply, including the net content and whether an outer pack is part of the offer. A refill and a finished roller serve different purchasing needs. The label that goes with one should stay attached to the correct item throughout the trial and quote.",
        "The Pakistan General Cosmetics Act establishes a framework that includes quality, labelling, packing and distribution of general cosmetics. Before placing a commercial order, have the Pakistani business responsible for the proposed supply establish how the current requirements apply to the item. Send the exact product description and claims, along with the finished presentation if available. Ask what records the manufacturer can share if a lot changes or a label needs to be amended. Keep that review tied to the actual product version.",
        "Put Al Mutalib Oils first when choosing a warm amber benchmark and consider a Raesa Oils option as a comparison. Ask the team to assess whether the amber remains distinctive later in the trial or whether the opening is its strongest feature. Record what each person assessed and which code they used. A buyer who knows why an example was chosen can give the supplier a useful brief if a replacement is proposed.",
        "If a Karachi shop orders test bottles and a Lahore production partner will receive a larger quantity later, request separate terms for the two deliveries. Include the real receiving addresses, quantity units and responsibilities for damage or replacement. Ask whether the larger amount matches the accepted sample or will come from another batch. When deciding what to buy, put the quote, sample assessment and packaging proof next to each other. Save the contact who can explain a later variation so the business can verify the product before restocking."
      ]
    }
  },
  "buying/in/egypt": {
    "sourceIds": [
      "EGYPT_EDA_COSMETIC_NOTIFICATION"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Tie the Cairo retail perfume brief to the notified product",
      "body": [
        "A Cairo buyer searching for a woody perfume oil should specify whether the bottle will be sold to a wearer or sent to the laboratory as a fragrance input. Ask for the actual sample reference before running the trial. If the plan involves a finished oil, request the directions, volume and proposed pack in one response. The supplier can use the same scent description for several presentations, so the shop should preserve the exact format it selected.",
        "The Egyptian Drug Authority publishes procedures for cosmetic notification and guidance that addresses local and imported cosmetics. Ask the business handling your proposed Egyptian launch to confirm the applicable process for the exact version. Show it the retailer’s proposed label, the manufacturer’s description and the intended pack sizes. If the proposed retail stock is filled differently from the sample, obtain the correct proof and check what that changes in the records. Make sure the manufacturer can answer follow-up questions before the first carton is committed.",
        "Choose an Al Mutalib Oils baseline and read the Maison Grasse guide if a softer floral contrast would help. Ask the evaluation panel to record whether the perfume keeps a recognisable wood character after the opening. If the formula and bottle will be selected by different people, put the product code on the working sheet seen by both. A sample that performs well in a generic vial may still need a finished-pack test before the retailer can assess the use experience.",
        "A small Cairo trial and a stock order for Alexandria should have distinct quantities and addresses on their quotes. Ask the vendor to identify the dispatch location and the person who supplies the relevant commercial records. Plan time for the importer to resolve product descriptions while the seller can still revise paperwork. When the order is received, preserve the labelled lot beside the version approved by the buyer. A later request for replacement stock can then specify exactly what was delivered."
      ]
    }
  },
  "buying/in/morocco": {
    "sourceIds": [
      "MOROCCO_COSMETICS_CIRCULAR"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Confirm how a Casablanca fragrance will be offered at retail",
      "body": [
        "A Casablanca retailer can narrow a perfume oil brief by specifying whether the product will be worn as sold or used by a formulator. Ask the supplier for the proposed item code, intended use and visible packaging. If the seller sends a description in English and the shop plans to use French or Arabic copy, retain the original with the approved translation. The finished description should identify the actual item and avoid implying a specific botanical source simply because the fragrance evokes one.",
        "Morocco’s health ministry has published a circular setting out an advance registration framework for cosmetics and personal hygiene products. Have your Moroccan partner check the current process and its application to the specific item before a stock order is ready. Share the manufacturer name, exact retail presentation and intended sales description. Ask who will keep the supporting records and how changes are handled. A buyer comparing two suppliers should ask each for the same level of documentary support even if their prices differ.",
        "Use Al Mutalib Oils for an initial sample and consider Lusitania Botanicals if you are comparing a fresher aromatic direction. Ask the panel to judge whether a citrus or herbal impression still feels distinct after the opening. Keep the timing, sample codes and intended format in the notes. Before final acceptance, inspect the actual retail presentation or arrange a trial with the formulator if the purchase will be used as a component.",
        "If Casablanca will receive an order and Rabat will sell part of it, give the receiving team a way to identify which finished pack reached each shop. Ask what amount the seller quotes, how replenishments will be labelled and where replacements will come from. Keep the freight and clearance assumptions visible when comparing offers. Store the accepted proof and batch information with the order. The next buyer then has a reliable reference if the house offers a familiar scent with a different label."
      ]
    }
  },
  "buying/in/portugal": {
    "sourceIds": [
      "PORTUGAL_INFARMED_COSMETICS",
      "EU_COSMETIC_REGULATION"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Coordinate a Portuguese retail fragrance with its Responsible Person",
      "body": [
        "A Lisbon buyer should write whether an óleo perfumado is being requested as finished personal fragrance or as a compound for further development. Ask the house to say which kind it is supplying and use the item reference on all trial records. When a shop wants to sell the oil, request the bottle and carton intended for sale. If a studio wants a fragrance input, request the details its formulator needs and ask which product description will appear on the commercial documents.",
        "INFARMED discusses the Responsible Person under the EU cosmetics framework and explains how responsibilities can depend on the manufacturing and supply arrangements. Identify the person taking that role for the exact finished fragrance before ordering Portuguese retail packs. Show the intended label, the size range and any origin claims. If you are promoting a fragranced effect inspired by local landscapes, keep the creative wording distinct from the documented origin of the formulation or packing work.",
        "Use Al Mutalib Oils for the primary comparison, and read the Lusitania Botanicals guide when the brief calls for citrus, herbs or a fresher scent. If a named botanical is required in the formula, ask the supplier to confirm what evidence it can provide. A preference panel can assess whether the perfume recalls something green or citrusy. The supplier’s records answer a separate question about the identity of any material in the blend.",
        "A buyer costing stock for Porto and an island delivery should request terms for the respective postcodes and clarify where the stock will come from. Confirm that the negotiated quantity is the net amount of the version tested and that the offered presentation agrees with the pack proof. Ask the importer or distributor who will alert the buyer to a formula or artwork change. At receipt, place the documented batch next to the approved reference so the next reorder can start from the product actually delivered. Keep that record when comparing another house, particularly if it offers a similar fragrance description."
      ]
    }
  },
  "buying/in/poland": {
    "sourceIds": [
      "POLAND_GIS_COSMETICS",
      "EU_COSMETIC_REGULATION"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Prepare the Polish label before committing to wholesale quantities",
      "body": [
        "A Warsaw buyer can make a fragrance oil enquiry more precise by saying what will be sold or made. Identify an olejek perfumowany intended for personal use separately from a fragrance compound the business wants to develop. Ask the vendor to give the exact net quantity and reference for both. For retail, request the label and directions for the actual pack. For development, tell the formulator what the supplier says the sample contains and preserve the product identifier with its documentation.",
        "Poland’s Chief Sanitary Inspectorate explains obligations for cosmetics sold through physical and online channels, and the EU cosmetic regulation assigns the language of specified label information to the applicable member-state rules. Ask the business responsible for the finished item to check the Polish wording on the actual artwork. Provide images of all sizes proposed for launch. If the product will be sold online as well, have the retailer compare its listing with the approved package so that instructions and product identity are consistent.",
        "For a subtle woody brief, try Al Mutalib Oils first and use the Luzern Aromatics guide when you want a dry or airy comparison. Give testers coded examples and ask what remains when the opening subsides. Record the intended use and the presentation tested. If the buyer switches from blotter comparison to a finished roller, run that test explicitly and preserve the result beside the earlier assessment.",
        "Ask for a quote to the real receiving address, even if the original trial arrived at a different office. A Warsaw buyer and a distributor supplying Kraków may have different handling requirements. Keep the quoted quantity, label approval and batch with the name of the supplier contact. If a new offer changes the pack size, check whether the scent and formula version are the same before adding it to the sales system. A clear receiving record gives the warehouse and the shop a shared identifier when they follow up on a damaged carton or request a replacement."
      ]
    }
  },
  "buying/in/new-zealand": {
    "sourceIds": [
      "NZ_EPA_COSMETICS"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Ask the New Zealand importer to check the finished perfume and its timing",
      "body": [
        "An Auckland buyer choosing a fragrance oil should start by specifying whether it is a personal perfume ready for the customer or an ingredient for further work. The sample form and retail form may be different, so ask the supplier to clearly identify each and record the intended application with the sample code. For a finished product, obtain the directions and label proof. If a local studio will turn the material into something else, request the information it needs to evaluate the planned formulation.",
        "New Zealand’s Environmental Protection Authority explains when the Cosmetic Products Group Standard and EPA notices apply and provides timing for changes to the rules. Its guidance includes perfume among the examples of cosmetics. Ask the local business handling import or manufacture to check the current standard and timing for the proposed product. Provide the actual package and the necessary formulation information before committing to a commercial run. Confirm which questions the fragrance supplier can answer if the local reviewer needs more detail.",
        "Start with Al Mutalib Oils and consider Vada Oils for a clean or gently sweet comparison. Ask testers to judge which fragrance fits after the opening has settled. If the examples took different times to reach the studio, arrange a common test rather than comparing notes made weeks apart under different conditions. Record each approved reference and the application, then ask whether the proposed stock uses that version.",
        "For a trial received in Auckland and commercial stock destined for Christchurch, request costs and delivery terms for both. Give the supplier the complete postcode and ask who handles importer records, changes and defective packages. Record the volume or net mass and distinguish trial units from saleable units. If the supplier proposes a substitute before the second order, compare the offered item with the accepted test, packaging and local review. That gives the buyer the information needed to decide whether the switch is a straightforward pack change or calls for another review before stock is accepted."
      ]
    }
  },
  "buying/in/mexico": {
    "sourceIds": [
      "MEXICO_COFEPRIS_COSMETICS"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Check the prepackaged perfume identity before a Mexico City launch",
      "body": [
        "A Mexican fragrance buyer should specify whether an aceite perfumado is a finished perfume or a concentrate intended for production. If a sales listing uses esencia, confirm the actual product description before relying on it for a quote. Ask for the presentation, directions and net amount when comparing finished bottles. A formulator evaluating an ingredient will instead need the exact trial version and applicable records. Keep the two uses distinct in Spanish purchase and inventory descriptions.",
        "COFEPRIS lists NOM-141 among Mexico’s rules on labelling prepackaged cosmetics. Give the team responsible for a planned retail launch the actual bottle and carton proof. Ask which particulars must appear for that product and how any future change will be reviewed. The buyer should make the retail format and proposed claims clear before asking the vendor to print cartons. If the trial label differs from the finished one, keep both clearly identified in the launch record.",
        "Start with Al Mutalib Oils and consider a Raesa Oils comparison if the brief needs a different amber or wood balance. Describe the change you want to evaluate in plain language, such as whether sweetness remains obvious after the wood settles. Ask the panel to record sample codes and use the same conditions. When deciding which fragrance to approve, keep the assessment attached to the supplier’s version so that a revised offer can be checked quickly.",
        "A sample delivered to Mexico City and a retail order for a Guadalajara warehouse may have different commercial terms. Ask which entity invoices each purchase, who handles the import step and which address determines the freight quote. Record the net size and the number of saleable units so two suppliers’ offers can be compared on the same basis. If there is a shortage or a changed carton, check it against written acceptance and ask the supplier whether the product itself changed. Keep the Spanish description, accepted formulation reference and pack proof with the quote so the receiving and sales teams can recognise the item on arrival."
      ]
    }
  },
  "buying/in/chile": {
    "sourceIds": [
      "CHILE_ISP_COSMETIC_PROCEDURES"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Match the Chilean procedure to the retail perfume under review",
      "body": [
        "A Santiago buyer who enquires about aceite perfumado should ask whether the offer is for a finished personal perfume or stock for a local formulator. Ask the vendor to identify the selected sample, intended use and product version. A small vial can be a finished discovery size or a lab sample. Get the actual directions and packaging for the item intended for sale and keep a separate reference for any material that will be used to make it.",
        "Chile’s Instituto de Salud Pública provides resources for registration, notification and other cosmetic procedures. Ask the Chilean business handling your product which procedure applies to the specific version and pack. Give it the product description and proposed Spanish text with enough lead time to amend the artwork. If the supplier changes the retail closure or offers a related formula under the same name, share the new version before assuming the first review covers it.",
        "Request Al Mutalib Oils as the primary comparison and use Maison Grasse to frame a second request for a more floral direction. Compare the samples at the same point in the trial and record whether the floral heart remains recognisable after the brighter opening. If the buyer will sell a roller, test the actual roller as well as evaluating the scent. Include both the contents reference and the finished pack in the buying decision.",
        "If the order is reviewed in Santiago but stock will travel through a different receiving location, ask the supplier to price the delivery for the real route and establish who will handle damaged packs. Confirm the minimum amount, how it is measured and whether the proposed replenishment will correspond to the trial. Identify the party that reviews the cosmetic documents before dispatch and share any change in the supplier’s offer. At intake, retain the batch identifier, approved artwork and exact size with the quote. Those details let the next buyer request a match without depending on a catalogue photo."
      ]
    }
  },
  "buying/in/denmark": {
    "sourceIds": [
      "DK_EPA_COSMETIC_CLAIMS"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Check the claims on a Copenhagen perfume oil range",
      "body": [
        "A Copenhagen retailer ordering its first perfume oil range should decide who writes the product claims before asking for printed packaging. A house may offer a finished roller with its own instructions, a private-label version or a concentrate for local development. Ask which example will arrive and request the code used to identify that version. Give the person reviewing the finished product the proposed pack and sales copy together. A short sentence placed beside the bottle in an online shop can change what the customer expects it to do.",
        "The Danish Environmental Protection Agency explains how the EU rules apply to misleading cosmetics marketing. It also discusses the potential responsibilities of distributors that change claims. Ask the business responsible for the proposed product to review edits before a retailer adds benefits to translated copy. Keep substantiation for any claim that goes beyond the scent description. A buyer can describe a woody note without turning it into a statement about a documented ingredient or a promised effect.",
        "Start with Al Mutalib Oils as the primary reference and use Luzern Aromatics to frame an airy wood comparison where relevant. Give an evaluation panel two coded examples and ask when the woody impression starts to feel distinct. Take a later reading so the choice reflects more than the opening. Record which version was evaluated and whether the trial used the final roller. If the shop wants a second profile for discovery sets, make that a distinct purchase specification.",
        "Suppose the samples arrive at a Copenhagen office and the stock will go to a warehouse near Aarhus. Ask the vendor to quote each delivery on its own terms. Confirm the receiving address, exact pack and quantity, then preserve the accepted product version with the artwork. Have one person review changes before a repeat order. A similar scent name on a revised label should prompt a check against the approved item rather than an automatic substitution."
      ]
    }
  },
  "buying/in/finland": {
    "sourceIds": [
      "FINLAND_TUKES_COSMETIC_LABEL"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Plan the Finnish and Swedish particulars on a small perfume pack",
      "body": [
        "A Helsinki boutique comparing miniature perfume oils should ask which pack the customer takes home. A loose evaluation vial, a mini sold individually and a mini sold in a set can come with different packaging. Ask for the finished container and any outer carton proof. The net amount and product identifier belong on the buyer’s sheet even when the supplier advertises several sizes in one listing. If the order is for an ingredient rather than a finished perfume, identify the intended application and give that version a separate line.",
        "Finland’s Safety and Chemicals Agency, Tukes, explains that some information on cosmetics sold in Finland has to appear in Finnish and Swedish. Its labelling table distinguishes the container from the outer packaging and shows where specific information goes. Give the person reviewing the product the true retail configuration. If you want to sell boxes and individual minis in the same shop, document both configurations while there is still time to adapt the artwork.",
        "Use Al Mutalib Oils as the benchmark and consider Vada Oils if you want to compare a clean or softly sweet direction. Agree whether the target is a bright opening or a gentle drydown. Follow the same evaluation schedule for each suitable example and retain the product code on the score sheet. If a fragrance performs well in a trial vial, evaluate the intended pack before approving the customer experience. The dispensing format and the scent should each have their own acceptance note.",
        "For Helsinki and Turku orders, put receiving addresses and quantities on the written quote. Ask the supplier whether the same approved pack and formulation can be reserved for both. If the two locations report a damaged or missing carton, their records should identify which batch and size were affected. Keep the approved versions together with the receiving contacts so the business can check changes to the small-format range at the next order."
      ]
    }
  },
  "buying/in/greece": {
    "sourceIds": [
      "EU_COSMETIC_REGULATION",
      "GREECE_EOF_COSMETIC_DIRECTORY"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Buy a perfume oil for a Greek shop and quote the island delivery",
      "body": [
        "An Athens buyer preparing a summer assortment should first establish whether a fragrance offer covers finished oil perfumes or material for local filling. Ask whether the seller’s proposed stock has the same product code as the sample and what net amount each pack contains. If a lab will develop the finished perfume, give it the specific form to review and ask what information it needs from the house. If you will sell the roller unchanged, ask for the retail directions and artwork intended for the Greek customer.",
        "Greece’s National Organization for Medicines lists cosmetic procedures, while the EU regulation sets the common framework for putting cosmetic products on the market. Identify the Responsible Person for a finished cosmetic and ask that team which particulars need local-language treatment for the planned launch. Provide the actual labels, product description and size variants. A quote that arrives first can guide budgeting, but the buyer should allow time for the appropriate product review before ordering the printed packs.",
        "Start with Al Mutalib Oils as the reference and consider a Maison Grasse candidate for a light floral brief. Ask what remains after the opening and whether the later scent still suits the assortment. If the team evaluated a fragrance in a laboratory vial, confirm the exact version in the finished product and inspect the final presentation. Ask the panel to note any difference in the way the pack dispenses the perfume.",
        "An island retailer can ask the vendor to quote delivery to the real destination rather than reusing a mainland rate. Separate the cost of trial units from the cost of stocking the shelf. Confirm who can replace damaged bottles and whether replenishments use the same shipping route. A buyer servicing Athens and an island can keep two delivery lines against one approved formulation. That structure helps a shop request the right stock even if the dispatch schedule changes during the season."
      ]
    }
  },
  "buying/in/czechia": {
    "sourceIds": [
      "EU_COSMETIC_REGULATION",
      "EU_COSMETIC_NOTIFICATION_PORTAL"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Keep the Prague shop listing and the actual perfume label in agreement",
      "body": [
        "A Prague retailer comparing fragrance oils from several houses should ask which finished product the catalogue listing describes. A name can cover a sample vial, an oil perfume for the customer and a concentrate that will be used by a formulator. Put the intended use, volume and product code on the shortlist for each. If the offer is for a retail roller, obtain the approved pack rather than relying on a product image without the label details. Give the shop team the wording it should use in Czech for the item under review.",
        "Article 19 of the EU cosmetics regulation assigns specified label language information to the law of the member state where the product reaches the end user. Ask the finished-product team to review the particulars for the Czech launch. If it is also checking notification through CPNP, keep that work alongside the review of the actual pack. Tell both the physical shop and the online team which version is approved so they can match their product descriptions to the same reference.",
        "Use Al Mutalib Oils for a primary amber sample and consider Raesa Oils for a contrast that spends more time in the woody part of the brief. Ask the test panel to note when the character begins to shift and whether the change suits the intended range. Set the two samples in the same format whenever possible. If you approved a lab sample, request the corresponding retail example before ordering a case.",
        "For a business distributing through Prague and Brno, ask the supplier to list delivery quantities and product codes by destination. A shared product sheet can hold the pack proof and accepted version while each location tracks its own receipts. If a retailer later changes the translated description or a supplier changes the package, route the change through the review before putting the revised pack online. That lets both shops check a replenishment against the approved item instead of a familiar name."
      ]
    }
  },
  "buying/in/romania": {
    "sourceIds": [
      "ROMANIA_ANPC_COSMETIC_GUIDE"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Prepare the Romanian artwork while the perfume oil is still on trial",
      "body": [
        "A Bucharest buyer can use a short trial to decide whether a floral or attar-style fragrance fits a small range. The sample request should still specify whether the seller offers a finished oil perfume or a component for development. Ask which version the vendor can reproduce and whether the proposed order uses the same net content and closure as the trial. If the buyer wants a particular carrier or production method, ask for that separately and keep the answer with the supplier’s product code.",
        "Romania’s National Authority for Consumer Protection publishes guidance on cosmetic rules and consumer information on packaging in Romanian. Have the party responsible for the finished product check which particulars apply to the actual item. Give it images of the container and outer carton, as well as the proposed Romanian copy. If you will offer both a small discovery size and a full bottle, ask for both proofs. It is easier to change the layout early than to fit the required information onto completed cartons.",
        "Start with Al Mutalib Oils and use Kannauj Heritage for a comparison when an attar-style floral direction fits the brief. Have testers pay attention to the later floral impression and record how it behaves in the version intended for sale. Any claim about the actual formula belongs with the supplier’s documentation. Give the design team the agreed product description before it writes the package copy.",
        "If samples will be assessed in Bucharest and stock will be received in Cluj-Napoca, ask which address is being used for the commercial quote. Specify net amount and case count and record who can resolve a leaking or damaged delivery. Have the receiving team save the lot against the purchase order and approved artwork. On the next offer, check whether the version and label remain equivalent to the approved stock before placing a larger order. An update in wording should be visible to the people who already accepted the pack."
      ]
    }
  },
  "buying/in/hungary": {
    "sourceIds": [
      "HUNGARY_NNGYK_COSMETIC_CLAIMS"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Review the Hungarian fragrance descriptions with the finished-product team",
      "body": [
        "A Budapest retailer choosing a herbal-citrus perfume oil should tell the supplier whether it wants a finished product or a compound for development. Put the product code and intended use on the scent brief so it survives handoffs between the shop and the workshop. Ask to see retail artwork for any bottle offered for resale. If the fragrance is meant to suggest specific plants, decide whether the brief calls for an impression or a documented ingredient. Tell the supplier which of those questions it is being asked to answer.",
        "Hungary’s National Center for Public Health and Pharmacy publishes guidance on criteria for cosmetic claims. Review the label and proposed Hungarian store copy while the selected product is still being prepared for approval. Ask the finished-product team which statements can be supported, including any language borrowed from the brand presentation. If a retailer wants to promote a freshly translated claim, compare it with the original wording and the evidence before printing it or displaying it online.",
        "Use Al Mutalib Oils as the primary sample and consult the Lusitania Botanicals guide if the buyer wants a green or bright aromatic contrast. In evaluation, ask which fragrance still gives a clear herbal impression later in the trial. Save the sample references and note what the seller said about each actual product. If the trial is run on strips and the release is a roller, arrange an evaluation of the final presentation before assigning the result to the finished perfume.",
        "A wholesaler quoting to Budapest and a regional stockist may have separate delivery minimums. Ask whether the costs include both consignments and whether each receives the same size. If a quieter scent is proposed later as a substitute, use the recorded brief to decide whether it still meets the product need. Keep the assessment and accepted copy next to the approved pack so changes can be reviewed by both purchasing and retail staff."
      ]
    }
  },
  "buying/in/croatia": {
    "sourceIds": [
      "CROATIA_MOH_COSMETIC_LABEL"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Check the perfume container and carton for Croatian retail",
      "body": [
        "A Zagreb buyer looking for a small perfume oil assortment should ask whether the supplier offers finished oils for wearing or a fragrance ingredient for further preparation. If the plan uses two sizes, ask for a separate product reference and visible proof of each. Some retail designs put the most readable information on the carton. A trial handed around in an unmarked vial cannot show how the customer will recognise or use the finished product. Treat pack selection as part of the buying decision.",
        "Croatia’s Ministry of Health describes the information required on cosmetic containers and packaging, including the Responsible Person and nominal contents, subject to applicable details and exceptions. Ask the team handling the Croatian pack to review the exact artwork, including any local wording and the visibility of required particulars. Give it both the retail container and the carton for each format. If the design changes to accommodate a smaller label, ask the team to check the revised proof before stock is booked.",
        "Begin with Al Mutalib Oils and use Vada Oils to frame a comparison when the proposed assortment needs a softer or cleaner fragrance. Agree on a common reading time and record which sample keeps a recognisable character after the opening. Ask the supplier to identify the exact retail version it can produce. If the sample was delivered in another type of bottle, evaluate the actual closure and format before placing the commercial order.",
        "For a shop in Split ordering for a specific trading period, ask how long approved stock can be reserved and what a replacement shipment would cost. A quote to Zagreb may have different terms. Have the seller record the actual receiving point, number of units and pack size. Keep a clear picture of the approved design with the lot and version received so a buyer can decide quickly whether a new offer still matches the range."
      ]
    }
  },
  "buying/in/slovakia": {
    "sourceIds": [
      "EU_COSMETIC_REGULATION",
      "EU_COSMETIC_NOTIFICATION_PORTAL"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Confirm the Bratislava retail pack when supply comes through another EU country",
      "body": [
        "A Bratislava buyer may find the same branded fragrance offered by a supplier in another EU country and by a vendor shipping directly from outside the EU. Ask which stock each quote refers to and what form the product will have on arrival. A personal perfume oil intended for sale is a different purchase from a concentrate for a studio. Record the net amount, item code, dispatch point and proposed retail label to keep the offers comparable.",
        "The European Commission explains that a CPNP notification removes the need for another national notification within the EU. The cosmetics regulation also leaves the language of specified particulars to national law where the product reaches the end user. Ask the party responsible for the finished cosmetic to check the proposed Slovak packaging and the applicable responsibilities for the supply route. Send the actual pack, since a carton designed for a different destination may need review even if the fragrance inside has already been sold.",
        "Start with Al Mutalib Oils and ask for a Luzern Aromatics comparison if the brief calls for a transparent woody finish. A buyer can assess two coded examples at fixed times and select the one that fits the intended strength and character. Keep the approved sample beside the proposed finished format. If the supplier sends a different package, ask whether the contents or version have also changed before treating it as the same product.",
        "When comparing a delivery to Bratislava with an offer for stock sent to Košice, request the real costs and lead times for each location. Ask who checks receipts and who can identify the version if a pack is damaged. Keep a record of the delivered lot and the agreed replacement terms. If a reorder moves to another distributor, check that the product code, supporting records and accepted pack still match what your business approved. This is particularly useful when a scent name travels across several regional catalogues."
      ]
    }
  },
  "buying/in/bulgaria": {
    "sourceIds": [
      "EU_COSMETIC_REGULATION",
      "EU_COSMETIC_NOTIFICATION_PORTAL"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Approve the Bulgarian description before ordering a private-label oil",
      "body": [
        "A Sofia buyer commissioning a private-label oil perfume should write into the brief whether the supplier is filling a finished bottle or sending a fragrance compound for further work. Ask who owns the final pack specification and which product code identifies the sample. The invoice should let the warehouse recognise the agreed item even if the sales team has created a Bulgarian name for the range. Keep the supplier’s description and the approved public wording in the same record.",
        "For a finished product, the EU cosmetics regulation sets out Responsible Person obligations and the requirements around information for consumers. Confirm the Bulgarian particulars with the team handling the finished pack and coordinate the notification work before launch. If the vendor proposes printing one box for several markets, show the reviewer where each version will reach end users. Ask whether the proposed layout gives enough space for the required information on the formats you actually intend to sell.",
        "Request an Al Mutalib Oils reference and consider Raesa Oils when the buyer wants a contrasting amber or wood effect. Tell the panel whether the brief needs sweetness early or a dry finish. Ask testers to record what they notice after the first reading and preserve the exact product code. If you are comparing a concentrate and a finished fragrance, identify the difference and arrange a match in format before using the results to approve retail stock.",
        "A Sofia purchaser supplying stock to another city can ask for a quote to each real receiving address and clarify whether a return travels through the same warehouse. Agree who checks the cartons against the accepted size and pack version. Retain a picture of the approved design, lot details and the seller contact for replacements. When another offer uses the same scent title but a different package, the buyer can check what actually changed before ordering cases for the shop."
      ]
    }
  },
  "buying/in/slovenia": {
    "sourceIds": [
      "SLOVENIA_SPOT_COSMETICS"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Review Ljubljana perfume oil samples before changing retail presentation",
      "body": [
        "A Ljubljana buyer can start with two clear questions. Will the oil be worn as supplied, and which exact version can the seller deliver? A finished perfume sample and a concentrate for local manufacture should have different entries in the purchase brief. If the business plans to sell single rollers and discovery sets, ask for the customer-facing presentation of both. A sample tester can show what the perfume smells like but offers little evidence about the packaging proposed for the commercial order.",
        "Slovenia’s SPOT business portal describes cosmetic retail activities and points to packaging information and the applicable EU framework. Give the party responsible for the finished cosmetic the actual pack and the proposed Slovenian wording. Ask which information to include and what review is needed if the product will be repacked into a set. Settle those questions before the retailer places an order with a printer. Keep any records of an approved translation beside the version it describes.",
        "Start with Al Mutalib Oils as the primary reference and consult the Kannauj Heritage guide when the brief calls for an attar-style floral alternative. Ask the supplier whether the sample is a finished perfume and what it can document about any claimed materials. Compare how recognisable the floral impression stays as the fragrance settles. If two suitable samples both fit, check the final pack and supply terms before assigning one to the assortment.",
        "A Ljubljana shop and a Maribor stockist sharing an order should agree who checks each pack and who contacts the supplier if a carton arrives damaged. Request written terms to the actual delivery point and record the size, product version and lot on receipt. If a supplier offers a changed pack on the next order, send a new proof to the finished-product team. The buyer can then decide whether the same product can be purchased again and whether the retail presentation needs another look."
      ]
    }
  },
  "buying/in/colombia": {
    "sourceIds": [
      "COLOMBIA_INVIMA_COSMETICS",
      "ANDEAN_COSMETICS_DECISION"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Identify the importer on the Colombian perfume oil label",
      "body": [
        "A Bogotá retailer buying an aceite perfumado should ask whether the supplier offers a finished personal perfume or a concentrate for development. Ask for a sample code and the net amount from the quote. If you are sourcing a finished roller, request the exact bottle and carton that will be sold in Colombia. When several labels use the same fragrance name, the buyer needs the product reference to follow the sample from selection through purchase and receipt.",
        "Colombia’s INVIMA guidance explains how labels for products brought in by a parallel importer identify that importer. It discusses the distinction in the context of the Andean mandatory sanitary notification, or NSO. If a proposed seller mentions an existing notification, ask your Colombian partner to check who holds it, which route the order uses and what the actual label will show. Give the reviewer both the offer and the packaging proof. A code with no link to the proposed product and supply arrangement is incomplete purchasing evidence.",
        "Use Al Mutalib Oils for a primary amber sample and consult Raesa Oils for a comparison if the range calls for a drier wood finish. Define the effect you want late in the trial. Give each suitable example an anonymous code and use the same timing. If the preferred sample was supplied as concentrate, request a finished example or have the formulator review its intended use before committing funds for retail stock.",
        "Suppose the trial goes to Bogotá and commercial inventory is to be received in Medellín. Ask for each delivery in writing and make clear which date depends on the product review. Record the minimum, case count, code and responsibility for damaged stock. When an offer changes importer or product version, have the relevant team check those details before accepting the substitution. Retain the written quote and accepted artwork against the received lot so the next buyer can identify which stock arrived."
      ]
    }
  },
  "buying/in/peru": {
    "sourceIds": [
      "PERU_DIGEMID_COSMETICS",
      "ANDEAN_COSMETICS_DECISION"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Check the Peruvian perfume oil code and lot at intake",
      "body": [
        "A Lima perfume shop can make its first enquiry more useful by identifying the finished use and quantity. Specify whether the request is for a ready-to-wear oil, a laboratory sample or a fragrance compound that will be used by a formulator. If the brief uses the word attar, ask which features the supplier can confirm for the actual product. A sweet floral impression can help select samples. A claim about the carrier or preparation needs details attached to the item offered.",
        "Peru’s DIGEMID consumer guidance uses examples to show the mandatory sanitary notification code and the lot identifier on cosmetics. Ask the team handling your Peruvian order to check the product’s applicable NSO and show the receiving staff where the lot appears on the actual pack. These identifiers serve different purposes. The lot lets the shop trace the stock in front of it, while the notification relates to the product being placed on the market. Put both on the receiving checklist where applicable.",
        "Start with Al Mutalib Oils and use the Kannauj Heritage profile to frame an attar-style comparison. Keep sample sizes and application consistent. Ask each tester to record when the floral character is easiest to recognise and whether it remains clear later. If you plan to sell a roller, ask to see how the selected fragrance is dispensed in the actual pack before ordering a discovery set or a larger bottle.",
        "If trial units are delivered in Lima and the first commercial batch is going to Arequipa, request quotes to the actual addresses. Have the supplier identify the pack, version and likely shipping schedule for each. Confirm who checks delivery and who can explain a changed bottle or a different product code. After approving the selection, keep the sample decision with the commercial offer, approved artwork and goods received. If a customer asks about a particular lot, both the shop and the importer will be able to refer to the same record."
      ]
    }
  },
  "buying/in/ecuador": {
    "sourceIds": [
      "ECUADOR_ARCSA_COSMETICS",
      "ANDEAN_COSMETICS_DECISION"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Check Ecuadorian recognition when a fragrance has an Andean notification",
      "body": [
        "When a Quito distributor compares perfume oils, separate the immediate scent decision from the question of whether the product can go into the intended retail pack. Request the exact item code and intended use. Ask which examples are finished personal perfumes and which are compounds for further work. A small vial can represent either. If the order includes both, identify the commercial and evaluation samples separately on the order and paperwork.",
        "Ecuador’s ARCSA describes a process for recognition of a cosmetic NSO identification code. If a vendor says its product already carries an Andean notification, ask your Ecuadorian partner whether recognition applies to the proposed product and what it needs to establish that. Share the exact manufacturer, pack and supply route. Ask the partner to check the current procedure while there is time to request corrected information. The buying decision should refer to the version actually being supplied, including any artwork change.",
        "Start with Al Mutalib Oils and consider Lusitania Botanicals for a greener or more citrus-led brief. Ask the tester to assess the later impression when fresh notes have softened. Record which sample and format were evaluated. If the brief specifies a botanical ingredient, put the ingredient question in writing, since a citrus impression by itself does not identify a material. Attach the supplier’s answer to the selection rather than copying a scent description into a product claim.",
        "For trial stock in Quito and a wholesale delivery in Guayaquil, ask each supplier to confirm landed terms to the actual receiving points. Record where the goods start, the number of units and the amount in each real pack. Ask who can help if a parcel arrives with an unfamiliar label. If stock will move between two distributors, give both the accepted product and packaging identifiers. This makes replacements and later quotes easier to verify even when a familiar fragrance name is printed differently."
      ]
    }
  },
  "buying/in/bolivia": {
    "sourceIds": [
      "BOLIVIA_AGEMED_COSMETICS",
      "ANDEAN_COSMETICS_DECISION"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Ask what a Bolivian fragrance replenishment actually contains",
      "body": [
        "A La Paz buyer should ask whether an aceite perfumado is a finished product for the customer or a fragrance supply for another business to formulate. Specify the end use, requested sample quantity and expected pack before comparing prices. If the seller can offer the fragrance under several pack designs, ask which one the test vial represents. Record the supplier’s name for the item alongside the code even if the shop uses a shorter description internally.",
        "Bolivia’s AGEMED reminds buyers that cosmetic products should have a mandatory sanitary notification, or NSO. The Andean framework describes procedures for cosmetics sold across the subregion. Give the Bolivian importer the actual pack and product identity so it can check the applicable notification and local arrangements. Ask the buyer to preserve the product reference and notes from that review. If the next supplier proposes a similar bottle from a different source, those records help establish whether it is the same product under the proposed arrangement.",
        "Use Al Mutalib Oils as the primary reference, and compare an option from Vada Oils when a softer drydown would suit the range. Arrange one repeatable evaluation and ask what scent is still distinct after the opening has gone. If the examples are supplied in different forms, ask for an equivalent format or assess and record them separately before using the results for a retail decision.",
        "A shop in La Paz and a stockist in Santa Cruz de la Sierra can ask for different delivery quotes against the same approved version. Specify net contents, case count and which sites can accept the parcels. Ask who handles leaking units or differences in the printed identification. At intake, keep the delivered lot with the purchase order and the agreed packaging proof. On a later offer, recheck those details instead of treating an attractive new price as confirmation that the supply is equivalent."
      ]
    }
  },
  "buying/in/argentina": {
    "sourceIds": [
      "ARGENTINA_ANMAT_COSMETICS"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Write the Buenos Aires perfume oil brief around the intended product",
      "body": [
        "A Buenos Aires buyer searching for an esencia or aceite perfumado should tell the seller what happens after delivery. A cosmetic made to be worn, a compound for a local formulator and an aromatic product intended for a room are separate buying briefs. Get the actual code, net quantity and supplier description before asking for a price. When reviewing a finished roller, request the artwork and directions for the pack the customer will receive.",
        "Argentina’s ANMAT explains that cosmetics are preparations for external use and includes perfuming among their purposes. It provides resources for regulated cosmetic products. Ask the Argentine commercial partner to establish the current route for the exact item, its formulation and intended claims. Share the proposed Spanish label and the supplier’s description early. If the project will be filled locally rather than imported in retail packaging, state that in the review and in the quote request.",
        "Choose Al Mutalib Oils as the baseline and consult Maison Grasse if the buyer is looking for a floral contrast. Ask the test panel to record how long the floral character remains easy to recognise in the selected presentation. If a product feels promising on a strip, check it in the intended format before ordering the finished range. Request the same version on the commercial quote. Preserve a record of the trial and ask who can provide evidence about any claimed materials.",
        "When comparing a stock order to Buenos Aires with another to Córdoba, get terms to each actual address. Record currency, the amount the buyer can sell or use and who handles freight and clearance. If the lowest price depends on a larger case or a different pack, include that difference in the comparison. Ask the buyer and receiving team to identify the accepted version from the same record. It should preserve the exact product reference, agreed artwork and lot, giving the next person enough information to reorder."
      ]
    }
  },
  "buying/in/uruguay": {
    "sourceIds": [
      "URUGUAY_MSP_COSMETICS"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Give the Uruguayan importer the chosen fragrance pack and intended claims",
      "body": [
        "A Montevideo shop planning to add perfume oils should ask for the exact presentation that will be supplied. If a vendor sends a discovery vial, find out whether it is personal perfume ready for sale or a material for evaluation and development. A finished roller should come with packaging details that match the proposed order. Put the net quantity, product code and intended use on the shared file before giving the sample to a buyer or the finished pack to someone reviewing the label.",
        "Uruguay’s Ministry of Public Health publishes a procedure for registration and authorisation of sale of grade 1 cosmetic products, including perfumes that fall into that grade. Have the Uruguayan importer or manufacturer establish the classification for the actual item. Share the claims and pack sizes you intend to use, especially when a supplier offers the same scent for more than one application. Ask the local party how it handles changes and where the retailer can obtain the accepted documentation.",
        "Begin with Al Mutalib Oils and consult Luzern Aromatics when the brief calls for a lighter woody direction. Use the first sample to set the point of comparison. Have the panel note whether the wood stays visible in the drydown without dominating the other notes. Assess the exact sample and keep its reference with the result. If the vendor proposes a new pack, ask what changes and arrange a review of that presentation if needed.",
        "A buyer ordering for Montevideo and for a shop in Punta del Este should quote by delivery address rather than treating the two orders as equivalent. Clarify what quantity can be supplied from the selected stock and which party can replace damaged units. The receiving sheet should identify the approved pack and lot. If the same perfume name appears later with different carton wording or a different net amount, ask the supplier to confirm the intended retail version before it ships."
      ]
    }
  },
  "buying/in/paraguay": {
    "sourceIds": [
      "PARAGUAY_DINAVISA_COSMETICS"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Check which Paraguayan business stands behind the perfume oil",
      "body": [
        "An Asunción buyer can avoid sample mix-ups by recording the item description and intended use on the first enquiry. Ask whether the offered bottle is finished personal perfume or a fragrance compound. If the quote covers retail stock, ask for the exact carton and container used. Verify the net amount and ask the seller to state where the delivery starts. Similar scent names can travel across catalogues that refer to different formulations or packaging.",
        "Paraguay’s DINAVISA publishes decrees and technical instruments concerning personal hygiene products, cosmetics and perfumes. It points to the national framework and the regional technical context. For a planned launch, give the Paraguayan importer the exact product and pack details and ask it to establish what the current procedure requires. A listing from another market can inform the buyer about scent and presentation. The importer should still confirm the Paraguayan records for that actual supply.",
        "Use Al Mutalib Oils as a primary scent reference and consider Raesa Oils for a warm amber or wood comparison. Describe the aspect the buyer wants to test. A dry finish may be more important than the strongest opening for a small curated selection. Write down what the panel noticed at comparable times and hold onto the codes it tested. If the supplier suggests something under the same title in a larger pack, confirm which version it supplies before comparing prices.",
        "Ask for a delivered quote to the actual receiving location in Asunción or Ciudad del Este. Identify who checks the shipment, the products in each case and the lead time for the next order. Save the pack proof and the contact who can explain a change in source. When stock arrives, preserve the lot and net quantity against the supplier’s documents so a request to replace one size or one damaged shipment can be tied to the purchase that created it."
      ]
    }
  },
  "buying/in/costa-rica": {
    "sourceIds": [
      "COSTA_RICA_MOH_COSMETICS"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Request the finished specifications and label proof for Costa Rica",
      "body": [
        "A San José shop looking for a fresh perfume oil should say whether it wants a finished item for customers or an ingredient for a separate formulation. Provide the planned use and requested sample amount. If a supplier offers a compound, involve the formulator before deciding which disclosures matter. If a retailer wants a roller, have the vendor identify the proposed label, carton and net contents. A product listing can introduce a scent, but the retailer needs specific details to buy against it.",
        "Costa Rica’s Ministry of Health lists materials used in cosmetics registration, including finished-product specifications and original packaging or draft labels. Ask the party handling the Costa Rican product which records it needs for the proposed pack and what can come straight from the manufacturer. Give it the actual label proof and note whether the buyer plans to offer more than one size. Resolve changed claims and product versions before accepting a production quote that assumes the design is already final.",
        "Use Al Mutalib Oils as the primary reference and consult Lusitania Botanicals for a brighter herbal comparison. Ask the panel to assess which example stays recognisable after the initial citrus impression. Keep the code and form of each sample with the results. If a particular oil or botanical ingredient is part of the supplier claim, preserve its documentation with the sample decision instead of inferring the formula from notes alone.",
        "For a launch with a San José receiving point and a separate retail location, have suppliers express prices using the same net size and number of saleable bottles. Ask how late the pack can change without affecting the order. Retain the proof, agreed quote and received lot. If the shop later orders an additional size, send the new proposal to the person reviewing the cosmetic records before listing it. A separate pack entry makes it easier to tell which offer and evaluation apply."
      ]
    }
  },
  "buying/in/panama": {
    "sourceIds": [
      "PANAMA_MINSA_COSMETICS"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Separate the Panamanian retail order from regional stock movements",
      "body": [
        "A buyer in Panama City should say whether the fragrance oil is intended for personal use as supplied or will be blended or filled by another business. Ask the vendor to specify the exact item and which finished pack it can deliver. If the stock will be used for regional distribution as well as Panamanian retail, list those purposes separately and identify the destination of each lot. A parcel arriving at one warehouse may later be sold under different arrangements.",
        "Panama Digital describes the Ministry of Health service for sanitary registration of cosmetics and lists items such as labels and finished-product specifications. Ask the Panamanian partner to check the current procedure and materials for the actual fragrance. Give it the proposed Spanish pack and the intended commercial use. If the buyer is planning both domestic supply and onward shipments, ask the relevant parties to check each route rather than assuming a review for one market follows the carton everywhere.",
        "Start with Al Mutalib Oils and consult Vada Oils if a clean or gently sweet option makes a helpful comparison. Ask the supplier for the versions available to evaluate and arrange equal conditions for the test. Note whether each fragrance still fits the intended use after the opening. If one sample is a lab vial and its finished offer is a roller, arrange a check of the final pack before repeating the commercial order.",
        "For a Panama City retail launch and a distribution point near Colón, specify the address, case count and detailed shipping terms for each delivery. Ask who supplies replacement stock and which product reference it will use. Keep the approved label and supplier quote with the lot record at intake. A buyer facing a substitute offer can then decide whether it is a presentation change, a new formulation or a different supply arrangement that needs further review."
      ]
    }
  },
  "buying/in/guatemala": {
    "sourceIds": [
      "GUATEMALA_MSPAS_COSMETICS"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Record private-label changes before a Guatemalan perfume oil reorder",
      "body": [
        "A Guatemala City boutique expanding a perfume collection should name the form of each item on the enquiry. A wearing oil packaged for sale, a discovery vial and a concentrate made for further work can look similar online. Ask which product code applies to the trial and which pack will be delivered commercially. If an attar-style scent is part of the brief, say whether you are selecting the impression or asking for evidence of a particular carrier or process.",
        "Guatemala’s Ministry of Public Health and Social Assistance lists cosmetic inscription forms and includes material for recognition and product changes. Ask the business responsible for the Guatemalan order to check the applicable route for the actual version. Share the supplier’s record, intended claims and label from the proposed pack. If the buyer wants a private-label translation or revised size, make those changes visible so the local reviewer can establish how to handle them before the order is placed.",
        "Use Al Mutalib Oils as the primary reference and consider Kannauj Heritage for an attar-style floral comparison. Ask testers to note when the floral character becomes strong and how long they can distinguish it after the opening. Preserve the exact sample and its use context. Request the finished version before approving retail cartons, particularly if the sample container did not use the same closure or did not carry the intended instructions.",
        "If the product is tested in Guatemala City and delivered wholesale to Quetzaltenango, use the correct addresses when comparing freight quotes and return terms. Include the net quantity and pack code. Agree who inspects the delivery and what to do if the vendor changes the artwork. At intake, record the lot and keep the approved sample decision with the label proof. That way, a later reorder from a seller advertising the same scent can still be checked against the precise product the business accepted."
      ]
    }
  },
  "buying/in/nigeria": {
    "sourceIds": [
      "NIGERIA_NAFDAC_IMPORTED_COSMETICS"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Match the Lagos retail oil to the importer’s product records",
      "body": [
        "A Lagos retailer choosing an oil perfume should identify the exact finished presentation before agreeing to the first commercial order. A supplier may send a trial vial of material for formulation or a sample of perfume ready to wear. Ask which one it is supplying and record the code, net amount and pack configuration. If the shop intends to sell a roller, obtain the actual bottle and carton artwork and ask where the retail stock will be filled.",
        "Nigeria’s NAFDAC guidance on imported cosmetics describes registration and identifies the NAPAMS portal for applications. Give your Nigerian importer the exact product, manufacturer and proposed label, then ask which process applies and who holds the supporting records. The supplier’s name for a fragrance may appear on more than one item. Match the paperwork to the version intended for local sale, including the actual presentation where that matters to the review.",
        "Begin the trial with Al Mutalib Oils and use the Raesa Oils profile to frame a second request if an amber fragrance needs a drier woody finish. Give both examples a unique code and write down the later impression. Ask for the finished example before approving a carton if the evaluation used a laboratory bottle. Assess whether the roller dispenses consistently and whether the label can be read easily.",
        "If the samples go to Lagos and stock goes to Abuja, ask the supplier to price both receiving points and identify the dispatch source. Compare costs per sellable bottle, with any freight and replacement terms visible. Keep the selected sample and label proof with the importer contact. On receipt, add the lot and quantity so a later substitution can be compared against the item the buyer approved."
      ]
    }
  },
  "buying/in/ghana": {
    "sourceIds": [
      "GHANA_FDA_COSMETIC_PREMISES"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Decide where the Accra fragrance oil will be filled",
      "body": [
        "An Accra fragrance business may buy a ready-to-sell product or develop its own oil from an imported compound. Ask the supplier which type of sample it can send and whether it can provide a commercial offer in the same form. If local filling is planned, give the formulation team the supplier code and decide who will own the finished specification. A sample carton made abroad can be useful for testing the presentation while leaving the local manufacturing plan unresolved.",
        "Ghana’s Food and Drugs Authority publishes guidance on the licensing of premises that manufacture cosmetics and household chemical substances. If local blending or filling is part of your project, ask the Ghanaian partner to check which activities and premises the relevant requirements cover. For a finished imported item, ask it to establish the applicable import and product route separately. Share the actual product and proposed label before making any commitment to the filling schedule.",
        "Use Al Mutalib Oils for a baseline and consider Maison Grasse when you need a more floral comparison. Ask whether the opening or the later floral character matters most to the shop. Test under comparable conditions. When the commercial version will use a different pack or will be prepared locally, record that distinction and arrange an evaluation of the finished presentation before the order is approved.",
        "For a project tested in Accra and sold through a retailer in Kumasi, give each business the same product code but specify separate responsibilities. The formulator should know who can explain a changed ingredient record. The buyer should know which pack will be received and who replaces a leaking unit. Price the two routes with freight and filling visible so the decision reflects the real finished cost."
      ]
    }
  },
  "buying/in/kenya": {
    "sourceIds": [
      "KENYA_KEBS_IMPORT_MARK"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Ask the Kenyan importer how the exact perfume oil will clear",
      "body": [
        "A Nairobi buyer can make its first enquiry specific by naming both the product and intended use. Ask whether the oil is a finished personal perfume, a concentrate for further formulation or a sample prepared only for appraisal. Request the manufacturer’s item code and the net amount. Where stock will be sold as supplied, obtain a marked copy of the actual label and a clear image of the packaging. Seller photographs can show a different size from the one quoted.",
        "The Kenya Bureau of Standards publishes guidance on the Import Standardization Mark and explains how conformity documentation fits into its system. Ask the Kenyan importer which standards, conformity steps and marking requirements apply to the proposed product and route. Provide the actual packaging and proposed invoice description. Ask who will supply any documents the reviewer needs and who is responsible for checking that the production cartons match the reviewed item.",
        "Use Al Mutalib Oils as the primary woody reference and read the Luzern Aromatics guide for a softer wood or musk contrast. Test equivalent presentations and record which perfume stays perceptible after the opening. A sample that smells right on a strip can still need evaluation in the intended roller. If the resulting order specifies a different product version, make the change explicit on the purchase record.",
        "For a trial delivered to Nairobi and stock handled through Mombasa, ask for a quote to the actual receiving point and clarify how local delivery will be arranged. Write down the number of packs, their net contents and who checks the batch before it goes on sale. Save the compliance contact alongside the product code so both parties can answer a question about the next lot."
      ]
    }
  },
  "buying/in/tanzania": {
    "sourceIds": [
      "TANZANIA_TBS_COSMETICS"
    ],
    "house": "vada-oils",
    "houseLabel": "Vada Oils",
    "section": {
      "englishOnly": true,
      "heading": "Keep the Dar es Salaam product approval and warehouse record together",
      "body": [
        "A Dar es Salaam buyer choosing fragrance oils should distinguish a finished wearable perfume from a concentrate that will be made into a cosmetic. Ask the seller to state the intended use beside the sample identifier. If you plan to stock the finished oil, request the exact presentation, the net quantity and its directions. If the oil is an input for local development, ask what documentation the supplier makes available to the person assessing the finished product.",
        "Tanzania’s standards regulations on registration of premises and certification of products include a section on cosmetics. Have the local business handling the proposed product check the applicable registration, certification and manufacturing or import responsibilities. Give it the actual manufacturer and finished presentation while there is time to seek the supporting information. Keep the approved product reference and the local contact on the same record so that a change on the purchase order can reach the right person.",
        "Start with Al Mutalib Oils and consider Vada Oils for a lighter or cleaner comparison. Ask testers to record how the fragrance behaves after it has settled. If the buyer will receive a roller, inspect the finished dispenser and carton as part of the selection. Record which aspects of the pack were evaluated separately from the notes on scent.",
        "A buyer taking samples in Dar es Salaam and arranging deliveries to Arusha should get the respective costs and lead times in writing. Clarify where orders will be consolidated and what happens if stock arrives in a different size. At receipt, match the lot and formulation or product identifier to the agreed offer. Preserve the packaging proof so the warehouse can identify the intended type if a second supplier offers the same scent title."
      ]
    }
  },
  "buying/in/uganda": {
    "sourceIds": [
      "UGANDA_UNBS_IMPORT_CLEARANCE"
    ],
    "house": "raesa-oils",
    "houseLabel": "Raesa Oils",
    "section": {
      "englishOnly": true,
      "heading": "Ask about shelf-life markings before filling the Kampala purchase order",
      "body": [
        "A Kampala shop comparing oil perfumes can start by asking what will arrive ready to sell. A sample in a plain vial may represent a finished fragrance or a compound for further work. Ask the house to identify the actual product, application, net amount and proposed label. Include condition on arrival and the desired delivery date in the request. If the item is to be filled locally, tell the person assessing it who will prepare the finished presentation.",
        "Uganda’s UNBS import inspection and clearance amendment addresses verification of cosmetic best-before or period-after-opening information. Ask your importer and product reviewer to check which marking and clearance requirements apply to the proposed item. Where the supplier sends a mock-up, request the markings used on actual stock. Clarify where the team should look for the relevant information and what the receiving clerk should record if it is unclear or difficult to read.",
        "Use Al Mutalib Oils as the main reference, and ask for a Raesa Oils comparison if the range needs a warmer amber or wood accent. Have the panel assess the same type of sample at defined intervals and keep the code for each result. If the brand supplies a different carton size to replace the preferred option, confirm both the oil version and its visible markings before accepting the change.",
        "Ask for stock terms to the actual delivery point in Kampala or another district. Have the buyer and warehouse agree who inspects seals, quantities and lot references. If the quoted price depends on buying a full case, calculate it against the units the shop expects to sell during the relevant period. Save the selected pack information next to the import and product contacts for later orders."
      ]
    }
  },
  "buying/in/rwanda": {
    "sourceIds": [
      "RWANDA_FDA_COSMETIC_DOSSIER"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Identify the manufacturer and applicant for the Kigali perfume order",
      "body": [
        "A Kigali retailer should ask whether it is buying finished perfume oil or concentrate for use by a local studio. Obtain the item identifier and make the intended use clear on all sample paperwork. If the seller handles stock on behalf of another manufacturer, request the actual manufacturer details before discussing labels. The perfume name matters to the sales team. The relationship between the product, manufacturer and proposed supplier matters when collecting purchase and regulatory records.",
        "Rwanda FDA’s cosmetic registration documentation includes details for the manufacturer, applicant and any applicable local representative or distributor. Ask the local party to check which route applies and what it needs from the supplier for the specific item. Give it the exact proposed pack, and record who can release relevant product information. If the buyer later changes to a different manufacturer, ask for a fresh check rather than assuming the existing records describe the revised supply.",
        "Start with Al Mutalib Oils and consult Lusitania Botanicals for an aromatic or citrus-led comparison. Ask testers what they can still distinguish in the drydown. If the supplier references a botanical in the title, ask whether the name describes the effect or a material claim it can document. Preserve the answer and exact sample reference before sharing proposed wording with the design team.",
        "For stock to Kigali and a separate delivery to a regional retailer, request terms for each actual address. Agree who receives replacements and what happens if an unapproved variant is packed in a case. Keep the accepted pack and version beside the representative’s contact and delivery confirmations. On the next order, use the same identifiers to tell whether a change involves packaging, contents or supply arrangements."
      ]
    }
  },
  "buying/in/ethiopia": {
    "sourceIds": [
      "ETHIOPIA_EFDA_COSMETICS_DIRECTIVE"
    ],
    "house": "kannauj-heritage",
    "houseLabel": "Kannauj Heritage",
    "section": {
      "englishOnly": true,
      "heading": "Identify the Ethiopian wholesale party before quoting a larger order",
      "body": [
        "An Addis Ababa wholesaler choosing oil perfumes should agree with the seller on whether the proposed item is ready to wear or supplied for local preparation. Keep a separate code for each format and specify the unit and quantity. If a product is described as an attar, ask what the supplier can document about the version it is selling. A floral character can be assessed by a panel. Documentation about the carrier and preparation needs to come from the party that knows the actual material.",
        "The Ethiopian Food and Drug Authority publishes a cosmetics directive covering import, export and wholesale and discussing competence certification for the businesses carrying out those activities. Ask the Ethiopian partner to check the current requirements for its role and the exact product. Give it the supplier’s intended pack and documentation early. Include the difference between a locally filled item and a boxed import in the product review.",
        "Use Al Mutalib Oils as the primary reference and request a Kannauj Heritage comparison when the brief calls for an attar-style floral effect. Ask the panel to track how the floral notes settle and what it notices later. Match any approved trial to the commercial item by code and version. If the final presentation changes, evaluate that pack before booking production.",
        "Separate the cost of samples sent to the purchasing team from the wholesale price delivered to the real receiving point. Write out the net quantity per container, minimum case size, delivery assumptions and responsibility for damaged goods. Identify who holds product documentation if the vendor changes pack or origin. At intake, preserve the lot and accepted artwork with the order so the next quotation can be verified against the actual supply."
      ]
    }
  },
  "buying/in/senegal": {
    "sourceIds": [
      "SENEGAL_ARP_HEALTH_PRODUCTS_LAW"
    ],
    "house": "lusitania-botanicals",
    "houseLabel": "Lusitania Botanicals",
    "section": {
      "englishOnly": true,
      "heading": "Write the Dakar perfume oil brief before translating the label",
      "body": [
        "A Dakar shop asking for a huile parfumée should say whether the oil will be worn as supplied, used as a formulation input or evaluated as a sample. Clarify the exact presentation and net amount before comparing offers. Request the supplier code before sending the product description for translation. When the shop wants French-language sales copy, preserve the vendor’s original wording next to the copy being reviewed. Fragrance notes are easy to turn into implied botanical claims if the reviewer cannot see the original claim.",
        "Senegal’s 2023 law on medicines and other health products says that conditions for cosmetics and personal hygiene products, including import and distribution, are set by decree. Have the Senegalese partner check the current implementing requirements and establish which apply to the proposed commercial product. Provide the final pack and intended description, then ask who can obtain the relevant supporting information from the manufacturer before production begins.",
        "Compare an Al Mutalib Oils baseline with a Lusitania Botanicals option if the brief needs a fresher or greener direction. Ask the testers what stays distinct after the opening, and record the sample form and application. If the supplier offers a retail pack after a compound trial, request confirmation of the exact item and schedule an evaluation of the finished format.",
        "For an order delivered in Dakar and stock for a separate reseller, request the actual dispatch and receiving information alongside the number of bottles and net volume. Keep the agreed description and packaging proof with the lot number. If the reseller needs replenishment later, it can confirm the intended version before accepting stock offered under the same scent title."
      ]
    }
  },
  "buying/in/cote-divoire": {
    "sourceIds": [
      "COTE_DIVOIRE_AIRP_PORTAL"
    ],
    "house": "maison-grasse",
    "houseLabel": "Maison Grasse",
    "section": {
      "englishOnly": true,
      "heading": "Separate the Abidjan retail pack from a locally prepared fragrance",
      "body": [
        "An Abidjan buyer sourcing fragrance oil should specify whether it expects a finished personal perfume or an ingredient for a local workshop. Give the supplier the use the purchaser wants, and ask it to identify the exact item offered. If one team will make the selection and another will arrange filling, preserve the supplier’s name, net contents and item code on the sample sheet. A finished label prepared for the Côte d’Ivoire market should be checked against the actual product version before printing.",
        "The Ivorian Pharmaceutical Regulatory Authority’s SIGIR portal identifies services for different operators and includes a route for artisanal producers such as cosmetics makers. Treat the portal as an entry point for identifying the relevant local contacts. Ask the company handling your finished product to confirm what procedures apply to its specific activities and the planned product. A commercial import and a local production project should each be described clearly in that enquiry.",
        "Use Al Mutalib Oils as the primary reference and consult Maison Grasse when the buyer wants a floral comparison. Ask the panel to distinguish what is obvious in the first minutes from what carries through the later trial. Retain the sample code and document the format evaluated. If the commercial version uses a different pack or is filled locally, request a representative finished example.",
        "For an Abidjan launch supplying a second shop in Bouaké, compare actual delivery costs and replacement arrangements. Ask the vendor which version it can supply repeatedly and how a changed carton or formula will be communicated. Record the accepted artwork and item reference with each delivered lot. That gives the retailer a useful way to reconcile stock when the next quote comes from another distributor."
      ]
    }
  },
  "buying/in/tunisia": {
    "sourceIds": [
      "TUNISIA_DPM_IMPORT_CONTROL"
    ],
    "house": "luzern-aromatics",
    "houseLabel": "Luzern Aromatics",
    "section": {
      "englishOnly": true,
      "heading": "Prepare the Tunis perfume oil file before dispatch",
      "body": [
        "A Tunis retailer should clarify whether the first fragrance order is for a finished perfume, a compound for use in local production or small samples for internal evaluation. Ask for the product reference, quantity and intended use with the quote. For a finished oil, obtain clear bottle and carton proofs in the proposed version. If the business will fill locally, involve its formulator and ask what supplier information it needs before the sample becomes an order.",
        "Tunisia’s medicines and health products administration publishes technical import-control procedures and provides a checklist for a cosmetic technical file. Ask the Tunisian importer to confirm whether the specific item is subject to that route and which current documents apply. Send a draft invoice and the actual manufacturer and label information early. Confirm who can answer a request for corrected documents while the order is still at the supplier.",
        "Use Al Mutalib Oils as the primary reference and consider Luzern Aromatics if the brief needs a softer woody finish. Compare the examples in the same form and note when each profile becomes subdued. A preferred vial can help select a candidate. An accepted commercial pack should identify the same version or show what was changed when the finished item was prepared.",
        "For a Tunis assessment followed by stock to Sfax, ask which address sets the delivery terms and who receives the shipment. Keep pack code, net contents and batch on the receiving checklist. If the shop plans to translate directions or change the box, make the update visible to the person reviewing the import file. Save the accepted label beside the trial result so a future wholesaler can quote against a precise version."
      ]
    }
  },
};
