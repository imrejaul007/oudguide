import type { ArticleSection } from './types.ts';

type EnglishAddition = { section: ArticleSection; sourceIds?: string[] };

export const englishAdditions: Readonly<Record<string, EnglishAddition>> = {
  'oud-basics/what-is-agarwood': {
    sourceIds: ['AGARWOOD_ODORANTS_BALDOVINI'],
    section: {
      englishOnly: true,
      heading: 'What does oud smell like?',
      body: [
        'Think in contrasts. One sample might smell dry and woody, while another suggests resin or dried fruit. An oil may strike one person as earthy and another as leathery or medicinal. “Barnyard” can be a shorthand for an animalic or fermented impression. If you are choosing a sample from a description, ask what else the seller smells and whether that impression stays as the oil settles.',
        'The form matters. A chip smelled cold gives a different impression from heated wood. Oud oil has its own balance of odorants, and an oud perfume can introduce rose, leather or other notes through a composed accord. Nicolas Baldovini’s review treats the odorants of oud oil and those of smoke from heated wood separately. When recording a comparison, name the material and how you smelled it.',
        'Use aroma to learn what you like. Ask for the source-wood, distillation and batch records when you want to evaluate an origin claim. A sweet or animalic impression cannot tell you where the tree grew.',
      ],
    },
  },
  'buying/how-to-buy-oud': {
    section: {
      englishOnly: true,
      heading: 'Choose a first sample that answers your question',
      body: [
        'If you want to understand heated agarwood, start with a small labelled lot of raw chips suitable for your heater. Ask whether anything was added to the wood. If you want to understand distilled oud, request a labelled vial and ask whether it contains a carrier or added fragrance. If what you enjoyed was a rose-oud spray, try a finished fragrance sample in the same style. A pure distillate is a different experience.',
        'Ask for a contrast instead of five samples distinguished only by country. You might choose a dry oil and a sweeter one, then smell them on separate blotters at comparable elapsed times. For suitable wood samples, compare pieces of similar size in the same device, following its instructions. Write down what you noticed early and later before looking back at the sales descriptions.',
        'Keep the lot code with your notes. Before reordering, ask whether the larger pack comes from the same lot. If it does not, decide whether you need a sample of the available stock. That is especially useful when a grade name is the only explanation given for a higher price.',
      ],
    },
  },
  'quality/sinking-claims': {
    sourceIds: ['AGARWOOD_DENSITY_METABOLOMICS_2026'],
    section: {
      englishOnly: true,
      heading: 'How to read a seller’s sinking demonstration',
      body: [
        'Watch what the seller actually puts in the water. If the video shows one hand-picked chip, it documents the behaviour of that chip under the conditions shown. Ask whether the claim applies to the piece on camera, a proportion of the lot or every piece. For a mixed lot, ask how the seller checked that proportion and whether you can sample the lot being offered.',
        'A 2026 RSC Advances study examined density, colour and the chemical profiles of agarwood samples. Its findings help explain why density can be informative. The study did not test the wood in a retailer’s video. It cannot establish the origin, treatment history or aroma of that lot.',
        'Decide what the premium buys you. If you collect pieces for their flotation behaviour, agree which pieces the claim covers before buying. If you are buying for scent, compare a representative sample under consistent heating conditions. If you require documented provenance, ask which records connect the wood to the source claim. Each answer requires different evidence.',
      ],
    },
  },
  'quality/aged-vintage-dehn-al-oud': {
    sourceIds: ['ESSENTIAL_OIL_STABILITY_REVIEW'],
    section: {
      englishOnly: true,
      heading: 'Which date does the vintage claim describe?',
      body: [
        'An old distillate, a recent distillate made from stored wood and a blend containing older oil are different purchases. Ask for the distillation date, the bottling date and the first opening date if recorded. A vial distilled in 2012 and filled in 2025 leaves an important question: how was the oil stored and handled between those dates?',
        'Ask whether the oil moved between containers or was blended before filling. Research on essential-oil stability identifies oxygen, light and temperature as factors that can affect composition. It does not predict whether you will prefer a particular older oud oil.',
        'Compare coded samples on separate blotters and note your impressions before looking at the dates. If the oils come from different wood or different runs, record a preference between those two samples. To attribute a change to storage, you would need evidence from the same batch over time.',
      ],
    },
  },
  'using-oud/oud-shelf-life-and-longevity': {
    sourceIds: ['ESSENTIAL_OIL_STABILITY_REVIEW'],
    section: {
      englishOnly: true,
      heading: 'What would support a shelf-life claim?',
      body: [
        'Look for a claim that names the product, its packaging and the storage conditions it covers. Ask whether the period starts at filling or first opening. General essential-oil studies explain why storage matters. They cannot assign an expiry date to a particular vial, a jar of prepared bakhoor or a bag of chips.',
        'When opening a bottle, record the date, lot and condition of the closure. For raw wood, note the packaging and any dampness. For prepared bakhoor, keep the maker’s label because the materials in the mixture can vary. A clear record makes it easier to explain what changed when you contact a supplier.',
        'Set aside material if you see signs of contamination or the package has leaked. A familiar aroma cannot establish safety or remaining shelf life. Ask the maker for guidance on the specific lot.',
      ],
    },
  },
  'quality/lab-report-reading': {
    sourceIds: ['NIST_GC_MS_REFERENCE_DATA'],
    section: {
      englishOnly: true,
      heading: 'Worked example: what does 18 percent peak area mean?',
      body: [
        'Imagine a report lists “18% area, library match only” next to a peak. The percentage describes a share of the reported instrument signal under that method. Different compounds can produce different responses, so the figure does not establish that 18% of the vial is the named compound by weight. Ask whether the laboratory calibrated the measurement before relying on a mass claim.',
        'A library match proposes an identity. Retention information and a comparison with an appropriate reference standard can provide further support. The wording “library match only” should remain visible when you summarize the report to another buyer.',
        'Before using even a well-explained result, match the lab sample ID to the supplier lot on your quote. If the supplier says the same report proves geographic origin, ask for the reference samples and method that support that separate conclusion.',
      ],
    },
  },
  'origins/india/assam': {
    section: {
      englishOnly: true,
      heading: 'Which part of the batch history does Assam describe?',
      body: [
        'Ask the seller whether Assam refers to where the wood grew or where someone bought, distilled or shipped it. For oil, match the wood intake lot to the distillation run and then to the vial. For chips, ask for the lot reference behind the sourcing declaration.',
        'Suppose a label says “Assam Hindi” and gives an Assam address. That address could identify the merchant rather than the source trees. A supplier may have records showing that the wood grew in Assam and the oil was distilled elsewhere. Those statements can both be accurate if the records connect the two steps.',
        'Use “Hindi oud” as a term to clarify with the seller. A sensory impression can help you pick a sample, while a location statement requires records for that lot. If the merchant knows the distillation location but has no record of the growing location, record the latter as unknown.',
      ],
    },
  },
};
