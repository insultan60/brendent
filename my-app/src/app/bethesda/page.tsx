import type { Metadata } from 'next';
import { bethesdaHub as hub } from '@/mocks/cityHubs';
export { default } from '@/views/bethesda/page';

export const metadata: Metadata = {
  title: { absolute: hub.meta.title },
  description: hub.meta.description,
  alternates: { canonical: '/bethesda' },
  openGraph: {
    type: 'website',
    siteName: 'BW Metro Properties',
    url: '/bethesda',
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
  },
};
