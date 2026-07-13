import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

interface GuideData {
  slug: string;
  title: string;
  description: string;
  image?: string;
}

function getAllGuides(): GuideData[] {
  const dir = path.join(process.cwd(), 'data/ar');
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
  return files.map(f => {
    const guide = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf-8')) as GuideData;
    return guide;
  });
}

export const metadata: Metadata = {
  title: 'مرشدو السفر في المغرب – Y&ZLand Tours',
  description: 'دليل شامل للسفر في المغرب مع نصائح محلية من مرشدينا الخبراء.',
};

export default function ArabicGuidesPage() {
  const guides = getAllGuides();

  return (
    <>
      <main className="bg-[var(--plaster)] min-h-screen" dir="rtl">
        <div className="max-w-4xl ms-auto me-auto ps-4 pe-4 py-16 sm:py-20">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--charcoal)] border-b border-[var(--sand)] pb-4 mb-6">
            مرشدو السفر
          </h1>
          <p className="text-lg text-[var(--charcoal)] opacity-80 mb-8">
            اكتشف نصائح وإرشادات السفر في المغرب من مرشدينا المحليين.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/ar/guides/${guide.slug}`}
                className="border border-[var(--sand)] p-6 bg-[var(--plaster)] hover:bg-[var(--plaster-d)] transition-colors no-underline"
              >
                {guide.image && (
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="w-full h-40 object-cover mb-4 border border-[var(--sand)]"
                  />
                )}
                <h2 className="text-xl font-semibold text-[var(--charcoal)] mb-2">{guide.title}</h2>
                <p className="text-[var(--charcoal)] opacity-70 text-sm">{guide.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
