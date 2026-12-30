import type { FoundersHouse, FounderSpotlight } from '@app-types/content';
import { routes } from '@config/routes';

/** Founder spotlight from the mockup. Quote supplied by the client; permission still to be recorded. */
export const founderSpotlights: FounderSpotlight[] = [
  {
    id: 'amy-wister',
    name: 'Amy Wister',
    business: 'Shop Your Shape',
    quote:
      'We brought our Shop Your Shape experience to the marketplace, and watching women’s minds get BLOWN when they discovered how to shop for their unique body shape was SO much fun!',
    context: 'Featured at the B.I.G. Summit Founders Marketplace.',
    imageId: 'founders-marketplace',
    imageAlt: 'Two women smiling together at a Founders Marketplace table at the B.I.G. Summit',
    permission: 'pending',
  },
];

/**
 * The Founders House — copy from the mockup and the brief's concept
 * introduction. Presented as a planned concept: the May 2027 target is
 * subject to site, partner, and operational confirmation, so public copy
 * says "Coming Summer ’27".
 */
export const foundersHouse: FoundersHouse = {
  name: 'The Founders House',
  byline: 'by WOCRA',
  eyebrow: 'COMING SUMMER ’27 · COLUMBUS',
  // Mockup sub-brand line. The brief supersedes earlier taglines — confirm with WOCRA.
  tagline: 'Blaze. Innovate. Grow.',
  summary: 'A curated storefront for founders. New collection monthly; Drop Night every first Friday.',
  description: [
    'The Founders House is a proposed permanent, curated downtown Columbus storefront where founders can sell products, build a Midwest customer base, meet buyers, and take part in learning and community experiences.',
    'It is envisioned as a year-round retail and gathering destination with a monthly rotating assortment and a public first-Friday Drop Night.',
  ],
  experience: [
    { title: 'Featured Founder window', body: 'A street-facing window that spotlights one founder at a time.' },
    { title: 'Collection floor', body: 'A curated assortment that rotates monthly.' },
    { title: 'Pop-up opportunities', body: 'Rotating pop-ups for founders to test and sell.' },
    { title: 'Service studio', body: 'A bookable studio for service-based founders.' },
    { title: 'B.I.G. Stage', body: 'Masterclasses, buyer reviews, pitches, and gatherings.' },
  ],
  paths: [
    { id: 'sell', label: 'Sell with us', actionLabel: 'EXPRESS FOUNDER INTEREST →', href: `${routes.foundersHouse}#founder-interest` },
    { id: 'partner', label: 'Partner with us', actionLabel: 'CURATE A MONTH →', href: `${routes.foundersHouse}#partner` },
    { id: 'updates', label: 'Drop Night & events', actionLabel: 'GET UPDATES →', href: `${routes.foundersHouse}#updates` },
  ],
  imageId: 'founders-house-concept',
  imageAlt: 'Illustrated concept of The Founders House storefront',
  badges: {
    window: 'FEATURED FOUNDER WINDOW',
    ring: 'DROP NIGHT · FIRST FRIDAY · DROP NIGHT · FIRST FRIDAY ·',
  },
};
