/** About page: hero, mission & vision, our evolution (+ FAQ), who we serve, leadership, closing buttons. */
const lead =
  'WOC Rise & Advance is the evolution of WOC Retail Alliance — with a broader commitment to economic opportunity, career and leadership development, entrepreneurship, and well-being across consumer-facing industries.';

/** @type {import('../types').CollectionDef[]} */
export default [
  {
    id: 'AboutPage',
    displayName: 'About Page',
    kind: 'page',
    fields: [
      { key: 'seoTitle', label: 'SEO · Title', type: 'TEXT', default: 'About' },
      { key: 'seoDescription', label: 'SEO · Description', type: 'RICH_TEXT', default: lead },

      { key: 'heroEyebrow', label: 'Hero · Small heading', type: 'TEXT', default: 'ABOUT WOCRA' },
      { key: 'heroTitle', label: 'Hero · Heading', type: 'TEXT', default: 'The next chapter of the community you' },
      { key: 'heroTitleAccent', label: 'Hero · Heading (highlighted words)', type: 'TEXT', default: 'already know.' },
      { key: 'heroLead', label: 'Hero · Intro paragraph', type: 'RICH_TEXT', default: lead },
      { key: 'heroImage', label: 'Hero · Photo', type: 'IMAGE', default: '/assets/images/speakers-atlanta.jpg' },
      {
        key: 'heroImageAlt',
        label: 'Hero · Photo description (for screen readers)',
        type: 'TEXT',
        default: 'Four women, including speakers, at the B.I.G. Summit in Atlanta',
      },
      { key: 'heroPrimaryLabel', label: 'Hero · Button 1 text', type: 'TEXT', default: 'Join Our Community' },
      { key: 'heroPrimaryHref', label: 'Hero · Button 1 link', type: 'URL', default: '/community#join' },
      { key: 'heroSecondaryLabel', label: 'Hero · Button 2 text', type: 'TEXT', default: 'Why we changed our name' },
      { key: 'heroSecondaryHref', label: 'Hero · Button 2 link', type: 'URL', default: '#our-evolution' },

      { key: 'missionEyebrow', label: 'Mission & Vision · Small heading', type: 'TEXT', default: 'MISSION & VISION' },
      { key: 'missionTitle', label: 'Mission & Vision · Heading', type: 'TEXT', default: 'Why' },
      { key: 'missionTitleAccent', label: 'Mission & Vision · Heading (highlighted words)', type: 'TEXT', default: 'we exist.' },
      { key: 'missionLabel', label: 'Mission & Vision · Mission label', type: 'TEXT', default: 'Our mission' },
      {
        key: 'missionText',
        label: 'Mission & Vision · Mission statement',
        type: 'RICH_TEXT',
        default:
          'To connect women of color across consumer-focused industries with the relationships, resources, and opportunities that fuel career advancement, business growth, and lasting economic opportunity.',
      },
      { key: 'visionLabel', label: 'Mission & Vision · Vision label', type: 'TEXT', default: 'Our vision' },
      {
        key: 'visionText',
        label: 'Mission & Vision · Vision statement',
        type: 'RICH_TEXT',
        default: 'A future where women of color thrive, lead, and shape an economy of opportunity for all.',
      },
      {
        key: 'positioning',
        label: 'Mission & Vision · Closing paragraph',
        type: 'RICH_TEXT',
        default:
          'WOCRA connects women of color across consumer-focused industries with relationships, resources, and opportunities that support career readiness, professional advancement, entrepreneurship, and economic growth. Our intentionally inclusive community brings together professionals, founders, employers, and leaders who can create meaningful access and opportunity.',
      },

      { key: 'evolutionEyebrow', label: 'Our Evolution · Small heading', type: 'TEXT', default: 'OUR EVOLUTION' },
      { key: 'evolutionHeading', label: 'Our Evolution · Heading', type: 'TEXT', default: 'WOC Retail Alliance is now WOC Rise & Advance' },
      {
        key: 'evolutionParagraphs',
        label: 'Our Evolution · Paragraphs (separate with a blank line; the first one is shown large)',
        type: 'RICH_TEXT',
        default: [
          'You can continue to call us WOCRA.',
          'Our new name reflects the work we are building across consumer-facing industries: meaningful connections, career and leadership development, entrepreneurship, and well-being.',
          'Our commitment to women of color remains central, and our programs are open to all. Whether you are building a career, growing a business, or navigating what comes next, there is a place for you here.',
        ].join('\n\n'),
      },
      { key: 'faqTitle', label: 'Our Evolution · FAQ heading', type: 'TEXT', default: 'Questions about the change' },

      { key: 'audiencesEyebrow', label: 'Who We Serve · Small heading', type: 'TEXT', default: 'WHO WE SERVE' },
      { key: 'audiencesTitle', label: 'Who We Serve · Heading', type: 'TEXT', default: 'Open to all,' },
      { key: 'audiencesTitleAccent', label: 'Who We Serve · Heading (highlighted words)', type: 'TEXT', default: 'shaped by women of color.' },

      { key: 'leadershipEyebrow', label: 'Leadership · Small heading', type: 'TEXT', default: 'LEADERSHIP' },
      { key: 'leadershipTitle', label: 'Leadership · Heading', type: 'TEXT', default: 'The people behind' },
      { key: 'leadershipTitleAccent', label: 'Leadership · Heading (highlighted words)', type: 'TEXT', default: 'WOCRA.' },
      { key: 'leadershipEmptyTitle', label: 'Leadership · Message when no profiles are published (heading)', type: 'TEXT', default: 'Leadership profiles are coming soon' },
      {
        key: 'leadershipEmptyBody',
        label: 'Leadership · Message when no profiles are published (text)',
        type: 'RICH_TEXT',
        default: 'Board and leadership profiles will be published once names, roles, bios, and photo permissions are confirmed.',
      },

      { key: 'ctaEyebrow', label: 'Closing band · Small heading', type: 'TEXT', default: 'GET INVOLVED' },
      { key: 'ctaTitle', label: 'Closing band · Heading', type: 'TEXT', default: 'Find your place' },
      { key: 'ctaTitleAccent', label: 'Closing band · Heading (highlighted words)', type: 'TEXT', default: 'in the community.' },
      { key: 'cta1Label', label: 'Closing band · Button 1 text', type: 'TEXT', default: 'Join Our Community' },
      { key: 'cta1Href', label: 'Closing band · Button 1 link', type: 'URL', default: '/community#join' },
      { key: 'cta2Label', label: 'Closing band · Button 2 text', type: 'TEXT', default: 'Programs & Events' },
      { key: 'cta2Href', label: 'Closing band · Button 2 link', type: 'URL', default: '/programs' },
      { key: 'cta3Label', label: 'Closing band · Button 3 text', type: 'TEXT', default: 'Partner With Us' },
      { key: 'cta3Href', label: 'Closing band · Button 3 link', type: 'URL', default: '/for-organizations#contact' },
    ],
  },
  {
    id: 'AboutFaq',
    displayName: 'About · Questions about the change (FAQ)',
    kind: 'list',
    fields: [
      { key: 'question', label: 'Question', type: 'TEXT' },
      { key: 'answer', label: 'Answer', type: 'RICH_TEXT' },
    ],
    items: [
      { question: 'Why the change?', answer: 'Our work has expanded beyond retail, and our name now reflects that reach.' },
      { question: 'Is this a new organization?', answer: 'It is the evolution of the organization and community built as WOC Retail Alliance.' },
      { question: 'Is participation limited to women of color?', answer: 'Our work centers their experiences and needs, and our programs are open to all.' },
      { question: 'What happened to We Should Know Each Other?', answer: 'It continues as our purpose-driven networking experience.' },
      {
        question: 'What is the Associate Board?',
        answer: 'A selective organizational leadership and service body. Commitments and selection details will be published when approved.',
      },
    ],
  },
  {
    id: 'AboutAudiences',
    displayName: 'About · Who we serve (cards)',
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
