import type { Metadata } from 'next';
import { rentalsMeta } from '@/mocks/rentalsGuide';
export { default } from '@/views/rentals/page';

export const metadata: Metadata = {
  title: { absolute: rentalsMeta.title },
  description: rentalsMeta.description,
  alternates: { canonical: '/rentals' },
  openGraph: { type: 'website', siteName: 'BW Metro Properties', url: '/rentals', title: rentalsMeta.title, description: rentalsMeta.description },
};
