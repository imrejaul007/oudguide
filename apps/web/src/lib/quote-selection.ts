type Reference = {id:string; slug:string; demo?:boolean};
export function supplierReference(records: readonly Reference[], ...values: unknown[]): string | undefined | null {
  let slug: string | undefined;
  for (const raw of values) {
    if (raw === undefined) continue;
    if (typeof raw !== 'string' || !raw.trim()) return null;
    const match = records.find(b => !b.demo && (b.slug === raw.trim() || b.id === raw.trim()));
    if (!match || (slug && slug !== match.slug)) return null;
    slug = match.slug;
  }
  return slug;
}
