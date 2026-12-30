/**
 * Single source of truth for internal URLs. Pages live in src/pages and
 * follow these paths (Astro file-based routing). When URLs change during
 * the Wix migration, update them here and record old → new redirects in
 * src/config/redirects.mjs.
 */
export const routes = {
  home: '/',
  about: '/about',
  community: '/community',
  join: '/community#join',
  programs: '/programs',
  program: (slug: string) => `/programs/${slug}`,
  /** Wix Events listing and event pages (registration, tickets). */
  events: '/events',
  event: (slug: string) => `/events/${encodeURIComponent(slug)}`,
  summit: '/big-summit',
  founders: '/founders',
  foundersHouse: '/founders-house',
  associateBoard: '/associate-board',
  organizations: '/for-organizations',
  partner: '/for-organizations#contact',
  impact: '/impact',
  story: (slug: string) => `/impact/${slug}`,
  /** Insights are the Wix Blog: feed at /blog, posts via postPath() in src/wix/blog/posts.ts. */
  insights: '/blog',
  /** Membership plans (Wix Pricing Plans). */
  membership: '/plans',
  donate: '/donate',
  privacy: '/privacy',
} as const;
