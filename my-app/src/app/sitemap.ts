import type { MetadataRoute } from 'next';
import { getHomeSearch } from '@/lib/idx';

const SITE = 'https://www.bwmetroproperties.com';

// Every public page. /home-classic and /home-v2 are old homepage copies kept
// out of search, and /dashboard is private, so none of them are listed.
const PAGES = [
  '',
  '/properties',
  '/buyers',
  '/sellers',
  '/rentals',
  '/home-valuation',
  '/cash-offer',
  '/vip-home-search',
  '/exclusive-listings',
  '/recently-sold',
  '/explore-areas',
  '/neighborhoods',
  '/washington/capitol-hill',
  '/washington/georgetown',
  '/washington/dupont-circle',
  '/washington/adams-morgan',
  '/arlington/national-landing',
  '/washington/logan-circle',
  '/washington/navy-yard',
  '/alexandria/del-ray',
  '/washington/columbia-heights',
  '/arlington/clarendon',
  '/alexandria/potomac-yard',
  '/arlington/rosslyn',
  '/arlington/ballston',
  '/bethesda/downtown-bethesda',
  '/silver-spring/downtown-silver-spring',
  '/alexandria/rosemont',
  '/bethesda/kenwood',
  '/bethesda/edgemoor',
  '/washington/woodley-park',
  '/arlington/shirlington',
  '/washington/mount-pleasant',
  '/washington/foxhall',
  '/washington/cleveland-park',
  '/washington/kalorama',
  '/washington/chevy-chase-dc',
  '/washington/palisades',
  '/washington/spring-valley',
  '/washington/forest-hills',
  '/washington/friendship-heights-dc',
  '/washington/west-end-foggy-bottom',
  '/alexandria/old-town-alexandria',
  '/washington',
  '/washington/shaw-u-street',
  '/alexandria',
  '/arlington',
  '/falls-church',
  '/bethesda',
  '/silver-spring',
  '/about',
  '/success-stories',
  '/resources',
  '/blog',
  '/blog/your-step-by-step-guide-to-buying-a-home-in-the-dmv-2026-edition',
  '/affordability-calculator',
  '/mortgage-calculator',
  '/home-sale-calculator',
  '/get-in-touch',
  '/schedule',
  '/privacy-policy',
  '/accessibility',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Plus one page per listing IDX has for Brandon.
  const { listings } = await getHomeSearch();
  return [...PAGES, ...listings.map((l) => l.url)].map((path) => ({ url: `${SITE}${path}` }));
}
