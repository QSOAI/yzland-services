import HomePage from '@/components/HomePage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Y&ZLand Tours – رحلات المغرب الفاخرة',
  description: 'رحلات خاصة في المغرب مع مرشدين محليين. الصحراء، المدن الإمبراطورية، شفشاون، جبال الأطلس، الجولة الكبرى لمدة 9 أيام.',
};

export default function ArHome() {
  return <HomePage locale="ar" />;
}
