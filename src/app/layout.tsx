import './globals.css';
import Header from '@/components/Header';
import CookieConsent from '@/components/CookieConsent';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    default: 'Y&ZLand Tours – Premium Morocco Travel',
    template: '%s | Y&ZLand Tours',
  },
  description: 'Luxury Morocco tours: Sahara desert, Imperial cities, Chefchaouen, Atlas Mountains, and the 9‑Day Grand Tour.',
  metadataBase: SITE_URL,
  openGraph: {
    type: 'website',
    siteName: 'Y&ZLand Tours',
    locale: 'en_US',
    url: '/',
    title: 'Y&ZLand Tours – Premium Morocco Travel',
    description: 'Luxury Morocco tours: Sahara desert, Imperial cities, Chefchaouen, Atlas Mountains, and the 9‑Day Grand Tour.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Y&ZLand Tours – Premium Morocco Travel',
    description: 'Luxury Morocco tours: Sahara desert, Imperial cities, Chefchaouen, Atlas Mountains, and the 9‑Day Grand Tour.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        <Header />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
