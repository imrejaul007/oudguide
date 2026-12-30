import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inArabicRelease} from '../apps/web/src/lib/arabic-release.ts';
import versions from '../apps/web/src/data/arabic-release.json' with {type:'json'};

test('Arabic publication is limited to the checked version of each page',()=>{
 for(const [key,digest] of Object.entries(versions)){
   assert.equal(inArabicRelease(key,digest),true);
   assert.equal(inArabicRelease(key,digest+'x'),false);
   assert.equal(inArabicRelease('unlisted:'+key,digest),false);
 }
 assert.equal(inArabicRelease('constructor',''),false);
});
