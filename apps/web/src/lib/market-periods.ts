export function ageDays(date: string, today: string) {
  return Math.floor((Date.parse(today) - Date.parse(date)) / 86400000);
}
export function missingMonths(a: string, b: string) {
  const index = (v: string) =>
    Number(v.slice(0, 4)) * 12 + Number(v.slice(5, 7));
  return Math.max(0, index(b) - index(a) - 1);
}
