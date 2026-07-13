interface FooterProps {
  locale?: 'en' | 'fr' | 'ar';
  aboutLabel?: string;
  privacyLabel?: string;
  contactLabel?: string;
  copyright?: string;
}

export default function Footer({
  locale = 'en',
  aboutLabel = 'About',
  privacyLabel = 'Privacy',
  contactLabel = 'Contact',
  copyright = '© Y&ZLand Tours. All rights reserved.',
}: FooterProps) {
  const isFr = locale === 'fr';
  const isAr = locale === 'ar';
  const isRtl = locale === 'ar';

  return (
    <footer className="bg-[var(--charcoal)] text-[var(--plaster)] py-12 px-6 md:px-12" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <img src="/images/LOGO.webp" alt="Y&ZLand Tours" className="h-8 w-auto opacity-80" />
            <span className="text-sm opacity-60" style={{ fontFamily: 'var(--font-s)' }}>
              {isFr ? 'Voyages sur mesure au Maroc' : isAr ? 'رحلات مخصصة في المغرب' : 'Tailor-made Morocco travel'}
            </span>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <a href={isFr ? '/fr/about.html' : isAr ? '/ar/about.html' : '/about.html'} className="hover:text-[var(--brass)] transition-colors">
              {aboutLabel}
            </a>
            <a href={isFr ? '/fr/privacy.html' : isAr ? '/ar/privacy.html' : '/privacy.html'} className="hover:text-[var(--brass)] transition-colors">
              {privacyLabel}
            </a>
            <a href={isFr ? '/fr/contact.html' : isAr ? '/ar/contact.html' : '/contact.html'} className="hover:text-[var(--brass)] transition-colors">
              {contactLabel}
            </a>
          </div>
          <p className="text-xs opacity-40" style={{ fontFamily: 'var(--font-s)' }}>
            {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
