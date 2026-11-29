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
};
