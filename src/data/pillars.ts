import type { MosaicTile, Pillar } from '@app-types/content';
import { routes } from '@config/routes';

/** Connect / Grow / Inspire — copy from the brief's "Give the tagline meaning" table and the mockup. */
export const pillars: Pillar[] = [
  {
    id: 'connect',
    number: '01',
    word: 'Connect.',
    line: 'Build relationships that expand access and opportunity.',
    items: [
      'We Should Know Each Other — purpose-driven networking',
      'Mentorship and peer learning',
      'Industry introductions across consumer-facing industries',
    ],
    cta: { label: 'Find your people', href: routes.join },
    imageId: 'dinner-gathering',
    imageAlt: 'A table of women sharing dinner while one leans in for a group selfie',
    theme: {
      background: '#F6F1EA',
      foreground: '#1C1726',
      accent: '#6E3420',
      rule: 'rgba(28,23,38,.18)',
      arrowInk: '#F6F1EA',
    },
  },
  {
    id: 'grow',
    number: '02',
    word: 'Grow.',
    line: 'Develop the skills, resilience, and readiness to move forward.',
    items: [
      'Executive coaching and one-on-one mentoring',
      'Career workshops — virtual sessions and in-person intensives',
      'Founder preparation, support, and well-being',
    ],
    cta: { label: 'Explore programs', href: routes.programs },
    imageId: 'grow-leader',
    imageAlt: 'A woman in a navy coat seated against an exposed brick wall',
    theme: {
      background: '#2F5E6A',
      foreground: '#F6F1EA',
      accent: '#E8C77E',
      rule: 'rgba(246,241,234,.25)',
      arrowInk: '#1C1726',
    },
  },
  {
    id: 'inspire',
    number: '03',
    word: 'Inspire.',
    line: 'Make progress visible and encourage others to act.',
    items: [
      'Member stories and founder spotlights',
      'Leadership insights',
      'Celebration — at the B.I.G. Summit and beyond',
    ],
    cta: { label: 'Read the stories', href: routes.impact },
    imageId: 'inspire-stage',
    imageAlt: 'Two women laughing in conversation on stage at the B.I.G. Summit in New York',
    theme: {
      background: '#4A2418',
      foreground: '#F6F1EA',
      accent: '#E8C77E',
      rule: 'rgba(246,241,234,.25)',
      arrowInk: '#1C1726',
    },
  },
];

/** Community mosaic rows (mockup "Photo mosaic"). Tiles link to Instagram. */
export const mosaicRowA: MosaicTile[] = [
  { id: 'a1', kind: 'photo', imageId: 'speakers-atlanta', label: 'Speakers at the B.I.G. Summit in Atlanta', width: 440, focalPoint: 'center 30%' },
  { id: 'a2', kind: 'photo', imageId: 'audience-session', label: 'Attendees listening to a session', width: 240, focalPoint: 'center 40%' },
  { id: 'a3', kind: 'photo', imageId: 'nrf-leaders', label: 'Women leaders at a retail industry conference', width: 300, focalPoint: 'center 35%' },
  { id: 'a4', kind: 'photo', imageId: 'community-evening', label: 'Three women at a WOCRA event', width: 230, focalPoint: 'center 35%' },
];

export const mosaicRowB: MosaicTile[] = [
  { id: 'b1', kind: 'word', word: 'Connect.', label: 'Connect.', width: 300, background: '#2F5E6A', foreground: '#F6F1EA' },
  { id: 'b2', kind: 'photo', imageId: 'waving-trio', label: 'Three women waving at the Summit photo backdrop', width: 380, focalPoint: 'center 30%' },
  { id: 'b3', kind: 'word', word: 'Grow.', label: 'Grow.', width: 260, background: '#C8A865', foreground: '#1C1726' },
  { id: 'b4', kind: 'photo', imageId: 'summit-arch-group', label: 'Four women at the B.I.G. Summit arch', width: 320, focalPoint: 'center 30%' },
  { id: 'b5', kind: 'word', word: 'Inspire.', label: 'Inspire.', width: 300, background: '#6E3420', foreground: '#F6F1EA' },
  { id: 'b6', kind: 'photo', imageId: 'community-red', label: 'Two women in red at a WOCRA event', width: 260, focalPoint: 'center 25%' },
];
