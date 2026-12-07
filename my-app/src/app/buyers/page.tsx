import type { Metadata } from 'next';
export { default } from '@/views/buyers/page';
import { buyersMeta } from '@/mocks/buyersGuide';

export const metadata: Metadata = {
  title: { absolute: buyersMeta.title },
  description: buyersMeta.description,
  alternates: { canonical: '/buyers' },
  openGraph: { type: 'website', siteName: 'BW Metro Properties', url: '/buyers', title: buyersMeta.title, description: buyersMeta.description },
};
