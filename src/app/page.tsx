import HomePage from '@/components/HomePage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Y&ZLand Tours – Premium Morocco Travel',
  description: 'Handcrafted private tours in Morocco. Sahara desert, Imperial cities, Chefchaouen, Atlas Mountains and a 9‑Day Grand Tour. Licensed local operator.',
};

export default function Home() {
  return <HomePage locale="en" />;
}
