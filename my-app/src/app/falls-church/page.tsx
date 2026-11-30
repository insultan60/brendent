import type { Metadata } from 'next';
export { default } from '@/views/falls-church/page';

export const metadata: Metadata = {
  title: 'Falls Church, VA Homes for Sale & Neighborhood Guide',
  description:
    'Explore Falls Church, Virginia: homes for sale, rentals, schools, market trends and local advice from DMV Realtor Brandon Wilson.',
  // Outside the silo plan (Nov 2026): live for visitors, hidden from search.
  robots: { index: false, follow: true },
  alternates: { canonical: '/falls-church' },
  openGraph: { type: 'website', siteName: 'BW Metro Properties', url: '/falls-church', title: 'Falls Church, VA Homes for Sale & Neighborhood Guide', description: 'Explore Falls Church, Virginia: homes for sale, rentals, schools, market trends and local advice from DMV Realtor Brandon Wilson.' },
};
