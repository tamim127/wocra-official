import type { NavItem } from '@app-types/content';
import { routes } from './routes';

export const site = {
  name: 'WOCRA',
  fullName: 'WOC Rise & Advance',
  formerName: 'WOC Retail Alliance',
  tagline: 'Connect. Grow. Inspire.',
  url: import.meta.env.PUBLIC_SITE_URL ?? 'https://www.wocretailalliance.org',
  domainLabel: 'wocra.org',
  description:
    'WOCRA (WOC Rise & Advance) advances economic opportunity for women of color through career and leadership development, entrepreneurship, and well-being across consumer-facing industries. Programs are open to all.',
  locale: 'en_US',
  logo: {
    src: '/assets/brand/wocra-w-mark.png',
    width: 720,
    height: 408,
  },
  defaultOgImage: '/assets/images/founder-marketplace-booth.jpg',
} as const;

export const social = {
  linkedin: 'https://www.linkedin.com/company/woc-retail-alliance/',
  instagram: 'https://www.instagram.com/wocra_official/',
  instagramHandle: '@wocra_official',
} as const;

/** Transition notice shown in the promo bar while people learn the new name. */
export const transitionNotice = {
  message: 'WOC Retail Alliance is now WOC Rise & Advance',
  linkLabel: 'Why we changed our name',
  href: `${routes.about}#our-evolution`,
} as const;

/**
 * Primary navigation, per the WOCRA'27 brief:
 * About | Community | Programs and Events | Founders | For Organizations | Insights
 * (The mockup header listed Founders House and B.I.G. Summit instead of
 * About and Insights; those pages remain reachable from the menu and footer.)
 */
export const primaryNav: NavItem[] = [
  { label: 'About', href: routes.about, description: 'Mission, vision, and our evolution' },
  { label: 'Community', href: routes.community, description: 'Who belongs and how to connect' },
  { label: 'Programs & Events', href: routes.programs, description: 'WOCRA Live, networking, coaching, well-being' },
  { label: 'Founders', href: routes.founders, description: 'Marketplace and The Founders House' },
  { label: 'For Organizations', href: routes.organizations, description: 'Speaking, training, mentorship, partnership' },
  { label: 'Insights', href: routes.insights, description: 'Career, leadership, and founder insights' },
];

/** Extra destinations shown in the full-screen menu. */
export const menuSecondary: NavItem[] = [
  { label: 'Membership', href: routes.membership },
  { label: 'Events', href: routes.events },
  { label: 'B.I.G. Summit', href: routes.summit },
  { label: 'The Founders House', href: routes.foundersHouse },
  { label: 'Impact & Stories', href: routes.impact },
  { label: 'Associate Board', href: routes.associateBoard },
];

export const footerNav: { heading: string; label: string; items: NavItem[] }[] = [
  {
    heading: 'EXPLORE',
    label: 'Footer: Explore',
    items: [
      { label: 'Our Story', href: routes.about },
      { label: 'Impact & Stories', href: routes.impact },
      { label: 'Insights', href: routes.insights },
      { label: 'Programs & Events', href: routes.programs },
      { label: 'Founders House', href: routes.foundersHouse },
      { label: 'B.I.G. Summit', href: routes.summit },
    ],
  },
  {
    heading: 'GET INVOLVED',
    label: 'Footer: Get involved',
    items: [
      { label: 'Join Our Community', href: routes.join },
      { label: 'Become a Member', href: routes.membership },
      { label: 'Partner With Us', href: routes.partner },
      { label: 'Associate Board', href: routes.associateBoard },
      { label: 'LinkedIn', href: social.linkedin, external: true },
      { label: 'Instagram', href: social.instagram, external: true },
      { label: 'Donate', href: routes.donate },
    ],
  },
];

/** Persistent actions (brief: Join Our Community and Explore Programs). */
export const primaryActions = {
  join: { label: 'Join Our Community', href: routes.join },
  explore: { label: 'Explore Programs', href: routes.programs },
  partner: { label: 'Partner With Us', href: routes.partner },
  donate: { label: 'Donate', href: routes.donate },
} as const;
