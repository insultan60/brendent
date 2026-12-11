'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import CtaV2 from '@/views/home-v2/components/CtaV2';
import BethesdaHero from '@/views/bethesda/components/BethesdaHero';
import AreaQuickNav from '@/views/washington/components/AreaQuickNav';
import AreaListings from '@/views/washington/components/AreaListings';
import MarketReport from '@/views/washington/components/MarketReport';
import AroundTheArea from '@/views/washington/components/AroundTheArea';
import {
  areaOptions,
  aroundCategories,
  aroundCopy,
  marketReport,
} from '@/mocks/bethesdaData';
import CityHubSection, { CityHubFaq } from '@/views/city-hub/CityHubSection';
import { bethesdaHub } from '@/mocks/cityHubs';
import type { Listing } from '@/views/properties/types';

// Brandon's IDX listings shown on this page.
const inArea = (l: Listing) => l.city.toLowerCase() === 'bethesda';

export default function Bethesda() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <BethesdaHero />
        <CityHubSection hub={bethesdaHub} />
        <AreaQuickNav areas={areaOptions} defaultLabel="Bethesda" />
        <AreaListings
          id="listings"
          index="02"
          eyebrow="Brandon's Listings"
          titleLead="Active and Sold"
          titleAccent="Listings"
          text="Homes Brandon has listed and sold in Bethesda, MD."
          match={inArea}
          viewAllHref="/properties"
          variant="all"
          tone="dark"
          areaName="Bethesda, MD"
        />
        <MarketReport data={marketReport} />
        <AroundTheArea categories={aroundCategories} copy={aroundCopy} />
        <CtaV2 />
        <CityHubFaq hub={bethesdaHub} />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}