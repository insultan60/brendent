'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import CtaV2 from '@/views/home-v2/components/CtaV2';
import SilverSpringHero from '@/views/silver-spring/components/SilverSpringHero';
import AreaQuickNav from '@/views/washington/components/AreaQuickNav';
import AreaListings from '@/views/washington/components/AreaListings';
import MarketReport from '@/views/washington/components/MarketReport';
import SchoolsInArea from '@/views/washington/components/SchoolsInArea';
import AroundTheArea from '@/views/washington/components/AroundTheArea';
import NewsAdvice from '@/views/washington/components/NewsAdvice';
import {
  areaOptions,
  aroundCategories,
  aroundCopy,
  marketReport,
  newsCopy,
  newsPosts,
  rentalListingsLead,
  saleListingsLead,
  schoolFilters,
  schools,
  schoolsCopy,
} from '@/mocks/silverSpringData';
import CityHubSection from '@/views/city-hub/CityHubSection';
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
          id="featured-listings"
          index="02"
          eyebrow={saleListingsLead.eyebrow}
          titleLead={saleListingsLead.titleLead}
          titleAccent={saleListingsLead.titleAccent}
          text={saleListingsLead.text}
          match={inArea}
          viewAllHref={saleListingsLead.viewAllHref}
          variant="sale"
          tone="light"
          areaName="Silver Spring, MD"
        />
        <AreaListings
          id="rentals"
          index="03"
          eyebrow={rentalListingsLead.eyebrow}
          titleLead={rentalListingsLead.titleLead}
          titleAccent={rentalListingsLead.titleAccent}
          text={rentalListingsLead.text}
          match={inArea}
          viewAllHref={rentalListingsLead.viewAllHref}
          variant="rent"
          tone="dark"
          areaName="Silver Spring, MD"
        />
        <MarketReport data={marketReport} />
        <SchoolsInArea filters={schoolFilters} items={schools} copy={schoolsCopy} />
        <AroundTheArea categories={aroundCategories} copy={aroundCopy} />
        <NewsAdvice copy={newsCopy} posts={newsPosts} />
        <CtaV2 />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}