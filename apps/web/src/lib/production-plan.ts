export function productionPlan(count:string, size:string, ar=false) {
  const digits = (s:string) => s.trim().replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)%16));
  count=digits(count);
  size=digits(size);
  if (!/^[1-9]\d{0,6}$/.test(count) || !/^[1-9]\d{0,3}$/.test(size)) return null;
  const units=Number(count), ml=Number(size);
  return {
    litres: units*ml/1000,
    bottles: ar ? units+' قارورة × '+ml+' مل' : units+' bottles × '+ml+' ml',
    quantity: ar ? units+' قارورة' : units+' bottles'
  };
}
