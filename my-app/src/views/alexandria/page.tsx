'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import CtaV2 from '@/views/home-v2/components/CtaV2';
import AlexandriaHero from '@/views/alexandria/components/AlexandriaHero';
import CarlyleSection from '@/views/alexandria/components/CarlyleSection';
import AreaQuickNav from '@/views/washington/components/AreaQuickNav';
import AreaListings from '@/views/washington/components/AreaListings';
import MarketReport from '@/views/washington/components/MarketReport';
import AroundTheArea from '@/views/washington/components/AroundTheArea';
import {
  areaOptions,
  aroundCategories,
  aroundCopy,
  marketReport,
  rentalListingsLead,
} from '@/mocks/alexandriaData';
import CityHubSection from '@/views/city-hub/CityHubSection';
import { alexandriaHub } from '@/mocks/cityHubs';
import type { Listing } from '@/views/properties/types';

// Brandon's IDX listings shown on this page.
const inArea = (l: Listing) => l.city.toLowerCase() === 'alexandria';

export default function Alexandria() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <AlexandriaHero />
        <CityHubSection hub={alexandriaHub} />
        <AreaQuickNav areas={areaOptions} defaultLabel="Alexandria" />
        <AreaListings
          id="rentals"
          index="02"
          eyebrow={rentalListingsLead.eyebrow}
          titleLead={rentalListingsLead.titleLead}
          titleAccent={rentalListingsLead.titleAccent}
          text={rentalListingsLead.text}
          match={inArea}
          viewAllHref={rentalListingsLead.viewAllHref}
          variant="rent"
          tone="dark"
          areaName="Alexandria, VA"
        />
        <MarketReport data={marketReport} />
        <CarlyleSection />
        <AroundTheArea categories={aroundCategories} copy={aroundCopy} />
        <CtaV2 />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}