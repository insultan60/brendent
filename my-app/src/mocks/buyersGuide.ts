// Buyers page copy, from "Buyers Page Copy - BW Metro Properties" (Google Doc,
// December 2026). Targets first-time and VA loan buyers in Washington DC.
// Inside strings, [label](href) is a link and **text** is bold (GuideBlocks).

import { brand } from '@/mocks/homeData';

const ASSETS = 'https://assets.agentfire3.com/uploads/sites/2739/2026';

export const buyersMeta = {
  title: 'First Time Home Buyer Washington DC | VA Loan Realtor',
  description:
    'Buying your first home in Washington DC, or using a VA loan? Brandon Wilson guides you from pre-approval to closing day. Book a free consultation.',
};

export const buyersHeroCopy = {
  eyebrow: 'First-Time & VA Loan Buyers',
  sub: 'From pre-approval to closing day, you get one agent and one plan.',
  actions: [
    { label: 'Schedule a Consultation', href: brand.bookingUrl },
    { label: 'Start Your Home Search', href: '/vip-home-search', ghost: true },
  ],
};

export const buyersIntro = {
  index: '01',
  eyebrow: 'Your Buyer’s Agent',
  lead: true,
  paragraphs: [
    'If you are a first time home buyer in Washington DC, the process can feel like a lot. There is pre-approval, offers, inspections, condo paperwork and a closing date that can shift.',
    "I'm Brandon Wilson, and I build a plan around your budget, timeline and neighborhood before we tour a single home. Buying a house in Washington DC goes best when you always know the next step.",
    "I also help buyers across Northern Virginia, and I hold the Military Relocation Professional (MRP) and Accredited Buyer's Representative (ABR) designations. If you are using a VA loan, I know how it changes your search and your offer.",
  ],
  image: `${ASSETS}/03/realtor1-AUTOx1150.fit.jpeg`,
  alt: 'Brandon Wilson planning a home purchase with first-time buyers in Washington DC',
  actions: [{ label: 'Schedule a Consultation', href: brand.bookingUrl }],
};

export const buyersSteps = {
  id: 'guide',
  index: '02',
  eyebrow: 'From First Call to Closing Day',
  title: 'How to Buy a House in DC: Your Plan From First Call to Closing Day',
  intro: 'Every purchase follows the same path. What changes is how well you are prepared for each step. Here is how I run it with you.',
  steps: [
    { title: 'Plan together', text: 'We talk through your goals, budget, timeline and the neighborhoods that fit your daily life. You leave with a written plan, not a pile of listings.' },
    { title: 'Get mortgage pre-approval in DC', text: 'A pre-approval letter shows sellers you are serious and tells you what you can comfortably spend. I introduce you to trusted lenders, including lenders who know VA loans.' },
    { title: 'Search with a plan', text: 'I set up a [VIP Home Search](/vip-home-search) so new matches reach you quickly. We tour homes and compare them against your must-haves.' },
    { title: 'Write a strong offer', text: 'I price the offer from recent nearby sales, then negotiate the terms that matter: price, inspection rights, financing timing and closing date.' },
    { title: 'Handle inspection, appraisal and paperwork', text: 'I coordinate your inspector, lender and title company. For condos, I review the association documents with you before your contingency period ends.' },
    { title: 'Close with confidence', text: 'We do the final walkthrough, confirm your numbers and get you to the closing table.' },
  ],
  notes: [
    {
      title: 'Closing costs in Washington DC',
      text: 'They include lender fees, title and settlement charges, and DC transfer and recordation taxes. Who pays which cost depends on local custom and your contract, and some first-time buyers qualify for reduced taxes. I give you a written estimate before you make an offer, so closing day holds no surprises.',
    },
  ],
};

export const buyersAssistance = {
  index: '04',
  eyebrow: 'Help With Your Down Payment',
  title: 'DC Down Payment Assistance and First-Time Home Buyer Programs',
  paragraphs: [
    'Many first time home buyers in Washington DC never ask about help, and the District has several options. The Home Purchase Assistance Program (HPAP), run by the DC Department of Housing and Community Development, can provide down payment and closing cost help to eligible first-time buyers. Eligibility depends on income, household size and homebuyer education, and the rules change, so I confirm the current limits with you before we plan around them.',
    'These are the first time home buyer programs in DC I check with every buyer:',
  ],
  bullets: [
    '**Down payment assistance.** HPAP and other District programs, if your income and household qualify.',
    '**Low down payment loans.** Lenders offer loans that need far less than 20 percent down, and I connect you with ones who know DC condos and row houses.',
    '**Homestead deduction.** If you live in the home, you may qualify for a lower DC property tax bill.',
    '**Homebuyer education.** Some programs require a class, so we schedule it early.',
  ],
  after: ['Assistance programs have steps and deadlines. I look at them at the start of your search, so they support your offer instead of slowing it down.'],
  image: `${ASSETS}/03/housekeys-AUTOx1150.fit.jpg`,
  alt: 'First-time home buyers receiving the keys to their Washington DC home',
  tone: 'white' as const,
};

export const buyersVa = {
  index: '05',
  eyebrow: 'Military, Veteran & Federal Buyers',
  title: 'VA Loan Realtor for Military, Veteran and Federal Buyers',
  paragraphs: [
    'A VA loan can let eligible service members and veterans buy with little or no down payment and no monthly mortgage insurance. It also comes with rules that affect which homes you can buy and how your offer is written. As a VA loan realtor with the Military Relocation Professional (MRP) designation, I plan for those rules from the first day of your search.',
    'Here is what I help with if you are buying with a VA loan in Washington DC or Northern Virginia:',
  ],
  bullets: [
    '**Offer strategy.** Some sellers worry about VA appraisals and repair requirements. I write offers that address those concerns and still protect you.',
    '**Property requirements.** The home has to meet VA minimum property standards, so we screen for issues before you fall in love with a house.',
    '**PCS timelines.** If you have orders, I build the search and closing around your report date.',
    '**Lender introductions.** I connect you with lenders who close VA loans every month.',
  ],
  after: [
    "**VA loan condo requirements.** If you want a condo, the building generally has to be approved by the VA. I check a building's status before we tour, so you don't spend weeks on a unit that cannot be financed. Approval lists change, so I confirm it again before your offer.",
    'Federal employees and contractors moving to the area get the same planning, with your commute and work schedule built into the search.',
  ],
  image: `${ASSETS}/06/va-loan-blog-header-1-AUTOx1150.fit.png`,
  alt: 'House keys and an American flag outside a Washington DC home, for VA loan buyers',
  reverse: true,
};

export const buyersOffer = {
  index: '06',
  eyebrow: 'Strategy & Negotiation',
  title: 'Win the Right Home With a Strong Offer',
  paragraphs: [
    'A good offer is more than the highest price. I compare your target home with recent nearby sales, then shape the terms around what the seller values: a clean financing timeline, a reasonable inspection window and a closing date that works for both sides. You know your walk-away number before we write anything, and I negotiate to protect it.',
  ],
  image: `${ASSETS}/04/123-1.jpg`,
  alt: 'The front door of a Washington DC home, representing a strong offer strategy',
  tone: 'white' as const,
  actions: [{ label: 'Get Expert Guidance', href: brand.bookingUrl }],
};

const hood = (path: string) => `${ASSETS}/${path}-AUTOx700.fit.png`;

export const buyersAreas = {
  index: '07',
  eyebrow: 'Where to Buy',
  title: 'Best Neighborhoods to Buy in DC',
  intro:
    'The right neighborhood changes how you live more than the house does. These are the guides most buyers start with. Each one covers home types, transit, rules and what daily life is like.',
  cards: [
    { name: 'Georgetown', text: 'Historic row houses and condos near the waterfront.', href: '/washington/georgetown', image: hood('06/georgetown') },
    { name: 'Capitol Hill', text: 'Row houses, Eastern Market and Metro access.', href: '/washington/capitol-hill', image: hood('07/capitol-hill-1') },
    { name: 'Columbia Heights', text: 'A busy Metro-served neighborhood with a mix of condos and row houses.', href: '/washington/columbia-heights', image: hood('06/columbia-heights-1') },
    { name: 'Dupont Circle', text: 'Condos and historic buildings close to the Red Line.', href: '/washington/dupont-circle', image: hood('06/dupont-circle') },
  ],
  after: [
    'Looking beyond the District? Browse [Arlington](/arlington), [Alexandria](/alexandria) or [all neighborhoods](/neighborhoods). If you already know the home type you want, see [homes for sale in Washington DC](/washington), including [condos for sale in Washington DC](/washington) and [townhomes for sale in Washington DC](/washington). If you are buying a house in Northern Virginia, I run the same plan there.',
  ],
};

export const buyersFaqs = [
  { q: 'How much do I need to buy a house in Washington DC?', a: 'You need money for a down payment, closing costs and inspection fees. The down payment ranges from nothing with a VA loan to a larger share with other loans. Closing costs are often a few percent of the purchase price. I give you a written estimate before you make an offer.' },
  { q: 'Can a first time home buyer in Washington DC get help with the down payment?', a: "Yes, if you qualify. The District's Home Purchase Assistance Program (HPAP) helps eligible first-time buyers with down payment and closing costs. Income and household rules apply, so we check your eligibility early." },
  { q: 'How long does it take to buy a house in DC?', a: 'After your offer is accepted, most closings take 30 to 60 days, depending on your loan and the inspection. Searching for the right home takes as long as your criteria and the market require.' },
  { q: 'Do I need mortgage pre-approval before I tour homes?', a: 'It is not required to look at homes, but I recommend it before you tour seriously. Sellers expect a pre-approval letter with an offer, and it keeps you inside a comfortable budget.' },
  { q: 'Can I use a VA loan to buy a condo in Washington DC?', a: "Yes, if the condo building is approved by the VA. I check the building's status before we tour and confirm it again before you make an offer." },
  { q: 'Do you help with buying a house in Northern Virginia?', a: 'Yes. I am licensed in Virginia as well as Washington DC, and I use the same plan for buyers in Arlington, Alexandria and nearby areas.' },
  { q: "Are there fees to work with you as a buyer's agent?", a: 'We discuss agent compensation and sign a written agreement before we tour homes, so you know how it works up front. Ask me during your consultation and I walk you through it.' },
];

export const buyersFinal = {
  title: 'Ready to Plan Your Purchase?',
  text: "Whether you are a first time home buyer in Washington DC or a VA loan buyer on orders, the first step is a conversation. Tell me your budget, timeline and the neighborhoods you like, and I'll map your next steps. The consultation is free, and there is no pressure to commit.",
  actions: [{ label: 'Schedule a Consultation', href: brand.bookingUrl }],
  phone: { label: `Call ${brand.phone.replace(/^(\d{3})-/, '($1) ')}`, href: brand.phoneHref },
  closing: "Brandon Wilson, VA loan realtor and buyer's agent serving Washington DC and Northern Virginia.",
  image: `${ASSETS}/03/Washington-DC-Area-guide-AUTOx1150.fit.jpg`,
};
