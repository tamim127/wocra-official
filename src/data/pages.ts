import type { PageIntro } from '@app-types/content';

/**
 * Page copy for inner pages. Sourced from the WOCRA'27 Creative and
 * Execution Brief (mission, vision, positioning, value proposition,
 * FAQ). In Wix this becomes a "Pages" CMS collection or rich-text fields.
 */

export const missionVision = {
  mission:
    'To connect women of color across consumer-focused industries with the relationships, resources, and opportunities that fuel career advancement, business growth, and lasting economic opportunity.',
  vision: 'A future where women of color thrive, lead, and shape an economy of opportunity for all.',
  positioning:
    'WOCRA connects women of color across consumer-focused industries with relationships, resources, and opportunities that support career readiness, professional advancement, entrepreneurship, and economic growth. Our intentionally inclusive community brings together professionals, founders, employers, and leaders who can create meaningful access and opportunity.',
  homeLead:
    'We advance economic opportunity for women of color through career and leadership development, entrepreneurship, and well-being across consumer-facing industries. Wherever you are in your journey, our community offers meaningful connections and practical opportunities to grow. Our programs are open to all.',
};

export const evolution = {
  heading: 'WOC Retail Alliance is now WOC Rise & Advance',
  paragraphs: [
    'You can continue to call us WOCRA.',
    'Our new name reflects the work we are building across consumer-facing industries: meaningful connections, career and leadership development, entrepreneurship, and well-being.',
    'Our commitment to women of color remains central, and our programs are open to all. Whether you are building a career, growing a business, or navigating what comes next, there is a place for you here.',
  ],
  faq: [
    { q: 'Why the change?', a: 'Our work has expanded beyond retail, and our name now reflects that reach.' },
    { q: 'Is this a new organization?', a: 'It is the evolution of the organization and community built as WOC Retail Alliance.' },
    { q: 'Is participation limited to women of color?', a: 'Our work centers their experiences and needs, and our programs are open to all.' },
    { q: 'What happened to We Should Know Each Other?', a: 'It continues as our purpose-driven networking experience.' },
    { q: 'What is the Associate Board?', a: 'A selective organizational leadership and service body. Commitments and selection details will be published when approved.' },
  ],
};

export const audiences = [
  { title: 'Professionals', body: 'Relationships, mentorship, and career possibilities at every career stage.' },
  { title: 'Founders', body: 'Visibility, customers, and business relationships.' },
  { title: 'Organizations', body: 'Access to talent, founder networks, and workforce-development collaboration.' },
  { title: 'Executives and allies', body: 'A way to put influence and experience to purposeful use.' },
];

export const intros: Record<string, PageIntro> = {
  about: {
    eyebrow: 'ABOUT WOCRA',
    title: 'The next chapter of the community you',
    titleAccent: 'already know.',
    lead: 'WOC Rise & Advance is the evolution of WOC Retail Alliance — with a broader commitment to economic opportunity, career and leadership development, entrepreneurship, and well-being across consumer-facing industries.',
  },
  community: {
    eyebrow: 'COMMUNITY',
    title: 'A place for you,',
    titleAccent: 'wherever you are.',
    lead: 'Our programming is shaped by the experiences and needs of women of color and is open to all — professionals at every career stage, founders, and people navigating transitions.',
  },
  programs: {
    eyebrow: 'PROGRAMS & EVENTS',
    title: 'Programs that meet you',
    titleAccent: 'where you are.',
    lead: 'Networking, coaching, mentoring, well-being, and conversations with leaders across consumer-facing industries.',
  },
  summit: {
    eyebrow: 'THE FLAGSHIP EXPERIENCE',
    title: 'B.I.G.',
    titleAccent: 'Summit',
    lead: 'Two days of leadership, connection, and a Founders Marketplace.',
  },
  founders: {
    eyebrow: 'FOUNDERS',
    title: 'Visibility, customers, and',
    titleAccent: 'relationships.',
    lead: 'Marketplace opportunities for founders across consumer-facing industries — and The Founders House, coming Summer ’27.',
  },
  foundersHouse: {
    eyebrow: 'COMING SUMMER ’27 · COLUMBUS',
    title: 'The Founders House',
    titleAccent: 'by WOCRA',
    lead: 'A planned curated storefront where founders sell, meet buyers, and gather with community.',
  },
  associateBoard: {
    eyebrow: 'ANNOUNCING · DECEMBER 2026',
    title: 'The WOCRA',
    titleAccent: 'Associate Board',
    lead: 'A selective organizational leadership and service body for accomplished mid-career professionals. Kickoff planned for February 2027.',
  },
  organizations: {
    eyebrow: 'FOR ORGANIZATIONS',
    title: 'Access to talent, founder networks, and',
    titleAccent: 'workforce-development collaboration.',
    lead: 'Speaking, training, mentorship, and founder development — built with organizations that want to create meaningful access and opportunity.',
  },
  impact: {
    eyebrow: 'IMPACT & STORIES',
    title: 'Connections That Create',
    titleAccent: 'Opportunity',
    lead: 'One introduction. What happened next. Each story states the starting point, the WOCRA connection, the opportunity, and the verified outcome.',
  },
  insights: {
    eyebrow: 'INSIGHTS',
    title: 'Practical insight for careers,',
    titleAccent: 'leaders, and founders.',
    lead: 'Career, leadership, founder, and industry content from the WOCRA community.',
  },
  donate: {
    eyebrow: 'SUPPORT THE MISSION',
    title: 'Your gift creates pathways to',
    titleAccent: 'career and business growth.',
    lead: 'Support programs that connect women of color across consumer-facing industries with relationships, resources, and opportunity.',
  },
  privacy: {
    eyebrow: 'PRIVACY',
    title: 'Privacy',
    titleAccent: 'policy',
    lead: 'How WOCRA collects, uses, and protects the information you share with us.',
  },
};

export const associateBoard = {
  purpose:
    'The WOCRA Associate Board is a selective body of accomplished mid-career professionals who contribute their expertise, relationships, and perspectives to advance WOCRA’s mission while gaining experience that prepares them for future board service.',
  distinction:
    'The Associate Board is an organizational leadership and service body. It is distinct from WOCRA’s governing Board of Directors and does not imply appointment to any board.',
  contributions: [
    { title: 'Contribute', body: 'Expertise, relationships, and service that advance WOCRA’s mission.' },
    { title: 'Develop', body: 'Experience relevant to future board service across organizations.' },
    { title: 'Connect', body: 'A peer group of accomplished mid-career professionals.' },
  ],
  timeline: [
    { label: 'December 2026', body: 'Associate Board announced.' },
    { label: 'February 2027', body: 'Inaugural kickoff planned.' },
  ],
  pendingDetails: 'Eligibility, commitments, selection process, and dates will be published once approved.',
};
