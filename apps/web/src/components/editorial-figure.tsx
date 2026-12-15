import { editorialImage } from '../lib/editorial-image';

export function EditorialFigure({ slug, ar }: { slug: string; ar: boolean }) {
  const image = editorialImage(slug, ar);
  if (!image) return null;
  return (
    <figure style={{ margin: '20px auto', maxWidth: 480 }}>
      <img src={image.src} alt={image.alt} width={800} height={600} loading="lazy"
        style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 12 }} />
      <figcaption className="meta">{ar ? 'رسم توضيحي' : 'Illustration'} · {image.alt}</figcaption>
    </figure>
  );
}
