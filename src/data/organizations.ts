import type { OrgPath, ReturnModel } from '@app-types/content';

/** For Organizations paths — titles and summaries from the mockup; details from the brief. */
export const orgPaths: OrgPath[] = [
  {
    id: 'speaking',
    title: 'Speaking',
    summary: 'Keynotes on leadership, AI, and career growth.',
    detail: 'Keynotes and conversations for leadership events, employee programs, and industry gatherings.',
  },
  {
    id: 'training',
    title: 'Training',
    summary: 'Career readiness and professional advancement for your teams.',
    detail: 'Workforce-development collaboration focused on career readiness, leadership, and resilience.',
  },
  {
    id: 'mentorship',
    title: 'Mentorship',
    summary: 'Connect your leaders with emerging talent.',
    detail: 'Mentorship that lets executives and allies put their influence and experience to purposeful use.',
  },
  {
    id: 'founder-development',
    title: 'Founder development',
    summary: 'Curate a month at The Founders House or a Marketplace.',
    detail: 'Access to founder networks through curated marketplaces and The Founders House partnership opportunities.',
  },
];

/**
 * "Return on Connection" planning model.
 *
 * The mockup multiplied team size by fixed ratios (×5 introductions,
 * ×12 learning hours) that are not backed by WOCRA data. The brief forbids
 * invented impact numbers, so ratios stay null until WOCRA supplies
 * documented programme figures. The UI then shows real estimates.
 */
export const returnModel: ReturnModel = {
  ratios: null,
  sourceNote: null,
  disclaimer: 'Estimates for planning, not guarantees.',
};
