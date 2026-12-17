'use client';

import { useState, useEffect, useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Menu, X, ArrowRight, ChevronDown, Clock, MapPin, Compass, BookOpen, Crown, Leaf, Globe, Lock, Sparkles, Map as MapIcon, ShieldCheck } from 'lucide-react';
import { getNavGroups, getPrimaryNav, siteSettings } from '@/lib/constants';
import { localizedPath } from '@/lib/navigation';

interface HeaderProps {
  arabicGuides: string[];
  locale: string;
}

const groupIcons: Record<string, typeof Compass> = {
  book: BookOpen,
  compass: Compass,
  crown: Crown,
};

export function Header({ locale, arabicGuides }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isAr = locale === 'ar';
  const otherLocale = isAr ? 'en' : 'ar';
  const counterpart = localizedPath(pathname, otherLocale);
  const hubFallback = !isAr && counterpart.startsWith('/ar/guides/') && !arabicGuides.includes(counterpart);
  const otherLocaleLabel = isAr ? 'English' : hubFallback ? 'الأدلة العربية' : 'العربية';
  const otherLocalePath = hubFallback ? '/ar/guides' : counterpart;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchGuides, setSearchGuides] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const searchTrigger = useRef<HTMLButtonElement>(null);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const switchLocale = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Keep native new-tab behaviour. For ordinary navigation retain active
    // directory filters and the section hash as well as the page path.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setIsMenuOpen(false);
    router.push(hubFallback ? otherLocalePath : `${otherLocalePath}${window.location.search}${window.location.hash}`);
  };

  const navGroups = getNavGroups(locale);
  const primaryNav = getPrimaryNav(locale);
  const popularSearches = isAr ? siteSettings.popularSearchesAr : siteSettings.popularSearches;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isMenuOpen && (e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setOpenGroup(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1320px)');
    const closeMenuOnDesktop = () => {
      if (desktop.matches) setIsMenuOpen(false);
    };
    desktop.addEventListener('change', closeMenuOnDesktop);
    return () => desktop.removeEventListener('change', closeMenuOnDesktop);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('oudguide_recent_searches');
      const parsed: unknown = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed)) {
        setRecentSearches(parsed.filter((item): item is string => typeof item === 'string').slice(0, 5));
      }
    } catch {}
  }, []);

  const handleSearchSubmit = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const next = [trimmed, ...recentSearches.filter((s) => s !== trimmed)].slice(0, 5);
    setRecentSearches(next);
    try {
      localStorage.setItem('oudguide_recent_searches', JSON.stringify(next));
    } catch {}
    setIsSearchOpen(false);
    setIsMenuOpen(false);
    router.push(searchGuides
      ? `/${locale}/guides?q=${encodeURIComponent(trimmed)}#results`
      : `/${locale}/directory?search=${encodeURIComponent(trimmed)}`);
  };

  const clearRecent = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('oudguide_recent_searches');
    } catch {}
  };

  const handleGroupEnter = (key: string) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setOpenGroup(key);
  };

  const handleGroupLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(() => setOpenGroup(null), 160);
  };

  return (
    <>
      {/* 1. Green ribbon — strictly one line on all screen sizes */}
      <div className="ribbon">
        <div className="container ribbon-inner">
          <span className="ribbon-item ribbon-item-primary">
            <Leaf size={11} style={{ color: 'var(--green-300)', flexShrink: 0 }} />
            <Link href={`/${locale}/research`} style={{color:'inherit'}}>{isAr ? 'مركز الأبحاث' : 'Research Center'}</Link>
            <span aria-hidden="true">·</span>
            <Link href={`/${locale}/faq`} style={{color:'inherit'}}>{isAr ? 'الأسئلة الشائعة' : 'FAQs'}</Link>
          </span>
          <span className="ribbon-sep hidden-mobile">•</span>
          <span className="ribbon-item ribbon-item-secondary hidden-mobile">
            <Globe size={11} style={{ color: 'var(--green-300)', flexShrink: 0 }} />
            <Link href={`/${locale}/world`} style={{color:'inherit'}}>{isAr ? 'أدلة حسب البلد' : 'Guides by location'}</Link>
          </span>
          <span className="ribbon-sep hidden-tablet">•</span>
          <span className="ribbon-item ribbon-item-tertiary hidden-tablet">
            <Lock size={11} style={{ color: 'var(--green-300)', flexShrink: 0 }} />
            <span>{isAr ? 'بيانات الاتصال تُحجب افتراضياً' : 'Contact fields withheld by default'}</span>
          </span>
        </div>
      </div>

      {/* 2. Sticky white nav */}
      <header className="site-header">
        <div className="container site-header-row">
          <Link href={`/${locale}`} className="brand" aria-label="OudGuide home">
            <div className="brand-mark">
              <img width={128} height={128}
                src="/logo.png"
                alt="OudGuide"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
            <div className="brand-text">
              <div className="brand-name">OudGuide</div>
              <div className="brand-tagline">
                {isAr ? 'دَلِيلُ العُود' : 'Heritage & Wholesale'}
              </div>
            </div>
          </Link>

          {/* Primary nav with mega menu */}
          <nav className="primary-nav" aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'}>
            {primaryNav.map((item) => {
              const group = item.groupKey ? navGroups.find((g) => g.key === item.groupKey) : undefined;
              if (!group) {
                return <Link key={item.href} href={item.href}>{item.label}</Link>;
              }
              const Icon = groupIcons[group.icon] ?? Compass;
              const isOpen = openGroup === group.key;
              return (
                <div
                  key={item.href}
                  className={`nav-group ${isOpen ? 'open' : ''}`}
                  onMouseEnter={() => handleGroupEnter(group.key)}
                  onMouseLeave={handleGroupLeave}
                >
                  <Link href={item.href} className="nav-group-trigger">
                    <Icon size={14} style={{ color: 'var(--green-600)' }} />
                    {item.label}
                    <ChevronDown size={12} style={{ opacity: 0.55 }} />
                  </Link>

                  {isOpen && (
                    <div className="mega-menu" onMouseEnter={() => handleGroupEnter(group.key)}>
                      <div className="mega-menu-grid">
                        {group.columns.map((col) => (
                          <Link key={col.href + col.label} href={col.href} className="mega-menu-item">
                            <span className="mega-menu-item-label">{isAr ? col.labelAr : col.label}</span>
                            <span className="mega-menu-item-desc">
                              {isAr ? col.descriptionAr : col.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className="mega-menu-footer">
                        <Link href={`/${locale}/guides`} className="btn-link" style={{ fontSize: '0.84rem' }}>
                          {isAr ? 'تصفح كل الأدلة' : 'Browse the full encyclopedia'}
                        </Link>
                        <Link href={`/${locale}/directory`} style={{ fontSize: '0.86rem', color: 'var(--ink-soft)', fontFamily: 'var(--font-sans)' }}>
                          {isAr ? 'دليل المنتجين ←' : 'Producer directory →'}
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* CTA cluster */}
          <div className="header-cta">
            <button
              onClick={() => setIsSearchOpen(true)}
              ref={searchTrigger}
              className="search-trigger"
              aria-haspopup="dialog"
              aria-label={isAr ? 'فتح البحث' : 'Open search'}
            >
              <Search size={14} />
              <span>{isAr ? 'بحث' : 'Search'}</span>
              <kbd>⌘K</kbd>
            </button>

            <Link href={otherLocalePath} onClick={switchLocale} className="lang-pill header-desktop-action" lang={otherLocale} hrefLang={otherLocale} aria-label={otherLocaleLabel}>
              {otherLocale === 'ar' ? otherLocaleLabel : 'EN'}
            </Link>

            <Link href={`/${locale}/rfq`} className="btn btn-primary btn-sm header-desktop-action">
              {isAr ? 'طلب توريد' : 'Start RFQ'}
            </Link>

            <Dialog.Root open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <Dialog.Trigger className="nav-toggle icon-button" aria-label={isAr ? 'فتح القائمة' : 'Open menu'}>
                <Menu size={20} />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="mobile-drawer-backdrop" />
                <Dialog.Content className="mobile-drawer" aria-describedby={undefined}>
                  <Dialog.Title className="sr-only">{isAr ? 'قائمة التنقل' : 'Navigation menu'}</Dialog.Title>
                  <div className="mobile-drawer-head">
                    <div className="brand" style={{ gap: 10 }}>
                      <div className="brand-mark" style={{ width: 32, height: 32 }}>
                        <img width={128} height={128}
                          src="/logo.png"
                          alt="OudGuide"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                      </div>
                      <span className="brand-name" style={{ fontSize: '1.2rem' }}>OudGuide</span>
                    </div>
                    <Dialog.Close className="icon-button" aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}>
                      <X size={18} />
                    </Dialog.Close>
                  </div>

                  <nav className="mobile-drawer-nav">
                    {primaryNav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span>{item.label}</span>
                        <ChevronDown size={14} className="icon-dir-flip" style={{ transform: 'rotate(-90deg)', opacity: 0.4 }} />
                      </Link>
                    ))}
                    <Link href={`/${locale}/sourcing`} onClick={() => setIsMenuOpen(false)}>
                      <span className="cluster" style={{ gap: 8 }}>
                        <Sparkles size={15} style={{ color: 'var(--green-600)' }} />
                        {isAr ? 'مساعد التوريد' : 'Sourcing Assistant'}
                      </span>
                      <ChevronDown size={14} className="icon-dir-flip" style={{ transform: 'rotate(-90deg)', opacity: 0.4 }} />
                    </Link>
                    <Link href={`/${locale}/directory/map`} onClick={() => setIsMenuOpen(false)}>
                      <span className="cluster" style={{ gap: 8 }}>
                        <MapIcon size={15} style={{ color: 'var(--green-600)' }} />
                        {isAr ? 'خريطة المنتجين' : 'Producer Map'}
                      </span>
                      <ChevronDown size={14} className="icon-dir-flip" style={{ transform: 'rotate(-90deg)', opacity: 0.4 }} />
                    </Link>
                  </nav>

                  <div className="mobile-drawer-footer">
                    <Link
                      href={otherLocalePath}
                      lang={otherLocale}
                      hrefLang={otherLocale}
                      className="btn btn-outline btn-sm"
                      style={{ justifyContent: 'center' }}
                      onClick={switchLocale}
                    >
                      <Globe size={14} />
                      <span>{otherLocaleLabel}</span>
                    </Link>
                    <Link
                      href={`/${locale}/rfq`}
                      className="btn btn-primary btn-sm"
                      style={{ justifyContent: 'center' }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span>{isAr ? 'طلب توريد بالجملة' : 'Start Wholesale RFQ'}</span>
                      <ArrowRight size={14} className="icon-dir-flip" />
                    </Link>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>

      <Dialog.Root open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="header-search-overlay" />
          <Dialog.Content
            className="mihrab-modal-content header-search-dialog"
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              searchTrigger.current?.focus();
            }}
          >
            <Dialog.Title className="sr-only">{isAr ? 'بحث في دليل العود' : 'Search Oud Guide'}</Dialog.Title>
            <div className="cluster" role="group" aria-label={isAr ? 'نطاق البحث' : 'Search in'} style={{padding:'20px 24px 0',gap:8}}>
              {[false,true].map(guides => (
                <button key={String(guides)} type="button" aria-pressed={searchGuides===guides}
                  className={searchGuides===guides?'btn btn-primary':'btn btn-outline'}
                  onClick={()=>setSearchGuides(guides)}>
                  {guides ? (isAr?'الموسوعة':'Guides') : (isAr?'الموردون':'Suppliers')}
                </button>
              ))}
            </div>
            <div className="mihrab-modal-header">
              <form className="header-search-form" onSubmit={(event) => {
                event.preventDefault();
                handleSearchSubmit(searchQuery);
              }}>
                <input
                  type="search"
                  aria-label={searchGuides ? (isAr?'موضوع أو سؤال':'Topic or question') : isAr ? 'اسم المورد أو الصنف' : 'Supplier or material'}
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={searchGuides ? (isAr?'مثلاً تولة أو كينام':'Try tola or Kinam') : isAr ? 'ابحث عن مورد أو صنف' : 'Supplier or material'}
                  className="form-input"
                  maxLength={160}
                />
                <button type="submit" className="icon-button" aria-label={isAr ? 'بحث' : 'Search'}>
                  <Search size={18} />
                </button>
                <Dialog.Close className="icon-button" aria-label={isAr ? 'إغلاق البحث' : 'Close search'}>
                  <X size={18} />
                </Dialog.Close>
              </form>
            </div>

            <div className="mihrab-modal-body">
              {recentSearches.length > 0 && !searchQuery && (
                <div style={{ marginBottom: 24 }}>
                  <div className="row-between" style={{ marginBottom: 10 }}>
                    <span className="meta">{isAr ? 'عمليات بحث سابقة' : 'Recent Searches'}</span>
                    <button onClick={clearRecent} className="btn-link" style={{ fontSize: '0.78rem' }}>
                      {isAr ? 'مسح' : 'Clear'}
                    </button>
                  </div>
                  <div className="stack-2">
                    {recentSearches.map((search, i) => (
                      <button
                        key={i}
                        onClick={() => handleSearchSubmit(search)}
                        className="search-pill"
                        style={{ width: '100%' }}
                      >
                        <Clock size={13} style={{ color: 'var(--ink-soft)' }} />
                        <span>{search}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchGuides && <Link href={`/${locale}/guides`} onClick={()=>setIsSearchOpen(false)} className="btn-link">
                {isAr?'تصفّح كل المواضيع':'Browse all topics'}
              </Link>}
              {!searchGuides && !searchQuery && (
                <div style={{ marginBottom: 24 }}>
                  <span className="meta" style={{ display: 'block', marginBottom: 12 }}>
                    {isAr ? 'عمليات بحث شائعة' : 'Popular Sourcing Searches'}
                  </span>
                  <div className="search-pills">
                    {popularSearches.map((query, idx) => (
                      <button key={idx} onClick={() => handleSearchSubmit(query)} className="search-pill">
                        <MapPin size={13} style={{ color: 'var(--ink-soft)' }} />
                        <span>{query}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="privacy-shield" style={{ margin: 0 }}>
                <ShieldCheck size={20} className="privacy-shield-icon" />
                <div className="privacy-shield-body">
                  <h4>{isAr ? 'هل تحتاج متطلبات خاصة أو كميات تجارية؟' : 'Need custom volume or private label?'}</h4>
                  <p>{isAr ? 'أرسل طلبك عبر استمارة التوريد المحايدة مع حماية تامة للبيانات.' : 'Submit an anonymous RFQ across 67 conditional specifications.'}</p>
                </div>
                <Link href={`/${locale}/rfq`} onClick={() => setIsSearchOpen(false)} className="btn btn-primary btn-sm">
                  {isAr ? 'طلب تسعير' : 'Start RFQ →'}
                </Link>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
