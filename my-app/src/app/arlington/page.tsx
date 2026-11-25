import type { Metadata } from 'next';
import { arlingtonHub as hub } from '@/mocks/cityHubs';
export { default } from '@/views/arlington/page';

export const metadata: Metadata = {
  title: { absolute: hub.meta.title },
  description: hub.meta.description,
  alternates: { canonical: '/arlington' },
  openGraph: {
    type: 'website',
    siteName: 'BW Metro Properties',
    url: '/arlington',
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
  },
};
