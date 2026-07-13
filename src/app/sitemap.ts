import fs from 'fs';
import path from 'path';
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const appDir = path.join(process.cwd(), 'src/app');

function discoverStaticRoutes(directory: string, segments: string[] = []): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      if (entry.name.startsWith('[')) return [];
      return discoverStaticRoutes(path.join(directory, entry.name), [...segments, entry.name]);
    }
    return entry.name === 'page.tsx' ? [`/${segments.join('/')}`.replace(/\/$/, '') || '/'] : [];
  });
}

function discoverContentRoutes(contentDir: string, routePrefix: string): string[] {
  if (!fs.existsSync(contentDir)) return [];
  return fs.readdirSync(contentDir)
    .filter((file) => file.endsWith('.json'))
    .map((file) => JSON.parse(fs.readFileSync(path.join(contentDir, file), 'utf-8')) as { slug: string })
    .map((content) => `${routePrefix}/${content.slug}`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = discoverStaticRoutes(appDir);
  const contentRoutes = [
    ...discoverContentRoutes(path.join(process.cwd(), 'data/guides'), '/guides'),
    ...discoverContentRoutes(path.join(process.cwd(), 'data/tours'), '/tours'),
    ...discoverContentRoutes(path.join(process.cwd(), 'data/fr/guides'), '/fr/guides'),
    ...discoverContentRoutes(path.join(process.cwd(), 'data/fr/tours'), '/fr/tours'),
    ...discoverContentRoutes(path.join(process.cwd(), 'data/ar/guides'), '/ar/guides'),
    ...discoverContentRoutes(path.join(process.cwd(), 'data/ar/tours'), '/ar/tours'),
  ];

  return [...new Set([...staticRoutes, ...contentRoutes])].map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: route.includes('/guides/') ? 'monthly' : 'weekly',
    priority: route === '/' ? 1 : route.includes('/tours/') ? 0.8 : 0.6,
  }));
}
