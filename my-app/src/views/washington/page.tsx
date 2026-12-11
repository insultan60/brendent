'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import CtaV2 from '@/views/home-v2/components/CtaV2';
import WashingtonHero from '@/views/washington/components/WashingtonHero';
import AreaQuickNav from '@/views/washington/components/AreaQuickNav';
import AreaListings from '@/views/washington/components/AreaListings';
import MarketReport from '@/views/washington/components/MarketReport';
import AroundTheArea from '@/views/washington/components/AroundTheArea';
import {
} from '@/mocks/washingtonData';
import CityHubSection, { CityHubFaq } from '@/views/city-hub/CityHubSection';
import { washingtonHub } from '@/mocks/cityHubs';
import type { Listing } from '@/views/properties/types';

// Brandon's IDX listings shown on this page.
const inArea = (l: Listing) => l.state === 'DC';

export default function Washington() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <WashingtonHero />
        <CityHubSection hub={washingtonHub} />
        <AreaQuickNav />
        <AreaListings
          id="listings"
          index="02"
          eyebrow="Brandon's Listings"
          titleLead="Active and Sold"
          titleAccent="Listings"
          text="Homes Brandon has listed and sold in Washington, DC."
          match={inArea}
          viewAllHref="/properties"
          variant="all"
          tone="dark"
        />
        <MarketReport />
        <AroundTheArea />
        <CityHubFaq hub={washingtonHub} />
        <CtaV2 />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}