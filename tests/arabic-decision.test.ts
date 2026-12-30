import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviewStatus} from '../apps/web/src/lib/destination-review.ts';
test('Only a documented decision for the same text can clear the Arabic review gate',()=>{
 const content={slug:'test-fixture',title:'عود',sections:['مثال']};
 const {digest,approved}=reviewStatus('article:test-fixture',content,null);
 assert.equal(approved,false);
 const row={digest,reviewer:'Test fixture',date:'2026-12-17',evidence:'test-only'};
 assert.ok(reviewStatus('article:test-fixture',content,row).approved);
 for(const changes of [{reviewer:' '},{date:'2099-12-31'},{evidence:''},{digest:'wrong'}])
   assert.equal(reviewStatus('article:test-fixture',content,{...row,...changes}).approved,false);
 assert.equal(reviewStatus('article:test-fixture',{...content,title:'تغيير'},row).approved,false);
});
