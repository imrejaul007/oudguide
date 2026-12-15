'use client';

const producerCovers: Record<string, string> = {
  'al-mutalib-perfumes': '/images/hero-attar-still.svg',
  'assam-artisan-distillers': '/images/hero-oud-chip.svg',
  'siam-trat-agarwood-co': '/images/hero-dehn-al-oud.svg',
};

import Link from 'next/link';
import { Bookmark, Trash2, GitCompare, ArrowRight, MapPin } from 'lucide-react';
import { useShortlist } from './use-shortlist';
import { removeShortlistedProducer, shortlistedProducers } from '../../lib/shortlist.ts';

export interface ShortlistProducer {
  id: string;
  slug: string;
  name: string;
  city?: string | null;
  country_name?: string | null;
  category?: string | null;
  product_families?: string[];
  minimum_order_quantity?: string | null;
  contact_unlocked: boolean;
}

/**
 * Buyer shortlist.
 *
 * Backed by the same `oudguide_shortlist` localStorage key the
 * BookmarkButton writes, so a producer saved from any page appears here.
 * The shortlist is a purely client-side convenience — it never transmits
 * anything, which is consistent with the platform's privacy posture.
 */
export function ShortlistPanel({
  producers,
  locale,
  isAr,
}: {
  producers: ShortlistProducer[];
  locale: string;
  isAr: boolean;
}) {
  const { saved: keys, hydrated, update, clear: clearAll } = useShortlist();
  const saved = shortlistedProducers(producers, keys);

  const remove = (producer: ShortlistProducer) => {
    update((current) => removeShortlistedProducer(current, producer));
  };

  if (!hydrated) return null;

  if (saved.length === 0) {
    return (
      <div className="card-frame text-center" style={{ padding: 56 }}>
        <Bookmark size={26} style={{ color: 'var(--line-strong)', margin: '0 auto 14px' }} />
        <h3 className="h3">{isAr ? 'قائمة الحفظ فارغة' : 'Your shortlist is empty'}</h3>
        <p className="lede" style={{ margin: '10px auto 22px', maxWidth: '44ch' }}>
          {isAr
            ? 'احفظ أي منتج من الدليل لمقارنته جنباً إلى جنب.'
            : 'Save any producer from the directory to compare them side by side.'}
        </p>
        <Link href={`/${locale}/directory`} className="btn btn-primary">
          {isAr ? 'تصفح الدليل ←' : 'Browse the directory →'}
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="row-between" style={{ marginBottom: 24 }}>
        <span className="meta" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
          {saved.length} {isAr ? 'منتج محفوظ' : 'saved producers'}
        </span>
        <div className="cluster" style={{ gap: 8 }}>
          <Link href={`/${locale}/compare?a=${encodeURIComponent(saved[0].slug)}&b=${encodeURIComponent(saved[1]?.slug ?? "")}#suppliers`} className="btn btn-outline btn-sm">
            <GitCompare size={14} />
            {isAr ? 'قارن الموردين' : 'Compare suppliers'}
          </Link>
          <button onClick={clearAll} className="btn btn-ghost btn-sm">
            <Trash2 size={13} />
            {isAr ? 'مسح الكل' : 'Clear all'}
          </button>
        </div>
      </div>

      <div className="grid-3">
        {saved.map((p) => (
          <article key={p.id} className="data-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="data-card-cover" style={{ height: 110 }}>
                <img width={800} height={600}
                  src={producerCovers[p.slug] || '/images/hero-oud-chip.svg'}
                  alt={p.name}
                />
                <div className="data-card-cover-overlay" />
              </div>
              <div className="row-between" style={{ marginBottom: 8, alignItems: 'flex-start' }}>
                <h3 className="data-card-name" style={{ fontSize: '1.05rem', margin: 0 }}>
                  <Link href={`/${locale}/directory/${p.slug}`}>{p.name}</Link>
                </h3>
                <button
                  onClick={() => remove(p)}
                  className="icon-button"
                  style={{ width: 28, height: 28 }}
                  aria-label={isAr ? 'إزالة' : 'Remove'}
                >
                  <Trash2 size={13} />
                </button>
              </div>

              <div className="biz-location" style={{ marginBottom: 10 }}>
                <MapPin size={11} />
                {p.city ? `${p.city}, ` : ''}{p.country_name}
              </div>

              {p.product_families && p.product_families.length > 0 && (
                <div className="biz-tags" style={{ marginBottom: 12 }}>
                  {p.product_families.slice(0, 3).map((f) => (
                    <span key={f} className="chip" style={{ fontSize: '0.7rem' }}>{f}</span>
                  ))}
                </div>
              )}

              {p.minimum_order_quantity && (
                <p className="meta" style={{ textTransform: 'none', letterSpacing: '0.02em', marginBottom: 14 }}>
                  {isAr ? 'الحد الأدنى' : 'MOQ'}: {p.minimum_order_quantity}
                </p>
              )}
            </div>

            <div className="cluster" style={{ gap: 8, marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--line)' }}>
              <Link href={`/${locale}/directory/${p.slug}`} className="btn btn-outline btn-sm">
                {isAr ? 'الملف' : 'Profile'}
              </Link>
              <Link href={`/${locale}/rfq?supplier=${p.slug}`} className="btn btn-primary btn-sm" style={{ gap: 5 }}>
                <span>{isAr ? 'طلب تسعير' : 'Request quote'}</span>
                <ArrowRight size={12} className="icon-dir-flip" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
