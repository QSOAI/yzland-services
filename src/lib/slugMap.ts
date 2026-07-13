// Centralized EN ↔ FR ↔ AR slug mapping using the new localization layer.
import { getLocalizedSlug, resolveTourIdBySlug } from './localized-slugs';

export function toFrenchSlug(enSlug: string): string {
  return getLocalizedSlug(enSlug, 'fr') || enSlug;
}

export function toEnglishSlug(frSlug: string): string {
  const id = resolveTourIdBySlug('fr', frSlug);
  if (id) {
    return getLocalizedSlug(id, 'en') || frSlug;
  }
  return frSlug;
}

export function toArabicSlug(enSlug: string): string {
  return getLocalizedSlug(enSlug, 'ar') || enSlug;
}

export function toEnglishFromArabic(arSlug: string): string {
  const id = resolveTourIdBySlug('ar', arSlug);
  if (id) {
    return getLocalizedSlug(id, 'en') || arSlug;
  }
  return arSlug;
}
