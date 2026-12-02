import { makeArticles, type Entry } from './gcc-fragrance-sourcing.ts';

const services = ['fragrance-oils', 'wholesale-perfumes', 'white-label-perfume', 'perfume-manufacturing'] as const;
type Guide = Omit<Entry, 'service' | 'sourceIds'>;

function guides(country: string, sourceIds: string[], entries: [Guide, Guide, Guide, Guide]) {
  return makeArticles(country, entries.map((entry, index) => ({ ...entry, service: services[index], sourceIds })));
}

export const internationalFragranceSourcingArticles = [
  ...guides('united-states', ['FDA_FRAGRANCE_COSMETICS', 'FDA_COSMETIC_FACILITY_LISTING'], [
    {
      title: 'How to source fragrance oil concentrates for US perfumery',
      summary: 'Compare US formulation trials and bulk concentrate offers by application, lot and usable weight.',
      directAnswer: 'Ask for a coded evaluation pack and a bulk quote for the same concentrate. State whether you are making a personal perfume, a room fragrance or another product. FDA guidance explains that a fragrance product’s intended use affects how it is regulated.',
      sections: [
        ['Test in the intended base', 'A New Jersey studio comparing two woody oils should trial both in its actual spray base and record the dilution and drydown. Request net weight and density if one vendor quotes fluid ounces and another quotes pounds. Compare cost at the dose you actually approve.'],
        ['Keep the input record available to the finished-product team', 'Ask for the current safety data, product identifier and a path for the responsible business to obtain relevant ingredient information. If you will introduce a finished personal perfume, have that business use the FDA registration and listing guidance to assess its own obligations. Ask the carrier to confirm acceptance of the production pack before quoting delivered cost.'],
      ],
      nextSteps: ['Send the finished application, trial size, bulk weight and receiving ZIP code.'],
    },
    {
      title: 'How to source original branded perfume wholesale in the US',
      summary: 'Compare domestic and imported retail cartons by UPC, condition and delivered cost per saleable unit.',
      directAnswer: 'Quote the exact UPC, concentration and bottle size from both domestic inventory and any overseas offer. Ask for seller invoices and batch identification, and have the US receiving business check the exact finished presentation before reserving imported cartons.',
      sections: [
        ['Price arrival at the same warehouse', 'A Florida distributor can benchmark a local 24-unit case against the same boxed SKU from Dubai. Count sealed units separately from testers and include freight, broker charges and handling in the comparison. Ask how a regional pack substitution or damage claim will be handled.'],
        ['Review the item that will actually be sold', 'Identify the business on the retail pack and ask who can confirm applicable MoCRA listing responsibilities or exemptions. An FDA facility registration or product listing is an administrative record. Evaluate authenticity separately using provenance and invoice records for the inventory you are buying.'],
      ],
      nextSteps: ['Send UPCs, sealed case counts, destination ZIP code and the latest acceptable receiving date.'],
    },
    {
      title: 'White-label perfume sourcing for US brands',
      summary: 'Approve a stock fragrance and branded packaging while allocating US cosmetics responsibilities.',
      directAnswer: 'Choose a proven scent and stock bottle, then review the filled proof and finished label. Agree before printing who will maintain the underlying records and who will handle any applicable cosmetic listing for the product sold under your name.',
      sections: [
        ['Price the first run and one realistic reorder', 'A Brooklyn brand can quote one stock scent in a 30 mL bottle with a label first, then price a printed carton separately. Ask which minimums apply per scent and artwork. Read the label on the production glass and write down what happens to unused packaging.'],
        ['Agree on the filing and evidence handoff', 'FDA guidance identifies different obligations for facility registration and product listing, with exemptions in some cases. Ask the supplier what information it can furnish to the business responsible for the finished US pack. Record how the supplier will report fragrance or packaging changes after the first run.'],
      ],
      nextSteps: ['Share the scent brief, bottle format, label owner, planned quantity and intended sales channel.'],
    },
    {
      title: 'How to commission custom perfume manufacturing for the US',
      summary: 'Define formula rights, filled pilot requirements and technical handover for a US launch.',
      directAnswer: 'Commission scent development separately from bulk filling. Approve a finished pilot in the intended spray pack and assign formula access, supporting records and applicable MoCRA filings before issuing a production order.',
      sections: [
        ['Negotiate the right to reproduce the approved formula', 'A Los Angeles brand should ask how many revisions the quote includes and whether another factory can reproduce the final version. Define the reference pilot, batch identification and which raw-material changes require prior approval. Obtain a filled sample with the production pump.'],
        ['Identify the facility and finished-product responsibilities', 'Compare a US-filled run and an overseas finished run as different manufacturing plans. Ask who operates each facility and who handles product listing where required under FDA guidance. Put deadlines for supplying ingredient, packaging and batch information into the contract.'],
      ],
      nextSteps: ['Send a target scent, finished unit cost, run size, planned filling location and the party handling US records.'],
    },
  ]),
  ...guides('canada', ['HEALTH_CANADA_COSMETIC_NOTIFICATION', 'HEALTH_CANADA_COSMETIC_LABEL'], [
    {
      title: 'How to source fragrance concentrates for Canadian perfumery',
      summary: 'Compare Canadian trial and bulk fragrance oil orders and request downstream ingredient information.',
      directAnswer: 'Ask for the concentrate revision and trial pack you can reorder in bulk. Tell the supplier which finished cosmetic you intend to make and ask what ingredient and fragrance-allergen information it can give the Canadian product team.',
      sections: [
        ['Run a repeatable trial', 'A Montréal studio can compare a ready-to-wear oil and a formulation concentrate by recording each product’s intended use before opening the sample. Test only in the intended format. Quote usable net weight for the approved concentrate and identify whether the bulk pack comes from the same lot.'],
        ['Ask for data in time to review the finished label', 'Health Canada’s notification guide discusses fragrance allergens and the label guidance describes ingredient information. Ask when supporting data will be available for the actual formula version. Keep technical input costs separate from freight to the receiving Canadian postal code.'],
      ],
      nextSteps: ['Share the sample code, finished format, desired production pack and Canadian postal code.'],
    },
    {
      title: 'How to source original branded perfume wholesale in Canada',
      summary: 'Compare saleable cartons and verify the Canadian pack and notification handoff for exact SKUs.',
      directAnswer: 'Request the boxed Canadian presentation by UPC or EAN. Compare it with imported stock only after checking the actual label, case count and which business will handle Canadian cosmetic notification.',
      sections: [
        ['Match the package before comparing offers', 'A Toronto buyer supplying a Montréal branch should request images of the bottle and carton offered, with any bilingual information and metric quantity visible. An overseas pack with a familiar fragrance name can still be a different retail presentation. Compare identical saleable units and record who handles rejected cases.'],
        ['Send the importer the correct sales and pack data', 'Health Canada says manufacturers and importers must notify it within ten days after first selling a cosmetic in Canada. Ask the relevant business to confirm who handles notification and label review for the actual product. Link invoice lines, lot markings and the agreed delivered CAD cost at receiving.'],
      ],
      nextSteps: ['Send retail identifiers, carton counts and the intended Canadian receiving and sales locations.'],
    },
    {
      title: 'White-label perfume sourcing for Canadian brands',
      summary: 'Choose a stock scent and approve complete Canadian label artwork before printing.',
      directAnswer: 'Pick an existing fragrance and stock pack, then send a filled packaging proof for Canadian label review before print. Confirm the product identity, net quantity and ingredient information before locking the design.',
      sections: [
        ['Allocate space for the actual Canadian presentation', 'A Vancouver brand aiming to sell nationally can test a label on a 10 mL spray and decide what information fits on the bottle or outer pack. Have the responsible team review required bilingual information and check the destination’s additional requirements where applicable. Keep final supplier print dimensions in the proof.'],
        ['Set up the notification handoff before first sale', 'Record the first-sale plan, formula version and person responsible for the Canadian cosmetic notification. Ask the factory which fragrance-allergen and ingredient data it will provide and how it will report a stock-scent revision. Judge reorder cost using the same decorated pack and exact scent reference.'],
      ],
      nextSteps: ['Send the reference scent, stock bottle and carton, proposed artwork, quantity and intended Canadian sales area.'],
    },
    {
      title: 'How to commission custom perfume manufacturing for Canada',
      summary: 'Set custom formula approval, fragrance-allergen documentation and pilot handover for Canada.',
      directAnswer: 'Agree on formula ownership and pilot acceptance, and make delivery of technical records a production milestone. Give the Canadian notification and label team the formulation data for the specific version you plan to sell.',
      sections: [
        ['Compare development and production as separate commitments', 'A Calgary brand can commission a dry woody spray, approve its drydown and evaluate the filled bottle at pilot stage. Define who can reproduce the scent, what changes require buyer sign-off and which batch records travel with the first production delivery.'],
        ['Make formula changes visible to the Canadian team', 'Health Canada’s guidance covers notification and ingredient labelling. Ask the factory to identify the formula version and provide the applicable ingredient and allergen data for that version, with a process for notifying the responsible business about later changes. Check the finished pack against the pilot before the commercial lot is released.'],
      ],
      nextSteps: ['Share the scent brief, fill, target quantity, Canadian sales locations and the owner of the product file.'],
    },
  ]),
  ...guides('united-kingdom', ['GB_COSMETIC_MARKET_GUIDANCE', 'UK_COSMETIC_NOTIFICATION_SERVICE'], [
    {
      title: 'How to source fragrance concentrates for UK perfumery',
      summary: 'Compare trial and bulk fragrance oil offers and plan documents for the intended finished product.',
      directAnswer: 'Ask a supplier to identify the concentrate and test it in your finished formula before approving a bulk quote. Confirm whether your later retail launch targets Great Britain, Northern Ireland or both.',
      sections: [
        ['Measure the repeat order by usable stock', 'A Manchester maker can trial a concentrate in a test spray and request the same revision in a sealed production pack. Compare delivered GBP per usable kilogram at the approved dose. Write down when a substituted lot requires another trial.'],
        ['Get the information the finished-product reviewer needs', 'Ask who can release relevant ingredients and usage information to the safety assessor. GOV.UK describes the Great Britain Responsible Person and cosmetic notification process, and points to a separate process for Northern Ireland. Verify which finished-market pathway applies when the trial leads to a retail product.'],
      ],
      nextSteps: ['Send your application, sample code, bulk amount and UK delivery postcode.'],
    },
    {
      title: 'How to source original branded perfume wholesale in the UK',
      summary: 'Compare exact finished retail cases and check the market-ready pack for Great Britain or Northern Ireland.',
      directAnswer: 'Ask for the exact EAN, concentration, printed pack and sealed unit count. Confirm the receiving market before comparing domestic stock and overseas cartons, since Great Britain and Northern Ireland have separate cosmetics processes.',
      sections: [
        ['Compare like-for-like stock at the receiving point', 'A Birmingham distributor can benchmark domestic stock against an import by requiring identical retail identifiers, a box photo and batch records. Compare delivered cost per usable bottle and resolve what happens to missing cartons, testers and alternate packaging.'],
        ['Identify the responsible business for each destination', 'Ask the importer to check the finished pack and identify its Responsible Person and applicable notification route. A Birmingham delivery and onward sales to Belfast need to be assessed in their own market context. Use the actual sale destination in the broker and product review brief.'],
      ],
      nextSteps: ['Send product identifiers, sealed quantities, delivery postcode and whether the stock is intended for Great Britain, Northern Ireland or both.'],
    },
    {
      title: 'White-label perfume sourcing for UK brands',
      summary: 'Approve a stock fragrance, finished retail pack and cosmetic responsibilities before printing.',
      directAnswer: 'Choose a ready-made fragrance and price the stock bottle with your label. Before printing, have the business responsible for the target UK market review the perfume in its exact packaging and agree who supplies the information for product assessment and notification.',
      sections: [
        ['Make the print proof a purchase milestone', 'A Bristol studio can compare an applied label with a custom carton on a stock spray. Ask for minimums by scent and art file and quote repeat artwork separately. Approve the compatibility and label legibility on the filled bottle you will buy.'],
        ['Place the finished pack into the right market process', 'GOV.UK’s Great Britain guide covers a Responsible Person and associated assessment and record responsibilities. Its notification service identifies a separate Northern Ireland route. Confirm the finished pack, intended claims and sales geography before committing to print and delivery dates.'],
      ],
      nextSteps: ['Send the scent, bottle, art status, quantities and target UK sales market.'],
    },
    {
      title: 'How to commission custom perfume manufacturing for the UK',
      summary: 'Define formula rights, pilot tests and responsible-person handover for a UK perfume launch.',
      directAnswer: 'Agree who can reproduce the formula, approve the actual filled pilot and require the technical documents at a defined milestone. Set the intended markets early so the production and filing teams can budget separately for Great Britain and Northern Ireland if needed.',
      sections: [
        ['Approve a repeatable reference', 'A London founder can set a target for a dry woody extrait and approve it in the intended sprayer, with written tolerances for fill and packaging. Quote creative development, trial revisions and commercial production separately and write down how later formula substitutions will be assessed.'],
        ['Name the recipients of the manufacturer’s records', 'Identify the responsible business and safety assessor before ordering a commercial lot. GOV.UK describes safety assessment, product information and notification for Great Britain. Confirm separately what the notification service and applicable Northern Ireland process mean for the intended retail distribution.'],
      ],
      nextSteps: ['Send the formula brief, test and approval criteria, intended territories and division of manufacturing and filing roles.'],
    },
  ]),
  ...guides('australia', ['AICIS_COSMETIC_INTRODUCTIONS', 'AICIS_IMPORTED_INGREDIENTS', 'AU_COSMETICS_INGREDIENT_LABELLING'], [
    {
      title: 'How to source fragrance concentrates for Australian perfumery',
      summary: 'Trial a concentrate and compare locally sourced and imported inputs for Australian production.',
      directAnswer: 'Test the exact concentrate in your intended base and quote its replenishment pack separately. Ask who is importing the ingredients. AICIS guidance distinguishes buying inputs domestically from introducing them yourself.',
      sections: [
        ['Calculate usable cost at the lab', 'A Melbourne producer can compare a locally stocked essence and an overseas concentrate at the same approved working strength. Specify the net weight, current trial reference and manufacturing quantity. Compare freight to the actual lab and ask how the supplier handles a changed concentrate version.'],
        ['Budget for the supply path and the finished label', 'Ask the importer to check its AICIS obligations against the exact ingredients and route. Request information the Australian product team can use for finished ingredient labelling where applicable. Confirm transport acceptance separately when moving from an evaluation vial to a production pack.'],
      ],
      nextSteps: ['Send the formulation application, evaluation quantity, production amount and Australian delivery postcode.'],
    },
    {
      title: 'How to source original branded perfume wholesale in Australia',
      summary: 'Compare finished cartons by barcode, Australian pack information and cost at the warehouse.',
      directAnswer: 'Quote the same boxed retail variant from a domestic wholesaler and any overseas supplier. Inspect the actual packaging and agree who checks ingredient labelling and applicable AICIS obligations before imported stock is ordered.',
      sections: [
        ['Use a common receiving address', 'A Perth retailer can compare a case already held in Australia with the same 100 mL SKU imported from abroad. Include onward freight and count sealed saleable units separately from testers. Obtain the barcode, retail packaging images and batch reference and agree a process for transit damage.'],
        ['Check what travels with the retail stock', 'ACCC guidance covers cosmetics ingredient labelling. Ask for the ingredient information available to your buyer for the exact retail SKU, and ask who is responsible for reviewing it. For direct imports, check AICIS requirements with the party introducing the goods.'],
      ],
      nextSteps: ['Send retail barcodes, case counts, Australian warehouse postcode and deadline.'],
    },
    {
      title: 'White-label perfume sourcing for Australian brands',
      summary: 'Approve stock packaging, ingredient artwork and import responsibilities for an Australian label.',
      directAnswer: 'Choose an existing scent and approve a filled packaging proof before buying decorated stock. Have the Australian business check ingredient labelling and decide whether it is importing the finished product or buying from a domestic supplier.',
      sections: [
        ['Price both the launch and a repeat run', 'A Brisbane gifting label can price a stock spray with an applied label against the same pack with a printed carton. Ask which component drives the minimum per design and how long the factory can replenish it. Proof the actual pack and confirm what happens to unused decoration.'],
        ['Align the supplier’s information with the proposed route', 'Give the Australian reviewer the ingredient record and pack proof so it can check the ACCC mandatory standard where applicable. If buying finished stock from overseas, have the importing business check AICIS guidance for cosmetic ingredients and agree how the maker will report changes to the stock formula.'],
      ],
      nextSteps: ['Send the existing scent option, bottle and carton choice, artwork status and intended Australian sales channel.'],
    },
    {
      title: 'How to commission custom perfume manufacturing for Australia',
      summary: 'Plan formula rights, local versus overseas filling and commercial pilot approval for Australia.',
      directAnswer: 'Commission a custom perfume against a written brief, approve a filled production-format pilot and identify who introduces the ingredients into Australia. Compare the responsibilities for a locally filled run and a finished overseas run before selecting the factory.',
      sections: [
        ['Put responsibility for inputs into each quote', 'A Sydney brand can compare a local manufacturer sourcing inputs in Australia with an overseas turnkey offer. List the ingredient source, filling site and importer in each option. Ask who controls the formula and how to reproduce the approved pilot if you change manufacturing partners.'],
        ['Make documentation part of acceptance', 'AICIS explains how importing or buying locally can affect registration responsibilities. Give the Australian product team the relevant formula records and a final pack proof it can review against ACCC ingredient-labelling guidance. Require batch identification and an agreed process for formula or package changes.'],
      ],
      nextSteps: ['Send the scent brief, formula rights needed, pilot format, filling preference and receiving location.'],
    },
  ]),
];
