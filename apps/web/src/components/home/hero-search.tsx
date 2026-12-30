'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Loader2, ArrowRight } from 'lucide-react';

interface HeroSearchProps {
  locale: string;
}

/**
 * Reverse-geocode a coordinate into a "City, Country" label.
 * Ported from IndexOrbit's `src/components/home/hero-search.tsx`, with the
 * fallback chain extended to cover village / county tiers.
 */
async function reverseGeocode(lat: number, lng: number, isAr: boolean): Promise<{ label: string; countryCode: string }> {
  const fallback = { label: `${lat.toFixed(2)}, ${lng.toFixed(2)}`, countryCode: '' };
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { 'Accept-Language': isAr ? 'ar' : 'en' }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return fallback;
    const data = await res.json();
    const city =
      data.address?.city ||
      data.address?.town ||
      data.address?.village ||
      data.address?.county ||
      '';
    const country = data.address?.country || '';
    return {
      label: [city, country].filter(Boolean).join(', ') || fallback.label,
      countryCode: /^[a-z]{2}$/i.test(data.address?.country_code ?? '')
        ? data.address.country_code.toUpperCase()
        : '',
    };
  } catch {
    return fallback;
  }
}

export function HeroSearch({ locale }: HeroSearchProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const [locating, setLocating] = useState(false);
  const [location, setLocation] = useState<{ label: string; countryCode: string } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const isAr = locale === 'ar';

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      setLocationError(isAr ? 'المتصفح لا يدعم تحديد الموقع' : 'Geolocation is not supported by your browser');
      return;
    }

    setLocating(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const detected = await reverseGeocode(latitude, longitude, isAr);
        setLocation(detected.countryCode ? detected : null);
        if (!detected.countryCode) {
          setLocationError(isAr ? 'تعذّر تحديد بلدك' : 'Could not identify your country');
        }
        setLocating(false);
      },
      (error) => {
        setLocationError(isAr
          ? (error.code === 1 ? 'لم تسمح بالوصول إلى الموقع' : 'تعذّر تحديد الموقع')
          : (error.code === 1 ? 'Location access was denied' : 'Could not detect your location'));
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (category === 'private-label') {
      params.set('role', 'private-label-manufacturers');
    } else if (category) {
      params.set('family', category);
    }
    if (location) params.set('country', location.countryCode);
    router.push(`/${locale}/directory?${params.toString()}`);
  };

  return (
    <form role="search" action={`/${locale}/directory`} method="get" onSubmit={handleSearch} className="hero-search">
      <div className="search-field">
        <Search size={18} />
        <input
          type="search" name="search"
          aria-label={isAr ? 'ابحث في دليل الموردين' : 'Search the supplier directory'}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isAr
            ? 'المورد أو الصنف'
            : 'Supplier or material'}
        />
      </div>

      <select name="family"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label={isAr ? 'الصنف' : 'Category'}
      >
        <option value="">{isAr ? 'كل الأصناف' : 'All materials'}</option>
        <option value="Oud wood">{isAr ? 'خشب وبخور' : 'Oud Wood / Chips'}</option>
        <option value="Oud oil">{isAr ? 'دهن عود مقطر' : 'Pure Dehn Al Oud'}</option>
        <option value="Perfume oil">{isAr ? 'زيوت عطرية' : 'Perfume oils'}</option>
        <option value="private-label">{isAr ? 'تصنيع خاص' : 'Private Label'}</option>
      </select>

      <button
        type="button"
        onClick={location ? () => setLocation(null) : handleLocationClick}
        className="location-trigger"
        disabled={locating}
        aria-label={location
          ? (isAr ? 'إزالة فلتر الموقع' : 'Clear location filter')
          : (isAr ? 'كشف الموقع' : 'Detect location')}
        title={location?.label || locationError || (isAr ? 'استخدم موقعي الحالي' : 'Use my current location')}
      >
        {locating ? <Loader2 size={14} className="spin" /> : <MapPin size={14} />}
        <span>{location?.label || (isAr ? 'موقعي' : 'My location')}</span>
      </button>

      <button type="submit" className="btn btn-primary search-button">
        {isAr ? 'بحث' : 'Search'}
        <ArrowRight size={14} className="icon-dir-flip" />
      </button>

      {locationError && (
        <span
          role="status"
          className="hero-location-status"
          style={{
            flexBasis: '100%',
            fontSize: '0.75rem',
            color: 'var(--ink)',
            textAlign: 'center',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {locationError}
        </span>
      )}
    </form>
  );
}
