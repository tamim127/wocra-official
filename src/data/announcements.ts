import type { Announcement, InsightArticle, PersonProfile } from '@app-types/content';
import { routes } from '@config/routes';

export const announcements: Announcement[] = [
  {
    id: 'associate-board-2026',
    eyebrow: 'ANNOUNCING · DECEMBER 2026',
    lead: 'Introducing the',
    emphasis: 'WOCRA Associate Board',
    body: '— a selective leadership and service body for accomplished mid-career professionals. Kickoff planned for February 2027.',
    cta: { label: 'Express Interest', href: `${routes.associateBoard}#interest` },
    expiresAt: '2027-03-31T23:59:59Z',
  },
];

/**
 * Insights articles. Empty: no approved articles have been supplied, and
 * the brief rules out placeholder content. Pages render an empty state.
 */
export const insights: InsightArticle[] = [];

/**
 * Leadership, governing board, and Associate Board profiles. Empty until
 * WOCRA supplies approved names, roles, bios, and photos.
 */
export const people: PersonProfile[] = [];
