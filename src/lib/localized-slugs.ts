export type SupportedLocale = 'en' | 'fr' | 'ar';

export type TourId =
  | 'sahara-3-days'
  | 'imperial-cities'
  | 'atlas-escape'
  | 'chefchaouen-blue-pearl'
  | 'akchour-waterfalls'
  | 'marrakech-agafay'
  | 'morocco-grand-tour';

export const TOUR_IDS: TourId[] = [
  'sahara-3-days',
  'imperial-cities',
  'atlas-escape',
  'chefchaouen-blue-pearl',
  'akchour-waterfalls',
  'marrakech-agafay',
  'morocco-grand-tour',
];

const TOUR_SLUG_MAP: Record<TourId, Record<SupportedLocale, string>> = {
  'sahara-3-days': {
    en: 'sahara-3-days',
    fr: 'sahara-3-jours',
    ar: 'الصحراء-3-أيام',
  },
  'imperial-cities': {
    en: 'imperial-cities',
    fr: 'villes-imperiales',
    ar: 'المدن-الإمبراطورية',
  },
  'atlas-escape': {
    en: 'atlas-escape',
    fr: 'escapade-atlas',
    ar: 'رحلة-إلى-جبال-الأطلس',
  },
  'chefchaouen-blue-pearl': {
    en: 'chefchaouen-blue-pearl',
    fr: 'chefchaouen-perle-bleue',
    ar: 'شفشاون-اللؤلؤة-الزرقاء',
  },
  'akchour-waterfalls': {
    en: 'akchour-waterfalls',
    fr: 'akchour-cascades',
    ar: 'شلالات-أكشور',
  },
  'marrakech-agafay': {
    en: 'marrakech-agafay',
    fr: 'marrakech-agafay',
    ar: 'مراكش-أكافاي',
  },
  'morocco-grand-tour': {
    en: 'morocco-grand-tour',
    fr: 'maroc-grand-tour',
    ar: 'جولة-المغرب-الكبرى',
  },
};

const SLUG_TO_ID: Record<SupportedLocale, Record<string, TourId>> = {
  en: {},
  fr: {},
  ar: {},
};

for (const [id, slugs] of Object.entries(TOUR_SLUG_MAP) as [TourId, Record<SupportedLocale, string>][]) {
  for (const [locale, slug] of Object.entries(slugs) as [SupportedLocale, string][]) {
    SLUG_TO_ID[locale][slug] = id;
  }
}

export function getLocalizedSlug(tourId: string, locale: SupportedLocale = 'en'): string {
  const id = tourId as TourId;
  if (TOUR_SLUG_MAP[id] && TOUR_SLUG_MAP[id][locale]) {
    return TOUR_SLUG_MAP[id][locale];
  }
  return tourId;
}

export function resolveTourIdBySlug(locale: SupportedLocale, slug: string): string | undefined {
  return SLUG_TO_ID[locale]?.[slug] || undefined;
}

export function findTourIdBySlug(slug: string): string | undefined {
  for (const locale of ['en', 'fr', 'ar'] as SupportedLocale[]) {
    const id = resolveTourIdBySlug(locale, slug);
    if (id) return id;
  }
  return undefined;
}

export function getTourLocales(tourId: string): SupportedLocale[] {
  const id = tourId as TourId;
  if (TOUR_SLUG_MAP[id]) {
    return Object.keys(TOUR_SLUG_MAP[id]) as SupportedLocale[];
  }
  return ['en'];
}

export function getAllLocalizedSlugs(): Record<TourId, Record<SupportedLocale, string>> {
  return TOUR_SLUG_MAP;
}
