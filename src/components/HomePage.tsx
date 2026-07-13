import KhaimaHero from './KhaimaHero';
import ProofBar from './ProofBar';
import DestinationGrid from './DestinationGrid';
import ItineraryGrid from './ItineraryGrid';
import ValuesTestimonials from './ValuesTestimonials';
import FounderBlock from './FounderBlock';
import GuestGallery from './GuestGallery';
import Footer from './Footer';
import { getHomeContent } from '@/lib/locale';
import type { SupportedLocale } from '@/lib/locale';

interface HomePageProps {
  locale: SupportedLocale;
}

export default function HomePage({ locale }: HomePageProps) {
  const content = getHomeContent(locale);
  const isRtl = locale === 'ar';
  
  const toursHref = locale === 'fr' ? '/fr/tours.html' : locale === 'ar' ? '/ar/tours.html' : '/tours.html';
  const destinationsHref = locale === 'fr' ? '/fr/destinations.html' : locale === 'ar' ? '/ar/destinations.html' : '/destinations.html';

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'}>
      <KhaimaHero
        content={{
          headline: content.hero.headline,
          subhead: content.hero.subhead,
          cta: content.hero.cta,
          ctaSecondary: content.hero.ctaSecondary,
          trustLine: content.hero.trustLine,
        }}
        toursHref={toursHref}
        secondaryHref={destinationsHref}
      />
      <ProofBar items={content.proofBar.items} />
      <DestinationGrid
        items={content.destinations.items}
        locale={locale}
        title={content.destinations.title}
        viewAllHref={toursHref}
      />
      <ItineraryGrid
        items={content.itineraries.items}
        locale={locale}
        title={content.itineraries.title}
      />
      <ValuesTestimonials
        values={content.values.items}
        locale={locale}
        title={content.values.title}
        subtitle={content.values.subtitle}
      />
      <FounderBlock content={content.founder} locale={locale} />
      <GuestGallery
        images={content.gallery.images || []}
        locale={locale}
        title={content.gallery.title}
        subtitle={content.gallery.subtitle}
      />
      <Footer
        locale={locale}
        aboutLabel={content.footer.about}
        privacyLabel={content.footer.privacy}
        contactLabel={content.footer.contact}
        copyright={content.footer.copyright}
      />
    </div>
  );
}
