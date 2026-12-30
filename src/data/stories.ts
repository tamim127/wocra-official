import type { ImpactStory } from '@app-types/content';
import { routes } from '@config/routes';

/**
 * Impact stories — "Connections That Create Opportunity".
 *
 * These are the three initial examples named in the brief. All three are
 * still being verified by WOCRA, so each is marked `in_verification` and
 * any fact WOCRA has not supplied is `null` (rendered as "To be confirmed").
 * Do not mark a story `verified` until WOCRA signs off on facts and
 * permissions (brief: "No fabricated quotations, invented impact numbers,
 * or implied partner endorsements").
 */
export const impactStories: ImpactStory[] = [
  {
    id: 'career-connection',
    slug: 'career-connection-sephora',
    audienceLabel: 'Professional',
    category: 'career_advancement',
    categoryLabel: 'CAREER ADVANCEMENT',
    title: 'From a WOCRA gathering to a career connection at Sephora',
    context: null,
    verification: 'in_verification',
    steps: [
      { key: 'starting_point', label: 'STARTING POINT', value: null },
      { key: 'connection', label: 'WOCRA CONNECTION', value: 'An introduction made at a WOCRA gathering' },
      { key: 'opportunity', label: 'OPPORTUNITY', value: 'A career conversation with Sephora' },
      { key: 'outcome', label: 'OUTCOME', value: null },
    ],
    cta: { label: 'Attend a gathering', href: routes.programs },
  },
  {
    id: 'founders-marketplace',
    slug: 'big-summit-founders-marketplace',
    audienceLabel: 'Founder',
    category: 'founder_business_growth',
    categoryLabel: 'FOUNDER & BUSINESS GROWTH',
    title: 'At the B.I.G. Summit, founders found their next customers',
    context: 'B.I.G. Summit 2026 · Founders Marketplace',
    verification: 'in_verification',
    steps: [
      { key: 'starting_point', label: 'STARTING POINT', value: 'Product founders seeking new customers and buyers' },
      { key: 'connection', label: 'WOCRA CONNECTION', value: 'A curated Founders Marketplace at the B.I.G. Summit' },
      { key: 'opportunity', label: 'OPPORTUNITY', value: 'Direct sales and buyer relationships' },
      // The mockup states "New customers and buyer relationships for 11 founders".
      // Restore that value only after WOCRA confirms the number.
      { key: 'outcome', label: 'OUTCOME', value: null },
    ],
    cta: { label: 'Explore founder opportunities', href: routes.founders },
  },
  {
    id: 'ai-leadership-keynote',
    slug: 'ai-for-leadership-keynote',
    audienceLabel: 'Organization',
    category: 'organizational_collaboration',
    categoryLabel: 'ORGANIZATIONAL COLLABORATION',
    title: 'WOCRA delivers the AI for Leadership keynote at Walmart’s Spark Growth Summit',
    context: null,
    verification: 'in_verification',
    steps: [
      { key: 'starting_point', label: 'STARTING POINT', value: null },
      { key: 'contribution', label: 'WOCRA CONTRIBUTION', value: 'The AI for Leadership keynote' },
      { key: 'opportunity', label: 'OPPORTUNITY', value: null },
      { key: 'outcome', label: 'OUTCOME', value: null },
    ],
    cta: { label: 'Start a conversation', href: routes.partner },
  },
];
