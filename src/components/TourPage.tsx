'use client';
import { Testimonial } from '@/lib/testimonials';
import type { TourData } from '@/lib/tours';
import ItineraryBlock from './ItineraryBlock';
import IncludesBlock from './IncludesBlock';
import DeparturesBlock from './DeparturesBlock';
import TestimonialBlock from './TestimonialBlock';
import GuestGallery from './GuestGallery';
import Footer from '@/components/Footer';
import MobileTourConversion from './MobileTourConversion';
import { useAnalytics } from '@/hooks/useAnalytics';

interface TourPageProps {
  tour: TourData;
  testimonials: Testimonial[];
  slug: string;
  isFr?: boolean;
}

interface TourCopy {
  heroMicrocopy: string;
  midHeadline: string;
  midMicrocopy: string;
  endHeadline: string;
  endMicrocopy: string;
}

const tourCopy: Record<string, TourCopy> = {
  'sahara-3-days': { heroMicrocopy: 'Plan your Sahara experience with a local expert', midHeadline: 'Customize your desert experience', midMicrocopy: 'Adjust camp type, route, or duration – we’ll tailor it for you.', endHeadline: 'Start planning your Sahara adventure', endMicrocopy: 'Talk with a real Morocco expert today.' },
};

export default function TourPage({ tour, testimonials, slug, isFr = false }: TourPageProps) {
  const { trackWhatsAppClick } = useAnalytics();
  const whatsappMsg = encodeURIComponent(tour.whatsapp_message || `I'm interested in ${tour.title}`);
  const trackAndBook = () => trackWhatsAppClick(tour.title);

  return (
    <main className="bg-[var(--plaster)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {tour.images && tour.images.length > 0 && (
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {tour.images.map((img: string, i: number) => (
              <img key={i} src={img} alt={`${tour.title} - image ${i + 1}`} className="w-full h-64 object-cover border border-[var(--sand)]" loading="lazy" />
            ))}
          </section>
        )}
        <GuestGallery />
        <p className="text-center text-sm text-[var(--charcoal)] opacity-60 mt-2">{isFr ? 'À partir de' : 'From'} €{tour.price_from} / {isFr ? 'personne' : 'person'} • {tour.duration}</p>
        {tour.itinerary && <ItineraryBlock itinerary={tour.itinerary} />}
        <IncludesBlock includes={tour.includes} />
        {tour.departures && tour.departures.length > 0 && <DeparturesBlock departures={tour.departures} />}
        <TestimonialBlock testimonials={testimonials} />
      </div>
      <MobileTourConversion tour={tour} testimonials={testimonials} slug={slug} isFr={isFr} />
      <Footer />
    </main>
  );
}
