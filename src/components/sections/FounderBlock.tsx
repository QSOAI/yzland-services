'use client';
import { useEffect, useRef, useState } from 'react';

type Stats = {
  label: string;
  value: string;
};

type FounderBlockProps = {
  eyebrow?: string;
  heading: string;
  body: string[];
  imageSrc: string;
  imageAlt: string;
  signature?: string;
  stats?: Stats[];
};

export default function FounderBlock({
  eyebrow = "ROOTED IN PLACE",
  heading,
  body,
  imageSrc,
  imageAlt,
  signature,
  stats,
}: FounderBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="px-6 md:px-12 py-24"
      style={{ background: 'var(--plaster)' }}
    >
      <div
        className={`flex flex-col md:flex-row gap-12 md:gap-16 max-w-6xl mx-auto transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Image column */}
        <div className="w-full md:w-1/2 relative">
          <div
            className="absolute inset-0 opacity-[.04]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cpath d='M24 2 L46 24 L24 46 L2 24 Z' fill='none' stroke='%23C6A87A' stroke-width='0.5' opacity='0.35'/%3E%3Ccircle cx='24' cy='24' r='2' fill='%23C6A87A' opacity='0.15'/%3E%3C/svg%3E")`,
              backgroundSize: '48px 48px',
            }}
          />
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-auto object-cover"
            style={{ borderRadius: '0px' }}
          />
        </div>

        {/* Content column */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <span
            className="text-[10px] tracking-[.18em] uppercase font-medium mb-4"
            style={{ fontFamily: 'var(--font-s)', color: 'var(--brass)' }}
          >
            {eyebrow}
          </span>
          <h2
            className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-.01em] font-light mb-6"
            style={{ fontFamily: 'var(--font-d)', color: 'var(--charcoal)' }}
          >
            {heading}
          </h2>
          {body.map((p, i) => (
            <p
              key={i}
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: 'var(--font-s)', color: 'var(--muted)' }}
            >
              {p}
            </p>
          ))}
          {signature && (
            <p
              className="text-sm italic mt-2"
              style={{ fontFamily: 'var(--font-d)', color: 'var(--brass)' }}
            >
              — {signature}
            </p>
          )}
          {stats && stats.length > 0 && (
            <div className="flex gap-8 mt-8">
              {stats.map((s, i) => (
                <div key={i}>
                  <span
                    className="block text-2xl font-light"
                    style={{ fontFamily: 'var(--font-d)', color: 'var(--terra)' }}
                  >
                    {s.value}
                  </span>
                  <span
                    className="block text-[10px] uppercase tracking-[.1em] mt-1"
                    style={{ fontFamily: 'var(--font-s)', color: 'var(--muted)' }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
