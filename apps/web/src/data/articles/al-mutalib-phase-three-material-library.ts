import type { Article, ArticleSource } from './types.ts';

export const phaseThreeMaterialSources: Record<string, ArticleSource> = {
  "AFFILIATED_P3_RAW": {
    "id": "AFFILIATED_P3_RAW",
    "label": "Al Mutalib aroma chemicals and solvents collection",
    "url": "https://oils.almutalib.com/collections/aroma-chemicals-raw-materials",
    "publisher": "Al Mutalib Oils",
    "scope": "Trade category descriptions and zero active listings; no SKU-level specification or stock established.",
    "kind": "trade",
    "retrievedOn": "2026-12-12"
  },
  "AFFILIATED_P3_CARRIER": {
    "id": "AFFILIATED_P3_CARRIER",
    "label": "Al Mutalib carrier oils collection",
    "url": "https://oils.almutalib.com/collections/carrier-oils",
    "publisher": "Al Mutalib Oils",
    "scope": "Seller's proposed botanical carrier categories and zero listings; no individual grade or suitability verification.",
    "kind": "trade",
    "retrievedOn": "2026-12-12"
  },
  "AFFILIATED_P3_WHOLESALE": {
    "id": "AFFILIATED_P3_WHOLESALE",
    "label": "Al Mutalib wholesale enquiry",
    "url": "https://oils.almutalib.com/wholesale",
    "publisher": "Al Mutalib Oils",
    "scope": "Seller's quotation and documentation request routes, not a binding offer.",
    "kind": "trade",
    "retrievedOn": "2026-12-12"
  },
  "AFFILIATED_P3_DOCS": {
    "id": "AFFILIATED_P3_DOCS",
    "label": "Al Mutalib document request page",
    "url": "https://oils.almutalib.com/documents",
    "publisher": "Al Mutalib Oils",
    "scope": "Document request route described by seller; actual request form did not render in retrieved markup.",
    "kind": "trade",
    "retrievedOn": "2026-12-12"
  },
  "P3_IFRA": {
    "id": "P3_IFRA",
    "label": "IFRA: understanding the standards",
    "url": "https://ifrafragrance.org/understanding-standards",
    "publisher": "IFRA",
    "scope": "Distinguishes mixture certificates and raw-material conformity information; does not replace finished-product assessment.",
    "kind": "primary",
    "retrievedOn": "2026-12-12"
  },
  "P3_DOW_DPG": {
    "id": "P3_DOW_DPG",
    "label": "Dipropylene Glycol-CIR LO+",
    "url": "https://www.dow.com/en-us/pdp.dipropylene-glycol-cir-lo.512322z.html",
    "publisher": "Dow",
    "scope": "Manufacturer's described low-odor DPG grade; no evidence that Al Mutalib supplies it.",
    "kind": "primary",
    "retrievedOn": "2026-12-12"
  },
  "P3_LYONDELL_DPG": {
    "id": "P3_LYONDELL_DPG",
    "label": "Dipropylene Glycol Fragrance Grade",
    "url": "https://www.lyondellbasell.com/en/chemicals/p/DIPROPYLENE-GLYCOL-FRAGRANCE/5e9f9500-c250-4d35-9f2c-b5c2d498e5e7",
    "publisher": "LyondellBasell",
    "scope": "Manufacturer's fragrance-grade DPG description, not a specification for other grades or sellers.",
    "kind": "primary",
    "retrievedOn": "2026-12-12"
  },
  "P3_FDA_GMP": {
    "id": "P3_FDA_GMP",
    "label": "Good Manufacturing Practice Guidelines and Inspection Checklist for Cosmetics",
    "url": "https://www.fda.gov/cosmetics/cosmetics-guidance-documents/good-manufacturing-practice-gmp-guidelinesinspection-checklist-cosmetics",
    "publisher": "FDA",
    "scope": "US cosmetic GMP guidance concerning identity, quality controls, packaging and records; not individual approval.",
    "kind": "regulatory",
    "retrievedOn": "2026-12-12"
  }
};

export const phaseThreeMaterialGuides: Article[] = [
  {
    "slug": "fragrance/al-mutalib-perfumery-raw-material-library",
    "title": "How to build a professional perfumery raw material library",
    "h1": "How to build a professional perfumery raw material library",
    "summary": "Design an ingredient library for perfume development: material families, documentation, storage, sampling and purchasing controls.",
    "directAnswer": "Build a perfumery library around the work the studio needs to perform. Separate aroma molecules, natural extracts, fragrance compounds, carriers and evaluation supplies; identify every material and its grade before purchasing. Al Mutalib describes these families in its raw-material catalogue, but the collection was empty on the audit date, so request item-specific quotations.",
    "kind": "guide",
    "state": "reviewed",
    "sections": [
      {
        "heading": "Key takeaways and supplier disclosure",
        "body": [
          "A useful ingredient library is an organized set of defined materials rather than a collection of impressive names. Each entry needs an identity, role, specification, storage instruction and purchasing status. Oud Guide has a commercial relationship with Al Mutalib; the cited supplier catalogue is an enquiry resource, not independent evidence of product availability."
        ]
      },
      {
        "heading": "Design the library around actual formulation projects",
        "body": [
          "A professional perfume studio needs to know which material will help answer a creative or practical question. Begin by listing the kinds of fragrance projects you expect to undertake. A studio focusing on transparent woody perfumes will need a different emphasis from a business producing traditionally styled attars. A manufacturer of finished perfume also needs suitable carriers, equipment and packaging, whereas a creative evaluator may initially need only small quantities of identified aroma materials.",
          "Make a brief for each recurring project. Record the desired character, expected finished format, relevant customer requirements and the market in which it will be sold. Do not start by buying every raw material mentioned in a supplier's marketing guide. A narrow collection of complementary ingredients with known identities may provide more useful creative options than a crowded shelf of materials whose application and composition have never been established.",
          "Divide expenditure into exploration, pilot development and production. Exploration quantities need to support familiarization and repeat evaluation. Pilot quantities need to support defined trials and appropriate finished-product assessment. Production packs should only be purchased after the material and commercial offer have been approved. This distinction helps a small studio avoid immobilizing working capital in a material whose role remains uncertain."
        ]
      },
      {
        "heading": "Separate five families that are often confused",
        "body": [
          "Single aroma materials and defined commercial mixtures occupy one part of the library. A buyer may seek an amber-like molecule, a woody material, a floral modifier or a musk. Ask for the actual chemical identity or supplier specification, because a familiar trade name can refer to a particular grade or a supplied solution. Keep the concentration and solvent information with its record.",
          "Botanical materials belong in a separate part of the library. Distilled essential oils, absolutes and other extracts can differ even when they come from the same plant species. Ask which plant part and extraction method the supplier declares and what evidence supports the lot. A floral fragrance compound that evokes the same plant can be a legitimate alternative for a scent brief, but it does not meet a specification requiring a botanical extract.",
          "Composed fragrance oils, ready-to-use consumer fragrances and finished perfume juice should also have distinct classifications. A composed concentrate can support development in a particular intended application. A finished liquid may require no further compounding, depending on its specification. Carriers and solvents serve physical formulation functions and should not be organized as if their principal role were an aromatic note. Evaluation and packaging supplies form a fifth family with separate acceptance criteria."
        ]
      },
      {
        "heading": "Use a material card that survives staff changes",
        "body": [
          "Every material should receive a stable internal identifier before it enters the studio. Create fields for the supplier's identifier, supplied material type, chemical or botanical identity where appropriate, grade, concentration, solvent or carrier, batch number, receipt date and net quantity. A short scent description helps the creative team find candidates, but it is not a substitute for these technical fields.",
          "Add links to the actual specification, relevant safety data, supplier instructions and the documentary evidence available for the lot. IFRA distinguishes conformity information for raw materials from certificates for fragrance mixtures; do not insist on the wrong document simply because a certificate exists for another product class. The purchasing record should specify the information needed for the exact material and intended application.",
          "Keep purchasing information separate from evaluation results. A price may change without changing the material. A new material version may need an evaluation even if the price stays the same. Record the approval status, the person responsible for the decision and the reason for any restrictions. A later team member should be able to understand why a material is held, approved for further research or approved for a specific production project."
        ]
      },
      {
        "heading": "Audit the supplier catalogue before placing an order",
        "body": [
          "Al Mutalib's aroma chemicals collection describes molecular fragrance materials, fixatives and solvents, including DPG and IPM. On 12 December 2026 it displayed no active product records. Its advertised technical specifications are therefore category-level statements rather than verifiable offers tied to individual SKUs. Ask the trade desk for the specific product name, grade, quantity, manufacturer where relevant and available documents.",
          "The category also describes different alcohol purity figures without defining the basis of comparison. A studio should not use those figures to write an ingredient specification until the supplier identifies the actual product and provides suitable technical information. A product's suitability for fine fragrance depends on the relevant specification and intended application, not a general marketing statement about its purity.",
          "Use the public wholesale route to request a small, prioritized list of materials. Include the intended use and the information required for acceptance. A supplier can respond that some materials need a separate quotation or are not available. That response is useful procurement information. An empty category must not be turned into a fabricated inventory simply to complete a shopping list."
        ]
      },
      {
        "heading": "Organize storage and manage repeat orders",
        "body": [
          "Store materials according to their individual safety and storage information and the studio's appropriate handling procedures. Identify materials requiring special controls and keep them away from incompatible substances as directed. A single shelf-life figure cannot be applied across a library containing natural oils, aqueous ingredients, flammable solvents and solid aroma materials. Keep containers labeled and maintain an inventory of retained samples.",
          "Review the library periodically against actual projects. Identify unused materials, depleted approved lots, unresolved technical questions and products that have changed specification. When requesting a repeat order, reference the approved material rather than a broad name. If the supplier offers a different grade or concentration, determine whether the difference requires fresh evaluation.",
          "An illustrative starting studio might reserve one work area for woody and amber materials, another for floral and fresh materials, and a separate controlled area for carriers and packaging evaluation. The physical arrangement must follow the relevant safety requirements rather than the creative grouping where those conflict. The goal is a library that makes material identity, approved use and purchasing decisions visible without depending on one person's memory."
        ]
      }
    ],
    "sourceIds": [
      "AFFILIATED_P3_RAW",
      "AFFILIATED_P3_WHOLESALE",
      "AFFILIATED_P3_DOCS",
      "P3_IFRA"
    ],
    "limitations": "Oud Guide has a commercial relationship with Al Mutalib. Seller descriptions are attributed; no stock, batch analysis, compatibility trial or independent technical review was verified. Examples are illustrative and not formulation or safety approvals.",
    "reviewer": "OudGuide editorial research",
    "reviewedOn": "2026-12-12",
    "reviewMethod": "Public catalogue and primary or technical reference desk review; original procurement framework with explicit evidence limits.",
    "related": [
      {
        "slug": "fragrance/al-mutalib-oils-catalog-guide",
        "label": "Al Mutalib catalogue guide"
      },
      {
        "slug": "fragrance/al-mutalib-ambroxan-iso-e-super-fixative-materials-guide",
        "label": "Fixative material selection"
      },
      {
        "slug": "fragrance/al-mutalib-botanical-essential-oil-selection-perfumery",
        "label": "Botanical essential oils"
      },
      {
        "slug": "fragrance/al-mutalib-concentrate-versus-ready-perfume-juice-sourcing",
        "label": "Concentrates versus perfume juice"
      }
    ],
    "faq": [
      {
        "question": "What is the first step in building a raw-material library?",
        "answer": "Define the intended projects and create a stable material identification and specification system."
      },
      {
        "question": "Is the Al Mutalib aroma chemical collection currently stocked?",
        "answer": "No active listings were displayed on the audit date; ask for an item-specific offer."
      },
      {
        "question": "Does every raw material require an IFRA certificate?",
        "answer": "No. IFRA conformity certificates generally concern fragrance mixtures; request the appropriate raw-material information."
      }
    ],
    "nextSteps": [
      "Request the exact material specification, sample and quotation.",
      "Record the decision and validate the actual intended application."
    ],
    "parent": "fragrance",
    "parentLabel": "Fragrance"
  },
  {
    "slug": "fragrance/al-mutalib-dpg-ipm-perfumers-alcohol-solvent-selection",
    "title": "DPG, IPM and perfumer's alcohol: choosing fragrance solvents and carriers",
    "h1": "DPG, IPM and perfumer's alcohol: choosing fragrance solvents and carriers",
    "summary": "Compare the functions of dipropylene glycol, isopropyl myristate and ethanol-based perfume bases through material specifications and finished-format testing.",
    "directAnswer": "DPG, IPM and perfumer's alcohol have different properties and formulation roles. DPG is a glycol used in fragrance carriers; IPM is an ester used in cosmetic formulations; ethanol-based perfume bases are volatile and may be flammable. Choose a verified grade for the intended finished product, not a universal solvent or a fixed ratio.",
    "kind": "guide",
    "state": "reviewed",
    "sections": [
      {
        "heading": "Key takeaways and affiliated supplier disclosure",
        "body": [
          "A solvent is selected for its function within the entire product. Odor, compatibility, evaporation, package performance and relevant safety documentation must be assessed together. Oud Guide is affiliated with Al Mutalib, whose solvent category describes a product range but displayed no active catalogue listings on 12 December 2026."
        ]
      },
      {
        "heading": "Understand the three material classes",
        "body": [
          "Dipropylene glycol, often abbreviated DPG, is sold in different commercial grades. Manufacturers such as Dow and LyondellBasell describe low-odor fragrance grades intended for applications where the carrier itself should contribute little aroma. A buyer should request the exact grade and technical specification instead of assume every material called DPG has the same odor or purity profile. The manufacturer reference explains a material class and does not identify the product Al Mutalib would supply.",
          "Isopropyl myristate, abbreviated IPM, is an ester used in cosmetic products and can contribute to the physical character of a fragrance formulation. It should not be treated as another name for DPG. Its suitability depends on the ingredients with which it will be combined and the intended finished format. A buyer making a personal oil and a buyer making a spray perfume may have different expectations concerning feel, compatibility and dispensing.",
          "Perfumer's alcohol is a commercial description for an ethanol-based material intended for fragrance work. The actual ethanol content, water content, denaturants and other constituents need to be specified. Ethanol-based liquids may require flammable-liquid handling and transport controls. Never choose or substitute an industrial alcohol merely because its advertised percentage resembles the specification used in a perfume project."
        ]
      },
      {
        "heading": "Write a solvent brief for the finished format",
        "body": [
          "A studio developing a spray fragrance usually needs a base that supports the chosen fragrance mixture and packaging system. A studio developing an oil-based personal fragrance may want a carrier that provides a specific physical feel and scent profile. A producer of a home-fragrance product has yet another set of requirements. No single carrier specification can be assumed to fit these projects simply because each contains fragrance.",
          "Start with the finished product's intended use and the formulation constraints identified by a qualified developer. Specify the actual material needed, its documented grade, expected physical properties and any ingredient restrictions that apply to the project. If the buyer intends to make an alcohol-free claim, clarify exactly what the claim means and ensure it is supported by the complete formulation rather than the name of one carrier.",
          "Ask whether the fragrance concentrate already contains a carrier or solvent that may affect the finished product. A supplier can provide a concentrate as a defined mixture with its own physical properties. The additional carrier must be selected in that context. A buyer who changes the supplied concentrate without reevaluating the base may invalidate an earlier compatibility decision."
        ]
      },
      {
        "heading": "Identify the inconsistencies in the Al Mutalib catalogue",
        "body": [
          "The affiliated raw-material page describes DPG, IPM and denatured perfumer's alcohol. Its visible collection showed no active products on the audit date. It also mentions alcohol at 96 percent and separately presents 99.9 percent purity wording without specifying whether these values refer to the same material or different measurement bases. These statements cannot be reconciled into a single purchase specification without a product-specific document.",
          "Request the actual commercial reference from the wholesale desk. For an ethanol-based base, identify the supplied composition, grade, relevant denaturants and applicable handling and transport classification. For DPG or IPM, ask for the product identifier, grade, technical information and relevant safety data. Do not assume that the supplier carries the precise manufacturer's grade mentioned in a category description unless the offer identifies it.",
          "An advertised claim of universal dissolution does not establish that a particular fragrance will remain clear or physically stable. The exact fragrance mixture, carrier, other constituents, temperature and packaging all matter. Request a representative material and an appropriate evaluation plan. Never rely on a supplier category's general wording as a guarantee for a finished formula."
        ]
      },
      {
        "heading": "Compare candidates without treating appearance as approval",
        "body": [
          "A hypothetical fragrance studio might have an approved fragrance brief but an unresolved choice of base. It should first identify which candidate carriers are appropriate to the planned product class. A comparison that includes unsuitable materials simply because they are familiar names is not a valid development exercise. Ask a qualified formulator to define the pilot conditions and product-specific assessment.",
          "Record the exact material, lot, test formula version and observed physical behavior. A clear preparation on the first day does not establish long-term stability, and a pleasant initial smell does not establish suitability for consumer use. Assess relevant changes under conditions appropriate to the intended product. Preserve the observations rather than treating a successful visual inspection as permission to sell.",
          "If a pilot fails, distinguish the reason. A fragrance may not remain compatible with the base, a package may not dispense it as intended, or the carrier may contribute an undesirable sensory effect. Those findings suggest different corrective actions. Do not automatically increase the solvent or fragrance quantity to solve an unresolved problem. Any adjustment must remain within the appropriate safety and product requirements."
        ]
      },
      {
        "heading": "Separate purchase price, manufacturing and shipping decisions",
        "body": [
          "Compare quotes using the same quantity basis and documented grade. A cheap industrial product may not satisfy the odor or impurity specification required for a fine fragrance. A higher-priced material is not automatically better if the specification and performance do not meet the brief. Ask for a lot-linked offer and include any applicable transport or storage costs in the purchasing decision.",
          "Before moving a solvent across borders, check the exact safety data and carrier acceptance. Shipping terms for an ethanol-based perfume cannot be assumed to match those for an identified low-volatility carrier. The destination may also have requirements relating to alcohol, denaturing, importation or manufacturing. Obtain the current transaction-specific advice rather than infer permission from a general worldwide delivery statement.",
          "Maintain the approved base and fragrance identities together in the production record. If the supplier changes the solvent grade, manufacturer or composition, determine what must be reevaluated. An accurately documented formulation can distinguish a material substitution from a simple price change. That is the commercial reason to choose solvents by specification and intended function rather than by a generic ingredient name."
        ]
      },
      {
        "heading": "Receiving and specification control",
        "body": [
          "Keep a separate note of the measurement basis in any solvent specification. A percentage by mass is not necessarily the same as a percentage by volume, and the strength of an ethanol solution can depend on how it is reported. Request the actual specification rather than convert the website's ambiguous percentages into an order quantity."
        ]
      }
    ],
    "sourceIds": [
      "AFFILIATED_P3_RAW",
      "AFFILIATED_P3_WHOLESALE",
      "AFFILIATED_P3_DOCS",
      "P3_DOW_DPG",
      "P3_LYONDELL_DPG",
      "P3_IFRA"
    ],
    "limitations": "Oud Guide has a commercial relationship with Al Mutalib. Seller descriptions are attributed; no stock, batch analysis, compatibility trial or independent technical review was verified. Examples are illustrative and not formulation or safety approvals.",
    "reviewer": "OudGuide editorial research",
    "reviewedOn": "2026-12-12",
    "reviewMethod": "Public catalogue and primary or technical reference desk review; original procurement framework with explicit evidence limits.",
    "related": [
      {
        "slug": "fragrance/al-mutalib-oils-catalog-guide",
        "label": "Al Mutalib catalogue guide"
      },
      {
        "slug": "fragrance/al-mutalib-perfumery-raw-material-library",
        "label": "Raw-material library"
      },
      {
        "slug": "fragrance/al-mutalib-ambroxan-iso-e-super-fixative-materials-guide",
        "label": "Fixatives and aroma materials"
      },
      {
        "slug": "fragrance/al-mutalib-concentrate-versus-ready-perfume-juice-sourcing",
        "label": "Concentrate versus ready juice"
      }
    ],
    "faq": [
      {
        "question": "Are DPG and IPM interchangeable?",
        "answer": "No. They are different chemical classes; evaluate the exact grade and intended formulation."
      },
      {
        "question": "Which alcohol purity does Al Mutalib offer?",
        "answer": "The category contains inconsistent figures and no active items; obtain the actual product specification."
      },
      {
        "question": "Can I use one solvent for every fragrance?",
        "answer": "No. Compatibility, safety, packaging and intended use must be evaluated for the specific product."
      }
    ],
    "nextSteps": [
      "Request the exact material specification, sample and quotation.",
      "Record the decision and validate the actual intended application."
    ],
    "parent": "fragrance",
    "parentLabel": "Fragrance"
  },
  {
    "slug": "fragrance/al-mutalib-carrier-oils-alcohol-free-roll-on-perfume",
    "title": "Carrier oils for alcohol-free perfumes and roll-ons: selection and purchasing guide",
    "h1": "Carrier oils for alcohol-free perfumes and roll-ons: selection and purchasing guide",
    "summary": "Compare jojoba, other botanical carriers and finished oil requirements through material identity, sensory compatibility and packaging.",
    "directAnswer": "Choose a carrier for an alcohol-free perfume by its documented identity, odor, physical characteristics, stability and suitability for the assessed finished product. Jojoba and other botanical lipids offer different characteristics; none is universally suitable. Al Mutalib's carrier oil page advertises several options but showed no active products on the review date.",
    "kind": "guide",
    "state": "reviewed",
    "sections": [
      {
        "heading": "Key takeaways and supplier disclosure",
        "body": [
          "A carrier is part of the finished fragrance, not merely an inexpensive diluent. Select it against an approved application and package, and verify the exact material and grade. Alcohol-free does not imply allergy-free, preservative-free or universally safe. Oud Guide is commercially affiliated with Al Mutalib."
        ]
      },
      {
        "heading": "Begin with a clearly defined wearable oil concept",
        "body": [
          "An alcohol-free personal fragrance can be designed around a quiet, close-wearing experience, a richer aromatic impression or a convenient small applicator. Decide what the intended product should feel like and how it will be dispensed. A retailer buying a fully finished oil has a different task from a manufacturer incorporating a fragrance concentrate into a carrier. Ask the supplier which format is offered and do not assume that all fragrance oils are ready for consumer use.",
          "A carrier should be selected as part of the whole finished formula. Its own scent may influence the balance of a delicate fragrance, and its physical characteristics may affect how the material flows through the package. A product that works in a glass dip applicator may not dispense equally well through a particular rollerball assembly. The development brief must include the intended package and customer use, not just a preferred botanical name.",
          "Make any ingredient or origin claim explicit in the purchase specification. If the finished fragrance is to be marketed with a named natural carrier, the actual product records should establish its identity. A generic label describing an oil as pure, organic or cold pressed does not establish those claims for a particular lot. Request the relevant evidence if such wording matters to the project."
        ]
      },
      {
        "heading": "Compare candidate botanical carriers by their roles",
        "body": [
          "Al Mutalib describes jojoba, argan, rosehip seed, castor, sweet almond and avocado among its proposed carrier oil categories. These names provide a useful starting vocabulary for a buyer, but the page does not identify currently active SKUs. Do not promise that all six materials are available in a specified grade or quantity. Request a current quotation and product-level data for each candidate.",
          "Jojoba is commonly described as a liquid wax rather than a typical triglyceride oil. Its material characteristics differ from those of many seed and nut oils. A buyer may be interested in its sensory or stability characteristics, but should still obtain the specification for the actual grade. Refined and unrefined materials can have different odor and appearance; the desired grade should follow the fragrance brief and substantiated product claims.",
          "Other botanical oils may contribute different sensory properties. A more viscous material can behave differently in a roll-on package, while a material with a recognizable natural odor may be less suitable for a very transparent fragrance direction. Do not rank all botanical oils by a single attribute such as richness or absorption. The useful comparison concerns the target product and the actual supplied material."
        ]
      },
      {
        "heading": "Ask for a specification that covers identity and stability",
        "body": [
          "Request the botanical source, plant part where relevant, extraction or refinement description, lot identifier and appropriate material analysis. A commercial specification can also define appearance, odor and other relevant quality properties. If the supplier claims an organic status or a particular process, ask for evidence with a scope that covers the material purchased rather than rely on a general website badge.",
          "Oxidative stability varies across lipid materials and is affected by handling, exposure and storage. Ask for the supplier's stated storage conditions and relevant acceptance information. A material's appearance at receipt is not enough to establish how it will behave over the intended life of the finished perfume. Establish a suitable stability and packaging evaluation with competent technical advice.",
          "If a buyer requires an allergen-related or ingredient-exclusion claim, establish it through appropriate product-specific information. A botanical carrier is not necessarily appropriate for every consumer simply because it is natural. The fragrance mixture and the carrier both need consideration in the finished product assessment. Avoid claiming that a particular base is suitable for all skin types or for medical purposes."
        ]
      },
      {
        "heading": "Design a small trial before committing to production stock",
        "body": [
          "Imagine a studio that wants to launch a soft woody roll-on perfume. It may request two or three documented carrier candidates whose intended uses fit the project, then evaluate the approved fragrance mixture in suitable pilot formulations. The purpose is to compare the actual finished experience and physical behavior. The specific materials and formulation conditions should be determined with qualified guidance, not a generic recipe.",
          "Maintain a control record for each trial: fragrance reference, carrier reference, actual formulation version, package and relevant evaluation conditions. Record whether the fragrance character changes in an undesirable way and whether the intended applicator functions as specified. A quiet scent can be a deliberate creative choice; a weak or strong impression does not by itself indicate better material quality.",
          "Do not use direct skin testing of an unspecified concentrate or an unassessed pilot as a shortcut. Use appropriate evaluation procedures and obtain relevant finished-product assessment before consumer use. The supplier's fragrance mixture conformity information is only part of the evidence; it does not replace the responsibilities of the person placing the finished product on the market."
        ]
      },
      {
        "heading": "Convert the trial into an approved supply and package specification",
        "body": [
          "The Al Mutalib carrier category displayed zero active listings on 12 December 2026. Its general claims about extraction conditions and purity should not be used as specifications for individual products. Use the supplier's wholesale route to request the actual grade, lot data, available quantity and documents, and ask whether the sample will correspond to the eventual production offer.",
          "Compare the unit cost on a consistent basis and account for packaging performance, retained samples and any appropriate stability work. A carrier that is cheaper per kilogram may not be the better commercial option if the resulting fragrance or package fails the project's acceptance criteria. A costly botanical ingredient also does not automatically justify a premium retail claim unless the product description and quality evidence support it.",
          "Finally, identify the accepted carrier, fragrance and closure system together in the production record. If any of the components changes, decide whether the relevant tests must be repeated. Use a clear consumer-facing description of the actual finished oil rather than promise universal benefits based on the carrier name. A repeatable alcohol-free fragrance line depends on verified material identities and responsible finished-product development."
        ]
      },
      {
        "heading": "Receiving and specification control",
        "body": [
          "Keep a retained sample of the accepted carrier under the supplier's stated conditions where feasible. If a repeat delivery has an unexpected odor or appearance, compare against the agreed specification and seek clarification before production. A fragrance maker should not hide a carrier change by adding more fragrance; that would alter the assessed formula."
        ]
      }
    ],
    "sourceIds": [
      "AFFILIATED_P3_CARRIER",
      "AFFILIATED_P3_WHOLESALE",
      "AFFILIATED_P3_DOCS",
      "P3_IFRA",
      "P3_FDA_GMP"
    ],
    "limitations": "Oud Guide has a commercial relationship with Al Mutalib. Seller descriptions are attributed; no stock, batch analysis, compatibility trial or independent technical review was verified. Examples are illustrative and not formulation or safety approvals.",
    "reviewer": "OudGuide editorial research",
    "reviewedOn": "2026-12-12",
    "reviewMethod": "Public catalogue and primary or technical reference desk review; original procurement framework with explicit evidence limits.",
    "related": [
      {
        "slug": "fragrance/al-mutalib-oils-catalog-guide",
        "label": "Al Mutalib catalogue guide"
      },
      {
        "slug": "fragrance/al-mutalib-dpg-ipm-perfumers-alcohol-solvent-selection",
        "label": "Choosing fragrance solvents"
      },
      {
        "slug": "products/attars",
        "label": "Attar formats"
      },
      {
        "slug": "fragrance/al-mutalib-attar-alcohol-free-fragrance-format-selection",
        "label": "Attar collection design"
      }
    ],
    "faq": [
      {
        "question": "Which carrier oil is best for every roll-on?",
        "answer": "There is no universal best carrier. Evaluate the exact grade in the intended formula and package."
      },
      {
        "question": "Does natural carrier oil make a fragrance automatically safe?",
        "answer": "No. Assess the finished product and applicable requirements."
      },
      {
        "question": "Are Al Mutalib carrier oils currently listed?",
        "answer": "The category had zero active listings on the audit date. Request the exact item and quote."
      }
    ],
    "nextSteps": [
      "Request the exact material specification, sample and quotation.",
      "Record the decision and validate the actual intended application."
    ],
    "parent": "fragrance",
    "parentLabel": "Fragrance"
  }
];
