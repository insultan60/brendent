'use client';

import { useReveal } from '@/hooks/useReveal';
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import { FaqBlock, FinalCta, SplitBlock, StepsBlock } from '@/components/feature/GuideBlocks';
import RentalsHero from '@/views/rentals/components/RentalsHero';
import RentalListings from '@/views/rentals/components/RentalListings';
import RentalsContactSection from '@/views/rentals/components/RentalsContactSection';
import {
  rentalsAgent,
  rentalsFaqs,
  rentalsFinal,
  rentalsIntro,
  rentalsLandlords,
  rentalsProcess,
  rentalsTypes,
  rentalsVirginia,
} from '@/mocks/rentalsGuide';

export default function Rentals() {
  useReveal();

  return (
    <div className="min-h-screen bg-background-100">
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <RentalsHero />
        <SplitBlock {...rentalsIntro} />
        <SplitBlock {...rentalsTypes} />
        <SplitBlock {...rentalsVirginia} />
        <RentalListings index="04" />
        <SplitBlock {...rentalsAgent} />
        <StepsBlock {...rentalsProcess} />
        <SplitBlock {...rentalsLandlords} />
        <FaqBlock
          index="08"
          eyebrow="Renter Questions"
          title="Renting in Washington DC and Arlington: Frequently Asked Questions"
          items={rentalsFaqs}
        />
        <RentalsContactSection index="09" />
        <FinalCta {...rentalsFinal} />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}
