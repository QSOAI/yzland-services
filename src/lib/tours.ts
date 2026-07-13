import fs from 'fs';
import path from 'path';
import type { Testimonial } from './testimonials';

export interface ItineraryDay {
  day: number;
  date?: string;
  city?: string;
  title?: string;
  desc?: string;
}

export interface Departure {
  date: string;
  spots: number;
  link: string;
}

export interface TourData {
  testimonials?: Testimonial[];
  slug: string;
  title: string;
  price_from: number;
  duration: string;
  route: string[];
  highlights: string[];
  includes: string[];
  images: string[];
  cta: { whatsapp: boolean; form: boolean; payment_link: string; };
  whatsapp_message?: string;
  subtitle?: string;
  itinerary?: ItineraryDay[];
  departures?: Departure[];
}

export function getAllTours(locale: string = ''): TourData[] {
  const localeDir = locale === 'en' || locale === '' ? '' : locale;
  const dataDir = path.join(process.cwd(), 'data', localeDir, 'tours');
  if (!fs.existsSync(dataDir)) return [];
  return fs.readdirSync(dataDir)
    .filter(f => f.endsWith('.json'))
    .map(file => JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf-8')));
}

export function getTourBySlug(slug: string, locale: string = ''): TourData | null {
  return getAllTours(locale).find(t => t.slug === slug) || null;
}

export function getAllSlugs(locale: string = ''): string[] {
  return getAllTours(locale).map(t => t.slug);
}
