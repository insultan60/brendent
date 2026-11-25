import type { Metadata } from 'next';
import { washingtonHub as hub } from '@/mocks/cityHubs';
export { default } from '@/views/washington/page';

export const metadata: Metadata = {
  title: { absolute: hub.meta.title },
  description: hub.meta.description,
  alternates: { canonical: '/washington' },
  openGraph: {
    type: 'website',
    siteName: 'BW Metro Properties',
    url: '/washington',
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
  },
};
