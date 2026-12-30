import checked from '../data/arabic-release.json' with {type:'json'};

// Separate publisher-authorized AI checks from the human review ledgers.
const versions:Record<string,string>=checked;
export const arabicReleaseDate='2026-12-30';
export function inArabicRelease(key:string,digest:string){
  return Object.hasOwn(versions,key) && versions[key]===digest && /^[0-9a-f]{64}$/.test(digest);
}
