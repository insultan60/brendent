'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import CtaV2 from '@/views/home-v2/components/CtaV2';
import SilverSpringHero from '@/views/silver-spring/components/SilverSpringHero';
import AreaQuickNav from '@/views/washington/components/AreaQuickNav';
import AreaListings from '@/views/washington/components/AreaListings';
import MarketReport from '@/views/washington/components/MarketReport';
import AroundTheArea from '@/views/washington/components/AroundTheArea';
import {
  areaOptions,
  aroundCategories,
  aroundCopy,
  marketReport,
} from '@/mocks/silverSpringData';
import CityHubSection, { CityHubFaq } from '@/views/city-hub/CityHubSection';
import { silverSpringHub } from '@/mocks/cityHubs';
import type { Listing } from '@/views/properties/types';

// Brandon's IDX listings shown on this page.
const inArea = (l: Listing) => l.city.toLowerCase() === 'silver spring';

export default function SilverSpring() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <SilverSpringHero />
        <CityHubSection hub={silverSpringHub} />
        <AreaQuickNav areas={areaOptions} defaultLabel="Silver Spring" />
        <AreaListings
          id="listings"
          index="02"
          eyebrow="Brandon's Listings"
          titleLead="Active and Sold"
          titleAccent="Listings"
          text="Homes Brandon has listed and sold in Silver Spring, MD."
          match={inArea}
          viewAllHref="/properties"
          variant="all"
          tone="dark"
          areaName="Silver Spring, MD"
        />
        <MarketReport data={marketReport} />
        <AroundTheArea categories={aroundCategories} copy={aroundCopy} />
        <CtaV2 />
        <CityHubFaq hub={silverSpringHub} />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}