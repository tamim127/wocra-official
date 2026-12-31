import type { MediaAsset } from '@app-types/content';

/**
 * Media library — local reference copies of the images in the approved
 * mockup. In Wix these become Media Manager assets referenced from CMS
 * items. Permission is `pending` until WOCRA records consent for each
 * photo (brief: "real, permissioned community photography").
 */
export const media: Record<string, MediaAsset> = {
  'founder-marketplace-booth': {
    id: 'founder-marketplace-booth',
    src: '/assets/images/founder-marketplace-booth.jpg',
    alt: 'A founder at her Marketplace booth, surrounded by her embroidered sweatshirts',
    width: 1400,
    height: 933,
    focalPoint: 'center',
    permission: 'pending',
    notes: 'B.I.G. Summit 2026 Founders Marketplace. Confirm founder consent and business name.',
  },
  'community-leaders': {
    id: 'community-leaders',
    src: '/assets/images/community-leaders.jpg',
    alt: 'Two WOCRA community leaders smiling together at an event',
    width: 714,
    height: 800,
    focalPoint: 'center 15%',
    permission: 'pending',
    notes: 'Sponsor backdrop shows third-party logos. Confirm partner-mark approval before publishing.',
  },
  'founder-portrait': {
    id: 'founder-portrait',
    src: '/assets/images/founder-portrait.jpg',
    alt: 'A founder smiling and holding a B.ENCORE gift box at a WOCRA event',
    width: 600,
    height: 900,
    focalPoint: 'center 20%',
    permission: 'pending',
    notes: 'B.ENCORE branding visible. Confirm subject and brand consent.',
  },
  'shop-your-shape': {
    id: 'shop-your-shape',
    src: '/assets/images/shop-your-shape.jpg',
    alt: 'Founder Amy Wister at her Shop Your Shape space at the B.I.G. Summit Founders Marketplace',
    width: 600,
    height: 900,
    focalPoint: 'center',
    permission: 'pending',
  },
  'founders-house-concept': {
    id: 'founders-house-concept',
    src: '/assets/images/founders-house-concept.jpg',
    alt: 'Illustrated concept of The Founders House by WOCRA storefront, with a Featured Founder window and Drop Night signage',
    width: 1600,
    height: 900,
    focalPoint: 'center',
    permission: 'confirmed',
    notes: 'Concept illustration only — not a final architectural or site plan (brief).',
  },
};
