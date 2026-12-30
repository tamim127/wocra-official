/** B.I.G. Summit page (/big-summit) and the Summit facts shared with the home page. */

const SUMMIT_IMG = '/assets/images/summit-session.jpg';

/** @type {import('../types').CollectionDef[]} */
export default [
  {
    id: 'BigSummitPage',
    displayName: 'B.I.G. Summit Page',
    kind: 'page',
    fields: [
      { key: 'seoTitle', label: 'SEO · Title', type: 'TEXT', default: 'B.I.G. Summit' },
      { key: 'seoDescription', label: 'SEO · Description', type: 'TEXT', default: 'Two days of leadership, connection, and a Founders Marketplace.' },

      { key: 'heroImage', label: 'Hero · Background photo', type: 'IMAGE', default: SUMMIT_IMG },
      { key: 'heroImageAlt', label: 'Hero · Background photo description (for screen readers)', type: 'TEXT', default: 'A panel conversation on stage at the B.I.G. Summit in front of a full audience' },
      { key: 'heroNotifyLabel', label: 'Hero · First button text', type: 'TEXT', default: 'Get Notified' },
      { key: 'heroRecapLabel', label: 'Hero · Second button text', type: 'TEXT', default: '2026 Recap' },
      { key: 'heroTitleLine1', label: 'Hero · Heading (first line)', type: 'TEXT', default: 'B.I.G.' },
      { key: 'heroTitleLine2', label: 'Hero · Heading (second line, italic)', type: 'TEXT', default: 'Summit' },
      { key: 'heroDatesFallback', label: 'Hero · Text shown after the summary while dates are not confirmed', type: 'TEXT', default: 'Dates to come.' },
      { key: 'heroStripText', label: 'Hero · Bottom strip text', type: 'TEXT', default: 'Be first to know when registration opens' },
      { key: 'heroUpdatesLabel', label: 'Hero · Bottom strip link text', type: 'TEXT', default: 'Sign up for updates' },

      { key: 'experienceEyebrow', label: 'Experience · Small heading', type: 'TEXT', default: 'THE EXPERIENCE' },

      { key: 'scheduleEyebrow', label: 'Schedule · Small heading', type: 'TEXT', default: 'SCHEDULE' },
      { key: 'scheduleTitle', label: 'Schedule · Heading', type: 'TEXT', default: 'Dates &' },
      { key: 'scheduleTitleAccent', label: 'Schedule · Heading (italic part)', type: 'TEXT', default: 'registration.' },
      { key: 'scheduleEmptyTitle', label: 'Schedule · Message title when no dates are published', type: 'TEXT', default: 'Summit dates will be announced' },
      { key: 'scheduleEmptyBody', label: 'Schedule · Message text when no dates are published', type: 'RICH_TEXT', default: 'Dates, venue, and registration open once they are confirmed. Sign up and you will be the first to know.' },

      { key: 'recapEyebrow', label: 'Recaps · Small heading', type: 'TEXT', default: 'LOOKING BACK' },
      { key: 'recapTitle', label: 'Recaps · Heading', type: 'TEXT', default: 'Summit' },
      { key: 'recapTitleAccent', label: 'Recaps · Heading (italic part)', type: 'TEXT', default: 'recaps.' },
      { key: 'recapLinkLabel', label: 'Recaps · Link text under each recap', type: 'TEXT', default: 'Stories from the Summit' },
      { key: 'recapLinkHref', label: 'Recaps · Link address', type: 'URL', default: '/impact' },
      { key: 'pastEventsTitle', label: 'Recaps · Past events heading', type: 'TEXT', default: 'Past Summit events' },

      { key: 'updatesEyebrow', label: 'Updates form · Small heading', type: 'TEXT', default: 'BE FIRST TO KNOW' },
      { key: 'updatesTitle', label: 'Updates form · Heading', type: 'TEXT', default: 'Get Summit' },
      { key: 'updatesTitleAccent', label: 'Updates form · Heading (italic part)', type: 'TEXT', default: 'updates.' },
      { key: 'updatesLead', label: 'Updates form · Intro text', type: 'RICH_TEXT', default: 'Registration, speakers and venue news for the next B.I.G. Summit.' },
      { key: 'updatesSubmit', label: 'Updates form · Button text', type: 'TEXT', default: 'Get Summit updates' },
    ],
  },
  {
    id: 'SummitSettings',
    displayName: 'B.I.G. Summit · Next Edition',
    kind: 'page',
    fields: [
      { key: 'eyebrow', label: 'Summit · Small heading', type: 'TEXT', default: 'THE FLAGSHIP EXPERIENCE' },
      { key: 'formatSummary', label: 'Summit · One-line summary (also the heading of "The experience")', type: 'TEXT', default: 'Two days of leadership, connection, and a Founders Marketplace.' },
      { key: 'editionName', label: 'Next edition · Name', type: 'TEXT', default: 'B.I.G. Summit' },
      { key: 'editionYear', label: 'Next edition · Year', type: 'NUMBER', default: 2027 },
      { key: 'editionCity', label: 'Next edition · City (leave empty if not announced)', type: 'TEXT', default: 'Columbus' },
      { key: 'editionLocationConfirmed', label: 'Next edition · City is confirmed', type: 'BOOLEAN', default: false },
      { key: 'editionSummary', label: 'Next edition · Summary', type: 'RICH_TEXT', default: 'Two days of leadership, connection, and a Founders Marketplace. Dates to come.' },
      { key: 'editionStartsAt', label: 'Next edition · Start date (format 2027-05-14, leave empty until confirmed)', type: 'TEXT' },
      { key: 'editionEndsAt', label: 'Next edition · End date (format 2027-05-15, leave empty until confirmed)', type: 'TEXT' },
    ],
  },
  {
    id: 'SummitExperience',
    displayName: 'B.I.G. Summit · The Experience Cards',
    kind: 'list',
    fields: [
      { key: 'title', label: 'Card · Title', type: 'TEXT' },
      { key: 'body', label: 'Card · Text', type: 'RICH_TEXT' },
    ],
    items: [
      { title: 'Leadership', body: 'Programming on career and leadership across consumer-facing industries.' },
      { title: 'Connection', body: 'Purpose-driven networking with professionals, founders, and leaders.' },
      { title: 'Founders Marketplace', body: 'A curated marketplace where founders meet customers and buyers.' },
    ],
  },
  {
    id: 'SummitRecaps',
    displayName: 'B.I.G. Summit · Recaps',
    kind: 'list',
    fields: [
      { key: 'year', label: 'Recap · Year', type: 'NUMBER' },
      { key: 'title', label: 'Recap · Title', type: 'TEXT' },
      { key: 'summary', label: 'Recap · Summary', type: 'RICH_TEXT' },
      { key: 'highlight1', label: 'Recap · Highlight tag 1', type: 'TEXT' },
      { key: 'highlight2', label: 'Recap · Highlight tag 2', type: 'TEXT' },
      { key: 'highlight3', label: 'Recap · Highlight tag 3', type: 'TEXT' },
      { key: 'highlight4', label: 'Recap · Highlight tag 4 (optional)', type: 'TEXT' },
    ],
    items: [
      {
        year: 2026,
        title: 'B.I.G. Summit 2026',
        summary: 'The 2026 Summit included a curated Founders Marketplace where product founders met new customers and buyers.',
        highlight1: 'Founders Marketplace',
        highlight2: 'Leadership programming',
        highlight3: 'Community connection',
        highlight4: '',
      },
    ],
  },
];
