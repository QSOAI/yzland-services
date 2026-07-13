import '../globals.css';
import CookieConsent from '@/components/CookieConsent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Y&ZLand Tours – رحلات المغرب الفاخرة',
  description: 'رحلات المغرب الفاخرة: الصحراء الكبرى، المدن الإمبراطورية، شفشاون، جبال الأطلس، الجولة الكبرى لمدة 9 أيام.',
  metadataBase: new URL('https://main.yzland-travel.pages.dev'),
};

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
