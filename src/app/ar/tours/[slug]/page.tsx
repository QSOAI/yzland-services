import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

interface TourData {
  slug: string;
  title: string;
  description: string;
}

const toursDir = path.join(process.cwd(), 'data/ar/tours');

function getArabicTour(slug: string): TourData | null {
  if (!fs.existsSync(toursDir)) return null;
  const files = fs.readdirSync(toursDir).filter(file => file.endsWith('.json'));
  for (const file of files) {
    const tour = JSON.parse(fs.readFileSync(path.join(toursDir, file), 'utf-8')) as TourData;
    if (tour.slug === slug) return tour;
  }
  return null;
}

export async function generateStaticParams() {
  if (!fs.existsSync(toursDir)) return [];
  const files = fs.readdirSync(toursDir).filter(file => file.endsWith('.json'));
  return files.map(file => {
    const tour = JSON.parse(fs.readFileSync(path.join(toursDir, file), 'utf-8')) as TourData;
    return { slug: tour.slug };
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = getArabicTour(slug);
  if (!tour) notFound();

  return (
    <main className="p-8">
      <h1>{tour.title}</h1>
      <p>{tour.description}</p>
    </main>
  );
}
