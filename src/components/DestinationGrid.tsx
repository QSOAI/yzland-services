import Link from 'next/link';
import { getLocalizedSlug } from '@/lib/localized-slugs';

interface DestinationItem {
  id: string;
  name: string;
  region: string;
  tagline: string;
  gradient: string;
  mark: string;
  isBlue?: boolean;
}

interface DestinationGridProps {
  items: DestinationItem[];
  locale?: 'en' | 'fr' | 'ar';
  title?: string;
  viewAllHref?: string;
}

export default function DestinationGrid({ items, locale = 'en', title = 'Our signature journeys', viewAllHref = '/tours.html' }: DestinationGridProps) {
  const isFr = locale === 'fr';
  const isAr = locale === 'ar';
  
  const getHref = (id: string) => {
    const slug = getLocalizedSlug(id, locale);
    const prefix = isFr ? '/fr' : isAr ? '/ar' : '';
    return `${prefix}/tours/${slug}.html`;
  };

  const viewAll = isFr ? '/fr/tours.html' : isAr ? '/ar/tours.html' : '/tours.html';
  const viewAllLabel = isFr ? 'Voir tous les circuits' : isAr ? 'عرض جميع الرحلات' : 'View all tours';
  const blueLabel = isFr ? 'Bleue' : isAr ? 'مدينة زرقاء' : 'Blue City';

  // Guard against empty items
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section id="destinations" className="px-6 md:px-12 py-24" style={{ background: 'var(--plaster)' }}>
      <div className="mb-14">
        <span className="text-[10px] tracking-[.18em] uppercase text-[var(--brass)] font-medium" style={{ fontFamily: 'var(--font-s)' }}>
          {isFr ? 'Destinations' : isAr ? 'وجهات' : 'Destinations'}
        </span>
        <div className="w-10 h-px bg-[var(--brass)] my-3.5" />
        <h2 className="text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.1] tracking-[-.01em] font-light" style={{ fontFamily: 'var(--font-d)', color: 'var(--charcoal)' }}>
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {items.map((dest, i) => (
          <Link
            key={i}
            href={getHref(dest.id)}
            className="relative overflow-hidden flex flex-col justify-end p-6 md:p-8 cursor-pointer transition-transform duration-300 hover:scale-[1.01] group min-h-[280px]"
            style={{ background: dest.gradient }}
          >
            <span
              className="absolute top-6 right-6 text-[11px] tracking-[.18em] uppercase opacity-25"
              style={{ fontFamily: 'var(--font-d)', color: '#fff' }}
            >
              {dest.mark}
            </span>
            {dest.isBlue && (
              <span className="absolute top-6 left-6 px-2 py-0.5 text-[8px] uppercase tracking-[.12em] rounded-sm bg-blue-400/30 text-blue-100">
                {blueLabel}
              </span>
            )}
            <span className="text-[9px] tracking-[.18em] uppercase mb-1.5 opacity-80" style={{ fontFamily: 'var(--font-s)', color: 'var(--brass-l)' }}>
              {dest.region}
            </span>
            <h3 className="text-[clamp(1.4rem,2vw,2rem)] leading-[1.1] font-light mb-2.5" style={{ fontFamily: 'var(--font-d)', color: '#fff' }}>
              {dest.name}
            </h3>
            <p className="text-xs leading-relaxed mb-4" style={{ fontFamily: 'var(--font-s)', color: 'rgba(255,255,255,0.5)' }}>
              {dest.tagline}
            </p>
            <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[.14em] uppercase font-medium transition-transform duration-200 group-hover:translate-x-1" style={{ fontFamily: 'var(--font-s)', color: 'var(--brass-l)' }}>
              {isFr ? 'Découvrir' : isAr ? 'استكشف' : 'Explore'} →
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link
          href={viewAll}
          className="text-[11px] tracking-[.14em] uppercase font-medium border-b pb-0.5 transition-colors hover:opacity-80"
          style={{ color: 'var(--terra)', borderColor: 'var(--terra)', fontFamily: 'var(--font-s)' }}
        >
          {viewAllLabel} →
        </Link>
      </div>
    </section>
  );
}
