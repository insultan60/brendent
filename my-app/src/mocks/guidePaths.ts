/**
 * Silo structure (Nov 2026): every neighborhood guide lives under its city,
 * e.g. /washington/georgetown. The old /neighborhoods/<slug> addresses
 * 301 to these (see next.config.ts).
 */
export const GUIDE_CITY: Record<string, string> = {
  'capitol-hill': 'washington',
  'georgetown': 'washington',
  'old-town-alexandria': 'alexandria',
  'dupont-circle': 'washington',
  'adams-morgan': 'washington',
  'national-landing': 'arlington',
  'logan-circle': 'washington',
  'navy-yard': 'washington',
  'del-ray': 'alexandria',
  'shaw-u-street': 'washington',
  'columbia-heights': 'washington',
  'clarendon': 'arlington',
  'potomac-yard': 'alexandria',
  'rosslyn': 'arlington',
  'ballston': 'arlington',
  'downtown-bethesda': 'bethesda',
  'downtown-silver-spring': 'silver-spring',
  'rosemont': 'alexandria',
  'kenwood': 'bethesda',
  'edgemoor': 'bethesda',
  'woodley-park': 'washington',
  'shirlington': 'arlington',
  'mount-pleasant': 'washington',
  'foxhall': 'washington',
  'cleveland-park': 'washington',
  'kalorama': 'washington',
  'chevy-chase-dc': 'washington',
  'palisades': 'washington',
  'forest-hills': 'washington',
  'friendship-heights-dc': 'washington',
  'west-end-foggy-bottom': 'washington',
  'spring-valley': 'washington',
};

export const CITY_LABEL: Record<string, string> = {
  washington: 'Washington, DC',
  alexandria: 'Alexandria, VA',
  arlington: 'Arlington, VA',
  bethesda: 'Bethesda, MD',
  'silver-spring': 'Silver Spring, MD',
};

/** Public path of a neighborhood guide. */
export const guidePath = (slug: string) => `/${GUIDE_CITY[slug]}/${slug}`;
