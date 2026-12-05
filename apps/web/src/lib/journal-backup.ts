export const blank = {
  material: '',
  batch: '',
  origin: '',
  date: '',
  rating: '',
  notes: '',
};
export type Entry = typeof blank & { id: string };
export function readJournal(value: unknown): Entry[] {
  if (!Array.isArray(value) || value.length > 5000)
    throw Error('Invalid journal');
  const ids = new Set<string>();
  return value.map((row) => {
    const keys = Object.keys({ ...blank, id: '' }) as (keyof Entry)[];
    if (
      !row ||
      Object.keys(row).length !== keys.length ||
      keys.some(
        (k) =>
          typeof row[k] !== 'string' ||
          row[k].length > (k === 'notes' ? 3000 : 160),
      ) ||
      !row.material.trim() ||
      !row.id ||
      ids.has(row.id) ||
      !/^([1-5])?$/.test(row.rating) ||
      (row.date &&
        (!/^\d{4}-\d\d-\d\d$/.test(row.date) ||
          !Number.isFinite(Date.parse(row.date)) ||
          new Date(row.date).toISOString().slice(0, 10) !== row.date))
    )
      throw Error('Invalid entry');
    ids.add(row.id);
    return row as Entry;
  });
}
export function mergeJournal(current: Entry[], incoming: unknown) {
  const byId = new Map(current.map((r) => [r.id, r]));
  for (const r of readJournal(incoming)) {
    const prev = byId.get(r.id);
    if (
      prev &&
      (Object.keys(prev) as (keyof Entry)[]).some((k) => prev[k] !== r[k])
    )
      throw Error('Conflicting sample');
    byId.set(r.id, r);
  }
  return readJournal([...byId.values()]);
}
