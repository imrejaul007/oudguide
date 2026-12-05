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
  ...guides('new-zealand', ['NZ_EPA_COSMETICS', 'NZ_EPA_UPDATED_COSMETICS_RULES'], [
    {
      title: 'How to source fragrance concentrates in New Zealand',
      summary: 'Compare concentrate grades and sample-to-bulk quotes for a New Zealand workshop.',
      directAnswer: 'Ask for a coded trial in the format your workshop will use, then quote the same reference by net weight at production scale. Have the importer assess the concentrate’s own hazard classification and the finished cosmetic separately.',
      sections: [
        ['Price the approved dose', 'An Auckland studio testing a citrus concentrate for an alcohol spray should record the dilution and evaluate the drydown in the finished base. Request density if the trial is quoted by volume and production by weight. Ask which bulk lot matches the trial and what replacement process applies if it changes.'],
        ['Give the importer separate descriptions', 'The EPA describes how the Cosmetic Products Group Standard applies to cosmetics within scope and publishes updated rules for manufacturers and importers. Give the importer the concentrate’s safety data and intended use rather than inferring its status from the final perfume. Ask the carrier to price the trial and commercial packs to the actual lab address.'],
      ],
      nextSteps: ['Send the concentrate use, trial and bulk quantities, and New Zealand delivery postcode.'],
    },
    {
      title: 'How to source original branded perfumes wholesale in New Zealand',
      summary: 'Compare saleable perfume cartons and confirm the exact pack for New Zealand resale.',
      directAnswer: 'Match the boxed retail barcode, concentration and bottle size across local stock and import quotes. Ask for provenance records, then have the New Zealand importer review the presentation against the applicable group standard before reserving overseas stock.',
      sections: [
        ['Benchmark stock at a common address', 'A Christchurch retailer comparing a domestic case with an offshore quote should use the same retail pack and count testers separately. Include onward freight to the South Island receiving address. Ask which party credits short or damaged deliveries and photograph the lot markings when each case arrives.'],
        ['Account for stock timing and product changes', 'The EPA distinguishes when updated rules apply to importing or manufacturing and when they apply to supply. Ask the responsible business to review dates and relevant product records for the exact packaged lot, especially when an offer involves old inventory or revised labels.'],
      ],
      nextSteps: ['Send the retail barcodes, sealed case quantities, receiving postcode and required delivery date.'],
    },
    {
      title: 'White-label perfume sourcing for New Zealand brands',
      summary: 'Select stock fragrance and packaging, then clear the New Zealand pack proof before print.',
      directAnswer: 'Choose an existing scent and a stock bottle. Approve the filled proof with the New Zealand business responsible for the finished goods, and price each scent and decorated component separately.',
      sections: [
        ['Choose the product design you can reorder', 'A Wellington gifting studio can test one stock spray with a removable branded sleeve before ordering a printed carton. Get minimums for scent, glass and print, and ask who owns surplus decorated packaging. Use the real pump and bottle to check fit and legibility.'],
        ['Review the selected stock formula and label together', 'Ask the supplier for ingredient and safety information for the version being filled. Use the EPA’s cosmetics guidance and updated rules to check the exact pack with the responsible business before paying for decoration. Record how a later scent reformulation is reported to the brand owner.'],
      ],
      nextSteps: ['Share the target scent, fill size, artwork, launch quantity and intended New Zealand channel.'],
    },
    {
      title: 'How to commission custom perfume manufacturing for New Zealand',
      summary: 'Set formula rights, pilot sign-off and New Zealand product documentation for a custom launch.',
      directAnswer: 'Separate development fees from the commercial run. Approve a filled pilot and identify who owns the formula, reviews the finished cosmetic and releases the first commercial batch.',
      sections: [
        ['Compare two manufacturing routes', 'A Dunedin brand can ask for one quote covering an imported finished spray and another for a blend filled in New Zealand. Identify the factory, filling party and importer in each proposal. Specify the number of revisions, access to the formula and acceptance tests for the production pump and fill.'],
        ['Schedule formula and label review before release', 'Give the responsible party the agreed formula revision, hazard information and packaging proof so it can assess applicability of the EPA cosmetic group standard and its updated rules. Require the manufacturer to identify the first production lot and obtain approval before substituting an ingredient or component.'],
      ],
      nextSteps: ['Send the development brief, production route, pilot criteria and responsible New Zealand contact.'],
    },
  ]),
  ...guides('singapore', ['SINGAPORE_HSA_COSMETIC_NOTIFICATION', 'SG_HSA_COSMETIC_CLASSIFICATION'], [
    {
      title: 'How to source fragrance oil concentrates in Singapore',
      summary: 'Choose a coded concentrate trial and prepare a separate Singapore bulk order.',
      directAnswer: 'State whether the oil is a formulation input or a ready-to-wear perfume. Approve a coded trial in the intended base and ask for a repeat quotation for that exact revision and net quantity.',
      sections: [
        ['Price the same material at two scales', 'A Jurong workshop can compare two candidates in its intended alcohol base, recording the dilution and timed drydown. Ask which repeat packs match each sample code and whether the supplier will reserve the lot. Quote delivery to the actual workshop address and confirm commercial pack acceptance with the carrier.'],
        ['Describe the intended application to the importer', 'HSA lists personal perfumes among possible cosmetics. Keep the importer’s description and technical records specific to the material ordered, especially if the finished perfume is manufactured separately. Ask the Singapore business to check notification obligations for the finished product it intends to supply.'],
      ],
      nextSteps: ['Send the intended application, trial size, bulk net weight and Singapore delivery address.'],
    },
    {
      title: 'How to source original branded perfumes wholesale in Singapore',
      summary: 'Compare exact perfume cartons and verify the notification handoff for Singapore resale.',
      directAnswer: 'Match each sealed retail SKU across domestic and imported offers, then identify the Singapore importer who will check its own HSA notification obligation before supply.',
      sections: [
        ['Request the actual retail variant', 'A Singapore reseller can compare wholesale cases by EAN, fill, concentration and photographed retail box. Price delivery to the same warehouse, exclude testers from the saleable count and ask for available distributor invoices and batch records.'],
        ['Confirm the importing company’s role', 'HSA’s guidance says a notification generally remains necessary when another company has already notified the same product. Ask the party importing the specific retail variant to confirm its process before shipment. Check batch identifiers on arrival and preserve the invoice trail after cases are split.'],
      ],
      nextSteps: ['Send SKU identifiers, sealed quantities, intended sales channel and the Singapore receiving address.'],
    },
    {
      title: 'White-label perfume sourcing for Singapore brands',
      summary: 'Approve a stock fragrance and retail pack, then assign Singapore cosmetic notification.',
      directAnswer: 'Choose an existing fragrance and stock packaging. Ask the supplier to provide the finished version’s pack proof and assign the notification and variant review to the Singapore business before committing to print.',
      sections: [
        ['Price variations before commissioning artwork', 'A Singapore gifting brand can use one stock bottle across two scents. Ask which minimums apply per fragrance and per print file, and test the filled sample with its actual cap and label. Quote the reorder of one scent and agree who stores remaining decoration.'],
        ['Check what counts as the notified presentation', 'HSA’s guidance discusses notification for different variants. Ask the responsible company how it will handle the exact fragrance range, local pack and product records. Approve the physical pack after the reviewer confirms the information it needs from the maker.'],
      ],
      nextSteps: ['Share the stock scent list, bottle format, artwork status, first quantity and planned Singapore channel.'],
    },
    {
      title: 'How to commission custom perfume manufacturing for Singapore',
      summary: 'Agree on fragrance development, pilot release and the Singapore product-file handover.',
      directAnswer: 'Commission the fragrance in stages, approve a filled pilot and name the company handling local cosmetic responsibilities. Specify formula access and technical handover before agreeing to the commercial run.',
      sections: [
        ['Make the pilot the manufacturing reference', 'A Singapore brand commissioning a signature spray can price formula development, revision rounds and production separately. Define the acceptance checks for the production bottle and pump and agree what changes require reapproval. Record who can reproduce the formula if the filling site changes.'],
        ['Match the first stock to the local filing', 'HSA distinguishes product classification from notification before supply. Give the local business the intended retail presentation, final formula version and manufacturing details in time to evaluate the applicable pathway. Name the person who receives batch and formula updates when a supplier proposes a substitution.'],
      ],
      nextSteps: ['Send the scent brief, pilot format, quantity, planned filling site and Singapore filing contact.'],
    },
  ]),
  ...guides("japan", ["JAPAN_JETRO_COSMETIC_IMPORT", "JP_MHLW_COSMETIC_STANDARDS"], [
    {
      "title": "How to source fragrance concentrates in Japan",
      "summary": "Compare a concentrate at the working strength you actually use and get the replenishment quote for the same reference.",
      "directAnswer": "Compare a concentrate at the working strength you actually use and get the replenishment quote for the same reference. Give the Japanese importer the actual composition and end use before asking it to estimate clearance.",
      "sections": [
        [
          "Compare Tokyo workshop trials",
          "A Tokyo formulator trialling two tea-style concentrates should record the base, dilution and drydown at set intervals. Request net mass and density where quotations mix volume and weight. Ask the supplier whether the bulk pack matches the trial lot or just the product code."
        ],
        [
          "Separate concentrate and finished-perfume paperwork",
          "JETRO advises using actual product details to check customs classification. Ask what information the importer needs for this concentrate and what data the finished perfume reviewer needs to assess the formula against Japan’s cosmetics standards."
        ]
      ],
      "nextSteps": [
        "Send the use, trial code, production amount and delivery postcode."
      ]
    },
    {
      "title": "How to buy original branded perfumes wholesale in Japan",
      "summary": "Quote the exact boxed perfume and sealed saleable count.",
      "directAnswer": "Quote the exact boxed perfume and sealed saleable count. For imported stock, have the Japanese business responsible for placing the goods on the market check the actual presentation before you commit to a case.",
      "sections": [
        [
          "Match Japanese and overseas stock by variant",
          "An Osaka retailer can compare a boxed 50 mL spray by barcode, concentration, bottle and carton images. Ask the vendor which invoices and lot markings it can provide. Price a domestic replacement case and an import quote at the same warehouse, excluding testers from the saleable total."
        ],
        [
          "Ask who reviews the domestic retail pack",
          "JETRO describes licensing and labelling considerations for importing cosmetics into Japan. Confirm who checks the Japanese pack and handles the relevant process for the exact SKU. Ask the responsible party to assess supplier records and composition information needed for the domestic market."
        ]
      ],
      "nextSteps": [
        "Send the product identifiers, sealed units, retail channel and Osaka or other receiving address."
      ]
    },
    {
      "title": "White-label perfume sourcing for Japanese brands",
      "summary": "Choose an existing scent and a standard pack.",
      "directAnswer": "Choose an existing scent and a standard pack. Approve a filled sample with the proposed Japanese retail artwork and identify the company responsible for the product before ordering decorated stock.",
      "sections": [
        [
          "Price a first run that can be reordered",
          "A Kyoto boutique can compare a stock atomizer with one applied label against the same bottle with a printed carton. Ask which minimum applies per fragrance and design, and whether the stock glass is available for a single-scent reorder."
        ],
        [
          "Assign artwork and formula review before print",
          "Give the Japanese reviewer the proposed bottle and carton proofs, finished composition information and supplier identity. JETRO’s import guidance and the MHLW standards are separate references for the review. Agree who reports formula or packaging changes after approval."
        ]
      ],
      "nextSteps": [
        "Share the fragrance, fill, pack proof, first and reorder quantities, and intended Japanese channel."
      ]
    },
    {
      "title": "How to commission custom perfume manufacturing for Japan",
      "summary": "Define the development brief, approve a pilot in its production bottle and assign formula access and local documentation responsibilities before releasing the first run.",
      "directAnswer": "Define the development brief, approve a pilot in its production bottle and assign formula access and local documentation responsibilities before releasing the first run.",
      "sections": [
        [
          "Compare filling locations as separate production plans",
          "A Yokohama brand can ask for one quote for finished boxed stock and another for a bulk blend to be filled in Japan. Price development revisions, filling and pilot sign-off separately. Record which party approves a material substitution and who can reproduce the formula later."
        ],
        [
          "Schedule the Japanese technical handover",
          "Ask the maker when it can provide composition records for review against the MHLW cosmetics standards. Use JETRO’s import guidance to brief the local operator on the finished-import option and confirm who handles product and label checks. Make batch identifiers and retained pilot samples part of release."
        ]
      ],
      "nextSteps": [
        "Send the brief, pilot format, quantity, filling location and party responsible for Japanese market review."
      ]
    }
  ]),
  ...guides("brazil", ["ANVISA_COSMETIC_LOOKUP", "ANVISA_COSMETIC_REGULARIZATION_RULES"], [
    {
      "title": "How to source fragrance concentrates in Brazil",
      "summary": "Ask whether the offered essência is an ingredient for further formulation or a finished personal fragrance.",
      "directAnswer": "Ask whether the offered essência is an ingredient for further formulation or a finished personal fragrance. Compare trial and bulk packs using the same product revision and an agreed net-weight basis.",
      "sections": [
        [
          "Test the concentrate in the production base",
          "A São Paulo perfumer can compare two oils by testing at the same dose, then pricing the one selected at its usable production strength. Request the bulk lot and density when the domestic quote is by volume and the overseas quote is by weight."
        ],
        [
          "Keep concentrate and finished-product records distinct",
          "Give the importer the safety data and intended use to check the concentrate’s route. Anvisa’s perfume lookup is a tool for checking finished products. If the blend becomes a Brazilian retail perfume, give the responsible business the actual product information to assess the applicable regularization process."
        ]
      ],
      "nextSteps": [
        "Send the intended formula use, evaluation amount, bulk net weight and receiving CEP."
      ]
    },
    {
      "title": "How to buy original branded perfumes wholesale in Brazil",
      "summary": "Get the exact sealed retail SKU, lot traceability and delivered price.",
      "directAnswer": "Get the exact sealed retail SKU, lot traceability and delivered price. Have the Brazilian buyer match the offered pack and responsible company to the applicable Anvisa lookup before reserving imported cartons.",
      "sections": [
        [
          "Reconcile the Brazilian pack against the invoice",
          "A Curitiba retailer can compare a domestic case with an overseas carton by barcode, concentration, fill and product name in the proposed Brazilian presentation. Quote the same destination in BRL and compare the number of saleable bottles after excluding testers. Ask what happens if a carton contains a different regional pack."
        ],
        [
          "Use the product-specific lookup",
          "Anvisa describes searches using product name, process number or the responsible company’s CNPJ and distinguishes registered products from those exempt from registration. Ask the importer to confirm the correct route and verify the exact product against the invoice and pack photographs."
        ]
      ],
      "nextSteps": [
        "Send the SKUs, box quantities, Brazilian store or warehouse CEP and replenishment deadline."
      ]
    },
    {
      "title": "White-label perfume sourcing for Brazilian brands",
      "summary": "Choose a ready-made fragrance in stock packaging, then have the Brazilian business responsible for the product review its identity and label before you order printed stock.",
      "directAnswer": "Choose a ready-made fragrance in stock packaging, then have the Brazilian business responsible for the product review its identity and label before you order printed stock.",
      "sections": [
        [
          "Price Portuguese artwork against real pack dimensions",
          "A Belo Horizonte brand can compare a 30 mL bottle with an applied label against one with a printed carton. Ask how artwork, fragrance and decorated glass each affect the minimum. Review the filled sample and decide who keeps leftover cartons after the launch."
        ],
        [
          "Check the regularization path before artwork approval",
          "Anvisa’s summary of its cosmetics rules describes classification, labelling and regularization. Give the local team the final product name, finished-pack proof and available factory records. Agree how the team will verify the finished product using Anvisa’s lookup after the applicable process."
        ]
      ],
      "nextSteps": [
        "Share the stock scent, pack, artwork, quantity and Brazilian sales channel."
      ]
    },
    {
      "title": "How to commission custom perfume manufacturing for Brazil",
      "summary": "Separate formula development from filling and packaging.",
      "directAnswer": "Separate formula development from filling and packaging. Approve a production-format pilot and identify who will deliver the formula records the Brazilian company needs to place the finished perfume on the market.",
      "sections": [
        [
          "Price the pilot and production route independently",
          "A São Paulo label commissioning a woody eau de parfum can request a bulk blend for local filling and a fully packaged import as separate proposals. Define the formula version, net fill and compatibility checks for the production pump, and write down what rights the buyer needs for repeat production."
        ],
        [
          "Tie the technical handover to the Brazil launch",
          "Have the local business assess the product against Anvisa’s regulatory framework and determine who handles the applicable submission and label review. Agree when the maker will provide its supporting records, how the product’s details will match Anvisa’s lookup and who signs off on formula or production changes."
        ]
      ],
      "nextSteps": [
        "Send the scent brief, sample and pilot requirements, launch quantity, filling site and Brazilian documentation contact."
      ]
    }
  ]),
  ...guides("france", ["FR_DGCCRF_COSMETICS_LABEL", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in France",
      summary: "Grasse concentrate evaluation when sourcing fragrance products for France.",
      directAnswer: "A Grasse formulator comparing two rose bases can run a blind trial in the intended alcohol base. Ask the supplier for the lot, density and allergen breakdown for the exact revision.",
      sections: [
        ["Grasse concentrate evaluation", "Compare euros per kilogram at the approved dose and specify when a revised blend needs a new trial."],
      ],
      nextSteps: ["Request a matched net-weight reorder and route the formula information to the cosmetic safety reviewer."],
    },
    {
      title: "How to buy original branded perfumes wholesale in France",
      summary: "French retail pack and provenance when sourcing fragrance products for France.",
      directAnswer: "A Paris retailer replenishing a 50 mL EDP should compare the EAN and photograph of the French-market box across offers. Ask who introduced the goods into the EEA and request invoices linking the cases to that supply chain.",
      sections: [
        ["French retail pack and provenance", "Use DGCCRF guidance to review label particulars and keep testers outside the unit-cost denominator."],
      ],
      nextSteps: ["Send exact EANs, saleable counts and the final warehouse address."],
    },
    {
      title: "White-label perfume sourcing for brands in France",
      summary: "French artwork on stock glass when sourcing fragrance products for France.",
      directAnswer: "A Lyon gifting label can evaluate a stock scent in a 10 mL sprayer. Proof the French-language consumer information on the real bottle and carton before print.",
      sections: [
        ["French artwork on stock glass", "Quote a shared bottle and separate sleeves by scent and ask who pays for artwork changes if the allergen information is revised."],
      ],
      nextSteps: ["Include the scent, sales channel, art files and repeat-run quantity."],
    },
    {
      title: "How to commission custom perfume manufacturing for France",
      summary: "Technical handover for a Grasse development brief when sourcing fragrance products for France.",
      directAnswer: "Separate fragrance development from alcohol blending and filling in the quote. Ask who owns the formula and which party can give the EU Responsible Person and safety assessor the records for the final concentration.",
      sections: [
        ["Technical handover for a Grasse development brief", "Approve atomizer performance and a coded retention sample in the production pack."],
      ],
      nextSteps: ["Name the filling site, Responsible Person and formula-change approval owner before authorizing the run."],
    },
  ]),
  ...guides("germany", ["DE_BVL_COSMETICS_RETAIL", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Germany",
      summary: "Compare laboratory and commercial packs when sourcing fragrance products for Germany.",
      directAnswer: "A Hamburg studio can price an evaluation vial and a production drum separately. Ask for the product revision, SDS, commercial net weight and any different carrier conditions for the drum.",
      sections: [
        ["Compare laboratory and commercial packs", "Compare performance in the same base and save an approved sample linked to the reorder code."],
      ],
      nextSteps: ["Have the importer review the technical description and share the relevant ingredient records with the finished-product team."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Germany",
      summary: "Check the German pack before listing online when sourcing fragrance products for Germany.",
      directAnswer: "A Berlin reseller can compare a domestic case with identical imported EANs and photographs of the actual packaging. Use BVL’s retailer guidance to check distribution and labelling duties.",
      sections: [
        ["Check the German pack before listing online", "Ask which invoice and batch identifiers will survive when the wholesaler splits the mixed case."],
      ],
      nextSteps: ["Specify sealed units, exact variants and delivery cost to one German postcode."],
    },
    {
      title: "White-label perfume sourcing for brands in Germany",
      summary: "Proof the pack used by your fulfilment team when sourcing fragrance products for Germany.",
      directAnswer: "A Cologne brand can ask for two filled proofs of the same stock fragrance, one with an adhesive label and one with a carton. Test how German consumer information reads on the actual pack.",
      sections: [
        ["Proof the pack used by your fulfilment team", "Put the artwork version on the quote and price replacement labels before reaching the first minimum order."],
      ],
      nextSteps: ["Confirm who reviews the pack and whether sale under your name changes your responsibilities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Germany",
      summary: "Define change control for your custom formula when sourcing fragrance products for Germany.",
      directAnswer: "A Düsseldorf fragrance brand can compare local filling with a non-EU turnkey offer. Assign the EU Responsible Person and identify who can supply the safety dossier with underlying formula information.",
      sections: [
        ["Define change control for your custom formula", "Agree the tolerance for net fill, tests for the pump and the procedure for reapproval after a manufacturing change."],
      ],
      nextSteps: ["Give both bidders a common pilot specification and documentary sign-off date."],
    },
  ]),
  ...guides("netherlands", ["NL_NVWA_COSMETICS_LABEL", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Netherlands",
      summary: "Price to the workshop beyond the port when sourcing fragrance products for Netherlands.",
      directAnswer: "A Rotterdam buyer should ask whether a concentrate quote ends at the terminal or the blending site. Give the broker the sample and bulk pack descriptions separately.",
      sections: [
        ["Price to the workshop beyond the port", "Compare the same grade at the intended dose and request the ingredient and allergen data needed for subsequent finished-pack review."],
      ],
      nextSteps: ["Record the test base, bulk pack net weight and actual Dutch receiving point."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Netherlands",
      summary: "Review the Dutch market presentation when sourcing fragrance products for Netherlands.",
      directAnswer: "An Amsterdam shop buying a familiar perfume should request the retail box photographs, barcode and sealed counts before agreeing a mixed-carton purchase. NVWA publishes a cosmetic labelling checklist.",
      sections: [
        ["Review the Dutch market presentation", "Have the local buyer use it for the actual stock and reconcile each lot to the supplier invoice."],
      ],
      nextSteps: ["Ask for resale provenance and separate testers from the saleable order lines."],
    },
    {
      title: "White-label perfume sourcing for brands in Netherlands",
      summary: "Separate packaging and SKU variations when sourcing fragrance products for Netherlands.",
      directAnswer: "A Utrecht brand using one stock bottle across three scents can ask for a separate price for each sleeve and carton minimum. Review the Dutch-market consumer information and the correct ingredient text on each finished proof.",
      sections: [
        ["Separate packaging and SKU variations", "Have the responsible party confirm what needs updating when the scent or pack changes."],
      ],
      nextSteps: ["Send the final use, proof dimensions and planned stock-scent run by SKU."],
    },
    {
      title: "How to commission custom perfume manufacturing for Netherlands",
      summary: "Assign importer and filling responsibilities when sourcing fragrance products for Netherlands.",
      directAnswer: "An Eindhoven studio can compare importing a bulk blend for local filling with importing fully boxed units. Record formula ownership, sites, import roles and pilot release criteria in each offer.",
      sections: [
        ["Assign importer and filling responsibilities", "Ask the EU Responsible Person which records the factory needs to supply for the product information file."],
      ],
      nextSteps: ["Quote development stages and the first commercial delivery as separate milestones."],
    },
  ]),
  ...guides("italy", ["IT_HEALTH_COSMETICS_IMPORT", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Italy",
      summary: "Identify the ingredient and its commercial handoff when sourcing fragrance products for Italy.",
      directAnswer: "A Milan perfume studio can record a concentrate’s application, supplier code and approved dose before requesting kilogram packs. Ask whether a bulk shipment is booked to the broker’s warehouse or the studio.",
      sections: [
        ["Identify the ingredient and its commercial handoff", "Give the importer separate descriptions for raw input and any finished perfume sent in the same project."],
      ],
      nextSteps: ["Compare trial and bulk quotes by matching the lot and the actual delivered amount."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Italy",
      summary: "Make the retail comparison SKU-specific when sourcing fragrance products for Italy.",
      directAnswer: "A Rome reseller can use EAN, fill and concentration to benchmark a boxed case from EU stock against a non-EU quote. Request photos of the Italian-market packaging and lot references, and ask the importer to review the Ministry’s import controls for the planned route before booking.",
      sections: [
        ["Make the retail comparison SKU-specific", "Request photos of the Italian-market packaging and lot references, and ask the importer to review the Ministry’s import controls for the planned route before booking."],
      ],
      nextSteps: ["Request a per-saleable-unit price to the same depot, excluding testers."],
    },
    {
      title: "White-label perfume sourcing for brands in Italy",
      summary: "Approve the Italian pack on the filled sample when sourcing fragrance products for Italy.",
      directAnswer: "A Florence boutique can test a stock scent in a small travel sprayer and price bespoke cartons independently from filling. Request the exact glass, sprayer and label stock for the proof.",
      sections: [
        ["Approve the Italian pack on the filled sample", "Have the responsible business review the Italian-market consumer information and confirm who documents a later artwork revision."],
      ],
      nextSteps: ["List the minimums for the scent, label and carton and price a one-scent reorder."],
    },
    {
      title: "How to commission custom perfume manufacturing for Italy",
      summary: "Set release criteria for Italian filling when sourcing fragrance products for Italy.",
      directAnswer: "A Parma brand considering local filling and a factory-boxed alternative should ask which route gives the assessor access to the exact formula revision. Approve a pilot in the production atomizer and separate filling quality checks from the importer’s review of any finished overseas stock.",
      sections: [
        ["Set release criteria for Italian filling", "Approve a pilot in the production atomizer and separate filling quality checks from the importer’s review of any finished overseas stock."],
      ],
      nextSteps: ["Agree ownership, change permissions and technical handover dates before commercial production."],
    },
  ]),
  ...guides("spain", ["ES_AEMPS_COSMETICS_ACTIVITIES", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Spain",
      summary: "Trial the concentrate at the intended strength when sourcing fragrance products for Spain.",
      directAnswer: "A Barcelona lab can compare two citrus concentrates on identical bases and quote the working cost of each at the approved dose. Obtain the formulation revision, density and net pack size, then ask the consignee to check the raw-material route separately from finished cosmetics activities described by AEMPS.",
      sections: [
        ["Trial the concentrate at the intended strength", "Obtain the formulation revision, density and net pack size, then ask the consignee to check the raw-material route separately from finished cosmetics activities described by AEMPS."],
      ],
      nextSteps: ["Give the broker the actual product description and the destination of the commercial pack."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Spain",
      summary: "Identify the importer behind the boxed offer when sourcing fragrance products for Spain.",
      directAnswer: "A Madrid buyer should match the exact boxed SKU by EAN and concentration, then ask which business first imports overseas goods into the EU. If the activity is in Spain, have that business check AEMPS’s declaration guidance.",
      sections: [
        ["Identify the importer behind the boxed offer", "Review the supplied pack for its intended market and reconcile lots against invoices."],
      ],
      nextSteps: ["Compare the original stock at a common warehouse address with charges and sellable units itemized."],
    },
    {
      title: "White-label perfume sourcing for brands in Spain",
      summary: "Review the Spanish retail proof before printing when sourcing fragrance products for Spain.",
      directAnswer: "A Valencia gifting line can price stock glass with a pressure-sensitive label against a cartoned version. Ask which minimum applies per design, confirm the final Spanish-market information on the proof and get the ingredients record for the exact stock fragrance.",
      sections: [
        ["Review the Spanish retail proof before printing", "Identify who approves changes after the first run."],
      ],
      nextSteps: ["Agree who handles the EU product file and check applicable Spanish activity declarations before launch."],
    },
    {
      title: "How to commission custom perfume manufacturing for Spain",
      summary: "Compare contract manufacture and finished imports when sourcing fragrance products for Spain.",
      directAnswer: "A Málaga brand can request a locally filled pilot and a separately quoted factory-boxed import. Set the approved fill, pump and formula rights before deciding which route to commission.",
      sections: [
        ["Compare contract manufacture and finished imports", "AEMPS describes declarations for covered manufacturing and import activities, which the relevant business should assess before committing to production dates."],
      ],
      nextSteps: ["Require each offer to identify the production site, responsible operator and technical records schedule."],
    },
  ]),
  ...guides("ireland", ["IE_HPRA_COSMETICS_LABEL", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Ireland",
      summary: "Compare a Dublin lab trial with the production pack when sourcing fragrance products for Ireland.",
      directAnswer: "A Dublin formulator can request samples by scent house and exact revision, then price the approved reference at a realistic net weight. Record the trial strength and ask for the ingredient and allergen information the finished label reviewer will need.",
      sections: [
        ["Compare a Dublin lab trial with the production pack", "Get separate carrier quotes for sample and bulk packaging."],
      ],
      nextSteps: ["Compare delivered costs to the same Irish postcode and confirm the technical description with the importer."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Ireland",
      summary: "Check the Irish retail pack on cross-border offers when sourcing fragrance products for Ireland.",
      directAnswer: "A Cork stockist can compare existing EU stock with a boxed shipment from Great Britain by EAN, volume and concentration. Ask which operator is responsible for the finished pack in the EU and compare actual labelling against HPRA guidance.",
      sections: [
        ["Check the Irish retail pack on cross-border offers", "Request invoices and batch evidence before splitting cartons across stores."],
      ],
      nextSteps: ["Specify saleable retail units and include broker and handling charges where applicable."],
    },
    {
      title: "White-label perfume sourcing for brands in Ireland",
      summary: "Sign off on the proof with the Irish market in mind when sourcing fragrance products for Ireland.",
      directAnswer: "A Galway brand can price a stock 30 mL scent with an applied label and a separate premium carton. Request a filled proof and give the responsible party the exact pack and formula reference so it can review the Irish label.",
      sections: [
        ["Sign off on the proof with the Irish market in mind", "Ask who can reproduce the label when a single scent sells out."],
      ],
      nextSteps: ["Quote decoration and fragrance minimums separately and record what changes require fresh approval."],
    },
    {
      title: "How to commission custom perfume manufacturing for Ireland",
      summary: "Set technical access before choosing a factory when sourcing fragrance products for Ireland.",
      directAnswer: "An Irish brand commissioning an aromatic woody spray can separate creative revisions from the first boxed run. Set a pilot approval and a date for delivering formula information to the safety assessor.",
      sections: [
        ["Set technical access before choosing a factory", "If comparing a Northern Ireland factory with a Great Britain factory, check the actual route and market obligations with the operator for each option."],
      ],
      nextSteps: ["Record who owns the formula, who maintains consumer information and who can release the production lot."],
    },
  ]),
  ...guides("portugal", ["PORTUGAL_INFARMED_COSMETICS", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Portugal",
      summary: "Quote the concentrate to the actual blending site when sourcing fragrance products for Portugal.",
      directAnswer: "A Porto laboratory can compare a domestic trial with a producer’s trial from abroad at the same dilution, then quote the chosen code by kilogram. Ask the vendor for density, lot availability and the ingredient information needed for the finished perfume.",
      sections: [
        ["Quote the concentrate to the actual blending site", "Separate carrier acceptance from sample approval."],
      ],
      nextSteps: ["Give your supplier the net quantity and use, and give the importer the exact product description."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Portugal",
      summary: "Check the local presentation before buying cases when sourcing fragrance products for Portugal.",
      directAnswer: "A Lisbon retailer can use boxed EAN and batch information to compare EU distribution with a proposed import. Review the Portuguese-market pack using Infarmed’s guidance.",
      sections: [
        ["Check the local presentation before buying cases", "Separate sealed retail units from testers and price receipt to the same local warehouse. Ask who traces a case after a return."],
      ],
      nextSteps: ["Send official variant identifiers, sealed case counts and intended store or warehouse handoff."],
    },
    {
      title: "White-label perfume sourcing for brands in Portugal",
      summary: "Price the Portuguese artwork on real packaging when sourcing fragrance products for Portugal.",
      directAnswer: "A Braga brand can choose a ready-made scent and use a single glass format across two labels. Evaluate legibility on the filled sample and check the local consumer information with the responsible party before approving cartons.",
      sections: [
        ["Price the Portuguese artwork on real packaging", "Ask whether the printer can reproduce one scent’s packaging without another full run."],
      ],
      nextSteps: ["Specify each scent’s initial and repeat quantities and assign approval of later label revisions."],
    },
    {
      title: "How to commission custom perfume manufacturing for Portugal",
      summary: "Plan the technical file around the approved formula when sourcing fragrance products for Portugal.",
      directAnswer: "An Algarve hospitality brand can commission a custom perfume for retail sale and price development separately from filling. Have the maker provide the final formula information to the safety assessor and confirm how Infarmed’s domestic guidance affects the intended pack and records.",
      sections: [
        ["Plan the technical file around the approved formula", "Fix the pilot format and who can authorize formula substitutions."],
      ],
      nextSteps: ["Send the development brief, filling site, target unit cost and proposed EU Responsible Person."],
    },
  ]),
  ...guides("india", ["INDIA_CDSCO_COSMETICS", "IN_CDSCO_COSMETICS_RULES"], [
    {
      title: "How to source fragrance oil concentrates in India",
      summary: "Specify composition and application before comparing quotes when sourcing fragrance products for India.",
      directAnswer: "A Mumbai formulator can compare an imported fragrance compound with locally sourced oil by testing each in the same finished base. Ask whether each material is a formulation input or a finished wearable perfume.",
      sections: [
        ["Specify composition and application before comparing quotes", "Require net weight and bulk references, especially when the retail sample was invoiced in millilitres."],
      ],
      nextSteps: ["Ask the importer to classify the exact material separately from any finished cosmetics sent for resale."],
    },
    {
      title: "How to buy original branded perfumes wholesale in India",
      summary: "Match the finished pack and manufacturing site when sourcing fragrance products for India.",
      directAnswer: "A Delhi wholesaler should compare domestic boxes and imported cases using exact retail barcode, concentration and bottle size. India’s Cosmetics Rules link import registration to product and manufacturing information.",
      sections: [
        ["Match the finished pack and manufacturing site", "Give the importer the precise variant, pack and source site for review before ordering. Request invoices and lot evidence for stock provenance."],
      ],
      nextSteps: ["Compare delivered INR per sealed saleable bottle and record who handles damaged or substituted units."],
    },
    {
      title: "White-label perfume sourcing for brands in India",
      summary: "Review local filling and finished import as distinct offers when sourcing fragrance products for India.",
      directAnswer: "A Bengaluru brand can quote a stock fragrance in a standard bottle with a label and optional carton. Ask which factory fills and labels it, then have the responsible business review the applicable Indian manufacturing or import route and the actual retail proof.",
      sections: [
        ["Review local filling and finished import as distinct offers", "Compare the component minimums and cost of replenishing one scent."],
      ],
      nextSteps: ["Record the final stock fragrance revision and make label approval a condition before ordering decoration."],
    },
    {
      title: "How to commission custom perfume manufacturing for India",
      summary: "Make the production plan part of the India brief when sourcing fragrance products for India.",
      directAnswer: "A Pune brand should compare formula development with the decision to fill domestically or import a finished custom spray. Identify the manufacturing site on both quotes, set a pilot acceptance test and negotiate access to the approved formula.",
      sections: [
        ["Make the production plan part of the India brief", "Confirm what evidence the responsible business needs under India’s Cosmetics Rules for the path selected."],
      ],
      nextSteps: ["Require approval of formula changes, traceable lots and delivery of the technical records before dispatch."],
    },
  ]),
  ...guides("switzerland", ["SWISS_COSMETIC_IMPORTS", "CH_BLV_COSMETICS_FILE"], [
    {
      title: "How to source fragrance oil concentrates in Switzerland",
      summary: "Trial a Swiss production concentrate.",
      directAnswer: "A Geneva perfumer can compare a local sample with an imported trial in the intended alcohol base.",
      sections: [
        ["Trial a Swiss production concentrate", "Ask for net mass, dose and the lot reserved for production. Give the broker the actual input description and ask the cosmetics reviewer which composition data the finished perfume file will need."],
      ],
      nextSteps: ["Send the application, sample reference, bulk quantity and receiving postcode."],
    },
    {
      title: "How to source original branded perfumes wholesale in Switzerland",
      summary: "Compare cartons at the Swiss receiving address.",
      directAnswer: "A Zürich retailer should obtain the EAN, concentration, sealed count and photos of the Swiss-market pack.",
      sections: [
        ["Compare cartons at the Swiss receiving address", "Benchmark local stock against the import in CHF with brokerage and delivery itemized. Ask the importer to review the actual presentation under Swiss rules and link each lot to its purchase invoice."],
      ],
      nextSteps: ["Send the exact retail variants, sellable quantities and warehouse address."],
    },
    {
      title: "White-label perfume sourcing in Switzerland",
      summary: "Approve the pack for the cantons you sell to.",
      directAnswer: "A Lausanne label can start with a stock scent and quote an applied label and printed carton separately.",
      sections: [
        ["Approve the pack for the cantons you sell to", "Use a filled proof to review the languages appropriate to the sales territory and identify who maintains the Swiss product documentation. Price a reorder for one scent before agreeing the launch minimum."],
      ],
      nextSteps: ["Send the stock scent, pack format, artwork and first-run quantity."],
    },
    {
      title: "How to commission custom perfume manufacturing for Switzerland",
      summary: "Commission a pilot with the Swiss product file in mind.",
      directAnswer: "A Basel brand can compare local filling with an imported finished run by requiring a filled pilot and pricing the technical handover separately.",
      sections: [
        ["Commission a pilot with the Swiss product file in mind", "Set formula-use rights, approve the actual sprayer and name who can give the safety reviewer access to formulation records. The federal guidance describes the product information file, safety report and good manufacturing practice. Schedule that handover before first-batch release."],
      ],
      nextSteps: ["Send the formulation brief, pilot requirements, filling site and destination."],
    },
  ]),
  ...guides("sweden", ["SWEDEN_MPA_COSMETICS", "SE_MPA_COSMETICS_LABEL"], [
    {
      title: "How to source fragrance oil concentrates in Sweden",
      summary: "Compare by the approved dose and net weight.",
      directAnswer: "A Malmö studio can trial an amber concentrate in the base it will sell and request a kilogram quote for the same revision.",
      sections: [
        ["Compare by the approved dose and net weight", "Ask whether the trial is a formulation input or wearable perfume and request ingredient information for the finished-product assessor. Price the commercial pack to the actual lab postcode."],
      ],
      nextSteps: ["Send the application, sample reference, bulk quantity and receiving postcode."],
    },
    {
      title: "How to source original branded perfumes wholesale in Sweden",
      summary: "Check the Swedish retail box before buying cases.",
      directAnswer: "A Stockholm retailer can match boxed EAN, size and concentration between an existing EU case and a direct-import offer.",
      sections: [
        ["Check the Swedish retail box before buying cases", "Ask for the actual label photos and review applicable Swedish-language information using the agency’s labelling guidance. Compare delivered SEK per saleable bottle and preserve lot records when cases are split."],
      ],
      nextSteps: ["Send the exact retail variants, sellable quantities and warehouse address."],
    },
    {
      title: "White-label perfume sourcing in Sweden",
      summary: "Test Swedish artwork on the finished stock bottle.",
      directAnswer: "A Gothenburg gifting brand can compare a shared stock bottle with separate printed sleeves for each fragrance.",
      sections: [
        ["Test Swedish artwork on the finished stock bottle", "Read the Swedish-market information on each filled proof and ask who updates artwork if the supplier changes the stock formula. Quote the first run and a single-scent reorder separately."],
      ],
      nextSteps: ["Send the stock scent, pack format, artwork and first-run quantity."],
    },
    {
      title: "How to commission custom perfume manufacturing for Sweden",
      summary: "Make formula and label changes approval milestones.",
      directAnswer: "An Uppsala brand can approve a pilot fragrance in the production pump, set tolerances for fill and agree who can reproduce the blend.",
      sections: [
        ["Make formula and label changes approval milestones", "Give the EU Responsible Person the formula revision and Swedish pack proof early enough for review. Assign batch release and require advance notice of production or component substitutions."],
      ],
      nextSteps: ["Send the formulation brief, pilot requirements, filling site and destination."],
    },
  ]),
  ...guides("denmark", ["EU_COSMETIC_REGULATION", "DK_EPA_COSMETICS_LABEL", "DK_EPA_COSMETICS_DOSSIER"], [
    {
      title: "How to source fragrance oil concentrates in Denmark",
      summary: "Match the evaluation oil to the Copenhagen reorder.",
      directAnswer: "Record which base and concentration were used to approve a trial and ask if the commercial quote comes from the same lot.",
      sections: [
        ["Match the evaluation oil to the Copenhagen reorder", "Compare net weights and request the ingredient information needed for the finished perfume. Ask the broker to check import and carrier conditions for the concentrate as supplied."],
      ],
      nextSteps: ["Send the application, sample reference, bulk quantity and receiving postcode."],
    },
    {
      title: "How to source original branded perfumes wholesale in Denmark",
      summary: "Confirm the Danish-market presentation by SKU.",
      directAnswer: "An Aarhus reseller can compare the same EAN and boxed fill from EU inventory and imported stock.",
      sections: [
        ["Confirm the Danish-market presentation by SKU", "Use the Danish EPA labelling fact sheet to brief the local pack reviewer, and ask the seller for invoices and batch IDs. Compare delivered DKK per sealed saleable unit, with testers on their own line."],
      ],
      nextSteps: ["Send the exact retail variants, sellable quantities and warehouse address."],
    },
    {
      title: "White-label perfume sourcing in Denmark",
      summary: "Lock the artwork and identify the responsible business.",
      directAnswer: "An Odense shop testing a stock scent in a 15 mL spray can ask for separate minimums for the bottle label and folding carton.",
      sections: [
        ["Lock the artwork and identify the responsible business", "Approve the physical proof against the Danish EPA labelling guidance and confirm who will maintain the dossier for the finished perfume sold under the shop’s brand."],
      ],
      nextSteps: ["Send the stock scent, pack format, artwork and first-run quantity."],
    },
    {
      title: "How to commission custom perfume manufacturing for Denmark",
      summary: "Build dossier delivery into the factory agreement.",
      directAnswer: "A Copenhagen brand can compare Danish filling and an imported boxed run by asking both factories to quote the same pilot and dossier handover.",
      sections: [
        ["Build dossier delivery into the factory agreement", "Require a production-format pilot and agree who can reproduce the formula. Use the Danish EPA dossier guidance to define which documents the factory supplies to the EU Responsible Person and set a deadline before the first batch is released."],
      ],
      nextSteps: ["Send the formulation brief, pilot requirements, filling site and destination."],
    },
  ]),
  ...guides("finland", ["FINLAND_TUKES_COSMETIC_LABEL", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Finland",
      summary: "Track the approved drydown at production strength.",
      directAnswer: "A Tampere formulator trialling a forest accord can test it in the intended alcohol base, then quote the same revision by net kilogram.",
      sections: [
        ["Track the approved drydown at production strength", "Ask for the composition details needed to check the finished ingredient list and any precautions before the Finnish and Swedish label text is prepared."],
      ],
      nextSteps: ["Send the intended application, trial size, production weight and receiving address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Finland",
      summary: "Check which packaging the wholesaler will ship.",
      directAnswer: "A Helsinki retailer should request the actual carton images, EAN and delivery batch before comparing Finnish inventory with overseas stock.",
      sections: [
        ["Check which packaging the wholesaler will ship", "Tukes identifies particulars that must appear in Finnish and Swedish. Compare landed euros per sealed retail bottle and verify whether the importer or distributor needs to address the proposed packaging."],
      ],
      nextSteps: ["Send variant identifiers, sealed counts and the final receiving address."],
    },
    {
      title: "White-label perfume sourcing in Finland",
      summary: "Proof both language versions on the actual bottle.",
      directAnswer: "A Turku gifting brand can price a stock perfume in a small sprayer and a separate outer carton.",
      sections: [
        ["Proof both language versions on the actual bottle", "Send the filled proof to the Responsible Person, who can check which particulars Tukes places on the bottle or carton and what must be bilingual. Include a realistic one-scent reorder in the quote."],
      ],
      nextSteps: ["Send the stock scent, filled pack, artwork and expected reorder quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Finland",
      summary: "Set the dossier handover before signing off on the pump.",
      directAnswer: "A Finland brand can compare overseas filling and local assembly using one pilot specification.",
      sections: [
        ["Set the dossier handover before signing off on the pump", "Assign ownership of the blend, revisions, batch release and the finished label review. Require the manufacturer to provide the exact formula record to the EU safety assessor before ordering Finland-market print."],
      ],
      nextSteps: ["Send the scent brief, pilot requirements, factory location and technical handover responsibilities."],
    },
  ]),
  ...guides("poland", ["POLAND_GIS_COSMETICS", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Poland",
      summary: "Quote concentrate by usable weight at the blending site.",
      directAnswer: "A Łódź perfume lab can compare two amber concentrates by working strength instead of listed price per litre.",
      sections: [
        ["Quote concentrate by usable weight at the blending site", "Identify the intended use, formulation revision and net weight. Give the broker the exact raw-material description and reserve Polish retail label review for the separately identified finished perfume."],
      ],
      nextSteps: ["Send the intended application, trial size, production weight and receiving address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Poland",
      summary: "Identify the operator behind the retail carton.",
      directAnswer: "A Warsaw wholesaler comparing EU inventory with a direct import should request EANs, fill, concentration and photographed retail packaging.",
      sections: [
        ["Identify the operator behind the retail carton", "Ask which business is responsible for the non-EU finished goods under the Polish sanitary authority’s import guidance. Keep provenance invoices and match them to the lots before releasing cases."],
      ],
      nextSteps: ["Send variant identifiers, sealed counts and the final receiving address."],
    },
    {
      title: "White-label perfume sourcing in Poland",
      summary: "Put Polish artwork on a filled trial before print.",
      directAnswer: "A Kraków brand can quote one stock scent with a standard label and a separately decorated carton.",
      sections: [
        ["Put Polish artwork on a filled trial before print", "Give the finished proof and stock formula reference to the EU Responsible Person for the Polish presentation. Ask whether artwork, bottle or scent drives the minimum and who can authorize a replacement label."],
      ],
      nextSteps: ["Send the stock scent, filled pack, artwork and expected reorder quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Poland",
      summary: "Compare local filling and finished import independently.",
      directAnswer: "A Wrocław brand can ask one factory for a locally filled pilot and another for a boxed production run delivered to Poland.",
      sections: [
        ["Compare local filling and finished import independently", "Define the formula revision, sprayer, net fill and ownership of the approved blend. Require both to say who supplies the safety dossier and which operator will assess the selected route."],
      ],
      nextSteps: ["Send the scent brief, pilot requirements, factory location and technical handover responsibilities."],
    },
  ]),
  ...guides("greece", ["GREECE_EOF_COSMETIC_DIRECTORY", "EU_COSMETIC_REGULATION", "EU_COSMETIC_NOTIFICATION_PORTAL"], [
    {
      title: "How to source fragrance oil concentrates in Greece",
      summary: "Compare the oil trial with the actual replenishment pack.",
      directAnswer: "A Thessaloniki studio can test a citrus and resin concentrate in the final base and request a bulk quote for the winning revision.",
      sections: [
        ["Compare the oil trial with the actual replenishment pack", "Ask for net mass, density and lot identity. Have the broker assess the input’s description independently from the local process for a finished cosmetic."],
      ],
      nextSteps: ["Send the intended application, trial size, production weight and receiving address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Greece",
      summary: "Quote the exact branded pack to a common receiving point.",
      directAnswer: "An Athens buyer can match EAN, concentration and boxed fill across stock held in the EU and a proposed direct import.",
      sections: [
        ["Quote the exact branded pack to a common receiving point", "Request Greek-market pack photos and check the product and trade route with the responsible operator using EOF guidance. Compare landed cost per saleable unit and retain invoice and batch records."],
      ],
      nextSteps: ["Send variant identifiers, sealed counts and the final receiving address."],
    },
    {
      title: "White-label perfume sourcing in Greece",
      summary: "Test a ready-made scent in the hospitality pack.",
      directAnswer: "A Crete gifting buyer can ask for a stock perfume in a travel spray and quote guest presentation and retail presentation separately.",
      sections: [
        ["Test a ready-made scent in the hospitality pack", "Review the Greek market artwork and intended use with the responsible company before print. Record the stock scent code and minimum per component so the hotel can reorder a single design."],
      ],
      nextSteps: ["Send the stock scent, filled pack, artwork and expected reorder quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Greece",
      summary: "Set dates for pilot approval and local production checks.",
      directAnswer: "A Greek brand can compare a contract filler near Athens with an imported finished run.",
      sections: [
        ["Set dates for pilot approval and local production checks", "Ask both bidders to identify the manufacturing site, formula rights, product file contributions and acceptance criteria for the pilot. Have the local operator review EOF’s production guidance when assessing the domestic option."],
      ],
      nextSteps: ["Send the scent brief, pilot requirements, factory location and technical handover responsibilities."],
    },
  ]),
  ...guides("malaysia", ["MALAYSIA_NPRA_COSMETIC_NOTIFICATION", "MY_MOH_NOTIFIED_COSMETICS"], [
    {
      title: "How to source fragrance oil concentrates in Malaysia",
      summary: "Match the approved concentrate to the reorder.",
      directAnswer: "A Shah Alam blender should trial concentrates in the intended perfume base and ask the vendor to quote the approved revision by net kilogram.",
      sections: [
        ["Match the approved concentrate to the reorder", "Ask for density when the trial was sold by volume. Record the Malaysian receiving address, determine whether the supplier can reserve the trial lot, and give the importer the actual input description. Keep the ingredient transaction distinct from any finished cosmetic that the business will notify."],
      ],
      nextSteps: ["Send the application, sample reference, bulk net quantity and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Malaysia",
      summary: "Match the local pack before comparing case prices.",
      directAnswer: "A Kuala Lumpur wholesaler should request the actual retail barcode, boxed fill and count of sealed saleable bottles for each offer.",
      sections: [
        ["Match the local pack before comparing case prices", "The Malaysian Ministry of Health publishes a notified cosmetic products dataset. Ask the importer to confirm the correct finished product and notification holder using current NPRA records. Request provenance invoices separately and compare domestic and imported cases in MYR at the same warehouse."],
      ],
      nextSteps: ["Send the exact retail barcodes, sealed quantities and warehouse address."],
    },
    {
      title: "White-label perfume sourcing in Malaysia",
      summary: "Proof the label on the stock bottle.",
      directAnswer: "A Johor Bahru brand can test a ready-made scent in a standard atomizer and quote the decorated carton as a separate component.",
      sections: [
        ["Proof the label on the stock bottle", "Ask how many units each artwork and scent requires, then price a realistic one-scent reorder. Give the Malaysian notification holder the exact finished pack proof and formula reference before print. Agree who updates the records if the factory revises the stock fragrance."],
      ],
      nextSteps: ["Send the scent, bottle, artwork and planned launch and reorder quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Malaysia",
      summary: "Tie the formula handover to pilot approval.",
      directAnswer: "A Penang perfume brand should price formulation and overseas or local filling independently, using the same production-format pilot for comparison.",
      sections: [
        ["Tie the formula handover to pilot approval", "Agree formula ownership, pump compatibility and batch-release criteria. Identify the Malaysian notification holder and set deadlines for the manufacturer to supply formula and finished-pack records. Ask the holder how it will handle changes to the formula or production site."],
      ],
      nextSteps: ["Send the scent brief, filling site, pilot criteria and technical handover owner."],
    },
  ]),
  ...guides("thailand", ["TH_FDA_COSMETIC_NOTIFICATION", "TH_FDA_COMMERCIAL_IMPORT"], [
    {
      title: "How to source fragrance oil concentrates in Thailand",
      summary: "Quote the exact input for the intended blending site.",
      directAnswer: "A Bangkok lab should compare oil trials in its intended spray base and request the production pack by the same material code and net weight.",
      sections: [
        ["Quote the exact input for the intended blending site", "Give the broker the safety data, intended use and product description before asking for a landed THB quote. Thai FDA guidance distinguishes commercial procedures for products in scope. Ask the broker to confirm the path for the concentrate separately from any finished perfume. Check carrier acceptance for both pack sizes."],
      ],
      nextSteps: ["Send the application, sample reference, bulk net quantity and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Thailand",
      summary: "Check the finished SKU and Thai import handoff.",
      directAnswer: "A Bangkok buyer can benchmark domestic original stock against a direct-import case by matching retail barcode, fill and concentration.",
      sections: [
        ["Check the finished SKU and Thai import handoff", "Request the actual retail carton and Thai-market label information, distinguish testers from saleable units, and obtain provenance and batch records. Ask who will handle the applicable cosmetic notification and commercial inspection steps described by Thai FDA. Include receiving and clearance charges in the delivered case comparison."],
      ],
      nextSteps: ["Send the exact retail barcodes, sealed quantities and warehouse address."],
    },
    {
      title: "White-label perfume sourcing in Thailand",
      summary: "Review the filled Thai-market proof before printing.",
      directAnswer: "A Chiang Mai gifting business can select a stock fragrance and compare an adhesive label with a decorated folding carton.",
      sections: [
        ["Review the filled Thai-market proof before printing", "Ask the factory to price each artwork minimum and a second seasonal run. Give the Thai business handling notification the proof, intended use and exact fragrance identity before signing off on print. Confirm when and where the final Thai-market labelling will be applied."],
      ],
      nextSteps: ["Send the scent, bottle, artwork and planned launch and reorder quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Thailand",
      summary: "Put the production site and notification in the brief.",
      directAnswer: "A Thai founder should compare local contract filling with imported finished units using a common formula brief, pilot size and pack specification.",
      sections: [
        ["Put the production site and notification in the brief", "Thai FDA’s guidance covers notification for manufacturing, contract manufacturing and importing cosmetics in scope. Ask who handles the process and who supplies the file for each option. Require a coded retention sample and written approval for formula, pump or filling-site changes."],
      ],
      nextSteps: ["Send the scent brief, filling site, pilot criteria and technical handover owner."],
    },
  ]),
  ...guides("indonesia", ["INDONESIA_BPOM_COSMETIC_IMPORT", "ID_BPOM_NOTIFICATION_GUIDE"], [
    {
      title: "How to source fragrance oil concentrates in Indonesia",
      summary: "Quote the exact concentrate used in your trial.",
      directAnswer: "A Surabaya studio should test a coded concentrate in its intended base, then request a commercial quote for the same revision by net kilogram. Ask for density if the samples are sold by volume.",
      sections: [
        ["Quote the exact concentrate used in your trial", "Before comparing a domestic quote with imported supply, give the Indonesian importer the actual composition description, safety data and intended use. Keep that input assessment separate from BPOM notification of a finished personal perfume. Confirm whether the bulk lot matches the sample and whether freight reaches the blending site."],
      ],
      nextSteps: ["Send the end use, sample reference, net bulk quantity and blending-site address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Indonesia",
      summary: "Verify the Indonesian pack and notification details.",
      directAnswer: "A Jakarta reseller should compare the same boxed barcode, concentration, fill and count of sealed bottles. Ask the importer which notification covers the exact product offered for sale in Indonesia.",
      sections: [
        ["Verify the Indonesian pack and notification details", "BPOM’s notification guide describes applicant and product documentation. Match the locally marketed product and its recorded responsible business before accepting an overseas case. Separately request seller invoices and batch references for provenance. Compare delivered IDR per saleable bottle, with testers and damaged-unit terms itemized."],
      ],
      nextSteps: ["Send matching retail barcodes, sealed case quantities and receiving address."],
    },
    {
      title: "White-label perfume sourcing in Indonesia",
      summary: "Approve the finished presentation before ordering labels.",
      directAnswer: "A Bandung label can select a ready-made scent and use stock glass, then compare applied labels and custom cartons at the same fragrance quantity.",
      sections: [
        ["Approve the finished presentation before ordering labels", "Ask the supplier for a filled proof with the exact product name and pack artwork. Agree who holds the Indonesian cosmetic notification and can obtain the supporting records. Price artwork and fragrance minimums separately, and document who updates the file if the manufacturer changes the base fragrance or factory."],
      ],
      nextSteps: ["Send the stock scent, pack configuration, artwork and planned first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Indonesia",
      summary: "Record formula ownership and review the production route.",
      directAnswer: "A Bali brand can price pilot development separately from filling, and compare an Indonesian contract manufacturer with a fully packaged import using the same acceptance criteria.",
      sections: [
        ["Record formula ownership and review the production route", "Confirm who owns or can reproduce the approved formula and who receives factory and formulation records for the Indonesian product file. Ask the operator to review the applicable BPOM process for each manufacturing route. Approve the pilot in the production atomizer, retain a coded sample and require approval of substitutions."],
      ],
      nextSteps: ["Send the formula brief, pilot criteria, factory location and destination."],
    },
  ]),
  ...guides("vietnam", ["VIETNAM_COSMETIC_PROCLAMATION", "VN_DAV_COSMETICS_CONSOLIDATED"], [
    {
      title: "How to source fragrance oil concentrates in Vietnam",
      summary: "Compare the trial to the commercial input.",
      directAnswer: "A Ho Chi Minh City perfumer should compare concentrates in the intended base and request a bulk quote using the supplier’s exact trial reference and net weight.",
      sections: [
        ["Compare the trial to the commercial input", "Record the dose and retained sample so the commercial lot can be checked. Provide the importer with the input specification and application before requesting a landed VND comparison. Vietnam’s cosmetic management guidance addresses finished cosmetics, including proclamation and labelling. Have the importer assess the raw input separately."],
      ],
      nextSteps: ["Send the end use, sample reference, net bulk quantity and blending-site address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Vietnam",
      summary: "Compare saleable cartons by the actual Vietnamese presentation.",
      directAnswer: "A Hanoi buyer should match the product name, boxed EAN, concentration and sealed unit count before benchmarking local inventory against a proposed direct import.",
      sections: [
        ["Compare saleable cartons by the actual Vietnamese presentation", "Ask the Vietnamese operator which product proclamation applies and have it review the actual label and packaging. The consolidated Ministry of Health text covers proclamation, product information and labelling. Separately request chain-of-supply invoices and lot identifiers. Divide the delivered amount by the saleable bottle count, excluding testers."],
      ],
      nextSteps: ["Send matching retail barcodes, sealed case quantities and receiving address."],
    },
    {
      title: "White-label perfume sourcing in Vietnam",
      summary: "Review Vietnamese artwork on the filled stock pack.",
      directAnswer: "A Da Nang retailer can test a ready-made scent in a standard bottle and price a printed carton separately from the scent, filling and label.",
      sections: [
        ["Review Vietnamese artwork on the filled stock pack", "Give the local party responsible for placing the perfume on the market the finished proof, formula reference and manufacturer identity. Ask it to confirm what local label information is required before approving print. Include the cost of replenishing one fragrance in the quote and agree who updates the pack and records when the stock formula changes."],
      ],
      nextSteps: ["Send the stock scent, pack configuration, artwork and planned first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Vietnam",
      summary: "Connect the pilot to the product information file.",
      directAnswer: "A Vietnamese brand should compare a locally filled pilot with a fully packaged overseas run before deciding who controls formulation, production and release of finished stock.",
      sections: [
        ["Connect the pilot to the product information file", "Set the scent and packaging criteria for the same pilot in both proposals. Agree who can reproduce the approved formula and provide the supporting material to the Vietnamese operator responsible for the product information file and proclamation. Set this handover before batch release and require written approval of factory, ingredient or sprayer changes."],
      ],
      nextSteps: ["Send the formula brief, pilot criteria, factory location and destination."],
    },
  ]),
  ...guides("mexico", ["MEXICO_COFEPRIS_COSMETICS", "MX_NOM141_COSMETIC_LABELLING"], [
    {
      title: "How to source fragrance oil concentrates in Mexico",
      summary: "Compare the concentrate at its intended dilution.",
      directAnswer: "A Guadalajara perfume maker should trial the same grade it plans to order by kilogram and evaluate it at its target dilution in the production base.",
      sections: [
        ["Compare the concentrate at its intended dilution", "Ask for the lot, revision, density and net fill when quotes mix litres and kilograms. Have the Mexican importer classify the concentrate based on the actual intended use. COFEPRIS lists separate guidance for finished prepackaged cosmetics, so give the retail reviewer the proof for the final perfume rather than relying on the concentrate drum label."],
      ],
      nextSteps: ["Send the intended application, sample reference, net production quantity and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Mexico",
      summary: "Check the exact Mexican retail pack.",
      directAnswer: "A Monterrey wholesaler should match retail EAN, concentration, net fill and sellable quantity before comparing domestic stock and imported cartons.",
      sections: [
        ["Check the exact Mexican retail pack", "Request bottle and carton photos and confirm who reviews the Spanish label and any applicable requirements under NOM-141. Compare total delivered MXN per sealed retail unit, accounting for relabelling and tester exclusions. Request invoices and lot records to substantiate the supply chain."],
      ],
      nextSteps: ["Send exact retail barcodes, sealed counts, receiving address and delivery deadline."],
    },
    {
      title: "White-label perfume sourcing in Mexico",
      summary: "Review label space on the actual sample format.",
      directAnswer: "A Mexico City brand should approve its ready-made scent and physical pack before agreeing to a minimum for a custom carton or label.",
      sections: [
        ["Review label space on the actual sample format", "Ask the factory to quote each scent, bottle and artwork minimum, plus a one-scent reorder. Have the Mexican operator review the latest NOM-141 text and amendments, especially if the launch uses miniature fragrance samples. Require written approval of the same pack design the factory will use."],
      ],
      nextSteps: ["Send the selected stock scent, packaging proof, artwork count and planned run size."],
    },
    {
      title: "How to commission custom perfume manufacturing for Mexico",
      summary: "Tie the pilot to the commercial batch record.",
      directAnswer: "A Querétaro brand should compare Mexican filling and imported retail production using the same approved formula revision, fill volume and pilot acceptance criteria.",
      sections: [
        ["Tie the pilot to the commercial batch record", "Assign formula-use rights, approval of substitutions, lot release and access to supporting records before commercial production. Ask each bidder to explain how it handles the COFEPRIS-listed manufacturing and import requirements applicable to its route and who checks the final Mexican artwork before dispatch."],
      ],
      nextSteps: ["Send the formula brief, filling site, release criteria and technical handover requirements."],
    },
  ]),
  ...guides("colombia", ["COLOMBIA_INVIMA_COSMETICS", "CO_INVIMA_COSMETICS_FAQ"], [
    {
      title: "How to source fragrance oil concentrates in Colombia",
      summary: "Compare local trial stock with a traceable bulk lot.",
      directAnswer: "A Medellín workshop should request the selected concentrate by exact revision and net mass after testing it in the intended perfume base.",
      sections: [
        ["Compare local trial stock with a traceable bulk lot", "Price delivery to the blending site and request density if the supplier quotes by volume. Ask the broker to assess the raw input with its composition and use. If the project includes selling a finished personal perfume, have the Colombian operator separately check the applicable Invima notification pathway."],
      ],
      nextSteps: ["Send the intended application, sample reference, net production quantity and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Colombia",
      summary: "Confirm the Colombian importer behind the exact SKU.",
      directAnswer: "A Bogotá reseller should match the barcode, net fill, strength and retail carton before comparing local distribution and imported branded cases.",
      sections: [
        ["Confirm the Colombian importer behind the exact SKU", "Ask the importer to identify the applicable Notificación Sanitaria Obligatoria (NSO) and its role in that record. Invima’s FAQ explains that Colombia does not require the code itself on the label, so verify the record separately. Obtain supplier invoices and lot references and compare landed COP per saleable unit."],
      ],
      nextSteps: ["Send exact retail barcodes, sealed counts, receiving address and delivery deadline."],
    },
    {
      title: "White-label perfume sourcing in Colombia",
      summary: "Use a filled proof for the marketplace and notification review.",
      directAnswer: "A Cali brand should price its stock scent in the actual bottle and obtain an artwork proof with the product name and presentation it expects to sell.",
      sections: [
        ["Use a filled proof for the marketplace and notification review", "Give the proposed product identity, final pack and supplier details to the Colombian operator handling the NSO. Invima addresses changes to notified product information and artwork, so agree who evaluates revisions to the selected scent or label. For gifting assortments, have the operator check the individual perfume variants before ordering sleeves."],
      ],
      nextSteps: ["Send the selected stock scent, packaging proof, artwork count and planned run size."],
    },
    {
      title: "How to commission custom perfume manufacturing for Colombia",
      summary: "Agree who can update the finished-product file.",
      directAnswer: "A Colombian founder commissioning a custom perfume should compare a locally filled pilot with finished imports using the same formula and release checks.",
      sections: [
        ["Agree who can update the finished-product file", "Put formula rights, retained samples, factory identity and technical handover dates into the agreement. Ask the Colombian operator to review how the selected site and final artwork are reflected in the applicable NSO. Require approval of later formula or site changes and traceability from the pilot reference to the first commercial lot."],
      ],
      nextSteps: ["Send the formula brief, filling site, release criteria and technical handover requirements."],
    },
  ]),
  ...guides("chile", ["CHILE_ISP_COSMETIC_PROCEDURES", "CL_ISP_PERFUME_NOTIFICATION"], [
    {
      title: "How to source fragrance oil concentrates in Chile",
      summary: "Match the concentrate trial to the wholesale quote.",
      directAnswer: "A Santiago formulator should compare concentrates at the intended dilution, then request the approved revision and net weight in the bulk quote.",
      sections: [
        ["Match the concentrate trial to the wholesale quote", "Record the base, reference and lot used in the trial. Obtain density if one vendor quotes litres and another kilograms. Give the Chilean broker the safety data and actual end use so it can assess the input separately from the finished perfume procedure described by ISP."],
      ],
      nextSteps: ["Send the intended use, sample reference, bulk net weight and receiving address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Chile",
      summary: "Compare the sealed retail units that will reach Chile.",
      directAnswer: "A Valparaíso reseller should match EAN, concentration, size and box photographs across domestic stock and imported offers before comparing landed costs.",
      sections: [
        ["Compare the sealed retail units that will reach Chile", "Ask for supply-chain invoices and batch identifiers. Have the Chilean operator verify the exact product in the applicable ISP process. ISP’s perfume FAQ points to company inscription and product notification for perfumes it covers. Price brokerage and delivery to the same address, and list testers separately."],
      ],
      nextSteps: ["Send exact retail barcodes, sealed counts and final warehouse address."],
    },
    {
      title: "White-label perfume sourcing in Chile",
      summary: "Approve the final Chilean pack on stock glass.",
      directAnswer: "A Concepción brand can choose an existing fragrance and stock atomizer, then compare an applied label with a custom carton on the same filled sample.",
      sections: [
        ["Approve the final Chilean pack on stock glass", "Ask the factory to quote minimum quantities for each fragrance, label and carton. Have the Chilean party managing the ISP pathway check the perfume identity and final local artwork before printing. Price a single-scent reorder and agree who reviews a revised name or formula."],
      ],
      nextSteps: ["Send the stock fragrance, packaging proof, print quantities and first-order size."],
    },
    {
      title: "How to commission custom perfume manufacturing for Chile",
      summary: "Specify who controls pilot release and notification.",
      directAnswer: "A Chilean brand commissioning a signature spray should compare local filling with an imported boxed run using the same formula brief and acceptance criteria.",
      sections: [
        ["Specify who controls pilot release and notification", "Set revision rounds, reproduction rights, fill tolerance and pump tests. Ask both factories which formula and production records they can provide to the operator handling the applicable ISP procedure. Require a retained pilot and written approval before formula or site changes."],
      ],
      nextSteps: ["Send the development brief, filling site, pilot criteria and documentation responsibilities."],
    },
  ]),
  ...guides("peru", ["PERU_DIGEMID_COSMETICS", "PE_DIGEMID_COSMETICS_NSO"], [
    {
      title: "How to source fragrance oil concentrates in Peru",
      summary: "Price the approved oil to the Lima blending site.",
      directAnswer: "A Lima lab should test a coded concentrate in its intended perfume base and request a repeat quote for the same revision by net kilogram.",
      sections: [
        ["Price the approved oil to the Lima blending site", "Compare the cost at the selected dilution and request carrier terms for the commercial pack. Give the importer the composition and actual use of the input. For a later retail perfume, separately ask the local operator to check the DIGEMID notification process and what ingredient data it needs."],
      ],
      nextSteps: ["Send the intended use, sample reference, bulk net weight and receiving address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Peru",
      summary: "Check the pack and the applicable notification before ordering.",
      directAnswer: "An Arequipa wholesaler should match sealed cartons by EAN, fill and concentration, then confirm the applicable notification for the exact finished perfume.",
      sections: [
        ["Check the pack and the applicable notification before ordering", "Ask the importer to check the product and lot information against the supplier’s proof and the applicable NSO record. Request provenance invoices separately. Benchmark local and imported stock in soles per saleable bottle delivered to the same warehouse, excluding testers and damaged units."],
      ],
      nextSteps: ["Send exact retail barcodes, sealed counts and final warehouse address."],
    },
    {
      title: "White-label perfume sourcing in Peru",
      summary: "Use the physical pack to prepare the Peruvian filing.",
      directAnswer: "A Cusco retailer should approve a filled stock perfume and send the actual label artwork and planned net contents to the local notification team before printing.",
      sections: [
        ["Use the physical pack to prepare the Peruvian filing", "DIGEMID’s procedure lists formula and artwork details and may require a manufacturer declaration for contract manufacture. Set who supplies these records and who checks revisions to scent or presentation. Ask the printer and filler to break out their minimums and price one replacement run."],
      ],
      nextSteps: ["Send the stock fragrance, packaging proof, print quantities and first-order size."],
    },
    {
      title: "How to commission custom perfume manufacturing for Peru",
      summary: "Tie the factory agreement to the product records.",
      directAnswer: "A Peru brand should negotiate formula access and pilot approval before selecting domestic filling or a finished perfume import for the first production run.",
      sections: [
        ["Tie the factory agreement to the product records", "DIGEMID lists finished-product specifications and formulation information among notification requirements. Specify who supplies the records, where filling takes place and who authorizes changes. Test the pilot with the production sprayer and retain a lot-coded sample to compare with the first shipment."],
      ],
      nextSteps: ["Send the development brief, filling site, pilot criteria and documentation responsibilities."],
    },
  ]),
  ...guides("ecuador", ["ECUADOR_ARCSA_COSMETICS", "EC_ARCSA_FOREIGN_COSMETICS"], [
    {
      title: "How to source fragrance oil concentrates in Ecuador",
      summary: "Compare the concentrate at the approved dose.",
      directAnswer: "A Quito formulator can compare trial oils in the final base and ask each vendor to quote the same approved revision by net kilogram.",
      sections: [
        ["Compare the concentrate at the approved dose", "When the trial is sold by millilitre, request density before comparing cost. Record the net quantity that can reach the lab, the lot and the agreed reorder sample. Ask the importer to assess the actual raw input separately from a finished perfume sold under Ecuador’s cosmetic notification procedures."],
      ],
      nextSteps: ["Send the application, trial code, net bulk quantity and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Ecuador",
      summary: "Identify the Ecuadorian retail pack and notification pathway.",
      directAnswer: "A Guayaquil buyer should match barcode, size, strength and boxed presentation before comparing local and foreign stock by sealed saleable quantity.",
      sections: [
        ["Identify the Ecuadorian retail pack and notification pathway", "Have the local operator identify whether the exact goods use ARCSA’s foreign-manufacture notification or a recognition pathway for an existing Andean notification. Request the supplier’s invoices and carton lot records separately as evidence of provenance. Quote delivery to the same warehouse and exclude testers from the saleable total."],
      ],
      nextSteps: ["Send retail identifiers, sealed unit counts and the receiving address."],
    },
    {
      title: "White-label perfume sourcing in Ecuador",
      summary: "Review the stock perfume in the actual decorated pack.",
      directAnswer: "A Cuenca brand can approve a filled stock spray and its artwork before ordering labels or cartons, then price a single-scent repeat order.",
      sections: [
        ["Review the stock perfume in the actual decorated pack", "Give the Ecuadorian operator the formula reference, manufacturer and final pack proof before committing to print. Ask what records it needs under the chosen ARCSA procedure. Set separate minimums for scented fill, decoration and box production and define who reviews later changes."],
      ],
      nextSteps: ["Send the stock scent, filled pack proof, artwork count and reorder size."],
    },
    {
      title: "How to commission custom perfume manufacturing for Ecuador",
      summary: "Link the first production lot to the approved formula.",
      directAnswer: "An Ecuadorian brand commissioning a custom spray can compare a locally filled pilot with a fully packaged overseas offer using identical release criteria.",
      sections: [
        ["Link the first production lot to the approved formula", "Ask who can reproduce the concentrate and who provides supporting formula and factory records to the responsible local business. Keep the approved pump, fill, packing proof and formula revision on one pilot record. For the foreign-made option, agree the ARCSA file handover before dispatch."],
      ],
      nextSteps: ["Send the formula brief, filling site, release criteria and documentation responsibilities."],
    },
  ]),
  ...guides("argentina", ["ARGENTINA_ANMAT_COSMETICS", "AR_ANMAT_COSMETICS_ESTABLISHMENT"], [
    {
      title: "How to source fragrance oil concentrates in Argentina",
      summary: "Compare delivery to the blending site.",
      directAnswer: "A Buenos Aires lab can trial a stocked compound against an overseas concentrate at the same dosage and quote the winning product by net mass.",
      sections: [
        ["Compare delivery to the blending site", "Keep the supplier reference, intended application and production lot in the trial record. Obtain current freight and brokerage terms to the actual workshop. Have the receiving business review the import classification and safety data for the concentrate separately from any finished perfume in the project."],
      ],
      nextSteps: ["Send the application, trial code, net bulk quantity and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Argentina",
      summary: "Compare the boxed variants at the same warehouse.",
      directAnswer: "A Rosario buyer replenishing a branded perfume should ask for the same retail variant and sealed unit count in both domestic and direct-import quotes.",
      sections: [
        ["Compare the boxed variants at the same warehouse", "Request box photographs, EAN, batch identifiers and distributor invoices. Ask the importer to confirm the relevant ANMAT pathway for the specific finished presentation before reserving the cartons. Compare cost per saleable bottle at one receiving address and record quote currency, validity and damaged-case terms."],
      ],
      nextSteps: ["Send retail identifiers, sealed unit counts and the receiving address."],
    },
    {
      title: "White-label perfume sourcing in Argentina",
      summary: "Approve Spanish-facing artwork against the stock pack.",
      directAnswer: "A Córdoba brand can start with a ready-made fragrance in a stock bottle and compare a printed carton with an applied label on a filled proof.",
      sections: [
        ["Approve Spanish-facing artwork against the stock pack", "Get separate minimums for bottle, fragrance and decoration and ask whether one scent can be replenished independently. Give the local reviewer the exact scent reference, finished pack and factory identity. Confirm which Argentine business is responsible for the product and who signs off on print and revisions."],
      ],
      nextSteps: ["Send the stock scent, filled pack proof, artwork count and reorder size."],
    },
    {
      title: "How to commission custom perfume manufacturing for Argentina",
      summary: "Check the local filler’s route before releasing the pilot.",
      directAnswer: "A Mendoza brand should compare Argentine contract filling with an imported finished perfume using the same formula revision and filled pilot specification.",
      sections: [
        ["Check the local filler’s route before releasing the pilot", "Identify the establishment responsible for each activity and ask the local operator how ANMAT’s establishment procedures apply. Make formula rights, manufacturing site, batch release checks and technical handover explicit. Ask both bidders to retain a coded pilot and flag material or component changes before substitution."],
      ],
      nextSteps: ["Send the formula brief, filling site, release criteria and documentation responsibilities."],
    },
  ]),
  ...guides("bolivia", ["BOLIVIA_AGEMED_COSMETICS", "ANDEAN_COSMETICS_DECISION"], [
    {
      title: "How to source fragrance oil concentrates in Bolivia",
      summary: "Compare the commercial pack at the blending site.",
      directAnswer: "A Santa Cruz workshop should test concentrates in the intended base, then ask each supplier to quote the approved revision by net kilogram.",
      sections: [
        ["Compare the commercial pack at the blending site", "Request stock and paid freight to the final inland delivery point. Ask what reference identifies the trial lot and request density before converting a volume quote. Have the importer classify the actual ingredient and give the local finished-perfume operator a separate product brief for its notification review."],
      ],
      nextSteps: ["Send the application, trial reference, bulk net weight and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Bolivia",
      summary: "Trace the saleable cases to their source.",
      directAnswer: "A La Paz wholesaler should compare the same branded EAN, concentration and net fill across domestic inventory and an overseas offer.",
      sections: [
        ["Trace the saleable cases to their source", "Get actual box photos and invoice evidence. Ask the Bolivian operator to check the appropriate sanitary notification against the exact finished variant and intended sourcing route. Calculate the landed amount per intact, saleable bottle and separate testers and damaged boxes at receipt."],
      ],
      nextSteps: ["Send exact variant identifiers, sealed counts and final receiving address."],
    },
    {
      title: "White-label perfume sourcing in Bolivia",
      summary: "Set the label review before placing the print order.",
      directAnswer: "A Cochabamba brand can trial a stock fragrance in a standard bottle and ask for separate minimums for the scent, applied label and decorated carton.",
      sections: [
        ["Set the label review before placing the print order", "Show the local operator the marketed name, formula reference and filled packaging proof so it can check the applicable notification and retail artwork. Have the factory price one repeat order and agree who pays for revisions and who keeps unused components."],
      ],
      nextSteps: ["Send the selected scent, artwork proof and first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Bolivia",
      summary: "Assign the local and imported production tasks.",
      directAnswer: "A Bolivian founder commissioning a custom spray should price formula development separately from filling and compare both quotes against the same pilot specification.",
      sections: [
        ["Assign the local and imported production tasks", "Record where blending, filling and packing happen. Agree who can reproduce the formula and which operator maintains the notification records and technical file. Require a retained sample using the production sprayer and written acceptance of any changes before the first lot is released."],
      ],
      nextSteps: ["Send the development brief, filling site, release criteria and responsible local operator."],
    },
  ]),
  ...guides("uruguay", ["URUGUAY_MSP_COSMETICS", "UY_MSP_COSMETICS_SECTOR"], [
    {
      title: "How to source fragrance oil concentrates in Uruguay",
      summary: "Price the dosage and delivery to the Montevideo lab.",
      directAnswer: "A Montevideo fragrance maker should test a coded concentrate at the intended usage level, then compare the bulk quotes by usable net weight delivered.",
      sections: [
        ["Price the dosage and delivery to the Montevideo lab", "Ask the supplier for density, lot and application records so it can quote the same grade at production scale. Give the importer the intended use and technical description. If the project is for a finished retail perfume, ask the responsible business to evaluate that product against the MSP classification and sale-authorization guidance."],
      ],
      nextSteps: ["Send the application, trial reference, bulk net weight and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Uruguay",
      summary: "Check which domestic or imported pack is being sold.",
      directAnswer: "A Canelones distributor should match the retail variant and compare landed prices by its exact EAN, bottle size and number of saleable units.",
      sections: [
        ["Check which domestic or imported pack is being sold", "Ask who can substantiate the supply chain through invoices and batch identification. The MSP provides separate routes for cosmetics by grade. Have the Uruguayan operator verify the pathway and authorization details for the actual item, even if a domestic distributor already sells a similar fragrance."],
      ],
      nextSteps: ["Send exact variant identifiers, sealed counts and final receiving address."],
    },
    {
      title: "White-label perfume sourcing in Uruguay",
      summary: "Use one decorated proof for operations and product review.",
      directAnswer: "A Punta del Este gifting team can price a stock spray in a short seasonal run and quote the optional printed carton separately.",
      sections: [
        ["Use one decorated proof for operations and product review", "Review the finished package and product identity with the Uruguayan importer or manufacturer before printing. Ask which MSP procedure applies, what records support the final presentation, and which MOQ applies to artwork, scent and pack. Negotiate an independent reorder minimum so one scent can be replenished."],
      ],
      nextSteps: ["Send the selected scent, artwork proof and first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Uruguay",
      summary: "Agree the dossier handover for the approved pilot.",
      directAnswer: "A Uruguay brand can compare a locally filled prototype and an imported boxed run by requiring the same format, fill and atomizer performance.",
      sections: [
        ["Agree the dossier handover for the approved pilot", "Identify the factory, importer or local manufacturer for each scenario and agree who supplies records for the applicable MSP route. Document formula access and reapproval after substitutions. Keep a retained pilot and set a date for technical handover before committing to commercial filling."],
      ],
      nextSteps: ["Send the development brief, filling site, release criteria and responsible local operator."],
    },
  ]),
  ...guides("paraguay", ["PARAGUAY_DINAVISA_COSMETICS", "PY_DINAVISA_DECREE_2942"], [
    {
      title: "How to source fragrance oil concentrates in Paraguay",
      summary: "Quote the input separately from any finished perfume.",
      directAnswer: "An Asunción lab should retain a coded trial, record the approved dilution and confirm that the net-weight production pack matches the selected revision.",
      sections: [
        ["Quote the input separately from any finished perfume", "Ask the supplier about carrier acceptance, commercial packing and receiving costs to the final workshop. Give the importer the actual formula-input description. Ask it to review that input separately from any finished product subject to DINAVISA’s cosmetics and perfume framework."],
      ],
      nextSteps: ["Send the application, trial reference, bulk net weight and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Paraguay",
      summary: "Check the destination-market pack before reselling border stock.",
      directAnswer: "A Ciudad del Este buyer should compare sealed originals by EAN, size and concentration and confirm which finished presentation will actually be delivered.",
      sections: [
        ["Check the destination-market pack before reselling border stock", "Request traceable seller invoices and match each lot at receiving. Ask the Paraguayan business to verify the relevant DINAVISA grade and corresponding procedure for the exact item. Price the offer to the same local warehouse and keep testers outside the saleable-unit calculation."],
      ],
      nextSteps: ["Send exact variant identifiers, sealed counts and final receiving address."],
    },
    {
      title: "White-label perfume sourcing in Paraguay",
      summary: "Proof the branded bottle before printing cartons.",
      directAnswer: "A Luque brand can test a stock perfume in a standard atomizer and ask the factory to separate component minimums from the fragrance minimum.",
      sections: [
        ["Proof the branded bottle before printing cartons", "Give the operator handling Paraguay’s cosmetic or perfume procedure the marketed name, formula reference and a filled proof. Decree 2942 distinguishes procedures by grade, so the operator should determine the exact path before final artwork approval. Ask for reorder pricing and component storage terms."],
      ],
      nextSteps: ["Send the selected scent, artwork proof and first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Paraguay",
      summary: "Define the factory handover and the product holder.",
      directAnswer: "A Paraguayan founder commissioning a signature fragrance can compare local filling with a factory-boxed import by requesting the same pilot and product records.",
      sections: [
        ["Define the factory handover and the product holder", "Set ownership and access rights to the formula, identify who handles the applicable DINAVISA process and require written notice when the manufacturer, formula or atomizer changes. Keep a retained pilot, component specifications and batch-release procedure together so the first commercial lot can be checked."],
      ],
      nextSteps: ["Send the development brief, filling site, release criteria and responsible local operator."],
    },
  ]),
  ...guides("costa-rica", ["COSTA_RICA_MOH_COSMETICS", "CR_MOH_COSMETIC_REGISTRATION"], [
    {
      title: "How to source fragrance oil concentrates in Costa Rica",
      summary: "Compare the trial against the bulk delivery.",
      directAnswer: "A San José blender should trial a coded concentrate in the intended perfume base before asking for a production quote by net kilogram.",
      sections: [
        ["Compare the trial against the bulk delivery", "Record the dosage and trial lot, and ask for density if the trial and bulk quotes use different units. Compare delivery to the blending site, including any brokerage, handling and repacking. Have the importer check the raw concentrate’s description separately from Costa Rica’s finished-cosmetic registration process."],
      ],
      nextSteps: ["Send the intended application, approved trial code, net bulk weight and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Costa Rica",
      summary: "Verify the Costa Rican retail presentation.",
      directAnswer: "A Heredia wholesaler should match barcode, net fill and concentration before comparing domestic stock with imported cartons.",
      sections: [
        ["Verify the Costa Rican retail presentation", "Ask for photographs of the actual retail pack, upstream invoices and lot information. The Ministry of Health describes a virtual cosmetic registration process. Ask the local operator to confirm the status and applicability of the registration for the exact presentation. Compare delivered cost per sealed saleable bottle and itemize testers separately."],
      ],
      nextSteps: ["Send exact retail barcodes, sealed counts and the destination warehouse."],
    },
    {
      title: "White-label perfume sourcing in Costa Rica",
      summary: "Approve a filled sample before ordering printed packs.",
      directAnswer: "An Alajuela brand can choose an existing fragrance in a stock atomizer and compare an applied label with a custom carton.",
      sections: [
        ["Approve a filled sample before ordering printed packs", "Ask for a filled proof with the final artwork and intended retail name. Have the Costa Rican operator identify the records it needs for registration before print. Quote the label minimum, carton minimum and a single-scent reorder separately, and decide who pays for revisions if the supplier changes the stock fragrance."],
      ],
      nextSteps: ["Send the stock scent, finished pack proof and first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Costa Rica",
      summary: "Price formula development separately from filling.",
      directAnswer: "A Costa Rican brand commissioning a signature spray can compare local filling and an imported finished run using identical pilot acceptance criteria.",
      sections: [
        ["Price formula development separately from filling", "Identify the formulation and filling sites, who controls the final formula and who receives supporting records for the local cosmetic procedure. Test the pilot with the production sprayer and retain an approved sample. Require advance approval for changes to ingredients, packaging or factory before the first commercial release."],
      ],
      nextSteps: ["Send the development brief, proposed filling site, pilot criteria and local documentation responsibilities."],
    },
  ]),
  ...guides("panama", ["PANAMA_MINSA_COSMETICS", "PA_DNFD_SANITARY_REGISTRATION"], [
    {
      title: "How to source fragrance oil concentrates in Panama",
      summary: "Ask for a quote to the actual blending site.",
      directAnswer: "A Panama City formulator should request a coded oil trial and price the matching production pack by net weight at the final workshop.",
      sections: [
        ["Ask for a quote to the actual blending site", "Record the dose, carrier base and lot used in the evaluation. Ask whether the quoted delivery ends at a Colón forwarder or includes onward freight. Give the broker the concentrate’s intended use and technical description, and separately assess any finished retail perfume under the applicable Panama procedure."],
      ],
      nextSteps: ["Send the intended application, approved trial code, net bulk weight and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Panama",
      summary: "Distinguish domestic resale and onward trade before ordering.",
      directAnswer: "A Colón buyer can request the same boxed EAN, concentration and fill for domestic resale and a separate quote for onward distribution.",
      sections: [
        ["Distinguish domestic resale and onward trade before ordering", "Ask for lot evidence, supply-chain invoices and sealed unit counts. Have the local operator check the DNFD registration pathway for units sold in Panama and confirm the destination requirements for onward trade separately. Compare landed cost per saleable bottle at the actual receiving point and agree on rejected-case credits."],
      ],
      nextSteps: ["Send exact retail barcodes, sealed counts and the destination warehouse."],
    },
    {
      title: "White-label perfume sourcing in Panama",
      summary: "Check the hotel’s retail pack before printing.",
      directAnswer: "A Panama City hotel can select a ready-made scent and price the same stock spray with an applied label and an optional branded carton.",
      sections: [
        ["Check the hotel’s retail pack before printing", "Ask for the brand and product name on a filled proof. Give the local reviewer the artwork, formula reference and manufacturer identity early enough to confirm the applicable product procedure. Price decoration by design and estimate the cost to replenish a single scent without committing to another full print run."],
      ],
      nextSteps: ["Send the stock scent, finished pack proof and first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Panama",
      summary: "Put factory records and first-lot release into the contract.",
      directAnswer: "A Panamanian brand can compare local filling and overseas boxed production by requesting the same formula brief, pilot pack and acceptance tests.",
      sections: [
        ["Put factory records and first-lot release into the contract", "Record which site blends and fills, who can reproduce the approved formula and who provides the documents needed by the local operator for DNFD review. Distinguish the first Panama retail release from any proposed re-export route. Set dates for the pilot, batch traceability and approval of formula or component changes."],
      ],
      nextSteps: ["Send the development brief, proposed filling site, pilot criteria and local documentation responsibilities."],
    },
  ]),
  ...guides("guatemala", ["GUATEMALA_MSPAS_COSMETICS", "GT_MSPAS_COSMETICS_RTCA"], [
    {
      title: "How to source fragrance oil concentrates in Guatemala",
      summary: "Match your trial to the production pack.",
      directAnswer: "A Guatemala City perfumer should trial the concentrate in its intended base and ask for a quote by net kilogram for the exact revision selected.",
      sections: [
        ["Match your trial to the production pack", "Record the trial code, dose and lot. Request density if the sample was sold by volume. Give the broker the material description and intended use before arranging freight. Have the Guatemalan operator assess any later finished perfume separately under the applicable cosmetics procedure."],
      ],
      nextSteps: ["Send the application, trial code, bulk net quantity and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Guatemala",
      summary: "Verify the exact boxed fragrance and local filing route.",
      directAnswer: "A Guatemalan wholesaler should match the barcode, bottle size, concentration and sealed retail count before comparing a domestic offer with imported stock.",
      sections: [
        ["Verify the exact boxed fragrance and local filing route", "Request pack photos, invoice provenance and batch identifiers. MSPAS lists separate RTCA resources for registration and mutual recognition. Ask the local importer which route applies to the exact presentation and compare delivered GTQ per saleable bottle at the same warehouse."],
      ],
      nextSteps: ["Send exact variants, sealed unit counts and destination warehouse."],
    },
    {
      title: "White-label perfume sourcing in Guatemala",
      summary: "Review the filled stock bottle before ordering artwork.",
      directAnswer: "An Antigua gifting brand can choose a ready-made fragrance in a standard sprayer and request separate quotes for a label and a decorated carton.",
      sections: [
        ["Review the filled stock bottle before ordering artwork", "Give the operator handling domestic market review the filled proof, stock fragrance reference and intended product name before printing. Ask what the applicable RTCA paperwork needs for that presentation. Price a one-scent reorder separately and agree how factory or artwork changes will be reviewed."],
      ],
      nextSteps: ["Send the stock scent, filled pack proof, artwork and first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Guatemala",
      summary: "Test the actual sprayer and set a document deadline.",
      directAnswer: "A Guatemalan brand should compare local filling and fully packaged imports with the same pilot specification, formula revision and fill acceptance criteria.",
      sections: [
        ["Test the actual sprayer and set a document deadline", "Identify the factory and local operator for each offer. Set deadlines for delivering formula and label records needed for the applicable registration or recognition process. Agree who may reproduce the approved fragrance and require written approval for substitutions before the first commercial lot."],
      ],
      nextSteps: ["Send the development brief, filling site, pilot criteria and technical handover responsibilities."],
    },
  ]),
  ...guides("nigeria", ["NIGERIA_NAFDAC_IMPORTED_COSMETICS", "NG_NAFDAC_LOCAL_COSMETIC_REGISTRATION"], [
    {
      title: "How to source fragrance oil concentrates in Nigeria",
      summary: "Evaluate the commercial pack at the intended dose.",
      directAnswer: "A Lagos workshop should approve a coded concentrate in its production base and request the same revision by net kilogram before comparing landed prices.",
      sections: [
        ["Evaluate the commercial pack at the intended dose", "Keep the dosage, trial lot and proposed receiving site on the quote. Ask the carrier to confirm the commercial pack and give the broker the technical description for classification. Have the local operator review NAFDAC’s finished-cosmetic route separately where the project includes retail perfume."],
      ],
      nextSteps: ["Send the application, trial code, bulk net quantity and delivery address."],
    },
    {
      title: "How to buy original branded perfumes wholesale in Nigeria",
      summary: "Ask the importer to identify the exact retail presentation.",
      directAnswer: "An Abuja retailer should compare local and overseas stock by barcode, concentration, fill and sealed unit count before reserving imported cases.",
      sections: [
        ["Ask the importer to identify the exact retail presentation", "Request invoices and lot markings, then ask the Nigerian importer to check the applicable NAFDAC registration for the actual finished SKU. Benchmark delivered NGN per saleable bottle, with testers and clearance expenses separate. Agree who covers damaged or substituted units."],
      ],
      nextSteps: ["Send exact variants, sealed unit counts and destination warehouse."],
    },
    {
      title: "White-label perfume sourcing in Nigeria",
      summary: "Check the marketed presentation before buying decoration.",
      directAnswer: "A Port Harcourt gifting label can evaluate a stock perfume in a standard bottle and price an applied label and retail carton independently.",
      sections: [
        ["Check the marketed presentation before buying decoration", "Show the filled proof and fragrance reference to the Nigerian operator and identify whether the finished product will be made locally or imported. Ask which NAFDAC documentation applies. Confirm the MOQ per artwork and specify who reviews changes to the scent, carton or site after approval."],
      ],
      nextSteps: ["Send the stock scent, filled pack proof, artwork and first and repeat quantities."],
    },
    {
      title: "How to commission custom perfume manufacturing for Nigeria",
      summary: "Compare Nigerian filling with a boxed import as distinct routes.",
      directAnswer: "An Ibadan brand should request the same scent brief, filled pilot and first-batch tests from a Nigerian factory and an overseas manufacturer.",
      sections: [
        ["Compare Nigerian filling with a boxed import as distinct routes", "Use NAFDAC’s separate guidance for locally manufactured and imported cosmetics when assigning technical handover. Set who can reproduce the formula, who supplies site and product records, and who signs off on material substitutions. Retain a coded pilot to check the first commercial run."],
      ],
      nextSteps: ["Send the development brief, filling site, pilot criteria and technical handover responsibilities."],
    },
  ]),
];
