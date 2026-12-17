// Print an audit register without fetching, modifying or publishing source data.
import {localGuides,compiledOn} from '../apps/web/src/lib/local-buying.ts';
function row(...cells){
  console.log(cells.map(c=>'"'+String(c).replaceAll('"','""')+'"').join(','));
}
row('Edition','ISO','Location','Subject','Search instruction','Canonical','Question','Evidence','HS 330300','HS 330741');
for(const guide of localGuides){
  const {iso,name,product,indexable,href,question,sources,rows}=guide;
  row(compiledOn,iso,name,product,indexable?'index':'noindex','https://www.oudguide.com'+href,
    question,sources.map(s=>s[1]).join(' | '),...['330300','330741'].map(h=>rows.find(r=>r.hs===h)?.url??''));
}
