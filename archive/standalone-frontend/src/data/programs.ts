import type { EventItem, Program, SummitInfo } from '@app-types/content';
import { routes } from '@config/routes';

/**
 * Programs — titles and summaries from the mockup; descriptions use only
 * language from the WOCRA'27 brief. Dates, formats, and fees are not
 * included: WOCRA has not supplied them.
 */
export const programs: Program[] = [
  {
    id: 'wocra-live',
    slug: 'wocra-live',
    number: '01',
    title: 'WOCRA Live',
    summary: 'Conversations with leaders on career, leadership, and the industries we serve.',
    description: [
      'WOCRA Live brings our community into conversation with leaders across consumer-facing industries.',
      'Sessions focus on what people can learn, experience, or pursue next in their careers.',
    ],
    highlights: ['Leadership conversations', 'Career and industry insight', 'Open to all'],
    status: 'active',
    cta: { label: 'Get updates', href: `${routes.program('wocra-live')}#updates` },
  },
  {
    id: 'we-should-know-each-other',
    slug: 'we-should-know-each-other',
    number: '02',
    title: 'We Should Know Each Other',
    summary: 'Our purpose-driven networking experience, built for real introductions.',
    description: [
      'We Should Know Each Other remains the name of our purpose-driven networking experience.',
      'It is designed for meaningful connections: networking, mentorship, peer learning, and industry introductions.',
    ],
    highlights: ['Purpose-driven networking', 'Peer learning', 'Industry introductions'],
    status: 'active',
    cta: { label: 'See dates', href: `${routes.program('we-should-know-each-other')}#updates` },
  },
  {
    id: 'coaching-mentoring',
    slug: 'coaching-mentoring',
    number: '03',
    title: 'Coaching & Mentoring',
    summary: 'Executive coaching, mentoring, and peer circles for every career stage.',
    description: [
      'Coaching and mentoring support career readiness and professional advancement at every career stage.',
      'Formats include executive coaching, one-on-one mentoring, and peer circles.',
    ],
    highlights: ['Executive coaching', 'One-on-one mentoring', 'Peer circles'],
    status: 'active',
    cta: { label: 'Learn more', href: routes.program('coaching-mentoring') },
  },
  {
    id: 'well-being',
    slug: 'well-being',
    number: '04',
    title: 'Well-being',
    summary: 'Resilience and well-being practices that support the whole person.',
    description: [
      'Career readiness, professional growth, and resilience are central to our work.',
      'Well-being programming supports the whole person alongside career and business growth.',
    ],
    highlights: ['Resilience', 'Well-being practices', 'Whole-person support'],
    status: 'active',
    cta: { label: 'Learn more', href: routes.program('well-being') },
  },
];

/**
 * Events. Empty until WOCRA confirms dates (brief: "Publish confirmed
 * details only"). In Wix these come from Wix Events.
 */
export const events: EventItem[] = [];

export const summit: SummitInfo = {
  eyebrow: 'THE FLAGSHIP EXPERIENCE',
  formatSummary: 'Two days of leadership, connection, and a Founders Marketplace.',
  nextEdition: {
    name: 'B.I.G. Summit',
    year: 2027,
    // Shown in the approved mockup. Confirm with WOCRA before launch.
    city: 'Columbus',
    locationConfirmed: false,
    startsAt: null,
    endsAt: null,
    summary: 'Two days of leadership, connection, and a Founders Marketplace. Dates to come.',
  },
  recaps: [
    {
      year: 2026,
      title: 'B.I.G. Summit 2026',
      summary:
        'The 2026 Summit included a curated Founders Marketplace where product founders met new customers and buyers.',
      highlights: ['Founders Marketplace', 'Leadership programming', 'Community connection'],
    },
  ],
  experience: [
    { title: 'Leadership', body: 'Programming on career and leadership across consumer-facing industries.' },
    { title: 'Connection', body: 'Purpose-driven networking with professionals, founders, and leaders.' },
    { title: 'Founders Marketplace', body: 'A curated marketplace where founders meet customers and buyers.' },
  ],
};
