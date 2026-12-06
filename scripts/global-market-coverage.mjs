// Run from any working directory. Registry membership alone never triggers publication.
import countries from '../apps/web/src/data/country_registry.json' with {type:'json'};
import {getArticle, isIndexableInLocale} from '../apps/web/src/lib/articles.ts';
import {csv} from '../apps/web/src/lib/buyer-math.ts';

const services = ['fragrance-oils','wholesale-perfumes','white-label-perfume','perfume-manufacturing'];
const rows = countries.map(({iso2, english_seed, proposed_slug}) => {
  const root = 'buying/in/' + proposed_slug;
  const fields = {};
  for (const lang of ['en','ar']) {
    for (const suffix of ['', ...services]) {
      const slug = suffix ? root + '/' + suffix : root;
      const record = getArticle(slug);
      fields[lang + '_' + (suffix || 'hub')] = isIndexableInLocale(record, lang)
        ? '/' + lang + '/guides/' + slug
        : record ? 'Review eligibility' : 'No reviewed record at this path';
    }
  }
  return {iso2, country: english_seed, ...fields};
});
console.log(csv(rows));
