import { guidePath } from './guidePaths';
/**
 * City hub copy (November 2026 briefs) for /washington, /arlington,
 * /alexandria, /bethesda and /silver-spring. Rendered by
 * views/city-hub/CityHubSection between the hero and the template modules.
 *
 * Inline links use [text](/path). Placeholders the briefs leave for Brandon
 * (real deal examples, "last updated", unsourced stats) are left out.
 */

export type HubLink = { name: string; href: string };

export type CityHub = {
  slug: string;
  meta: { title: string; description: string; ogTitle: string; ogDescription: string };
  hero: { lead: string; accent: string; text: string; alt: string };
  intro: string;
  glance: { title: string; items: { label: string; value: string }[] };
  hoods: { title: string; intro: string; items: (HubLink & { text: string })[] };
  also?: { title: string; paragraphs: string[] };
  choose?: { title: string; intro: string; rows: { want: string; start: HubLink[] }[] };
  know: { title: string; items: { title: string; text: string }[] };
  around: { title: string; paragraphs: string[] };
  market: { title: string; text: string; cta: string };
  experience: { title: string; paragraphs: string[] };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string; button: string };
};

const MD_COSTS = { title: 'Maryland costs', text: 'Taxes and closing costs differ between DC, Virginia and Maryland. Brandon explains the differences up front, and his Maryland license covers the purchase.' };
const MD_FIRST = { title: 'First-time buyers', text: 'Maryland has its own assistance through the Maryland Mortgage Program. Eligibility rules and funding change often, so confirm current terms with a participating lender.' };
const MD_FAQ_FIRST = { q: 'What help is there for first-time buyers in Maryland?', a: 'The Maryland Mortgage Program offers assistance for eligible buyers. Income limits and funding change often, so confirm current terms with a participating lender.' };
const WALK = 'Measure the walk from the home you like to the station you would use. Metro lines and service patterns change, so confirm routes on the WMATA site.';

const h = (name: string, slug: string): HubLink => ({ name, href: guidePath(slug) });

export const washingtonHub: CityHub = {
  slug: 'washington',
  meta: {
    title: 'Washington DC Homes for Sale | Washington DC Guide',
    description: 'Washington DC homes for sale by neighborhood. Compare 19 DC areas by home type, Metro access and local rules, then talk with Brandon Wilson.',
    ogTitle: 'Washington, DC Homes for Sale and Neighborhood Guide',
    ogDescription: 'Compare 19 DC neighborhoods by home type, Metro access and local rules, with a licensed DC Realtor.',
  },
  hero: {
    lead: 'Washington, DC Homes for Sale',
    accent: 'and Neighborhood Guide',
    text: 'Washington, DC is a city of distinct neighborhoods, and the one you choose shapes your commute, the type of home you can afford and the rules that apply to it. This guide covers Washington DC homes for sale across 19 neighborhoods, from Georgetown and Capitol Hill to Spring Valley and Navy Yard.',
    alt: 'The Washington DC skyline and monuments at dusk',
  },
  intro: 'Start with the neighborhood list below. If you are still deciding, the sections after it explain how to choose by home type, what to check before you buy and how Metro access varies across the city.',
  glance: {
    title: 'Washington DC at a Glance',
    items: [
      { label: 'City', value: 'Washington, DC (8 wards)' },
      { label: 'Metro', value: 'Six lines. Station access varies a lot by neighborhood' },
      { label: 'Typical homes', value: 'Row houses, condos and co-ops, and detached houses in the northwest' },
      { label: 'Rules to know', value: 'Historic districts, Residential Parking Permit zones, DC homestead deduction for owner-occupants' },
      { label: 'First-time buyer help', value: 'Home Purchase Assistance Program (HPAP). Confirm current terms with a participating lender' },
      { label: 'Neighborhood guides', value: '19 live pages, listed below' },
    ],
  },
  hoods: {
    title: 'Best Neighborhoods in Washington DC for Your Plan',
    intro: 'Each guide below covers landmarks, home types, getting around and the questions buyers ask most, with live listings. The list starts with the areas buyers search for most.',
    items: [
      { ...h('Georgetown', 'georgetown'), text: 'Federal-style townhomes, the C&O Canal and the M Street shopping corridor. No Metro station in the neighborhood.' },
      { ...h('Capitol Hill', 'capitol-hill'), text: 'Brick row houses, Eastern Market and Barracks Row near four Metro stations.' },
      { ...h('Columbia Heights', 'columbia-heights'), text: 'Row houses and condos beside the Green and Yellow Line station.' },
      { ...h('Dupont Circle', 'dupont-circle'), text: 'Converted row-house condos around the Red Line station.' },
      { ...h('Kalorama', 'kalorama'), text: 'Two neighborhoods under one name: row houses and apartments in the Triangle, larger houses and embassies in Sheridan-Kalorama.' },
      { ...h('Adams Morgan', 'adams-morgan'), text: 'Pre-war apartments and row houses along 18th Street.' },
      { ...h('Palisades', 'palisades'), text: 'A long, narrow strip along the Potomac, mostly single-family homes.' },
      { ...h('Spring Valley', 'spring-valley'), text: 'Custom houses on curving streets beside American University.' },
      { ...h('Chevy Chase DC', 'chevy-chase-dc'), text: 'Houses and Connecticut Avenue apartments on the Maryland line, separate from Chevy Chase, Maryland.' },
      { ...h('Logan Circle', 'logan-circle'), text: 'Victorian row houses around a park, with restaurants along 14th Street.' },
      { ...h('Foxhall', 'foxhall'), text: 'Tudor Revival rowhouses in a planned village near Georgetown.' },
      { ...h('Cleveland Park', 'cleveland-park'), text: 'Victorian houses, a historic Connecticut Avenue strip and a Red Line stop.' },
      { ...h('Navy Yard', 'navy-yard'), text: 'Newer condo buildings near Nationals Park and the Anacostia riverfront.' },
      { ...h('Mount Pleasant', 'mount-pleasant'), text: 'Row houses and small apartment buildings beside Rock Creek Park, north of Adams Morgan.' },
      { ...h('West End / Foggy Bottom', 'west-end-foggy-bottom'), text: 'Condo and apartment buildings near George Washington University and the Foggy Bottom-GWU station.' },
      { ...h('Friendship Heights', 'friendship-heights-dc'), text: 'High-rise condos and shops at the Maryland line, with a Red Line station.' },
      { ...h('Shaw / U Street', 'shaw-u-street'), text: 'Row houses and newer condos near the Green and Yellow lines.' },
      { ...h('Woodley Park', 'woodley-park'), text: 'Row houses and apartment buildings by the National Zoo and the Red Line.' },
      { ...h('Forest Hills', 'forest-hills'), text: 'Larger houses in upper Northwest near Rock Creek Park and Connecticut Avenue.' },
    ],
  },
  choose: {
    title: 'How to Choose a DC Neighborhood by Home Type',
    intro: 'No single neighborhood suits every buyer. Start with the home you want, then narrow by commute.',
    rows: [
      { want: 'A row house', start: [h('Capitol Hill', 'capitol-hill'), h('Logan Circle', 'logan-circle'), h('Columbia Heights', 'columbia-heights'), h('Shaw / U Street', 'shaw-u-street'), h('Mount Pleasant', 'mount-pleasant')] },
      { want: 'A condo close to Metro', start: [h('Dupont Circle', 'dupont-circle'), h('Navy Yard', 'navy-yard'), h('West End / Foggy Bottom', 'west-end-foggy-bottom'), h('Friendship Heights', 'friendship-heights-dc')] },
      { want: 'A Red Line commute', start: [h('Dupont Circle', 'dupont-circle'), h('Woodley Park', 'woodley-park'), h('Cleveland Park', 'cleveland-park'), h('Friendship Heights', 'friendship-heights-dc')] },
      { want: 'A historic townhome or period house', start: [h('Georgetown', 'georgetown'), h('Foxhall', 'foxhall'), h('Cleveland Park', 'cleveland-park'), h('Kalorama', 'kalorama')] },
      { want: 'A detached house with more space', start: [h('Palisades', 'palisades'), h('Spring Valley', 'spring-valley'), h('Chevy Chase DC', 'chevy-chase-dc'), h('Forest Hills', 'forest-hills')] },
      { want: 'Restaurants and nightlife nearby', start: [h('Adams Morgan', 'adams-morgan'), h('Shaw / U Street', 'shaw-u-street'), h('Logan Circle', 'logan-circle'), h('Dupont Circle', 'dupont-circle')] },
    ],
  },
  know: {
    title: 'What to Know Before You Buy in Washington DC',
    items: [
      { title: 'Historic districts', text: 'Large parts of the city sit inside historic districts, including areas covered by our [Georgetown](/washington/georgetown), [Capitol Hill](/washington/capitol-hill), [Kalorama](/washington/kalorama) and [Foxhall](/washington/foxhall) guides. Exterior work that shows from the street, such as windows, additions and demolition, usually goes through review by DC’s Historic Preservation Office. Interior work generally does not, but building permits still apply. Ask which district covers the address before you plan a project.' },
      { title: 'Parking', text: 'DC’s Residential Parking Permit program covers most residential blocks, and the rules differ by zone. If a home has no garage or parking pad, check the zone and the block before you commit.' },
      { title: 'Condos and co-ops', text: 'A condo buyer owns the unit. A co-op buyer owns shares in a corporation that owns the building, and the board usually approves buyers. Financing and monthly costs differ, so read the building documents and ask early about fees, reserves and special assessments.' },
      { title: 'Taxes and first-time buyer help', text: 'DC offers a homestead deduction for owner-occupants, and the Home Purchase Assistance Program (HPAP) may help some first-time buyers. Income limits and funding change often, so confirm current terms with the DC Office of Tax and Revenue and a participating lender.' },
      { title: 'VA loans', text: 'A VA loan works in DC, and a condo building needs VA approval. Brandon checks a building’s status before you tour. See the [buyer guide](/buyers).' },
    ],
  },
  around: {
    title: 'Getting Around Washington DC',
    paragraphs: [
      'Metro has six lines, and the stations you can reach shape your commute. Capitol Hill is served by four stations. Dupont Circle, Columbia Heights, Navy Yard and Cleveland Park each have a station in or at the edge of the neighborhood.',
      'Georgetown, Logan Circle, Adams Morgan, Kalorama, Foxhall, Palisades and Spring Valley have no station of their own, so a bus, a bike or a walk is part of the trip. Check the real walk from any address before you commit. Metro lines and service patterns change, so confirm routes on the WMATA site.',
    ],
  },
  market: {
    title: 'Washington DC Real Estate Market',
    text: 'Washington DC real estate varies by block, building and condition more than by neighborhood name. A one-bedroom condo and a renovated row house can sit a few blocks apart and sell for very different prices, and a detached house in the northwest follows a different market again. A citywide median hides those gaps, so Brandon pulls numbers for your block and property type.',
    cta: 'Request a Washington DC Price Check',
  },
  experience: {
    title: 'Brandon’s Washington DC Experience',
    paragraphs: [
      'Brandon Wilson is licensed in DC, Virginia and Maryland. The closings listed on this site include condos and houses across Northwest and Northeast DC. See [recently sold homes](/recently-sold).',
      'Comparing DC with the suburbs? See our guides to [Arlington](/arlington) and [Alexandria](/alexandria) across the Potomac, and [Bethesda](/bethesda) and [Silver Spring](/silver-spring) to the north.',
    ],
  },
  faqTitle: 'Washington DC FAQ',
  faqs: [
    { q: 'Which DC neighborhoods have no Metro station?', a: 'Georgetown, Logan Circle, Adams Morgan, Kalorama, Foxhall, Palisades and Spring Valley have no station inside the neighborhood. Each guide names the closest station and the usual way to reach it.' },
    { q: 'How do historic districts affect buying a DC house?', a: 'Exterior changes that the public can see usually need review by DC’s Historic Preservation Office. Interior work generally does not, though permits still apply. Ask which district covers the address before you plan windows, an addition or a new roofline.' },
    { q: 'What help is there for first-time buyers in DC?', a: 'DC runs the Home Purchase Assistance Program (HPAP), and the city also offers a homestead deduction to owner-occupants. Eligibility rules, income limits and funding change often, so confirm current terms with a participating lender.' },
    { q: 'What is the difference between a condo and a co-op in DC?', a: 'A condo buyer owns the unit itself. A co-op buyer owns shares in the corporation that owns the building and usually needs board approval. Lenders, fees and rules differ, so read the documents before you make an offer.' },
  ],
  cta: {
    title: 'Ready to Look at Washington DC Homes for Sale?',
    text: 'Tell Brandon your budget, your commute and the home type you want. He will narrow the neighborhoods, set up tours and flag the rules that apply to each home. Call 202-998-4593 or send a message to get started.',
    button: 'Search Washington DC Homes',
  },
};

export const arlingtonHub: CityHub = {
  slug: 'arlington',
  meta: {
    title: 'Arlington VA Homes for Sale | Arlington VA Guide',
    description: 'Arlington VA homes for sale along the Metro corridors. Compare Clarendon, Rosslyn, Ballston, National Landing and Shirlington with Brandon Wilson.',
    ogTitle: 'Arlington, VA Homes for Sale and Neighborhood Guide',
    ogDescription: 'Clarendon, Rosslyn, Ballston, National Landing and Shirlington compared, with a licensed Virginia Realtor.',
  },
  hero: {
    lead: 'Arlington, VA Homes for Sale',
    accent: 'and Neighborhood Guide',
    text: 'Arlington, Virginia sits across the Potomac from DC and is built around its Metro stops. Two corridors shape the county: the Orange and Silver lines through Rosslyn, Clarendon and Ballston, and the Blue and Yellow lines through National Landing, close to Reagan National Airport.',
    alt: 'The Arlington, Virginia skyline and Potomac riverfront at dusk',
  },
  intro: 'This guide covers Arlington VA homes for sale and links to the neighborhood guides, so you can compare areas by home type and commute.',
  glance: {
    title: 'Arlington at a Glance',
    items: [
      { label: 'Jurisdiction', value: 'Arlington County, Virginia. There are no separate cities or towns inside the county' },
      { label: 'Metro', value: 'Orange and Silver lines (Rosslyn, Clarendon, Ballston). Blue and Yellow lines (National Landing). Rosslyn also has the Blue Line' },
      { label: 'Typical homes', value: 'Condos and townhomes near the stations, with detached houses on residential streets between them' },
      { label: 'Rules to know', value: 'Arlington County taxes and zoning, and Arlington Public Schools assignment by address' },
      { label: 'Neighborhood guides', value: 'Five live pages, listed below' },
    ],
  },
  hoods: {
    title: 'Arlington Neighborhoods',
    intro: 'Each guide covers home types, getting around and the questions buyers ask most, with live listings.',
    items: [
      { ...h('Clarendon', 'clarendon'), text: 'Condos and townhomes along the Wilson Boulevard corridor, with the Clarendon station (Orange, Silver).' },
      { ...h('National Landing', 'national-landing'), text: 'Crystal City and Pentagon City condos beside the Blue and Yellow lines, close to Reagan National Airport.' },
      { ...h('Rosslyn', 'rosslyn'), text: 'High-rise condos with views across the Potomac, at the Key Bridge, on the Blue, Orange and Silver lines.' },
      { ...h('Ballston', 'ballston'), text: 'Condos near Ballston Quarter and the Ballston-MU station (Orange, Silver).' },
      { ...h('Shirlington', 'shirlington'), text: 'A village-style center of shops and restaurants with no Metro station of its own.' },
    ],
  },
  choose: {
    title: 'Choosing an Arlington Neighborhood',
    intro: 'Start with how you want to commute, then pick the home type.',
    rows: [
      { want: 'A condo within walking distance of Metro', start: [h('Rosslyn', 'rosslyn'), h('Clarendon', 'clarendon'), h('Ballston', 'ballston'), h('National Landing', 'national-landing')] },
      { want: 'A townhome near a station', start: [h('Clarendon', 'clarendon')] },
      { want: 'The shortest trip to Reagan National Airport', start: [h('National Landing', 'national-landing')] },
      { want: 'A village-style center and you can use a car or bus', start: [h('Shirlington', 'shirlington')] },
    ],
  },
  know: {
    title: 'What to Know Before You Buy in Arlington',
    items: [
      { title: 'County rules', text: 'Arlington County sets real estate taxes and zoning, and there is no separate town or city government. Ask the county about any planned changes near a home you are considering.' },
      { title: 'Condo buildings', text: 'Most homes in the Metro corridors are condos. Ask about fees, what they cover, reserves and special assessments, and request the building documents before you make an offer. A VA loan needs an approved building, and Brandon checks status early.' },
      { title: 'Federal and military buyers', text: 'The Pentagon is in Arlington, and many federal and military buyers start their search here. Brandon is a Military Relocation Professional (MRP) and can compare Arlington commutes with Alexandria and DC.' },
      { title: 'Schools', text: 'Arlington Public Schools assigns schools by address, and boundaries can change. Check any address with the school system’s boundary tool before you make an offer.' },
    ],
  },
  around: {
    title: 'Getting Around Arlington',
    paragraphs: [
      'Rosslyn, Clarendon and Ballston sit on the Orange and Silver lines, and Rosslyn adds the Blue Line. National Landing’s stations are on the Blue and Yellow lines. Shirlington has no Metro station, so buses and driving matter more there.',
      WALK,
    ],
  },
  market: {
    title: 'Arlington Real Estate Market',
    text: 'Arlington real estate depends on the building, the floor and the distance to the station more than on the neighborhood name. A condo a few blocks from Metro and one right at the station can differ a lot in price and fees. Brandon pulls numbers for your building and property type.',
    cta: 'Request an Arlington Price Check',
  },
  experience: {
    title: 'Brandon’s Arlington Experience',
    paragraphs: [
      'Brandon Wilson’s Virginia license covers the whole state, and his office is in Fairfax. He is a Military Relocation Professional (MRP), which helps buyers using VA financing near the Pentagon.',
      'Comparing with the other side of the river? See our guides to [Washington, DC](/washington) and [Alexandria](/alexandria).',
    ],
  },
  faqTitle: 'Arlington FAQ',
  faqs: [
    { q: 'Is Arlington a city or a county?', a: 'Arlington is a county. It has no separate cities or towns inside it, so the county government handles taxes, zoning and most services.' },
    { q: 'Which Arlington neighborhoods are closest to Metro?', a: 'Rosslyn, Clarendon, Ballston and National Landing each have stations. Shirlington does not.' },
    { q: 'How do I check which schools serve an Arlington address?', a: 'Use the Arlington Public Schools boundary tool for the exact address. Boundaries can change, so check again before you make an offer.' },
    { q: 'Can I use a VA loan to buy an Arlington condo?', a: 'Yes, if the building is VA-approved. Brandon checks approval status early, because an unapproved building can delay or end a deal.' },
  ],
  cta: {
    title: 'Ready to Look at Arlington VA Homes for Sale?',
    text: 'Tell Brandon your budget, your commute and whether you want a condo or a townhome. He will line up the Arlington neighborhoods that fit and check each building before you tour. Call 202-998-4593 or send a message to get started.',
    button: 'Search Arlington Homes',
  },
};

export const alexandriaHub: CityHub = {
  slug: 'alexandria',
  meta: {
    title: 'Alexandria VA Homes for Sale | Alexandria VA Guide',
    description: 'Alexandria VA homes for sale from Old Town to Del Ray and Carlyle. Compare neighborhoods, Metro access and home types with Brandon Wilson.',
    ogTitle: 'Alexandria, VA Homes for Sale and Neighborhood Guide',
    ogDescription: 'Old Town, Del Ray, Potomac Yard, Rosemont and Carlyle compared, with a licensed Virginia Realtor.',
  },
  hero: {
    lead: 'Alexandria, VA Homes for Sale',
    accent: 'and Neighborhood Guide',
    text: 'Alexandria, Virginia sits on the west bank of the Potomac, a short Metro ride from downtown DC. It is an independent city with its own government, taxes and public schools, and its neighborhoods range from historic Old Town townhomes to newer condos at Potomac Yard and Carlyle.',
    alt: 'Alexandria, Virginia waterfront and historic Old Town streets',
  },
  intro: 'This guide covers Alexandria VA homes for sale and points you to the neighborhood guide that fits your budget and commute.',
  glance: {
    title: 'Alexandria at a Glance',
    items: [
      { label: 'City', value: 'Alexandria, Virginia, an independent city' },
      { label: 'Metro', value: 'Blue and Yellow lines. Stations include King Street-Old Town, Braddock Road, Eisenhower Avenue and Potomac Yard' },
      { label: 'Rail', value: 'Alexandria Union Station, next to King Street, adds Virginia Railway Express and Amtrak' },
      { label: 'Typical homes', value: 'Historic townhomes, detached houses in Del Ray and Rosemont, condos and townhomes at Potomac Yard and Carlyle' },
      { label: 'Rules to know', value: 'City of Alexandria real estate taxes and zoning' },
      { label: 'Neighborhood guides', value: 'Four pages plus the Carlyle section on this page' },
    ],
  },
  hoods: {
    title: 'Alexandria Neighborhoods',
    intro: 'Each guide covers home types, getting around and the questions buyers ask most, with live listings.',
    items: [
      { ...h('Old Town Alexandria', 'old-town-alexandria'), text: 'Historic townhomes and condos, King Street, the waterfront and the King Street-Old Town station (Blue, Yellow).' },
      { ...h('Del Ray', 'del-ray'), text: 'Detached homes and townhomes near the Mount Vernon Avenue shops.' },
      { ...h('Potomac Yard', 'potomac-yard'), text: 'Newer townhomes and condos near the Potomac Yard station.' },
      { ...h('Rosemont', 'rosemont'), text: 'Quiet residential streets of older houses west of Old Town.' },
      { name: 'Carlyle', href: '#carlyle', text: 'Condo towers beside the Patent Office, with Eisenhower Avenue and King Street stations. Covered further down this page.' },
    ],
  },
  choose: {
    title: 'Choosing an Alexandria Neighborhood',
    intro: 'The five areas differ most in home type and in which station you use.',
    rows: [
      { want: 'A historic townhome near the waterfront', start: [h('Old Town Alexandria', 'old-town-alexandria')] },
      { want: 'A detached house on a walkable main street', start: [h('Del Ray', 'del-ray')] },
      { want: 'A newer townhome or condo near Metro', start: [h('Potomac Yard', 'potomac-yard')] },
      { want: 'A condo tower near federal offices', start: [{ name: 'Carlyle', href: '#carlyle' }] },
      { want: 'Quiet streets close to King Street station', start: [h('Rosemont', 'rosemont')] },
    ],
  },
  know: {
    title: 'What to Know Before You Buy in Alexandria',
    items: [
      { title: 'Taxes and zoning', text: 'Because Alexandria is an independent city, the city sets real estate taxes and zoning. Our [Old Town guide](/alexandria/old-town-alexandria) explains the city’s tax rate, and our [Del Ray guide](/alexandria/del-ray) covers Alexandria’s zoning case.' },
      { title: 'Historic review', text: 'Much of Old Town is a historic district, so exterior changes there usually need city review. Check the address before you plan a project.' },
      { title: 'Condos and VA loans', text: 'Carlyle and Potomac Yard hold many of the condos, and a VA loan needs an approved building. Brandon checks approval status early. His Virginia license covers the whole state.' },
      { title: 'Federal and military commutes', text: 'Alexandria sits between the Pentagon and Fort Belvoir, and Carlyle is beside the U.S. Patent and Trademark Office. Brandon is a Military Relocation Professional (MRP) and can compare the commute from each area.' },
    ],
  },
  around: {
    title: 'Getting Around Alexandria',
    paragraphs: [
      'The Blue and Yellow lines serve the city, and both reach Reagan National Airport. King Street-Old Town serves Old Town and Rosemont. Braddock Road and Potomac Yard serve Del Ray depending on the block, and Eisenhower Avenue serves the western side of Carlyle.',
      'Alexandria Union Station adds Virginia Railway Express and Amtrak, and DASH buses connect the Metro stops. ' + WALK,
    ],
  },
  market: {
    title: 'Alexandria Real Estate Market',
    text: 'Alexandria’s market runs from historic townhomes to condo towers, so a citywide figure says little about any one street. Condition, lot size and building fees move prices as much as the neighborhood name does. Brandon pulls numbers for your block and property type.',
    cta: 'Request an Alexandria Price Check',
  },
  experience: {
    title: 'Brandon’s Alexandria Experience',
    paragraphs: [
      'Brandon Wilson’s Virginia license covers the whole state, and his office is in Fairfax. He is a Military Relocation Professional (MRP), which helps buyers using VA financing near the Pentagon and Fort Belvoir.',
      'Looking across the river? See our guides to [Washington, DC](/washington) and [Arlington](/arlington).',
    ],
  },
  faqTitle: 'Alexandria FAQ',
  faqs: [
    { q: 'Is Alexandria part of Fairfax County?', a: 'No. Alexandria is an independent city, so it has its own government, taxes and public schools. Fairfax County and Arlington County border it.' },
    { q: 'Does an Alexandria mailing address always mean the City of Alexandria?', a: 'No. Some addresses with an Alexandria mailing address sit in Fairfax County, with different taxes and schools. Check the jurisdiction and the school assignment for any address you consider.' },
    { q: 'Which Metro lines serve Alexandria?', a: 'The Blue and Yellow lines. King Street-Old Town, Braddock Road, Eisenhower Avenue and Potomac Yard are the main stations, and the closest one depends on the street.' },
    { q: 'What is the difference between Old Town and Del Ray?', a: 'Old Town is the historic waterfront area with townhomes, condos and King Street. Del Ray has more detached houses and townhomes, with its shops along Mount Vernon Avenue.' },
    { q: 'Can I use a VA loan to buy an Alexandria condo?', a: 'Yes, if the building meets VA requirements and is approved. Brandon checks approval status before you tour, because an unapproved building can delay or end a deal.' },
  ],
  cta: {
    title: 'Ready to Look at Alexandria VA Homes for Sale?',
    text: 'Tell Brandon your budget, your commute and whether you want a historic townhome, a detached house or a condo. He will line up the neighborhoods that fit and flag what to check on each home. Call 202-998-4593 or send a message to get started.',
    button: 'Search Alexandria Homes',
  },
};

export const bethesdaHub: CityHub = {
  slug: 'bethesda',
  meta: {
    title: 'Bethesda MD Homes for Sale | Bethesda MD Guide',
    description: 'Bethesda MD homes for sale in and around downtown. Compare Downtown Bethesda, Kenwood and Edgemoor, plus Red Line and Purple Line access.',
    ogTitle: 'Bethesda, MD Homes for Sale and Neighborhood Guide',
    ogDescription: 'Downtown Bethesda, Kenwood and Edgemoor compared, with a licensed Maryland Realtor.',
  },
  hero: {
    lead: 'Bethesda, MD Homes for Sale',
    accent: 'and Neighborhood Guide',
    text: 'Bethesda, Maryland is a Montgomery County community just northwest of DC, built around a walkable downtown with a Red Line station. Beyond downtown, leafy residential streets hold most of the area’s houses.',
    alt: 'Bethesda Row and tree-lined streets in Bethesda, Maryland',
  },
  intro: 'This guide covers Bethesda MD homes for sale, what the Purple Line means for the area, and how to choose between Downtown Bethesda, Kenwood and Edgemoor.',
  glance: {
    title: 'Bethesda at a Glance',
    items: [
      { label: 'Jurisdiction', value: 'Bethesda, Maryland, an unincorporated community in Montgomery County' },
      { label: 'Metro', value: 'Red Line. Bethesda station serves downtown, and Medical Center and Grosvenor-Strathmore are nearby' },
      { label: 'Coming', value: 'The Purple Line, a light-rail line from Bethesda to New Carrollton. Opening is projected for late 2027' },
      { label: 'Landmarks', value: 'Bethesda Row, the Walter Reed National Military Medical Center and the National Institutes of Health' },
      { label: 'Rules to know', value: 'Montgomery County taxes and zoning, Maryland closing costs, Montgomery County Public Schools assignment by address' },
      { label: 'Neighborhood guides', value: 'Three live pages, listed below' },
    ],
  },
  hoods: {
    title: 'Bethesda Neighborhoods',
    intro: 'Each guide covers home types, getting around and the questions buyers ask most, with live listings.',
    items: [
      { ...h('Downtown Bethesda', 'downtown-bethesda'), text: 'Condos and apartments around the Red Line station, with the shops and restaurants of Bethesda Row.' },
      { ...h('Kenwood', 'kenwood'), text: 'Detached houses on tree-lined streets, with no Metro station in the neighborhood.' },
      { ...h('Edgemoor', 'edgemoor'), text: 'Residential streets beside downtown Bethesda.' },
    ],
  },
  choose: {
    title: 'Choosing a Bethesda Neighborhood',
    intro: 'The main choice is walking to Metro or living on a quieter street.',
    rows: [
      { want: 'To walk to the Red Line and Bethesda Row', start: [h('Downtown Bethesda', 'downtown-bethesda')] },
      { want: 'A detached house on a tree-lined street', start: [h('Kenwood', 'kenwood')] },
      { want: 'Residential streets close to downtown', start: [h('Edgemoor', 'edgemoor')] },
    ],
  },
  know: {
    title: 'What to Know Before You Buy in Bethesda',
    items: [
      MD_COSTS,
      MD_FIRST,
      { title: 'Federal and military buyers', text: 'Walter Reed and the National Institutes of Health are both in Bethesda. Brandon is a Military Relocation Professional (MRP) and checks whether a condo building is VA-approved before you tour.' },
      { title: 'Schools', text: 'Montgomery County Public Schools assigns schools by address, and boundaries can change. Check any address with the school system’s boundary tool before you make an offer.' },
    ],
  },
  around: {
    title: 'Getting Around Bethesda',
    paragraphs: [
      'Downtown Bethesda has a Red Line station. Metro closed the Bethesda, Medical Center and Grosvenor-Strathmore stations from July 6 to September 6, 2026 while crews built the connection to the future Purple Line, and train service resumed on September 7.',
      'The Purple Line is a 16-mile light-rail line from Bethesda to New Carrollton with 21 stations, and it connects to the Red Line at Bethesda and Silver Spring. State officials currently project opening in late 2027. The date has moved before, so treat it as a plan, not a promise.',
    ],
  },
  market: {
    title: 'Bethesda Real Estate Market',
    text: 'Bethesda real estate splits between condos near downtown and houses on the residential streets, and the two behave differently. Condition, lot size and building fees move prices as much as the neighborhood name does. Brandon pulls numbers for your street and property type.',
    cta: 'Request a Bethesda Price Check',
  },
  experience: {
    title: 'Brandon’s Bethesda Experience',
    paragraphs: [
      'Brandon Wilson is licensed in Maryland (and in DC and Virginia), so one agent can follow your search across the DC line.',
      'On the same Red Line? See our guides to [Silver Spring](/silver-spring) and [Washington, DC](/washington).',
    ],
  },
  faqTitle: 'Bethesda FAQ',
  faqs: [
    { q: 'Is Bethesda in DC or Maryland?', a: 'Maryland. Bethesda is an unincorporated community in Montgomery County, just northwest of DC, so county and state rules apply.' },
    { q: 'What is the Purple Line, and when will it open?', a: 'It is a 16-mile light-rail line from Bethesda to New Carrollton with 21 stations, connecting to the Red Line at Bethesda and Silver Spring. State officials project opening in late 2027, and the date has slipped before.' },
    { q: 'What is the difference between Chevy Chase DC and Chevy Chase, Maryland?', a: 'Western Avenue divides them. The DC side has DC taxes and DC permit rules, and the Maryland side has its own market. Our [Chevy Chase DC guide](/washington/chevy-chase-dc) explains the line.' },
    MD_FAQ_FIRST,
  ],
  cta: {
    title: 'Ready to Look at Bethesda MD Homes for Sale?',
    text: 'Tell Brandon your budget, your commute and whether you want a condo near Metro or a house on a quiet street. He will line up the Bethesda neighborhoods that fit. Call 202-998-4593 or send a message to get started.',
    button: 'Search Bethesda Homes',
  },
};

export const silverSpringHub: CityHub = {
  slug: 'silver-spring',
  meta: {
    title: 'Silver Spring MD Homes for Sale | Silver Spring MD Guide',
    description: 'Silver Spring MD homes for sale near the Red Line and the future Purple Line. See Downtown Silver Spring and talk with Brandon Wilson.',
    ogTitle: 'Silver Spring, MD Homes for Sale and Neighborhood Guide',
    ogDescription: 'Downtown Silver Spring and the wider area, with Red Line and Purple Line access and a licensed Maryland Realtor.',
  },
  hero: {
    lead: 'Silver Spring, MD Homes for Sale',
    accent: 'and Neighborhood Guide',
    text: 'Silver Spring, Maryland sits on DC’s northern edge, with a Red Line station, a MARC commuter rail stop and a walkable downtown. It is an unincorporated community in Montgomery County, so county and state rules apply.',
    alt: 'Downtown Silver Spring, Maryland',
  },
  intro: 'This guide covers Silver Spring MD homes for sale, how the Purple Line fits in, and how Silver Spring compares with Bethesda.',
  glance: {
    title: 'Silver Spring at a Glance',
    items: [
      { label: 'Jurisdiction', value: 'Silver Spring, Maryland, an unincorporated community in Montgomery County' },
      { label: 'Metro and rail', value: 'Red Line at Silver Spring station, plus MARC commuter rail' },
      { label: 'Coming', value: 'The Purple Line connects at Silver Spring. Opening is projected for late 2027' },
      { label: 'Rules to know', value: 'Montgomery County taxes and zoning, Maryland closing costs, Montgomery County Public Schools assignment by address' },
      { label: 'Neighborhood guides', value: 'One live page, listed below' },
    ],
  },
  hoods: {
    title: 'Silver Spring Neighborhoods',
    intro: 'The downtown guide covers home types, getting around and the questions buyers ask most, with live listings.',
    items: [
      { ...h('Downtown Silver Spring', 'downtown-silver-spring'), text: 'Condos and apartments around the Red Line station and the downtown shops and restaurants.' },
    ],
  },
  also: {
    title: 'Also in This Area',
    paragraphs: ['Beyond downtown, buyers also ask about Four Corners, Woodside Park and Sligo Park Hills. We do not have separate guides for them yet. Start with Downtown Silver Spring, then ask Brandon how the other areas compare on your budget.'],
  },
  know: {
    title: 'What to Know Before You Buy in Silver Spring',
    items: [
      MD_COSTS,
      MD_FIRST,
      { title: 'Condos and VA loans', text: 'Downtown Silver Spring has many condos and apartments. A VA loan needs an approved building, and Brandon checks status before you tour.' },
      { title: 'Silver Spring or Bethesda?', text: 'Both are Montgomery County communities on the Red Line, and the Purple Line is planned to link them. Compare them by budget, home type and commute, since prices and housing stock differ. Brandon can price both side by side. See [Bethesda](/bethesda).' },
    ],
  },
  around: {
    title: 'Getting Around Silver Spring',
    paragraphs: [
      'Silver Spring has a Red Line station and a MARC commuter rail stop. The Purple Line is a 16-mile light-rail line from Bethesda to New Carrollton that connects to the Red Line at Silver Spring and Bethesda. State officials currently project opening in late 2027. The date has moved before, so treat it as a plan, not a promise.',
      WALK,
    ],
  },
  market: {
    title: 'Silver Spring Real Estate Market',
    text: 'Silver Spring real estate ranges from condos near the station to houses on residential streets, and a single figure hides that spread. Building fees, condition and distance to Metro move prices as much as the neighborhood name does. Brandon pulls numbers for your street and property type.',
    cta: 'Request a Silver Spring Price Check',
  },
  experience: {
    title: 'Brandon’s Silver Spring Experience',
    paragraphs: [
      'Brandon Wilson is licensed in Maryland (and in DC and Virginia), so one agent can follow your search across the DC line.',
      'On the same Red Line? See our guides to [Bethesda](/bethesda) and [Washington, DC](/washington).',
    ],
  },
  faqTitle: 'Silver Spring FAQ',
  faqs: [
    { q: 'Is Silver Spring in DC?', a: 'No. Silver Spring is in Montgomery County, Maryland, on DC’s northern border, so county and state rules apply.' },
    { q: 'Which Metro line serves Silver Spring?', a: 'The Red Line. Silver Spring also has a MARC commuter rail stop, and the Purple Line is planned to connect there.' },
    { q: 'What is the difference between Silver Spring and Bethesda?', a: 'Both are Montgomery County communities on the Red Line with a walkable downtown, and the Purple Line is planned to link them. Prices and housing stock differ, so compare them on your budget and home type.' },
    MD_FAQ_FIRST,
  ],
  cta: {
    title: 'Ready to Look at Silver Spring MD Homes for Sale?',
    text: 'Tell Brandon your budget, your commute and whether you want a condo near Metro or a house on a quieter street. He will line up the Silver Spring options that fit. Call 202-998-4593 or send a message to get started.',
    button: 'Search Silver Spring Homes',
  },
};
