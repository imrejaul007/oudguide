/** Shared with the bounded route-handler parsers. No Node APIs: also runs at the edge. */
export const MAX_API_BODY_BYTES = 64 * 1024;

export function checkRequestSafety(request: Request): { status: number; error: string } | null {
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method.toUpperCase())) return null;

  // SameSite cookies are defense in depth. Explicitly reject browser mutations
  // from another origin, including sibling subdomains and login CSRF.
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return { status: 403, error: 'Cross-origin requests are not allowed' };
  }
  const origin = request.headers.get('origin');
  if (origin !== null) {
    const url = new URL(request.url);
    // Next may construct Request.url with its internal bind hostname. The
    // browser's actual authority is Host; use the proxy's protocol when set.
    const forwardedProtocol = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
    const protocol = forwardedProtocol === 'https' || forwardedProtocol === 'http'
      ? `${forwardedProtocol}:` : url.protocol;
    let expectedOrigin: string;
    try { expectedOrigin = new URL(`${protocol}//${request.headers.get('host') || url.host}`).origin; }
    catch { return { status: 400, error: 'Invalid request host' }; }
    if (origin !== expectedOrigin) {
      return { status: 403, error: 'Cross-origin requests are not allowed' };
    }
  }

  const length = request.headers.get('content-length');
  if (length !== null) {
    if (!/^\d+$/.test(length)) return { status: 400, error: 'Invalid Content-Length' };
    if (Number(length) > MAX_API_BODY_BYTES) {
      return { status: 413, error: 'Request body is too large' };
    }
  }
  return null;
}
