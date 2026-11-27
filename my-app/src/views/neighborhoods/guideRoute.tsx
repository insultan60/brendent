import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { neighborhoodGuides } from '@/mocks/neighborhoodsData';
import { GUIDE_CITY, guidePath } from '@/mocks/guidePaths';
import NeighborhoodGuidePage from '@/views/neighborhoods/GuidePage';

type Props = { params: Promise<{ slug: string }> };

/**
 * Route handlers for /<city>/<neighborhood>. Each city folder's [slug]/page.tsx
 * re-exports these for its own city, so a guide only resolves under the city
 * it belongs to.
 */
export function guideRoute(city: string) {
  const find = (slug: string) => (GUIDE_CITY[slug] === city ? neighborhoodGuides.find((g) => g.slug === slug) : undefined);

  return {
    generateStaticParams: () => neighborhoodGuides.filter((g) => GUIDE_CITY[g.slug] === city).map((g) => ({ slug: g.slug })),

    async generateMetadata({ params }: Props): Promise<Metadata> {
      const guide = find((await params).slug);
      if (!guide) return {};
      const url = guidePath(guide.slug);
      return {
        title: { absolute: guide.title },
        description: guide.description,
        alternates: { canonical: url },
        openGraph: { type: 'website', siteName: 'BW Metro Properties', url, title: guide.ogTitle, description: guide.ogDescription, images: [guide.hero.image] },
      };
    },

    async Page({ params }: Props) {
      const guide = find((await params).slug);
      if (!guide) notFound();
      return <NeighborhoodGuidePage guide={guide} />;
    },
  };
}
