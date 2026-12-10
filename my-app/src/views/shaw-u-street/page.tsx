'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import CtaV2 from '@/views/home-v2/components/CtaV2';
import ShawUStreetHero from '@/views/shaw-u-street/components/ShawUStreetHero';
import DiscoverShaw from '@/views/shaw-u-street/components/DiscoverShaw';
import AreaQuickNav from '@/views/washington/components/AreaQuickNav';
import MarketReport from '@/views/washington/components/MarketReport';
import AroundTheArea from '@/views/washington/components/AroundTheArea';
import {
  areaOptions,
  aroundCategories,
  aroundCopy,
  marketReport,
} from '@/mocks/shawUStreetData';

// Shaw and the U Street corridor sit in D.C. zip codes 20001 and 20009.

export default function ShawUStreet() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <ShawUStreetHero />
        <AreaQuickNav areas={areaOptions} defaultLabel="Shaw / U Street Corridor" />
        <DiscoverShaw />
        <MarketReport data={marketReport} />
        <AroundTheArea categories={aroundCategories} copy={aroundCopy} />
        <CtaV2 />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}