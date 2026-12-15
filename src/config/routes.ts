/**
 * Single source of truth for internal URLs. Pages live in src/pages and
 * follow these paths (Astro file-based routing). When URLs change during
 * the Wix migration, update them here and record old → new redirects in
 * src/config/redirects.ts.
 */
export const routes = {
  home: '/',
  about: '/about',
  community: '/community',
  join: '/community#join',
  programs: '/programs',
  program: (slug: string) => `/programs/${slug}`,
  summit: '/big-summit',
  founders: '/founders',
  foundersHouse: '/founders-house',
  associateBoard: '/associate-board',
  organizations: '/for-organizations',
  partner: '/for-organizations#contact',
  impact: '/impact',
  story: (slug: string) => `/impact/${slug}`,
  insights: '/insights',
  insight: (slug: string) => `/insights/${slug}`,
  donate: '/donate',
  privacy: '/privacy',
} as const;
