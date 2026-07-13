import fs from 'fs';
import path from 'path';
import Footer from '@/components/Footer';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export const dynamicParams = false;

interface GuideData {
  slug: string;
  title: string;
  description: string;
  image?: string;
  content?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
}

const guidesDir = path.join(process.cwd(), 'data/guides');

function getGuide(slug: string): GuideData | null {
  if (!fs.existsSync(guidesDir)) return null;
  const files = fs.readdirSync(guidesDir).filter(f => f.endsWith('.json'));
  for (const file of files) {
    const guide = JSON.parse(fs.readFileSync(path.join(guidesDir, file), 'utf-8')) as GuideData;
    if (guide.slug === slug) return guide;
  }
  return null;
}

export function generateStaticParams() {
  if (!fs.existsSync(guidesDir)) return [];
  const files = fs.readdirSync(guidesDir).filter(f => f.endsWith('.json'));
  return files.map(file => {
    const guide = JSON.parse(fs.readFileSync(path.join(guidesDir, file), 'utf-8')) as GuideData;
    return { slug: guide.slug };
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.seo?.metaTitle || guide.title,
    description: guide.seo?.metaDescription || guide.description,
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const paragraphs = guide.content?.split('\n').filter(p => p.trim()) || [];

  return (
    <>
      <main className="bg-[var(--plaster)] min-h-screen">
        <div className="max-w-4xl ms-auto me-auto ps-4 pe-4 py-16 sm:py-20">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--charcoal)] border-b border-[var(--sand)] pb-4 mb-6">
            {guide.title}
          </h1>
          {guide.description && (
            <p className="text-lg text-[var(--charcoal)] opacity-80 mb-8 italic">
              {guide.description}
            </p>
          )}
          <div className="space-y-4 text-[var(--charcoal)] leading-relaxed">
            {paragraphs.map((para, idx) => (
              <p key={idx} className="text-base sm:text-lg">{para}</p>
            ))}
          </div>
          {guide.image && (
            <div className="mt-8">
              <img src={guide.image} alt={guide.title} className="w-full h-auto border border-[var(--sand)]" />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
