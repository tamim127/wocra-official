/** Community page: hero, who belongs, the community strip heading, signup band. (Connect/Grow/Inspire + photo rows belong to the Home collections.) */
const lead =
  'Our programming is shaped by the experiences and needs of women of color and is open to all — professionals at every career stage, founders, and people navigating transitions.';

/** @type {import('../types').CollectionDef[]} */
export default [
  {
    id: 'CommunityPage',
    displayName: 'Community Page',
    kind: 'page',
    fields: [
      { key: 'seoTitle', label: 'SEO · Title', type: 'TEXT', default: 'Community' },
      { key: 'seoDescription', label: 'SEO · Description', type: 'RICH_TEXT', default: lead },

      { key: 'heroEyebrow', label: 'Hero · Small heading', type: 'TEXT', default: 'COMMUNITY' },
      { key: 'heroTitle', label: 'Hero · Heading', type: 'TEXT', default: 'A place for you,' },
      { key: 'heroTitleAccent', label: 'Hero · Heading (highlighted words)', type: 'TEXT', default: 'wherever you are.' },
      { key: 'heroLead', label: 'Hero · Intro paragraph', type: 'RICH_TEXT', default: lead },
      { key: 'heroImage', label: 'Hero · Photo', type: 'IMAGE', default: '/assets/images/dinner-gathering.jpg' },
      {
        key: 'heroImageAlt',
        label: 'Hero · Photo description (for screen readers)',
        type: 'TEXT',
        default: 'A table of women sharing dinner at a WOCRA gathering',
      },
      { key: 'heroPrimaryLabel', label: 'Hero · Button 1 text', type: 'TEXT', default: 'Join Our Community' },
      { key: 'heroPrimaryHref', label: 'Hero · Button 1 link', type: 'URL', default: '#join' },
      { key: 'heroSecondaryLabel', label: 'Hero · Button 2 text (links to our Instagram)', type: 'TEXT', default: 'Follow on Instagram' },

      { key: 'belongEyebrow', label: 'Who Belongs · Small heading', type: 'TEXT', default: 'WHO BELONGS' },
      { key: 'belongTitle', label: 'Who Belongs · Heading', type: 'TEXT', default: 'There is a place' },
      { key: 'belongTitleAccent', label: 'Who Belongs · Heading (highlighted words)', type: 'TEXT', default: 'for you here.' },

      { key: 'mosaicHeading', label: 'Community strip · Heading', type: 'TEXT', default: 'Professionals, founders, and the leaders who' },
      { key: 'mosaicHeadingAccent', label: 'Community strip · Heading (highlighted words)', type: 'TEXT', default: 'open doors.' },
      { key: 'mosaicLinkLabel', label: 'Community strip · Link text', type: 'TEXT', default: 'Explore programs' },
      { key: 'mosaicLinkHref', label: 'Community strip · Link', type: 'URL', default: '/programs' },

      { key: 'signupHeading', label: 'Join band · Heading', type: 'TEXT', default: 'You are' },
      { key: 'signupHeadingAccent', label: 'Join band · Heading (highlighted words)', type: 'TEXT', default: 'not alone.' },
      {
        key: 'signupLead',
        label: 'Join band · Intro text',
        type: 'RICH_TEXT',
        default: 'Join the WOCRA community for program dates, founder opportunities, and ways to connect.',
      },
    ],
  },
  {
    id: 'CommunityAudiences',
    displayName: 'Community · Who belongs (cards)',
    kind: 'list',
    fields: [
      { key: 'title', label: 'Card · Title', type: 'TEXT' },
      { key: 'body', label: 'Card · Text', type: 'RICH_TEXT' },
    ],
    items: [
      { title: 'Professionals', body: 'Relationships, mentorship, and career possibilities at every career stage.' },
      { title: 'Founders', body: 'Visibility, customers, and business relationships.' },
      { title: 'Organizations', body: 'Access to talent, founder networks, and workforce-development collaboration.' },
      { title: 'Executives and allies', body: 'A way to put influence and experience to purposeful use.' },
    ],
  },
];
