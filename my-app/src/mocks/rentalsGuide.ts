// Rentals page copy, from "Rentals Page Copy - BW Metro Properties" (Google
// Doc, December 2026). Targets condo, townhome and house rentals in DC,
// Arlington and Alexandria. Inside strings, [label](href) is a link and
// **text** is bold (GuideBlocks).

import { brand } from '@/mocks/homeData';

const ASSETS = 'https://assets.agentfire3.com/uploads/sites/2739/2026';

export const rentalsMeta = {
  title: 'Condos for Rent Washington DC & Arlington VA | Rental Agent',
  description:
    'Looking for condos, townhomes or houses for rent in Washington DC or Arlington? Brandon Wilson, a rental agent, helps you find, apply and move in.',
};

export const rentalsIntro = {
  index: '01',
  eyebrow: 'Your Rental Search',
  lead: true,
  paragraphs: [
    "Looking for condos for rent in Washington DC can mean a lot of scrolling, with listings that are already gone or do not match what you need. I'm Brandon Wilson, a licensed agent in Washington DC and Virginia, and I help renters find condos, townhomes and houses that fit their budget, commute and lifestyle. I also help with apartments for rent in Washington DC when a building suits you better.",
    'Tell me what you need, and I send you matches, set up tours and guide you through the application.',
  ],
  image:
    'https://readdy.ai/api/search-image?query=Stylish%20modern%20condo%20living%20room%20with%20floor%20to%20ceiling%20windows%20overlooking%20a%20city%2C%20warm%20minimalist%20furnishings%2C%20soft%20morning%20light%2C%20editorial%20interior%20photography%2C%20calm%20neutral%20palette%2C%20elegant%20and%20inviting&width=1000&height=1300&seq=rentals-condo-hub-dmv-2026&orientation=portrait',
  alt: 'A bright condo for rent in Washington DC with city views',
  actions: [
    { label: 'Get My Custom Rental List', href: '#rentals-form' },
    { label: 'Schedule a Consultation', href: brand.bookingUrl, ghost: true },
  ],
};

export const rentalsTypes = {
  id: 'dc',
  index: '02',
  eyebrow: 'Washington DC Rentals',
  title: 'Condos for Rent in Washington DC, Plus Townhomes and Houses',
  paragraphs: ['The right type of home depends on how you live. Here is what I see renters choose in the District.'],
  bullets: [
    '**Condos for rent in Washington DC.** Condo rentals often come with building amenities such as a gym, a front desk or a roof deck, and many sit close to Metro. Some buildings have rules on move-in times, pets and guests, so I check those before you apply.',
    '**Townhomes for rent in Washington DC.** A townhome gives you more space and often a small yard or patio. Many are in residential neighborhoods with street parking, so we confirm parking and permit rules.',
    '**Houses for rent in Washington DC.** Detached houses are less common in the city, and they usually rent quickly. If you want one, tell me early so I can alert you as soon as a match appears.',
  ],
  after: [
    'Neighborhood matters as much as the home. I can compare areas by commute, walkability and Metro access. See my guides to [Capitol Hill](/washington/capitol-hill), [Columbia Heights](/washington/columbia-heights), [Dupont Circle](/washington/dupont-circle) and [Georgetown](/washington/georgetown), or browse [all Washington DC neighborhoods](/washington).',
  ],
  image: `${ASSETS}/03/luxury-condo-look-from-out-side-to-inside-see-luxury-room-AUTOx1150.fit.jpg`,
  alt: 'A Washington DC condo building at dusk with rentals available',
  reverse: true,
  tone: 'white' as const,
};

export const rentalsVirginia = {
  id: 'virginia',
  index: '03',
  eyebrow: 'Arlington & Alexandria',
  title: 'Condos for Rent in Arlington VA and Houses for Rent in Alexandria',
  paragraphs: [
    'Arlington and Alexandria are popular with renters who want Metro access and a shorter commute to DC, the Pentagon or the airport.',
  ],
  bullets: [
    '**Condos for rent in Arlington, VA.** Neighborhoods such as [Clarendon](/arlington/clarendon), [Rosslyn](/arlington/rosslyn) and [Ballston](/arlington/ballston) have many condo buildings along the Orange and Silver lines. I can also help if you are searching for apartments for rent in Arlington, VA and want to compare them with condos. I check building rules, parking and fees before you apply.',
    '**Houses for rent in Alexandria, VA.** [Alexandria](/alexandria) neighborhoods like Del Ray and Old Town offer rental houses and townhomes with more space. These homes rent quickly, so I set up alerts that match your budget, bedrooms and location.',
  ],
  after: [
    'If you are relocating for military or federal work, I plan around your report date and commute. I hold the Military Relocation Professional (MRP) designation.',
  ],
  image: `${ASSETS}/03/Arlington-VA-Area-Guide-AUTOx1150.fit.jpeg`,
  alt: 'The Arlington, Virginia skyline, home to many condos for rent',
};

export const rentalsAgent = {
  id: 'rental-agent',
  index: '05',
  eyebrow: 'Rental Agent',
  title: 'Your Rental Agent and Apartment Locator in Washington DC',
  paragraphs: [
    "I don't have rentals listed with me at the moment, so I work as your rental agent and search on your behalf. Think of it as an apartment locator in Washington DC who also knows condo buildings and neighborhoods well.",
    'Here is how it works:',
  ],
  bullets: [
    '**You tell me what you need.** Budget, bedrooms, pets, parking, commute and move-in date.',
    '**I search for you.** I look across the rentals on the market, including ones that fit but are not obvious online, and send you a short list.',
    '**I set up tours.** We see the best matches in person or by video.',
    '**I guide your application.** I explain what landlords ask for and help you submit a complete, strong application.',
  ],
  after: [
    'Ask me how my fee works during your consultation, so you know it before you start. The same agent who helps you rent can later help you buy: see my [buyers page](/buyers) when you are ready.',
  ],
  image: `${ASSETS}/03/realtor1-AUTOx1150.fit.jpeg`,
  alt: 'Brandon Wilson helping renters plan their Washington DC rental search',
  tone: 'white' as const,
  actions: [{ label: 'Get My Custom Rental List', href: '#rentals-form' }],
};

export const rentalsProcess = {
  id: 'process',
  index: '06',
  eyebrow: 'Steps, Application & Deposit',
  title: 'How to Rent an Apartment in DC: Steps, Application and Security Deposit',
  intro: 'The process is simple once you know the order. Here is how I guide it.',
  steps: [
    { title: 'Set your budget and must-haves', text: 'A common rule is that rent should fit comfortably within your monthly income, and landlords often ask for proof of income well above the rent.' },
    { title: 'Search and tour', text: 'We narrow the list and see the homes that match.' },
    { title: 'Gather your documents', text: 'Most landlords ask for photo ID, proof of income or an employment letter, and rental references. Many also run a credit check.' },
    { title: 'Submit your application', text: 'I help you apply quickly, because good rentals can go fast.' },
    { title: 'Review the lease', text: 'We read the term, renewal, pet and parking terms and what happens if you move out early.' },
    { title: 'Pay the deposit and move in', text: 'Do a move-in walkthrough and photograph the condition.' },
  ],
  notes: [
    {
      title: 'DC security deposit',
      text: "In Washington DC, a security deposit is generally limited to one month's rent, and the landlord must return it within 45 days after you move out, with an itemized list of any deductions. Keep your move-in photos, because they protect you if there is a dispute. If you are moving to Virginia, deposit rules differ, so I explain what applies to the home you choose.",
    },
  ],
};

export const rentalsLandlords = {
  id: 'landlords',
  index: '07',
  eyebrow: 'For Owners & Landlords',
  title: 'Own a Home or Condo You Want to Rent Out?',
  paragraphs: [
    "If you want to lease a home or condo, I can help as your leasing agent in Washington DC. I recommend a rent based on comparable rentals, list the property, screen applicants and work with you through the lease. I have recently leased properties for clients, and I'm happy to talk through your situation.",
    'If you may sell instead, I can compare the two options for you. See my [sellers page](/sellers) for how I price and market a sale.',
  ],
  image: `${ASSETS}/03/housekeys-AUTOx1150.fit.jpg`,
  alt: 'Keys handed over for a newly leased Washington DC home',
  reverse: true,
  actions: [{ label: 'Schedule a Consultation', href: brand.bookingUrl }],
};

export const rentalsFaqs = [
  { q: 'Do you have rentals available right now?', a: "Not listed with me at the moment. I search the market for you and send matches that fit your budget, area and move-in date, so tell me what you need and I'll start looking." },
  { q: 'What is the difference between a condo rental and an apartment?', a: 'A condo is owned by an individual who rents it out, usually in a building with an association. An apartment is owned and managed by one company. Condo rentals can vary more in finishes and landlord terms, and apartments are often more standardized.' },
  { q: 'How much is a security deposit in Washington DC?', a: "It is generally limited to one month's rent. The landlord must return it within 45 days after you move out, with an itemized list of any deductions." },
  { q: 'What do I need to apply for a rental?', a: 'Most landlords ask for photo ID, proof of income or an employment letter, and references. Many run a credit check. I help you prepare so your application is ready when you find the right home.' },
  { q: 'Can you help me find a house to rent in Alexandria or a condo in Arlington?', a: "Yes. I'm licensed in Virginia as well as Washington DC. I help with condos for rent in Arlington, VA, houses for rent in Alexandria, VA, and the neighborhoods nearby." },
  { q: 'Do you help landlords lease their property?', a: 'Yes. I help you set the rent, list the property, screen applicants and complete the lease. Ask me about it during your consultation.' },
];

export const rentalsFinal = {
  title: 'Ready to Find Your Next Rental?',
  text: "Tell me your budget, your must-haves and when you need to move. I'll send you a custom rental list and walk you through every step. The consultation is free, and there is no pressure.",
  actions: [
    { label: 'Get My Custom Rental List', href: '#rentals-form' },
    { label: 'Schedule a Consultation', href: brand.bookingUrl, ghost: true },
  ],
  phone: { label: `Call ${brand.phone.replace(/^(\d{3})-/, '($1) ')}`, href: brand.phoneHref },
  closing: 'Brandon Wilson, rental agent serving Washington DC and Northern Virginia.',
  image: `${ASSETS}/03/Washington-DC-Area-guide-AUTOx1150.fit.jpg`,
};
