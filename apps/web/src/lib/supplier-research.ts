export const checks = [
  'identity',
  'location',
  'role',
  'materials',
  'permission',
  'duplicates',
] as const;
export const states = [
  'reviewing',
  'hold',
  'duplicate',
  'declined',
  'ready',
] as const;
export type State = (typeof states)[number];
export type Evidence = {
  reviewer: string;
  source: string;
  notes: string;
  checks: string[];
  reviewBy: string;
};
export type Review = Evidence & {
  revision: number;
  state: State;
  recorded: string;
};
export function validateReview(
  value: unknown,
  today = new Date().toISOString().slice(0, 10),
) {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>;
  const str = (key: string) =>
    typeof v[key] === 'string' ? v[key].trim() : '';
  const reviewer = str('reviewer'),
    source = str('source'),
    notes = str('notes'),
    reviewBy = str('reviewBy'),
    state = str('state') as State;
  const revision = v.revision;
  if (
    !Number.isSafeInteger(revision) ||
    Number(revision) < 0 ||
    Number(revision) > 2147483646 ||
    !states.includes(state) ||
    !reviewer ||
    reviewer.length > 100 ||
    notes.length < 10 ||
    notes.length > 2000 ||
    source.length > 1200
  )
    return null;
  if (source) {
    try {
      const u = new URL(source);
      if (u.protocol !== 'https:' || u.username || u.password) return null;
    } catch {
      return null;
    }
  }
  if (!Array.isArray(v.checks) || v.checks.some((c) => !checks.includes(c)))
    return null;
  const selected = [...new Set<string>(v.checks)];
  if (
    reviewBy &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(reviewBy) ||
      !Number.isFinite(Date.parse(reviewBy)) ||
      new Date(reviewBy).toISOString().slice(0, 10) !== reviewBy)
  )
    return null;
  if (
    state === 'ready' &&
    (!source || selected.length !== checks.length || reviewBy <= today)
  )
    return null;
  return {
    revision: Number(revision),
    state,
    evidence: { reviewer, source, notes, checks: selected, reviewBy },
  };
}
