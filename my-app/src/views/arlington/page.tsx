'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import CtaV2 from '@/views/home-v2/components/CtaV2';
import ArlingtonHero from '@/views/arlington/components/ArlingtonHero';
import AreaQuickNav from '@/views/washington/components/AreaQuickNav';
import AreaListings from '@/views/washington/components/AreaListings';
import MarketReport from '@/views/washington/components/MarketReport';
import AroundTheArea from '@/views/washington/components/AroundTheArea';
import {
  areaOptions,
  aroundCategories,
  aroundCopy,
  marketReport,
} from '@/mocks/arlingtonData';
import CityHubSection, { CityHubFaq } from '@/views/city-hub/CityHubSection';
import { arlingtonHub } from '@/mocks/cityHubs';
import type { Listing } from '@/views/properties/types';

// Brandon's IDX listings shown on this page.
const inArea = (l: Listing) => l.city.toLowerCase() === 'arlington';

export default function Arlington() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <ArlingtonHero />
        <CityHubSection hub={arlingtonHub} />
        <AreaQuickNav areas={areaOptions} defaultLabel="Arlington" />
        <AreaListings
          id="listings"
          index="02"
          eyebrow="Brandon's Listings"
          titleLead="Active and Sold"
          titleAccent="Listings"
          text="Homes Brandon has listed and sold in Arlington, VA."
          match={inArea}
          viewAllHref="/properties"
          variant="all"
          tone="dark"
          areaName="Arlington, VA"
        />
        <MarketReport data={marketReport} />
        <AroundTheArea categories={aroundCategories} copy={aroundCopy} />
        <CtaV2 />
        <CityHubFaq hub={arlingtonHub} />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}