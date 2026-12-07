'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import ConsultSection from '@/components/feature/ConsultSection';
import { FaqBlock, FinalCta, SplitBlock, StepsBlock } from '@/components/feature/GuideBlocks';
import SellersHero from '@/views/sellers/components/SellersHero';
import SellContactButton from '@/views/sellers/components/SellContactButton';
import SellerStats from '@/views/sellers/components/SellerStats';
import SellerReviews from '@/views/sellers/components/SellerReviews';
import {
  sellersArlington,
  sellersFaqs,
  sellersFinal,
  sellersIntro,
  sellersMarketing,
  sellersPricing,
  sellersProcess,
  sellersStaging,
} from '@/mocks/sellersGuide';

export default function Sellers() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <SellersHero />
        <SplitBlock {...sellersIntro} />
        <SplitBlock {...sellersPricing} />
        <SellerStats index="03" />
        <SplitBlock {...sellersMarketing} />
        <SplitBlock {...sellersStaging} />
        <StepsBlock {...sellersProcess} />
        <SplitBlock {...sellersArlington} />
        <SellerReviews index="08" />
        <FaqBlock
          index="09"
          eyebrow="Seller Questions"
          title="Selling Your Home in Washington DC: Frequently Asked Questions"
          items={sellersFaqs}
        />
        <ConsultSection variant="seller" sectionIndex="10" />
        <FinalCta {...sellersFinal} />
      </main>
      <FooterV2 linkBase="/" />
      <SellContactButton />
    </div>
  );
}
