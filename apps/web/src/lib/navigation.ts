/** Switch only the locale prefix; retain the page a reader is viewing. */
export function localizedPath(pathname: string, locale: string): string {
  const target = locale === 'ar' ? 'ar' : 'en';
  return /^\/(en|ar)(?:\/|$)/.test(pathname)
    ? pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${target}`)
    : `/${target}`;
}

/** Login return destinations must remain inside the operator workspace. */
export function adminReturnPath(value: string | null, locale: string): string {
  const fallback = `/${locale === 'ar' ? 'ar' : 'en'}/admin`;
  if (!value || /[\\\u0000-\u0020]/.test(value)) return fallback;
  try {
    const url = new URL(value, 'https://oudguide.invalid');
    if (url.origin !== 'https://oudguide.invalid') return fallback;
    if (!/^\/(en|ar)\/admin(?:\/|$)/.test(url.pathname)) return fallback;
    if (/^\/(en|ar)\/admin\/login\/?$/.test(url.pathname)) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
