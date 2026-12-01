'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, LogOut } from 'lucide-react';

export function SupplierLogoutButton({ locale }: { locale: string }) {
  const router = useRouter();
  const isAr = locale === 'ar';
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function signOut() {
    if (busy) return;
    setBusy(true);
    setError(false);
    try {
      // HTML forms cannot send DELETE. Let the endpoint clear its HttpOnly
      // cookie, and navigate only after that response has succeeded.
      const response = await fetch('/api/v1/b2b/supplier/login', { method: 'DELETE' });
      if (!response.ok) throw new Error('Sign out failed');
      router.replace(`/${isAr ? 'ar' : 'en'}/b2b/supplier/login`);
      router.refresh();
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ marginTop: 16 }}>
      <button type="button" onClick={() => void signOut()} disabled={busy} className="btn btn-ghost btn-sm">
        {busy ? <Loader2 size={13} className="spin" /> : <LogOut size={13} />}
        {isAr ? 'تسجيل الخروج' : 'Sign out'}
      </button>
      {error && <p className="quick-lead-error" role="alert">{isAr
        ? 'تعذر تسجيل الخروج. تحقق من الاتصال وحاول مجدداً.'
        : 'Could not sign out. Check your connection and try again.'}</p>}
    </div>
  );
}
