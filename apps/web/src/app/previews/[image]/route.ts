import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const illustrations = ['oud-wood', 'oud-chip', 'dehn-al-oud', 'attar-still', 'private-label'];
export const dynamicParams = false;
export const dynamic = 'force-static';
export function generateStaticParams() {
  return illustrations.map(key => ({ image: key + '.png' }));
}
export async function GET(_request: Request, context: { params: Promise<{ image: string }> }) {
  const { image } = await context.params;
  const key = illustrations.find(value => value + '.png' === image);
  if (!key) return new Response(null, { status: 404 });
  const svg = await readFile(path.join(process.cwd(), 'public', 'images', 'hero-' + key + '.svg'));
  const png = await sharp(svg, { density: 144 }).resize(1200, 630, { fit: 'contain', background: '#0a3d31' }).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
