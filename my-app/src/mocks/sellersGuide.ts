// Sellers page copy, from "Sellers Page Copy - BW Metro Properties" (Google
// Doc, December 2026). Targets "listing agent washington dc" and Arlington
// sellers. Inside strings, [label](href) is a link and **text** is bold.

import { brand } from '@/mocks/homeData';

const ASSETS = 'https://assets.agentfire3.com/uploads/sites/2739/2026';
const hood = (path: string) => `${ASSETS}/${path}-AUTOx1150.fit.png`;

export const sellersMeta = {
  title: 'Listing Agent Washington DC | Sell Your Home for More',
  description:
    'Selling a home in Washington DC or Arlington? Brandon Wilson prices from recent sales, markets widely and negotiates for your net. Get a free valuation.',
};

export const sellersHeroCopy = {
  eyebrow: 'Sell With BW Metro Properties',
  title: 'Listing Agent in Washington DC: Sell Your Home With a Clear Strategy',
  sub: 'I price your home from real sales, market it to qualified buyers and negotiate for the net you keep.',
  addressLabel: 'Enter your address for a free home valuation',
  cta: 'Get My Home Valuation',
  consult: { label: 'Schedule a Consultation', href: brand.bookingUrl },
};

export const sellersIntro = {
  index: '01',
  eyebrow: 'Your Listing Agent',
  lead: true,
  paragraphs: [
    "Choosing a listing agent in Washington DC is a decision about money, time and stress. I'm Brandon Wilson, and I start every listing with a plan: the right price, the right preparation and the right buyers.",
    'If you want to sell your house in Washington DC, I show you what recent nearby homes sold for, what to fix and what to skip, and how we will reach buyers.',
    "I hold the Seller Representative Specialist (SRS) designation, and I'm licensed in Washington DC, Virginia and Maryland. You work with me directly, from the first conversation to closing.",
  ],
  image: `${ASSETS}/03/realtor15-AUTOx1150.fit.jpeg`,
  alt: 'Brandon Wilson walking homeowners through their Washington DC home',
  actions: [{ label: 'Schedule a Consultation', href: brand.bookingUrl }],
};

export const sellersPricing = {
  id: 'value',
  index: '02',
  eyebrow: 'Pricing Strategy',
  title: 'Sell My House in Washington DC: Price It Right From Day One',
  paragraphs: [
    'Price is the biggest lever you have. A price set too high can leave a home sitting. A price set too low leaves money behind. I build your price from recent sales of comparable homes nearby, then adjust for condition, location, parking, outdoor space and what buyers in your neighborhood are paying for right now.',
    'You get a clear walk-through of the numbers, not a guess. We talk through your net proceeds after commission, closing costs and any repairs, so you can decide with the full picture.',
    "**Not sure what your home is worth?** I'll send a free valuation based on real nearby sales, with no automated estimate.",
  ],
  image: `${ASSETS}/03/Washington-DC-Area-guide-AUTOx1150.fit.jpg`,
  alt: 'Washington DC homes, priced from recent nearby sales',
  reverse: true,
  tone: 'white' as const,
  actions: [{ label: 'Get Your Home Valuation', href: '/home-valuation' }],
};

export const sellersMarketing = {
  id: 'marketing',
  index: '04',
  eyebrow: 'Marketing',
  title: 'Marketing That Reaches Qualified Buyers',
  paragraphs: [
    'A listing only sells at a good price when the right buyers see it. Your home goes on the MLS, where buyers and their agents search, and I support it with the pieces that make people stop scrolling.',
  ],
  bullets: [
    '**Professional photography.** Your photos are the first showing, so they need to look right on a phone screen.',
    '**A clear listing description.** I write about what makes your home work for daily life, with the details buyers ask about.',
    '**Online and social promotion.** I share your listing where local buyers and agents are looking.',
    '**Targeted outreach.** I contact buyers and agents who may already be searching for a home like yours.',
  ],
  after: ['I report back on showings and feedback, so you see how buyers respond and we can adjust the plan if needed.'],
  image: `${ASSETS}/03/luxury-condo-look-from-out-side-to-inside-see-luxury-room-AUTOx1150.fit.jpg`,
  alt: 'A Washington DC condo photographed at dusk for its listing',
};

export const sellersStaging = {
  index: '05',
  eyebrow: 'Pre-Listing Prep',
  title: 'Home Staging in Washington DC and Pre-Listing Prep',
  paragraphs: [
    'Staging helps buyers picture themselves in your home, and it often costs less than people expect. I walk through your home before we list and tell you what matters: clearing clutter, deep cleaning, fresh paint on key walls, lighting, and furniture placement that shows off the space.',
    'If your home would benefit from professional home staging in Washington DC, I connect you with staging partners and help you choose the level that fits your budget. For many homes, a few small changes make a bigger difference than a large renovation.',
    'Before we list, I also help you decide what to repair and what to leave. Some fixes raise your sale price. Others cost more than they return, and I tell you which is which.',
  ],
  image:
    'https://readdy.ai/api/search-image?query=Beautifully%20staged%20modern%20living%20room%20with%20warm%20neutral%20tones%2C%20natural%20light%20through%20large%20windows%2C%20elegant%20minimal%20furniture%2C%20styled%20shelves%20and%20coffee%20table%2C%20premium%20real%20estate%20interior%20photography%2C%20calm%20and%20inviting%20atmosphere&width=1000&height=1300&seq=sellers-staging-dmv-2026&orientation=portrait',
  alt: 'A staged living room in a Washington DC home prepared for listing photos',
  reverse: true,
  tone: 'white' as const,
};

export const sellersProcess = {
  index: '06',
  eyebrow: 'Process, Costs & Negotiation',
  title: 'Selling a House in Washington DC: Process, Costs and Negotiation',
  intro: 'Selling a house in Washington DC follows a clear path. I stay with you at every step.',
  steps: [
    { title: 'Consultation and valuation', text: 'We review your goals, timeline and the numbers.' },
    { title: 'Prepare the home', text: 'We decide on repairs, staging, cleaning and photography.' },
    { title: 'List and market', text: 'Your home goes live on the MLS with a full marketing plan.' },
    { title: 'Show and receive offers', text: 'I manage showings, feedback and every offer that comes in.' },
    { title: 'Negotiate', text: 'I compare offers on price, financing, contingencies and closing date, then negotiate the terms that protect your net.' },
    { title: 'Inspection, appraisal and closing', text: "I coordinate with the buyer's side, your title company and your lender if you have a mortgage to pay off." },
  ],
  notes: [
    {
      title: 'Costs of selling',
      text: 'Sellers typically pay agent compensation, closing and title costs, DC transfer and recordation taxes (depending on the contract), and any agreed repairs. I give you a written net proceeds estimate before we list, so you know what to expect.',
    },
    {
      title: 'Negotiation',
      text: 'The highest price is not always the best offer. A buyer with strong financing and a flexible timeline can be worth more than a higher offer that falls through. I look at the whole offer, and I negotiate on your behalf at every stage, including after the inspection.',
    },
  ],
};

export const sellersArlington = {
  index: '07',
  eyebrow: 'Arlington & Northern Virginia',
  title: 'Sell My House in Arlington and Northern Virginia',
  paragraphs: [
    'If you want to sell your house in Arlington, I bring the same plan I use in Washington DC, with local differences built in. Arlington buyers often compare homes by Metro access, commute and neighborhood, so I price and market your home against what is available nearby: [Clarendon](/arlington/clarendon), [Rosslyn](/arlington/rosslyn), [Ballston](/arlington/ballston) and the surrounding streets.',
    'Selling in Virginia has its own steps:',
  ],
  bullets: [
    '**Property disclosure.** Virginia sellers complete a residential property disclosure or disclaimer statement, and I help you choose and complete it.',
    '**Condo documents.** If you own a condo, the association provides a resale certificate to your buyer, and I help you order it early so it does not delay closing.',
    '**Local taxes and fees.** I explain what you owe in the county or city where your home sits, so there are no surprises at closing.',
  ],
  after: [
    "The same applies if you want to sell your house in Northern Virginia, including [Alexandria](/alexandria) and the nearby communities. I'm licensed in Virginia and know how the local market differs from the District. Read the [Arlington guide](/arlington) to see how I describe your area to buyers.",
  ],
  image: `${ASSETS}/03/Arlington-VA-Area-Guide-AUTOx1150.fit.jpeg`,
  alt: 'The Arlington, Virginia skyline across the Potomac at dusk',
};

export const sellersFaqs = [
  { q: 'How do I choose a listing agent in Washington DC?', a: 'Look for an agent who shows you real nearby sales, explains your net proceeds in writing and has a clear marketing plan. Ask who you will work with day to day. With me, it is always me.' },
  { q: 'What is the best time to sell a house in DC?', a: 'Spring is often the busiest season, but the best time depends on your home and your goals. A well-priced, well-prepared home can sell in any season. We look at your timeline and current local activity before we choose a date.' },
  { q: 'How much does it cost to sell a house in Washington DC?', a: 'Expect agent compensation, title and closing costs, DC transfer and recordation taxes depending on your contract, and any repairs you agree to make. I give you a written estimate of your net proceeds before we list.' },
  { q: 'Should I stage my home before selling?', a: 'Usually, yes, at least in part. Decluttering, cleaning and arranging your furniture costs little and helps buyers picture living there. I tell you which steps are worth it for your home.' },
  { q: 'How long does it take to sell a house in DC?', a: 'It varies with price, condition and the market. After an accepted offer, most closings take 30 to 60 days. I explain what to expect for your home at our first meeting.' },
  { q: 'Can you help me sell a condo or a house in Arlington?', a: "Yes. I'm licensed in Virginia as well as Washington DC. For a condo, I help you order the association documents early so your sale stays on schedule." },
  { q: 'How do I find out what my home is worth?', a: 'Request a [free home valuation](/home-valuation). I base it on recent nearby sales and send you a personal review, not an automated estimate.' },
];

export const sellersFinal = {
  title: 'Ready to Talk With a Listing Agent in Washington DC?',
  text: "Tell me about your home, your timeline and what you want from the sale. I'll show you what nearby homes have sold for and map out a plan to reach your goal. The consultation is free, and there is no pressure to list.",
  actions: [
    { label: 'Schedule a Consultation', href: brand.bookingUrl },
    { label: 'Get My Home Valuation', href: '/home-valuation', ghost: true },
  ],
  phone: { label: `Call ${brand.phone.replace(/^(\d{3})-/, '($1) ')}`, href: brand.phoneHref },
  closing: 'Brandon Wilson, listing agent serving Washington DC, Arlington and Northern Virginia.',
  image: hood('06/georgetown'),
};
