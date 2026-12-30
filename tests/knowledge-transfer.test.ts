import {test} from 'node:test';
import assert from 'node:assert/strict';
import {GET} from '../apps/web/src/app/api/knowledge/v1/route.ts';
import {readKnowledge} from '../scripts/knowledge-transfer.mjs';
import {answerFeed} from '../apps/web/src/lib/answer-feed.ts';
import {publishedKnowledge} from '../apps/web/src/lib/published-knowledge.ts';
import {localGuides} from '../apps/web/src/lib/local-buying.ts';

const request = async (url:URL) => GET(new Request(url));
const base = 'https://www.oudguide.com';
test('paginated API, database export and public answers cover identical published URLs', async()=>{
  const records=await readKnowledge(base,request);
  for(const locale of ['en','ar'] as const){
    const rows=records.filter(r=>r.locale===locale).map(r=>r.row);
    assert.deepEqual(rows, JSON.parse(JSON.stringify(publishedKnowledge(locale))));
    assert.deepEqual(rows.map(r=>r.url).sort(),answerFeed(locale).answers.map(r=>r.url).sort());
    for(const guide of localGuides){
      const row=rows.find(r=>r.id===guide.slug);
      assert.equal(Boolean(row),locale==='en'?guide.indexable:guide.indexableAr,guide.iso);
      if(row){
        assert.ok(row.references.length && row.compiledOn);
        assert.equal(row.answer,locale==='en'?guide.answer:guide.answerAr);
        assert.equal(row.evidenceType,'desk-research');
      }
    }
  }
});
test('reject mixed releases, truncated pages and altered payloads before writing',async()=>{
  for(const key of ['snapshot','nextOffset','answer','release']){
    await assert.rejects(readKnowledge(base,async(url:URL)=>{
      const page=await (await request(url)).json();
      if(key==='release' ? page.locale==='ar' : page.offset===50){
        if(key==='answer') page.records[0].answer+=' altered';
        else page[key]=null;
      }
      return Response.json(page);
    }),/changing|pagination|mismatch|Release changed/);
  }
});
