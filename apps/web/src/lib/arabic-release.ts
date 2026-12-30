import checked from '../data/arabic-release.json' with {type:'json'};

// Separate publisher-authorized AI checks from the human review ledgers.
const versions:Record<string,string>=checked;
export const arabicReleaseDate='2026-12-30';
export function inArabicRelease(key:string,digest:string){
  return Object.hasOwn(versions,key) && versions[key]===digest && /^[0-9a-f]{64}$/.test(digest);
}

// Only these AI-reviewed versions changed when the ITTO and Kew notes were revised.
const citationReview = new Set([
  '7acbf34dff915955d8c08b20e3add6e3b97fc239592a08f6446d319dce8dbd12', // article:al-majlis-cambodian-oud
  'f42438a6bc93e6270b4bb28523313bdc6795c5bb130d2671003eec45797c210c', // article:al-mutalib-compare-oud-lots
  'c3611f1dae494a893ca221909f7a7c22bfb421a0cdf3de479dc908ce2f929e84', // article:colaba-oud-hindi-silani-comparison
  '095d12aa13d5177bf548c4244f5de5f750da75d35d45946e4be9ac50eafade41', // article:kachin-forest-myanmar-oud-provenance
  '4192bd781ff509fc6726da0e40bdc84afcac1520956475de034442d131724842', // article:mindanao-leyte-philippine-oud
  '0878782a63be4a4e342d1f2c3e56e12a770ea01c32c62b7ed42c71fd924b230f', // article:nusantara-jayapura-indonesian-papuan-oud
  'e941d47941c97f6fa631b559a0fc7904b7c30cd66046b443fdbf0da2b5625145', // article:origins/jayapura-papua-terroir
  '37ed8f52d75a689670f4134cb3a36bd1438bae75a1c2e83a50710b7f98b85a1a', // article:origins/merauke-malino-terroirs
  'aa81b777f8e39c5361dd57534c572ff312017c3d7a52605628c07c6045912b73', // article:origins/sailani-sri-lanka-terroir
  'c6364e195f214edd86adbc9b0e398efe71b7818fb679c47547b9144b1225883d', // article:origins/vietnam-crassna-and-kinam-traditions
  'cad42a58820bc76ee641dcac97ebd18f5febe5438c39c5ad273f601f16651f6c', // article:oudh-assam-hindi-oud-evaluation
  '6ac61c075da2ce4750af6569f9c50b0b98958b9136609e5e300c9c69978fe36c', // article:production/copper-vs-stainless-steel-distillation
  'a6347e50504ac4cc5c05ab10515de64764daa532073e5f1775782ee0995d5e75', // article:quality/char-girmit-natural-formations
  '4a2c92183094a247cca7a44be5af03c0c139b50311f92529716717bf156d5cce', // article:quality/digga-duqqa-incense-cuts
  '9fdd1fccf4b52357c0a6d0b50a8ae75ff168af32ee86d7b99d25fbda46146dbe', // article:quality/jura-zura-agarwood-cuts
  'eb7857c613c12d3e7dcd1b35faa47e1956e2a1e6d8f07a2d6f230d6bb4ef92fc', // article:quality/muri-ball-muri-kodumuri
  '299a67fe4e7d952e30a05e854a8634c64e5364ae5857aaacb8711b4490199f68', // article:quality/salla-and-baby-salla-slivers
  '24ed0192a76db8a4bcbcc26cbadfa86f96d2d55fca360803cbb54d28e776d82f', // article:quality/sinking-wood-underwater-physics
  '20bcb56adfb36924f8e5be991e5fca0a0fe63640925a2eb039d023a400f066d0', // article:quality/suyufi-seufi-sword-slivers
  '4e5f377de1c052c3415c6cc0af7ad998f682d1ca41ae39f2952da2098ba41a34', // article:siam-royal-trat-oud-sampling
  '27cf7be46391fa8baa2e1ef9ebafa5a44988e392a2803cbff94c53e8926ed223', // article:surma-forest-sylhet-barlekha-oud
  'e8a421b8698e84cd1af08d5dfff5b85a4fd610656ad4745f5cbc97e25d6b7774', // article:tanah-malaya-oud-peninsula-sabah
]);
export function arabicVersionDate(digest: string) {
  return citationReview.has(digest) ? '2026-12-31' : arabicReleaseDate;
}
