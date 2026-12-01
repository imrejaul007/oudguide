export class RequestBodyError extends Error {
  readonly status: number;
  constructor(message: string, status = 400) { super(message); this.status = status; }
}

/** Limit decoded bytes while streaming, including requests without Content-Length. */
async function boundedBody(request: Request, limit = 64 * 1024): Promise<Uint8Array> {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > limit) {
        await reader.cancel();
        throw new RequestBodyError('Request body is too large', 413);
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return bytes;
}

export async function readJsonBody(request: Request): Promise<Record<string, any>> {
  let body: unknown;
  try { body = JSON.parse(new TextDecoder().decode(await boundedBody(request))); }
  catch (error) { if (error instanceof RequestBodyError) throw error; throw new RequestBodyError('Invalid JSON body'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new RequestBodyError('A JSON object is required');
  return body as Record<string, any>;
}

export async function readFormBody(request: Request): Promise<FormData> {
  const bytes = await boundedBody(request);
  try {
    return await new Response(bytes as BodyInit, { headers: { 'Content-Type': request.headers.get('content-type') || 'application/x-www-form-urlencoded' } }).formData();
  } catch { throw new RequestBodyError('Invalid form body'); }
}
