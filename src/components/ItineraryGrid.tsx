import Link from 'next/link';
import { getLocalizedSlug } from '@/lib/localized-slugs';

interface ItineraryItem {
  id: string;
  title: string;
  duration: string;
  price_from: number;
  highlights: string[];
}

interface ItineraryGridProps {
  items: ItineraryItem[];
  locale?: 'en' | 'fr' | 'ar';
  title?: string;
}

export default function ItineraryGrid({ items, locale = 'en', title = 'Every journey is a story' }: ItineraryGridProps) {
  const isFr = locale === 'fr';
  const isAr = locale === 'ar';
  const basePath = isFr ? '/fr' : isAr ? '/ar' : '';

  // Guard against empty items
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section id="itineraries" className="px-6 md:px-12 py-24" style={{ background: 'var(--zellige)' }}>
      <div className="mb-14">
        <span className="text-[10px] tracking-[.18em] uppercase text-[var(--brass)] font-medium" style={{ fontFamily: 'var(--font-s)' }}>
          {isFr ? 'Itinéraires' : isAr ? 'مسارات' : 'Itineraries'}
        </span>
        <div className="w-10 h-px bg-[var(--brass)] my-3.5" />
        <h2 className="text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.1] tracking-[-.01em] font-light" style={{ fontFamily: 'var(--font-d)', color: 'var(--plaster)' }}>
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)' }}>
        {items.map((item, i) => {
          const slug = getLocalizedSlug(item.id, locale);
          const href = `${basePath}/tours/${slug}.html`;
          return (
            <Link
              key={i}
              href={href}
              className="p-8 md:p-9 relative transition-colors duration-200 group"
              style={{ background: 'var(--zellige)' }}
            >
              <span className="absolute top-8 right-8 text-[9px] tracking-[.12em] uppercase text-[var(--brass-l)] opacity-60">
                {item.duration}
              </span>
              <h3 className="text-[clamp(1.4rem,2vw,1.8rem)] leading-[1.1] font-light mb-3" style={{ fontFamily: 'var(--font-d)', color: 'var(--plaster)' }}>
                {item.title}
              </h3>
              <ul className="space-y-1.5 mb-5">
                {item.highlights.map((h, j) => (
                  <li key={j} className="text-[11px] leading-relaxed flex items-start gap-2" style={{ fontFamily: 'var(--font-s)', color: 'rgba(232,217,192,0.5)' }}>
                    <span className="mt-1 w-1 h-1 flex-shrink-0" style={{ background: 'var(--brass)' }} />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <span className="text-[10px] tracking-[.14em] uppercase font-medium transition-transform duration-200 group-hover:translate-x-1" style={{ fontFamily: 'var(--font-s)', color: 'var(--brass)' }}>
                  {isFr ? 'Découvrir' : isAr ? 'استكشف' : 'Explore'} →
                </span>
                <span className="text-sm font-light" style={{ fontFamily: 'var(--font-d)', color: 'var(--brass)' }}>
                  €{item.price_from}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
