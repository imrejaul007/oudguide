export const gramsPerUnit = {
  g: 1,
  kg: 1000,
  tola: 11.6638,
  oz: 28.349523125,
  '30g': 30,
};
export type Unit = keyof typeof gramsPerUnit | 'ml';
function positive(x: number) {
  return Number.isFinite(x) && x > 0;
}
export function weight(amount: number, unit: Unit, density?: number, tolaGrams = gramsPerUnit.tola) {
  const factor = unit === 'ml' ? density : unit === 'tola' ? tolaGrams : gramsPerUnit[unit];
  const grams = amount * factor;
  return positive(amount) && positive(factor) && positive(grams) ? grams : null;
}
export function quote(
  amount: number,
  unit: Unit,
  density: number,
  price: number,
  extras: number,
  rate: number,
  tolaGrams = gramsPerUnit.tola,
) {
  const grams = weight(amount, unit, density, tolaGrams);
  const total = (price + extras) * rate;
  if (
    !grams ||
    !positive(price) ||
    !(extras >= 0) ||
    !positive(rate) ||
    !positive(total) ||
    !positive((total / grams) * 1000)
  )
    return null;
  return { grams, total, perGram: total / grams };
}
export function csv(rows: Record<string, unknown>[]) {
  const keys = Object.keys(rows[0] ?? {});
  const cell = (v: unknown) => {
    const s = String(v ?? '');
    return (
      '"' + (/^[\s]*[=+@-]/.test(s) ? "'" : '') + s.replaceAll('"', '""') + '"'
    );
  };
  return [keys, ...rows.map((row) => keys.map((k) => row[k]))]
    .map((r) => r.map(cell).join(','))
    .join('\r\n');
}
