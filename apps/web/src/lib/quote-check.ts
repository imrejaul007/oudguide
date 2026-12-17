export function deliveredCost(values:string[],currency:string) {
 values=values.map(v=>v.replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15)).replace(/٫/g,'.'));
 if(!/^[A-Z]{3}$/.test(currency)||values.length!==5||values.some(v=>!/^\d{1,8}(?:\.\d{1,3})?$/.test(v)))return null;
 const [target,pack,price,freight,charges]=values.map(v=>Math.round(Number(v)*1000));
 if(!target||!pack||!price)return null;
 const packs=Math.ceil(target/pack), total=packs*price+freight+charges;
 if(!Number.isSafeInteger(total))return null;
 return {packs,net:packs*pack/1000,total:total/1000,currency};
}
