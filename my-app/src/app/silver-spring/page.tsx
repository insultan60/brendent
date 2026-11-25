import type { Metadata } from 'next';
import { silverSpringHub as hub } from '@/mocks/cityHubs';
export { default } from '@/views/silver-spring/page';

export const metadata: Metadata = {
  title: { absolute: hub.meta.title },
  description: hub.meta.description,
  alternates: { canonical: '/silver-spring' },
  openGraph: {
    type: 'website',
    siteName: 'BW Metro Properties',
    url: '/silver-spring',
    title: hub.meta.ogTitle,
    description: hub.meta.ogDescription,
  },
};
