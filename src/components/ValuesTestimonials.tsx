interface ValueItem {
  title: string;
  description: string;
}

interface TestimonialItem {
  quote: string;
  author: string;
  origin: string;
}

interface ValuesTestimonialsProps {
  values: ValueItem[];
  testimonials?: TestimonialItem[];
  locale?: 'en' | 'fr' | 'ar';
  title?: string;
  subtitle?: string;
}

export default function ValuesTestimonials({
  values,
  testimonials = [],
  locale = 'en',
  title = 'The art of travel',
  subtitle = '',
}: ValuesTestimonialsProps) {
  const isFr = locale === 'fr';
  const isAr = locale === 'ar';
  const isRtl = locale === 'ar';

  const valuesTitle = isFr ? 'Pourquoi nous choisir' : isAr ? 'لماذا تختارنا' : 'Why choose us';
  const testimonialsTitle = isFr ? 'Témoignages' : isAr ? 'شهادات' : 'Guest stories';
  const testimonialsSub = isFr ? 'Ce que nos voyageurs disent' : isAr ? 'ماذا يقول مسافرونا' : 'What our travelers say';

  return (
    <section className="px-6 md:px-12 py-24" style={{ background: 'var(--plaster)' }} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Values */}
      <div className="mb-14">
        <span className="text-[10px] tracking-[.18em] uppercase text-[var(--brass)] font-medium" style={{ fontFamily: 'var(--font-s)' }}>
          {valuesTitle}
        </span>
        <div className="w-10 h-px bg-[var(--brass)] my-3.5" />
        <h2 className="text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.1] tracking-[-.01em] font-light" style={{ fontFamily: 'var(--font-d)', color: 'var(--charcoal)' }}>
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm opacity-70" style={{ fontFamily: 'var(--font-s)', color: 'var(--muted)' }}>
            {subtitle}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {values.map((v, i) => (
          <div key={i}>
            <div className="w-8 h-px bg-[var(--brass)] mb-4" />
            <h3 className="text-xl font-light mb-2" style={{ fontFamily: 'var(--font-d)', color: 'var(--charcoal)' }}>
              {v.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ fontFamily: 'var(--font-s)', color: 'var(--muted)' }}>
              {v.description}
            </p>
          </div>
        ))}
      </div>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <>
          <div className="mb-14">
            <span className="text-[10px] tracking-[.18em] uppercase text-[var(--brass)] font-medium" style={{ fontFamily: 'var(--font-s)' }}>
              {testimonialsTitle}
            </span>
            <div className="w-10 h-px bg-[var(--brass)] my-3.5" />
            <h2 className="text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.1] tracking-[-.01em] font-light" style={{ fontFamily: 'var(--font-d)', color: 'var(--charcoal)' }}>
              {testimonialsSub}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 2).map((t, i) => (
              <blockquote key={i} className="p-8 border-l-2" style={{ borderColor: 'var(--brass)', background: 'var(--plaster-d)' }}>
                <p className="text-base md:text-lg italic leading-relaxed mb-4" style={{ fontFamily: 'var(--font-d)', color: 'var(--zellige)' }}>
                  “{t.quote}”
                </p>
                <footer className="flex items-center gap-2">
                  <span className="text-sm font-medium" style={{ fontFamily: 'var(--font-s)', color: 'var(--charcoal)' }}>
                    {t.author}
                  </span>
                  <span className="text-xs opacity-50" style={{ fontFamily: 'var(--font-s)', color: 'var(--muted)' }}>
                    — {t.origin}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
