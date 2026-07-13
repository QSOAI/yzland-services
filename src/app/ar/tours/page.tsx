import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { toArabicSlug } from '@/lib/slugMap';
import type { Metadata } from 'next';

interface TourData {
  slug: string;
  title: string;
  price_from: number;
  duration: string;
  images: string[];
  subtitle?: string;
}

function getAllTours(): TourData[] {
  const dir = path.join(process.cwd(), 'data/ar');
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
  return files.map(f => {
    const tour = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf-8')) as TourData;
    return tour;
  });
}

export const metadata: Metadata = {
  title: 'رحلات المغرب – Y&ZLand Tours',
  description: 'اكتشف رحلاتنا المخصصة في المغرب: الصحراء، المدن الإمبراطورية، شفشاون، جبال الأطلس والمزيد.',
};

export default function ArabicToursPage() {
  const tours = getAllTours();

  return (
    <>
      <main className="bg-[var(--plaster)] min-h-screen" dir="rtl">
        <div className="max-w-4xl ms-auto me-auto ps-4 pe-4 py-16 sm:py-20">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--charcoal)] border-b border-[var(--sand)] pb-4 mb-6">
            رحلاتنا
          </h1>
          <p className="text-lg text-[var(--charcoal)] opacity-80 mb-8">
            اختر رحلتك المثالية في المغرب مع مرشدين محليين.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {tours.map((tour) => {
              const arSlug = toArabicSlug(tour.slug);
              return (
                <Link
                  key={tour.slug}
                  href={`/ar/tours/${arSlug}/`}
                  className="border border-[var(--sand)] p-6 bg-[var(--plaster)] hover:bg-[var(--plaster-d)] transition-colors no-underline"
                >
                  {tour.images && tour.images.length > 0 && (
                    <img
                      src={tour.images[0]}
                      alt={tour.title}
                      className="w-full h-40 object-cover mb-4 border border-[var(--sand)]"
                    />
                  )}
                  <h2 className="text-xl font-semibold text-[var(--charcoal)] mb-2">{tour.title}</h2>
                  <p className="text-[var(--charcoal)] opacity-70 text-sm">من {tour.price_from}€ / شخص • {tour.duration}</p>
                  {tour.subtitle && <p className="text-[var(--charcoal)] opacity-60 text-sm mt-2">{tour.subtitle}</p>}
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
