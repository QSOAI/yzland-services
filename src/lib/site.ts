export const SITE_URL = new URL('https://main.yzland-travel.pages.dev');

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE_URL).toString();
}
