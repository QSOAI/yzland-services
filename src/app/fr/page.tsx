import HomePage from '@/components/HomePage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Y&ZLand Tours – Voyages Premium au Maroc',
  description: 'Circuits privés artisanaux au Maroc. Désert du Sahara, villes impériales, Chefchaouen, montagnes de l\'Atlas et Grand Tour de 9 jours. Opérateur local agréé.',
};

export default function FrHome() {
  return <HomePage locale="fr" />;
}
