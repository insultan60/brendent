import type { Metadata } from 'next';
export { default } from '@/views/sellers/page';
import { sellersMeta } from '@/mocks/sellersGuide';

export const metadata: Metadata = {
  title: { absolute: sellersMeta.title },
  description: sellersMeta.description,
  alternates: { canonical: '/sellers' },
  openGraph: { type: 'website', siteName: 'BW Metro Properties', url: '/sellers', title: sellersMeta.title, description: sellersMeta.description },
};
