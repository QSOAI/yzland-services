import { home as enHome } from '@/locales/en/home';
import { home as frHome } from '@/locales/fr/home';
import { home as arHome } from '@/locales/ar/home';

export type SupportedLocale = 'en' | 'fr' | 'ar';

export function getHomeContent(locale: SupportedLocale = 'en') {
  switch (locale) {
    case 'fr':
      return frHome;
    case 'ar':
      return arHome;
    default:
      return enHome;
  }
}

// Helper to get the locale from a pathname
export function getLocaleFromPath(pathname: string): SupportedLocale {
  if (pathname.startsWith('/fr')) return 'fr';
  if (pathname.startsWith('/ar')) return 'ar';
  return 'en';
}
