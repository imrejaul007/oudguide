const attempts = new Map<string, { count: number; reset: number }>();
const WINDOW = 15 * 60 * 1000;
/** Per-instance defense; production must also enforce a shared edge rate limit. */
export function allowAuthAttempt(key: string, now = Date.now()): boolean {
  if (attempts.size >= 2000) {
    for (const [k, value] of attempts) if (value.reset <= now) attempts.delete(k);
    if (attempts.size >= 2000) return false;
  }
  const previous = attempts.get(key);
  if (!previous || previous.reset <= now) { attempts.set(key, { count: 1, reset: now + WINDOW }); return true; }
  previous.count += 1;
  return previous.count <= 10;
}
