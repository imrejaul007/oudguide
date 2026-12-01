'use client';

import { useEffect, useState } from 'react';
import { parseShortlist, SHORTLIST_EVENT, SHORTLIST_KEY } from '../../lib/shortlist.ts';

/** Keep bookmarks, comparison and shortlist in sync, including another tab. */
export function useShortlist() {
  const [saved, setSaved] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const refresh = (event?: Event) => {
      if (event instanceof StorageEvent && event.key !== null && event.key !== SHORTLIST_KEY) return;
      try {
        setSaved(parseShortlist(window.localStorage.getItem(SHORTLIST_KEY)));
      } catch {
        // Browsers may disable storage; bookmarks still work for this tab.
      }
    };
    const sameTab = (event: Event) => {
      setSaved(parseShortlist(JSON.stringify((event as CustomEvent<string[]>).detail)));
    };
    refresh();
    setHydrated(true);
    window.addEventListener('storage', refresh);
    window.addEventListener(SHORTLIST_EVENT, sameTab);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener(SHORTLIST_EVENT, sameTab);
    };
  }, []);

  function update(change: (previous: string[]) => string[]) {
    // Read the latest persisted value instead of a stale component snapshot.
    let current = saved;
    try { current = parseShortlist(window.localStorage.getItem(SHORTLIST_KEY)); } catch {}
    const next = parseShortlist(JSON.stringify(change(current)));
    try { window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next)); } catch {}
    setSaved(next);
    window.dispatchEvent(new CustomEvent(SHORTLIST_EVENT, { detail: next }));
  }

  return { saved, hydrated, update, clear: () => update(() => []) };
}
