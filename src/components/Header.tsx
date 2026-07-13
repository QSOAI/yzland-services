'use client';
import { usePathname } from 'next/navigation';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useState } from 'react';
import { findTourIdBySlug, getLocalizedSlug } from '@/lib/localized-slugs';
import MobileDrawer from './MobileDrawer';

export default function Header() {
  const pathname = usePathname();
  const { trackWhatsAppClick, trackLanguageSwitch } = useAnalytics();
  const isFr = pathname.startsWith('/fr');
  const isAr = pathname.startsWith('/ar');
  const currentLang = isAr ? 'ar' : isFr ? 'fr' : 'en';

  const [drawerOpen, setDrawerOpen] = useState(false);

  const getSwitchTarget = (targetLang: 'en' | 'fr' | 'ar') => {
    if (targetLang === currentLang) return pathname;

    const basePath = pathname;
    let pathWithoutLang = basePath;
    if (basePath.startsWith('/fr/')) pathWithoutLang = basePath.replace(/^\/fr/, '');
    else if (basePath.startsWith('/ar/')) pathWithoutLang = basePath.replace(/^\/ar/, '');
    else if (basePath === '/fr' || basePath === '/fr.html') pathWithoutLang = '/';
    else if (basePath === '/ar' || basePath === '/ar.html') pathWithoutLang = '/';
    if (pathWithoutLang === '' || pathWithoutLang === '/index.html') pathWithoutLang = '/';

    if (pathWithoutLang === '/') {
      return targetLang === 'fr' ? '/fr.html' : targetLang === 'ar' ? '/ar.html' : '/';
    }

    if (pathWithoutLang.startsWith('/tours/')) {
      const slug = pathWithoutLang.replace(/^\/tours\//, '').replace('.html', '');
      const tourId = findTourIdBySlug(slug);
      if (tourId) {
        const targetSlug = getLocalizedSlug(tourId, targetLang);
        const prefix = targetLang === 'fr' ? '/fr' : targetLang === 'ar' ? '/ar' : '';
        return `${prefix}/tours/${targetSlug}.html`;
      }
      const prefix = targetLang === 'fr' ? '/fr' : targetLang === 'ar' ? '/ar' : '';
      return `${prefix}/tours/${slug}.html`;
    }

    if (pathWithoutLang.startsWith('/guides/')) {
      const prefix = targetLang === 'fr' ? '/fr' : targetLang === 'ar' ? '/ar' : '';
      return pathWithoutLang.replace('/guides/', `${prefix}/guides/`) + '.html';
    }

    const prefix = targetLang === 'fr' ? '/fr' : targetLang === 'ar' ? '/ar' : '';
    return `${prefix}${pathWithoutLang}`;
  };

  const handleLangSwitch = (lang: 'en' | 'fr' | 'ar') => {
    trackLanguageSwitch(currentLang, lang);
    setDrawerOpen(false);
  };

  const handleWhatsApp = () => {
    trackWhatsAppClick();
    setDrawerOpen(false);
  };

  const enTarget = getSwitchTarget('en');
  const frTarget = getSwitchTarget('fr');
  const arTarget = getSwitchTarget('ar');

  // Navigation links with .html
  const homeHref = isFr ? '/fr.html' : isAr ? '/ar.html' : '/';
  const toursHref = isFr ? '/fr/tours.html' : isAr ? '/ar/tours.html' : '/tours.html';
  const guidesHref = isFr ? '/fr/guides.html' : isAr ? '/ar/guides.html' : '/guides.html';
  const contactHref = isFr ? '/fr/contact.html' : isAr ? '/ar/contact.html' : '/contact.html';

  return (
    <header className="bg-white border-b border-[var(--sand)] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <a href={homeHref} className="flex items-center gap-2 hover:opacity-80 transition">
          <img src="/images/LOGO.webp" alt="Y&ZLand Tours" className="h-5 sm:h-20 w-auto object-contain" />
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <a href={homeHref} className="text-[var(--charcoal)] hover:text-[var(--terra)] transition whitespace-nowrap">
            {isFr ? 'Accueil' : isAr ? 'الرئيسية' : 'Home'}
          </a>
          <a href={toursHref} className="text-[var(--charcoal)] hover:text-[var(--terra)] transition whitespace-nowrap">
            {isFr ? 'Circuits' : isAr ? 'رحلات' : 'Tours'}
          </a>
          <a href={guidesHref} className="text-[var(--charcoal)] hover:text-[var(--terra)] transition whitespace-nowrap">
            {isFr ? 'Guides' : isAr ? 'مرشدون' : 'Guides'}
          </a>
          <a href={contactHref} className="text-[var(--charcoal)] hover:text-[var(--terra)] transition whitespace-nowrap">
            {isAr ? 'اتصل بنا' : 'Contact'}
          </a>

          <div className="flex items-center gap-1 border border-[var(--sand)] p-1">
            <a href={enTarget} onClick={() => handleLangSwitch('en')}
               className={`text-xs font-bold px-2 py-1 transition whitespace-nowrap ${currentLang === 'en' ? 'bg-[var(--terra)] text-[var(--plaster)]' : 'text-[var(--charcoal)] hover:bg-[var(--plaster-d)]'}`}>
              EN
            </a>
            <a href={frTarget} onClick={() => handleLangSwitch('fr')}
               className={`text-xs font-bold px-2 py-1 transition whitespace-nowrap ${currentLang === 'fr' ? 'bg-[var(--terra)] text-[var(--plaster)]' : 'text-[var(--charcoal)] hover:bg-[var(--plaster-d)]'}`}>
              FR
            </a>
            <a href={arTarget} onClick={() => handleLangSwitch('ar')}
               className={`text-xs font-bold px-2 py-1 transition whitespace-nowrap ${currentLang === 'ar' ? 'bg-[var(--terra)] text-[var(--plaster)]' : 'text-[var(--charcoal)] hover:bg-[var(--plaster-d)]'}`}>
              AR
            </a>
          </div>

          <a href="https://wa.me/212621405131" target="_blank" onClick={() => handleWhatsApp()}
             className="bg-[var(--terra)] hover:bg-[var(--brass)] text-[var(--plaster)] px-4 py-2 text-sm transition whitespace-nowrap">
            WhatsApp
          </a>
        </nav>

        <button className="lg:hidden text-[var(--charcoal)] hover:text-[var(--terra)] transition-colors text-sm font-medium tracking-wide uppercase"
                onClick={() => setDrawerOpen(true)} aria-label="Menu">
          Menu
        </button>
      </div>

      <div className="lg:hidden">
        <MobileDrawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          isFr={isFr}
          isAr={isAr}
          currentLang={currentLang}
          switchTargets={{ en: enTarget, fr: frTarget, ar: arTarget }}
          onLangSwitch={handleLangSwitch}
          onWhatsAppClick={handleWhatsApp}
        />
      </div>
    </header>
  );
}
