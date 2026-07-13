'use client';

interface FounderContent {
  title: string;
  description: string;
  secondParagraph: string;
  badges: string[];
}

interface FounderBlockProps {
  content: FounderContent;
  locale?: 'en' | 'fr' | 'ar';
}

export default function FounderBlock({ content, locale = 'en' }: FounderBlockProps) {
  const isRtl = locale === 'ar';
  return (
    <section className={`max-w-4xl mx-auto px-4 py-16 sm:py-20 flex flex-col items-center text-center ${isRtl ? 'rtl' : ''}`}>
      <div className="w-24 h-24 rounded-full bg-[#E8DDD0] mb-6 overflow-hidden flex-shrink-0">
        <img
          src="/images/founder.webp"
          alt="Youssef Chkoori"
          className="w-full h-full object-cover"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
      </div>
      <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E4063] mb-4">
        {content.title}
      </h2>
      <p className="text-gray-600 max-w-2xl leading-relaxed text-base sm:text-lg">
        {content.description}
      </p>
      <p className="text-gray-600 max-w-2xl leading-relaxed text-base sm:text-lg mt-4">
        {content.secondParagraph}
      </p>
      <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm font-medium">
        {content.badges.map((badge, idx) => (
          <span key={idx} className="bg-[var(--plaster)] border border-[var(--brass)] text-[var(--charcoal)] rounded-full px-4 py-1">
            {badge}
          </span>
        ))}
      </div>
    </section>
  );
}
