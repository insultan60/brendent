import type { Metadata } from 'next';
import { alexandriaHub as hub } from '@/mocks/cityHubs';
export { default } from '@/views/alexandria/page';

export const metadata: Metadata = {
  title: { absolute: hub.meta.title },
  description: hub.meta.description,
  alternates: { canonical: '/alexandria' },
  openGraph: {
    type: 'website',
    siteName: 'BW Metro Properties',
    url: '/alexandria',
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
  },
};
