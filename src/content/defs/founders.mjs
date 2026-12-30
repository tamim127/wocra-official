/** Founders page (/founders), The Founders House page (/founders-house) and their shared founder content. */

const ARCH_IMG = '/assets/images/summit-arch-group.jpg';
const MARKETPLACE_IMG = '/assets/images/founders-marketplace.jpg';
const HOUSE_IMG = '/assets/images/founders-house-concept.jpg';

/** @type {import('../types').CollectionDef[]} */
export default [
  {
    id: 'FoundersPage',
    displayName: 'Founders Page',
    kind: 'page',
    fields: [
      { key: 'seoTitle', label: 'SEO · Title', type: 'TEXT', default: 'Founders' },
      { key: 'seoDescription', label: 'SEO · Description', type: 'TEXT', default: 'Marketplace opportunities for founders across consumer-facing industries — and The Founders House, coming Summer ’27.' },

      { key: 'heroEyebrow', label: 'Hero · Small heading', type: 'TEXT', default: 'FOUNDERS' },
      { key: 'heroTitle', label: 'Hero · Heading', type: 'TEXT', default: 'Visibility, customers, and' },
      { key: 'heroTitleAccent', label: 'Hero · Heading (italic part)', type: 'TEXT', default: 'relationships.' },
      { key: 'heroLead', label: 'Hero · Intro paragraph', type: 'RICH_TEXT', default: 'Marketplace opportunities for founders across consumer-facing industries — and The Founders House, coming Summer ’27.' },
      { key: 'heroImage', label: 'Hero · Photo', type: 'IMAGE', default: ARCH_IMG },
      { key: 'heroImageAlt', label: 'Hero · Photo description (for screen readers)', type: 'TEXT', default: 'Four women posing in front of the B.I.G. Summit WOCRA arch and balloon garland' },
      { key: 'heroPrimaryLabel', label: 'Hero · First button text', type: 'TEXT', default: 'Express founder interest' },
      { key: 'heroSecondaryLabel', label: 'Hero · Second button text', type: 'TEXT', default: 'The Founders House' },
      { key: 'heroSecondaryHref', label: 'Hero · Second button link', type: 'URL', default: '/founders-house' },

      { key: 'opportunitiesEyebrow', label: 'Opportunities · Small heading', type: 'TEXT', default: 'OPPORTUNITIES' },
      { key: 'opportunitiesTitle', label: 'Opportunities · Heading', type: 'TEXT', default: 'Where founders' },
      { key: 'opportunitiesTitleAccent', label: 'Opportunities · Heading (italic part)', type: 'TEXT', default: 'get seen.' },

      { key: 'spotlightKicker', label: 'Founder spotlight · Small heading above the name', type: 'TEXT', default: 'FOUNDER SPOTLIGHT' },

      { key: 'storyEyebrow', label: 'Founder story · Small heading', type: 'TEXT', default: 'FOUNDER STORY' },
      { key: 'storyTitle', label: 'Founder story · Heading', type: 'TEXT', default: 'One introduction.' },
      { key: 'storyTitleAccent', label: 'Founder story · Heading (italic part)', type: 'TEXT', default: 'What happened next.' },

      { key: 'formEyebrow', label: 'Interest form · Small heading', type: 'TEXT', default: 'FOR FOUNDERS' },
      { key: 'formTitle', label: 'Interest form · Heading', type: 'TEXT', default: 'Tell us about' },
      { key: 'formTitleAccent', label: 'Interest form · Heading (italic part)', type: 'TEXT', default: 'your business.' },
      { key: 'formLead', label: 'Interest form · Intro text', type: 'RICH_TEXT', default: 'Share what you make and where you sell. The WOCRA team follows up about the Founders Marketplace and The Founders House.' },
      { key: 'formSubmit', label: 'Interest form · Button text', type: 'TEXT', default: 'Express founder interest' },
    ],
  },
  {
    id: 'FoundersOpportunities',
    displayName: 'Founders Page · Opportunity Cards',
    kind: 'list',
    fields: [
      { key: 'title', label: 'Card · Title', type: 'TEXT' },
      { key: 'body', label: 'Card · Text', type: 'RICH_TEXT' },
      { key: 'href', label: 'Card · Link address', type: 'URL' },
    ],
    items: [
      { title: 'Founders Marketplace', body: 'A curated marketplace at the B.I.G. Summit where founders meet customers and buyers.', href: '/big-summit' },
      { title: 'The Founders House', body: 'A planned curated storefront in Columbus, coming Summer ’27.', href: '/founders-house' },
      { title: 'Community & programs', body: 'Networking, coaching, and mentoring alongside professionals and leaders.', href: '/programs' },
    ],
  },
  {
    id: 'FounderSpotlights',
    displayName: 'Founder Spotlights',
    kind: 'list',
    fields: [
      { key: 'name', label: 'Spotlight · Founder name', type: 'TEXT' },
      { key: 'business', label: 'Spotlight · Business name', type: 'TEXT' },
      { key: 'quote', label: 'Spotlight · Quote', type: 'RICH_TEXT' },
      { key: 'context', label: 'Spotlight · Where / when featured', type: 'TEXT' },
      { key: 'image', label: 'Spotlight · Photo', type: 'IMAGE' },
      { key: 'imageAlt', label: 'Spotlight · Photo description (for screen readers)', type: 'TEXT' },
    ],
    items: [
      {
        name: 'Amy Wister',
        business: 'Shop Your Shape',
        quote:
          'We brought our Shop Your Shape experience to the marketplace, and watching women’s minds get BLOWN when they discovered how to shop for their unique body shape was SO much fun!',
        context: 'Featured at the B.I.G. Summit Founders Marketplace.',
        image: MARKETPLACE_IMG,
        imageAlt: 'Two women smiling together at a Founders Marketplace table at the B.I.G. Summit',
      },
    ],
  },
  {
    id: 'FoundersHouseDetails',
    displayName: 'The Founders House · Details',
    kind: 'page',
    fields: [
      { key: 'name', label: 'House · Name', type: 'TEXT', default: 'The Founders House' },
      { key: 'byline', label: 'House · Byline', type: 'TEXT', default: 'by WOCRA' },
      { key: 'eyebrow', label: 'House · Small heading', type: 'TEXT', default: 'COMING SUMMER ’27 · COLUMBUS' },
      { key: 'tagline', label: 'House · Tagline (leave empty to hide)', type: 'TEXT', default: 'Blaze. Innovate. Grow.' },
      { key: 'summary', label: 'House · Summary', type: 'RICH_TEXT', default: 'A curated storefront for founders. New collection monthly; Drop Night every first Friday.' },
      {
        key: 'description',
        label: 'House · Description (separate paragraphs with a blank line)',
        type: 'RICH_TEXT',
        default:
          'The Founders House is a proposed permanent, curated downtown Columbus storefront where founders can sell products, build a Midwest customer base, meet buyers, and take part in learning and community experiences.\n\nIt is envisioned as a year-round retail and gathering destination with a monthly rotating assortment and a public first-Friday Drop Night.',
      },
      { key: 'image', label: 'House · Concept illustration', type: 'IMAGE', default: HOUSE_IMG },
      { key: 'imageAlt', label: 'House · Concept illustration description (for screen readers)', type: 'TEXT', default: 'Illustrated concept of The Founders House storefront' },
      { key: 'badgeWindow', label: 'House · Badge text on the photo', type: 'TEXT', default: 'FEATURED FOUNDER WINDOW' },
      { key: 'badgeRing', label: 'House · Rotating ring text (repeats around the logo)', type: 'TEXT', default: 'DROP NIGHT · FIRST FRIDAY · DROP NIGHT · FIRST FRIDAY ·' },
    ],
  },
  {
    id: 'FoundersHouseExperience',
    displayName: 'The Founders House · Inside the House Cards',
    kind: 'list',
    fields: [
      { key: 'title', label: 'Card · Title', type: 'TEXT' },
      { key: 'body', label: 'Card · Text', type: 'RICH_TEXT' },
    ],
    items: [
      { title: 'Featured Founder window', body: 'A street-facing window that spotlights one founder at a time.' },
      { title: 'Collection floor', body: 'A curated assortment that rotates monthly.' },
      { title: 'Pop-up opportunities', body: 'Rotating pop-ups for founders to test and sell.' },
      { title: 'Service studio', body: 'A bookable studio for service-based founders.' },
      { title: 'B.I.G. Stage', body: 'Masterclasses, buyer reviews, pitches, and gatherings.' },
    ],
  },
  {
    id: 'FoundersHousePaths',
    displayName: 'The Founders House · Ways to Get Involved',
    kind: 'list',
    fields: [
      { key: 'label', label: 'Link · Label', type: 'TEXT' },
      { key: 'actionLabel', label: 'Link · Action text', type: 'TEXT' },
      { key: 'href', label: 'Link · Address', type: 'URL' },
    ],
    items: [
      { label: 'Sell with us', actionLabel: 'EXPRESS FOUNDER INTEREST →', href: '/founders-house#founder-interest' },
      { label: 'Partner with us', actionLabel: 'CURATE A MONTH →', href: '/founders-house#partner' },
      { label: 'Drop Night & events', actionLabel: 'GET UPDATES →', href: '/founders-house#updates' },
    ],
  },
  {
    id: 'FoundersHousePage',
    displayName: 'The Founders House Page',
    kind: 'page',
    fields: [
      { key: 'seoTitle', label: 'SEO · Title', type: 'TEXT', default: 'The Founders House' },
      { key: 'seoDescription', label: 'SEO · Description', type: 'TEXT', default: 'A planned curated storefront where founders sell, meet buyers, and gather with community.' },

      { key: 'heroEyebrow', label: 'Hero · Small heading', type: 'TEXT', default: 'COMING SUMMER ’27 · COLUMBUS' },
      { key: 'heroTitle', label: 'Hero · Heading', type: 'TEXT', default: 'The Founders House' },
      { key: 'heroTitleAccent', label: 'Hero · Heading (italic part)', type: 'TEXT', default: 'by WOCRA' },
      { key: 'heroLead', label: 'Hero · Intro paragraph', type: 'RICH_TEXT', default: 'A planned curated storefront where founders sell, meet buyers, and gather with community.' },
      { key: 'heroPrimaryLabel', label: 'Hero · First button text', type: 'TEXT', default: 'Sell with us' },
      { key: 'heroSecondaryLabel', label: 'Hero · Second button text', type: 'TEXT', default: 'Partner with us' },

      { key: 'conceptEyebrow', label: 'Concept · Small heading', type: 'TEXT', default: 'THE CONCEPT' },
      { key: 'conceptCaption', label: 'Concept · Photo caption', type: 'TEXT', default: 'Concept illustration. Final location and design to be confirmed.' },

      { key: 'insideEyebrow', label: 'Inside the house · Small heading', type: 'TEXT', default: 'INSIDE THE HOUSE' },
      { key: 'insideTitle', label: 'Inside the house · Heading', type: 'TEXT', default: 'A year-round' },
      { key: 'insideTitleAccent', label: 'Inside the house · Heading (italic part)', type: 'TEXT', default: 'destination.' },

      { key: 'sellEyebrow', label: 'Sell form · Small heading', type: 'TEXT', default: 'SELL WITH US' },
      { key: 'sellTitle', label: 'Sell form · Heading', type: 'TEXT', default: 'Sell at' },
      { key: 'sellTitleAccent', label: 'Sell form · Heading (italic part)', type: 'TEXT', default: 'The Founders House.' },
      { key: 'sellLead', label: 'Sell form · Intro text', type: 'RICH_TEXT', default: 'Tell us about your products. The team follows up as founder applications open.' },
      { key: 'sellSubmit', label: 'Sell form · Button text', type: 'TEXT', default: 'Express founder interest' },

      { key: 'partnerEyebrow', label: 'Partner form · Small heading', type: 'TEXT', default: 'PARTNER WITH US' },
      { key: 'partnerTitle', label: 'Partner form · Heading', type: 'TEXT', default: 'Curate a month' },
      { key: 'partnerTitleAccent', label: 'Partner form · Heading (italic part)', type: 'TEXT', default: 'with us.' },
      { key: 'partnerLead', label: 'Partner form · Intro text', type: 'RICH_TEXT', default: 'Organizations can sponsor a month of the collection floor or a Drop Night. Start the conversation here.' },
      { key: 'partnerSubmit', label: 'Partner form · Button text', type: 'TEXT', default: 'Start a conversation' },

      { key: 'updatesEyebrow', label: 'Updates form · Small heading', type: 'TEXT', default: 'DROP NIGHT & EVENTS' },
      { key: 'updatesTitle', label: 'Updates form · Heading', type: 'TEXT', default: 'Get Founders House' },
      { key: 'updatesTitleAccent', label: 'Updates form · Heading (italic part)', type: 'TEXT', default: 'updates.' },
      { key: 'updatesLead', label: 'Updates form · Intro text', type: 'RICH_TEXT', default: 'Opening news, Drop Night dates and founder calls, by email.' },
      { key: 'updatesSubmit', label: 'Updates form · Button text', type: 'TEXT', default: 'Get updates' },
    ],
  },
];
