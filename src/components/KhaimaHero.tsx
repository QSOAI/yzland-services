'use client';
import { useEffect, useRef } from 'react';

interface KhaimaHeroContent {
  headline: string;
  subhead: string;
  cta: string;
  ctaSecondary: string;
  trustLine: string;
}

interface KhaimaHeroProps {
  content: KhaimaHeroContent;
  toursHref: string;
  secondaryHref?: string;
}

export default function KhaimaHero({ content, toursHref, secondaryHref = '/destinations.html' }: KhaimaHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.classList.add('animate-fadeIn');
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-12 bg-[var(--charcoal)] overflow-hidden"
    >
      {/* SVG geometric texture */}
      <div
        className="absolute inset-0 opacity-[.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cpath d='M24 2 L46 24 L24 46 L2 24 Z' fill='none' stroke='%23C6A87A' stroke-width='0.5' opacity='0.35'/%3E%3Cpath d='M24 10 L38 24 L24 38 L10 24 Z' fill='none' stroke='%23C6A87A' stroke-width='0.4' opacity='0.25'/%3E%3Ccircle cx='24' cy='24' r='2' fill='%23C6A87A' opacity='0.15'/%3E%3C/svg%3E")`,
          backgroundSize: '48px 48px',
          pointerEvents: 'none',
        }}
      />

      {/* Left accent line */}
      <div
        className="absolute left-12 top-30 bottom-20 w-px opacity-40 hidden md:block"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--brass) 20%, var(--brass) 80%, transparent)',
        }}
      />

      {/* Content stack */}
      <div className="relative z-10 max-w-[640px] ml-5">
        <div className="mb-5">
          <span className="text-[10px] tracking-[.18em] uppercase text-[var(--brass)] font-medium font-[var(--font-s)]">
            Y&ZLand Tours
          </span>
        </div>
        <div className="w-10 h-px bg-[var(--brass)] mb-4" />
        <h1 className="font-[var(--font-d)] text-[clamp(3rem,7vw,6rem)] leading-[1.01] tracking-[-.01em] text-[var(--plaster)] font-semibold mb-7">
          {content.headline}
        </h1>
        <p className="text-sm font-light text-[rgba(232,217,192,.6)] max-w-[420px] leading-relaxed mb-10 font-[var(--font-s)]">
          {content.subhead}
        </p>
        <div className="flex gap-4 flex-wrap">
          <a
            href={toursHref}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[var(--brass)] text-[var(--charcoal)] font-[var(--font-s)] text-[11px] font-medium tracking-[.16em] uppercase no-underline hover:bg-[#B89665] transition-colors duration-200"
            style={{ borderRadius: '0px' }}
          >
            {content.cta}
          </a>
          <a
            href={secondaryHref}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 border border-[var(--brass)] text-[var(--plaster)] font-[var(--font-s)] text-[11px] font-medium tracking-[.16em] uppercase no-underline hover:bg-[var(--brass)] hover:text-[var(--charcoal)] transition-colors duration-200"
            style={{ borderRadius: '0px' }}
          >
            {content.ctaSecondary}
          </a>
        </div>
        <p className="text-xs text-[rgba(232,217,192,.35)] mt-4 font-[var(--font-s)]">
          {content.trustLine}
        </p>
      </div>
    </section>
  );
}
