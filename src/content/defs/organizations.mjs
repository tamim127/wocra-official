/** For Organizations page (/for-organizations) and the Return on Connection module. */

const ORG_IMG = '/assets/images/summit-atlanta-group.jpg';

/** @type {import('../types').CollectionDef[]} */
export default [
  {
    id: 'ForOrganizationsPage',
    displayName: 'For Organizations Page',
    kind: 'page',
    fields: [
      { key: 'seoTitle', label: 'SEO · Title', type: 'TEXT', default: 'For Organizations' },
      { key: 'seoDescription', label: 'SEO · Description', type: 'TEXT', default: 'Speaking, training, mentorship, and founder development — built with organizations that want to create meaningful access and opportunity.' },

      { key: 'heroEyebrow', label: 'Hero · Small heading', type: 'TEXT', default: 'FOR ORGANIZATIONS' },
      { key: 'heroTitle', label: 'Hero · Heading', type: 'TEXT', default: 'Access to talent, founder networks, and' },
      { key: 'heroTitleAccent', label: 'Hero · Heading (italic part)', type: 'TEXT', default: 'workforce-development collaboration.' },
      { key: 'heroLead', label: 'Hero · Intro paragraph', type: 'RICH_TEXT', default: 'Speaking, training, mentorship, and founder development — built with organizations that want to create meaningful access and opportunity.' },
      { key: 'heroImage', label: 'Hero · Photo', type: 'IMAGE', default: ORG_IMG },
      { key: 'heroImageAlt', label: 'Hero · Photo description (for screen readers)', type: 'TEXT', default: 'Four women smiling together at the B.I.G. Summit in Atlanta' },
      { key: 'heroPrimaryLabel', label: 'Hero · First button text', type: 'TEXT', default: 'Start a Conversation' },
      { key: 'heroSecondaryLabel', label: 'Hero · Second button text', type: 'TEXT', default: 'Calculate Your Return' },

      { key: 'pathsEyebrow', label: 'Ways to partner · Small heading', type: 'TEXT', default: 'WAYS TO PARTNER' },
      { key: 'pathsTitle', label: 'Ways to partner · Heading', type: 'TEXT', default: 'Built with organizations that' },
      { key: 'pathsTitleAccent', label: 'Ways to partner · Heading (italic part)', type: 'TEXT', default: 'open doors.' },

      { key: 'returnEyebrow', label: 'Return on Connection · Small heading', type: 'TEXT', default: 'RETURN ON CONNECTION' },
      { key: 'returnTitle', label: 'Return on Connection · Heading', type: 'TEXT', default: 'What will your organization' },
      { key: 'returnTitleAccent', label: 'Return on Connection · Heading (italic part)', type: 'TEXT', default: 'get back?' },
      { key: 'returnLead', label: 'Return on Connection · Intro text', type: 'RICH_TEXT', default: 'Move the slider to plan your cohort. Then talk with us about the program that fits.' },
      { key: 'returnSliderLabel', label: 'Return on Connection · Slider label', type: 'TEXT', default: 'PEOPLE YOU’LL SEND' },
      { key: 'returnPeopleLabel', label: 'Return on Connection · Result label: people', type: 'TEXT', default: 'people taking part' },
      { key: 'returnIntrosLabel', label: 'Return on Connection · Result label: introductions', type: 'TEXT', default: 'new introductions' },
      { key: 'returnHoursLabel', label: 'Return on Connection · Result label: learning hours', type: 'TEXT', default: 'hours of learning' },
      { key: 'returnPendingText', label: 'Return on Connection · Message shown while estimates are not available', type: 'RICH_TEXT', default: 'Introduction and learning-hour estimates will appear once WOCRA confirms its program data.' },
      { key: 'returnButtonLabel', label: 'Return on Connection · Button text', type: 'TEXT', default: 'Start a Conversation' },

      { key: 'contactEyebrow', label: 'Proposal form · Small heading', type: 'TEXT', default: 'START A CONVERSATION' },
      { key: 'contactTitle', label: 'Proposal form · Heading', type: 'TEXT', default: 'Request a' },
      { key: 'contactTitleAccent', label: 'Proposal form · Heading (italic part)', type: 'TEXT', default: 'proposal.' },
      { key: 'contactLead', label: 'Proposal form · Intro text', type: 'RICH_TEXT', default: 'Tell us about your organization and what you would like to explore: speaking, training, mentorship or founder development.' },
      { key: 'contactSubmit', label: 'Proposal form · Button text', type: 'TEXT', default: 'Request a proposal' },

      { key: 'speakingEyebrow', label: 'Speaking form · Small heading', type: 'TEXT', default: 'SPEAKING' },
      { key: 'speakingTitle', label: 'Speaking form · Heading', type: 'TEXT', default: 'Invite WOCRA' },
      { key: 'speakingTitleAccent', label: 'Speaking form · Heading (italic part)', type: 'TEXT', default: 'to speak.' },
      { key: 'speakingLead', label: 'Speaking form · Intro text', type: 'RICH_TEXT', default: 'Share the event, the audience and the date. Keynotes cover leadership, AI and career growth.' },
      { key: 'speakingSubmit', label: 'Speaking form · Button text', type: 'TEXT', default: 'Send speaking request' },
    ],
  },
  {
    id: 'OrgPaths',
    displayName: 'For Organizations · Ways to Partner',
    kind: 'list',
    fields: [
      { key: 'title', label: 'Way to partner · Title', type: 'TEXT' },
      { key: 'summary', label: 'Way to partner · Short summary', type: 'RICH_TEXT' },
      { key: 'detail', label: 'Way to partner · Details', type: 'RICH_TEXT' },
    ],
    items: [
      {
        title: 'Speaking',
        summary: 'Keynotes on leadership, AI, and career growth.',
        detail: 'Keynotes and conversations for leadership events, employee programs, and industry gatherings.',
      },
      {
        title: 'Training',
        summary: 'Career readiness and professional advancement for your teams.',
        detail: 'Workforce-development collaboration focused on career readiness, leadership, and resilience.',
      },
      {
        title: 'Mentorship',
        summary: 'Connect your leaders with emerging talent.',
        detail: 'Mentorship that lets executives and allies put their influence and experience to purposeful use.',
      },
      {
        title: 'Founder development',
        summary: 'Curate a month at The Founders House or a Marketplace.',
        detail: 'Access to founder networks through curated marketplaces and The Founders House partnership opportunities.',
      },
    ],
  },
  {
    id: 'ReturnOnConnectionSettings',
    displayName: 'Return on Connection · Settings',
    kind: 'page',
    fields: [
      // Leave both numbers EMPTY until WOCRA has documented programme figures: the calculator then shows
      // its "estimates will appear" state instead of numbers.
      { key: 'introductionsPerPerson', label: 'Estimate · New introductions per person (leave empty until WOCRA confirms the data)', type: 'NUMBER' },
      { key: 'learningHoursPerPerson', label: 'Estimate · Hours of learning per person (leave empty until WOCRA confirms the data)', type: 'NUMBER' },
      { key: 'sourceNote', label: 'Estimate · Source note (shown under the numbers)', type: 'TEXT' },
      { key: 'disclaimer', label: 'Estimate · Disclaimer', type: 'TEXT', default: 'Estimates for planning, not guarantees.' },
    ],
  },
];
