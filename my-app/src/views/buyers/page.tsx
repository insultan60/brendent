'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import ConsultSection from '@/components/feature/ConsultSection';
import { AreaCards, FaqBlock, FinalCta, SplitBlock, StepsBlock } from '@/components/feature/GuideBlocks';
import BuyersHero from '@/views/buyers/components/BuyersHero';
import StatsSection from '@/views/buyers/components/StatsSection';
import BuyerReviews from '@/views/buyers/components/BuyerReviews';
import HandpickedListings from '@/views/buyers/components/HandpickedListings';
import {
  buyersAreas,
  buyersAssistance,
  buyersFaqs,
  buyersFinal,
  buyersIntro,
  buyersOffer,
  buyersSteps,
  buyersVa,
} from '@/mocks/buyersGuide';

export default function Buyers() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <BuyersHero />
        <SplitBlock {...buyersIntro} />
        <StepsBlock {...buyersSteps} />
        <StatsSection index="03" />
        <SplitBlock {...buyersAssistance} />
        <SplitBlock {...buyersVa} />
        <SplitBlock {...buyersOffer} />
        <AreaCards {...buyersAreas} />
        <BuyerReviews index="08" />
        <HandpickedListings index="09" />
        <FaqBlock
          index="10"
          eyebrow="Buyer Questions"
          title="Buying a Home in Washington DC: Frequently Asked Questions"
          items={buyersFaqs}
        />
        <ConsultSection variant="buyer" sectionIndex="11" />
        <FinalCta {...buyersFinal} />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}
