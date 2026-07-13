'use client';
import { useState } from 'react';

interface GuestGalleryProps {
  images?: string[];
  locale?: 'en' | 'fr' | 'ar';
  title?: string;
  subtitle?: string;
}

export default function GuestGallery({
  images = [],
  locale = 'en',
  title = 'Guest Gallery',
  subtitle = 'Moments captured by our travelers.',
}: GuestGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const isAr = locale === 'ar';

  const galleryImages = images.length > 0 ? images : [
    '/images/placeholder-gallery.svg',
    '/images/placeholder-gallery.svg',
    '/images/placeholder-gallery.svg',
    '/images/placeholder-gallery.svg',
    '/images/placeholder-gallery.svg',
    '/images/placeholder-gallery.svg',
  ];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = '/images/placeholder-gallery.svg';
    target.alt = 'Image not available';
  };

  const getSrc = (src: string) => src.startsWith('/') ? src : '/' + src;

  return (
    <section className="px-6 md:px-12 py-24" style={{ background: 'var(--plaster-d)' }} dir={isAr ? 'rtl' : 'ltr'}>
      <div className="mb-14">
        <span className="text-[10px] tracking-[.18em] uppercase text-[var(--brass)] font-medium" style={{ fontFamily: 'var(--font-s)' }}>
          {isAr ? 'معرض الصور' : 'Gallery'}
        </span>
        <div className="w-10 h-px bg-[var(--brass)] my-3.5" />
        <h2 className="text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.1] tracking-[-.01em] font-light" style={{ fontFamily: 'var(--font-d)', color: 'var(--charcoal)' }}>
          {title}
        </h2>
        <p className="mt-2 text-sm opacity-70" style={{ fontFamily: 'var(--font-s)', color: 'var(--muted)' }}>
          {subtitle}
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {galleryImages.map((img, i) => (
          <div
            key={i}
            className="aspect-square overflow-hidden cursor-pointer border border-[var(--sand)] hover:opacity-80 transition-opacity"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={getSrc(img)}
              alt={`Gallery ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={handleImageError}
            />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={getSrc(selectedImage)}
            alt="Gallery full view"
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onError={handleImageError}
          />
          <button
            className="absolute top-4 right-4 text-white text-2xl hover:opacity-70 transition"
            onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
