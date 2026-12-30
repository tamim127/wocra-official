/** Associate Board page (/associate-board). */

/** @type {import('../types').CollectionDef[]} */
export default [
  {
    id: 'AssociateBoardPage',
    displayName: 'Associate Board Page',
    kind: 'page',
    fields: [
      { key: 'seoTitle', label: 'SEO · Title', type: 'TEXT', default: 'Associate Board' },
      { key: 'seoDescription', label: 'SEO · Description', type: 'TEXT', default: 'A selective organizational leadership and service body for accomplished mid-career professionals. Kickoff planned for February 2027.' },

      { key: 'heroEyebrow', label: 'Hero · Small heading', type: 'TEXT', default: 'ANNOUNCING · DECEMBER 2026' },
      { key: 'heroTitle', label: 'Hero · Heading', type: 'TEXT', default: 'The WOCRA' },
      { key: 'heroTitleAccent', label: 'Hero · Heading (italic part)', type: 'TEXT', default: 'Associate Board' },
      { key: 'heroLead', label: 'Hero · Intro paragraph', type: 'RICH_TEXT', default: 'A selective organizational leadership and service body for accomplished mid-career professionals. Kickoff planned for February 2027.' },
      { key: 'heroButtonLabel', label: 'Hero · Button text', type: 'TEXT', default: 'Express interest' },

      { key: 'purposeEyebrow', label: 'Purpose · Small heading', type: 'TEXT', default: 'PURPOSE' },
      { key: 'purposeTitle', label: 'Purpose · Heading', type: 'TEXT', default: 'Leadership in' },
      { key: 'purposeTitleAccent', label: 'Purpose · Heading (italic part)', type: 'TEXT', default: 'service.' },
      {
        key: 'purpose',
        label: 'Purpose · Main paragraph',
        type: 'RICH_TEXT',
        default:
          'The WOCRA Associate Board is a selective body of accomplished mid-career professionals who contribute their expertise, relationships, and perspectives to advance WOCRA’s mission while gaining experience that prepares them for future board service.',
      },
      {
        key: 'distinction',
        label: 'Purpose · Note under the paragraph',
        type: 'RICH_TEXT',
        default:
          'The Associate Board is an organizational leadership and service body. It is distinct from WOCRA’s governing Board of Directors and does not imply appointment to any board.',
      },

      { key: 'membersEyebrow', label: 'What members do · Small heading', type: 'TEXT', default: 'WHAT MEMBERS DO' },
      { key: 'membersTitle', label: 'What members do · Heading', type: 'TEXT', default: 'Contribute, develop,' },
      { key: 'membersTitleAccent', label: 'What members do · Heading (italic part)', type: 'TEXT', default: 'connect.' },

      { key: 'timelineEyebrow', label: 'Timeline · Small heading', type: 'TEXT', default: 'TIMELINE' },
      { key: 'timelineTitle', label: 'Timeline · Heading', type: 'TEXT', default: 'What’s' },
      { key: 'timelineTitleAccent', label: 'Timeline · Heading (italic part)', type: 'TEXT', default: 'next.' },
      { key: 'pendingDetails', label: 'Timeline · Notice under the timeline', type: 'RICH_TEXT', default: 'Eligibility, commitments, selection process, and dates will be published once approved.' },

      { key: 'formEyebrow', label: 'Interest form · Small heading', type: 'TEXT', default: 'EXPRESS INTEREST' },
      { key: 'formTitle', label: 'Interest form · Heading', type: 'TEXT', default: 'Interested in the' },
      { key: 'formTitleAccent', label: 'Interest form · Heading (italic part)', type: 'TEXT', default: 'Associate Board?' },
      { key: 'formLead', label: 'Interest form · Intro text', type: 'RICH_TEXT', default: 'Tell us about your experience and why the Associate Board interests you. Selection details will be shared once approved.' },
      { key: 'formSubmit', label: 'Interest form · Button text', type: 'TEXT', default: 'Express interest' },
    ],
  },
  {
    id: 'AssociateBoardContributions',
    displayName: 'Associate Board · What Members Do Cards',
    kind: 'list',
    fields: [
      { key: 'title', label: 'Card · Title', type: 'TEXT' },
      { key: 'body', label: 'Card · Text', type: 'RICH_TEXT' },
    ],
    items: [
      { title: 'Contribute', body: 'Expertise, relationships, and service that advance WOCRA’s mission.' },
      { title: 'Develop', body: 'Experience relevant to future board service across organizations.' },
      { title: 'Connect', body: 'A peer group of accomplished mid-career professionals.' },
    ],
  },
  {
    id: 'AssociateBoardTimeline',
    displayName: 'Associate Board · Timeline Steps',
    kind: 'list',
    fields: [
      { key: 'label', label: 'Step · Date / label', type: 'TEXT' },
      { key: 'body', label: 'Step · Text', type: 'RICH_TEXT' },
    ],
    items: [
      { label: 'December 2026', body: 'Associate Board announced.' },
      { label: 'February 2027', body: 'Inaugural kickoff planned.' },
    ],
  },
];
