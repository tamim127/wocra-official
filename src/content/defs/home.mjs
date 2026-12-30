/** Home page: every section's text, links and photos. Programs, stories, Founders House etc. have their own collections. */
const T = (key, label, def) => ({ key, label, type: 'TEXT', default: def });
const R = (key, label, def) => ({ key, label, type: 'RICH_TEXT', default: def });
const U = (key, label, def) => ({ key, label, type: 'URL', default: def });
const I = (key, label, def) => ({ key, label, type: 'IMAGE', default: def });

const pillar = (slug, number, word, line, items, ctaLabel, ctaHref, image, imageAlt) => ({
  slug, number, word, line, item1: items[0] ?? '', item2: items[1] ?? '', item3: items[2] ?? '', ctaLabel, ctaHref, image, imageAlt,
});
const photo = (row, image, label, width, focus) => ({ row, kind: 'photo', image, label, word: '', width, focus, background: '', foreground: '', link: '' });
const word = (row, w, width, background, foreground) => ({ row, kind: 'word', image: '', label: w, word: w, width, focus: '', background, foreground, link: '' });

/** @type {import('../types').CollectionDef[]} */
export default [
  {
    id: 'HomePage',
    displayName: 'Home Page',
    kind: 'page',
    fields: [
      T('seoTitle', 'SEO · Page title (browser tab / Google)', 'WOCRA'),
      R('seoDescription', 'SEO · Page description (Google)', 'WOCRA (WOC Rise & Advance) advances economic opportunity for women of color through career and leadership development, entrepreneurship, and well-being across consumer-facing industries. Programs are open to all.'),

      T('heroEyebrow', 'Hero · Small heading', 'OUR MISSION'),
      T('heroTitleLine1', 'Hero · Big heading, line 1', 'WOC Rise'),
      T('heroTitleLine2', 'Hero · Big heading, line 2', '& Advance'),
      T('heroSubline', 'Hero · Line under the heading', 'WOCRA · Formerly WOC Retail Alliance'),
      T('heroTagline1', 'Hero · Tagline word 1', 'Connect.'),
      T('heroTagline2', 'Hero · Tagline word 2', 'Grow.'),
      T('heroTagline3', 'Hero · Tagline word 3', 'Inspire.'),
      R('heroLead', 'Hero · Intro paragraph', 'We advance economic opportunity for women of color through career and leadership development, entrepreneurship, and well-being across consumer-facing industries. Wherever you are in your journey, our community offers meaningful connections and practical opportunities to grow. Our programs are open to all.'),
      T('heroPrimaryLabel', 'Hero · Main button text', 'Join Our Community'),
      U('heroPrimaryHref', 'Hero · Main button link', '/community#join'),
      T('heroSecondaryLabel', 'Hero · Second button text', 'Explore Programs'),
      U('heroSecondaryHref', 'Hero · Second button link', '/programs'),
      T('heroCaption', 'Hero · Caption under the W', 'Members and founders at WOCRA gatherings'),
      I('heroPhotoLeftA', 'Hero · W left piece, photo 1 (portrait, faces near the middle)', '/assets/images/hero-left-a.jpg'),
      T('heroPhotoLeftAAlt', 'Hero · W left piece, photo 1 description', 'A smiling guest leaning in to chat with another attendee at a WOCRA event'),
      I('heroPhotoLeftB', 'Hero · W left piece, photo 2 (portrait, faces near the top)', '/assets/images/hero-left-b.jpg'),
      T('heroPhotoLeftBAlt', 'Hero · W left piece, photo 2 description', 'Two women smiling together at a WOCRA event, one in a bright red outfit and hat'),
      I('heroPhotoMiddleA', 'Hero · W middle piece, photo 1 (near-square, faces near the middle)', '/assets/images/hero-mid-a.jpg'),
      T('heroPhotoMiddleAAlt', 'Hero · W middle piece, photo 1 description', 'Three friends smiling in a sunny selfie'),
      I('heroPhotoMiddleB', 'Hero · W middle piece, photo 2 (portrait, faces near the top)', '/assets/images/hero-mid-b.jpg'),
      T('heroPhotoMiddleBAlt', 'Hero · W middle piece, photo 2 description', 'Four women posing in front of the B.I.G. Summit WOCRA arch and balloon garland'),

      T('communityHeading', 'Photo strip · Heading', 'A community for professionals, founders, and the leaders who'),
      T('communityHeadingAccent', 'Photo strip · Heading (italic ending)', 'open doors.'),
      T('communityWhoBelongsLabel', 'Photo strip · "Who belongs" link text', 'Who belongs'),
      U('communityWhoBelongsHref', 'Photo strip · "Who belongs" link', '/community'),
      T('communityOverlayLabel', 'Photo strip · Text shown when hovering a photo', 'View on Instagram'),

      T('pillarsLabel', 'Connect · Grow · Inspire · Section label (screen readers)', 'Connect, Grow, Inspire'),

      T('impactEyebrow', 'Impact · Small heading', 'IMPACT & STORIES'),
      T('impactHeading', 'Impact · Heading', 'Connections That Create Opportunity'),
      T('impactLead', 'Impact · Line under the heading', 'One introduction. What happened next.'),
      T('impactAllLabel', 'Impact · "All stories" link text', 'Explore Impact & Stories'),
      U('impactAllHref', 'Impact · "All stories" link', '/impact'),

      T('programsHeading', 'Programs · Heading', 'Programs that meet you'),
      T('programsHeadingAccent', 'Programs · Heading (italic ending)', 'where you are.'),
      T('programsAllLabel', 'Programs · "All programs" link text', 'All Programs & Events'),
      U('programsAllHref', 'Programs · "All programs" link', '/programs'),

      T('summitTitleLine1', 'B.I.G. Summit band · Title, line 1', 'B.I.G.'),
      T('summitTitleLine2', 'B.I.G. Summit band · Title, line 2 (gold italic)', 'Summit'),
      T('summitDatesFallback', 'B.I.G. Summit band · Text when dates are not set', 'Dates to come.'),
      T('summitNotifyLabel', 'B.I.G. Summit band · First button text', 'Get Notified'),
      U('summitNotifyHref', 'B.I.G. Summit band · First button link', '/big-summit#updates'),
      T('summitRecapLabel', 'B.I.G. Summit band · Second button text', '2026 Recap'),
      U('summitRecapHref', 'B.I.G. Summit band · Second button link', '/big-summit#recap'),
      T('summitStripText', 'B.I.G. Summit band · Gold strip text', 'Be first to know when registration opens'),
      T('summitUpdatesLabel', 'B.I.G. Summit band · Gold strip link text', 'Sign up for updates'),
      U('summitUpdatesHref', 'B.I.G. Summit band · Gold strip link', '/big-summit#updates'),
      I('summitBackground', 'B.I.G. Summit band · Background photo (landscape works best)', '/assets/images/summit-session.jpg'),

      T('spotlightKicker', 'Founder spotlight · Small heading', 'FOUNDER SPOTLIGHT'),

      T('orgEyebrow', 'For Organizations band · Small heading', 'FOR ORGANIZATIONS'),
      T('orgHeading', 'For Organizations band · Heading', 'Access to talent, founder networks, and workforce-development collaboration.'),
      T('orgPrimaryLabel', 'For Organizations band · First button text', 'Calculate Your Return'),
      U('orgPrimaryHref', 'For Organizations band · First button link', '#return-on-connection'),
      T('orgSecondaryLabel', 'For Organizations band · Second button text', 'Start a Conversation'),
      U('orgSecondaryHref', 'For Organizations band · Second button link', '/for-organizations#contact'),
      I('orgImage', 'For Organizations band · Photo', '/assets/images/summit-atlanta-group.jpg'),
      T('orgImageAlt', 'For Organizations band · Photo description', 'Four women smiling together at the B.I.G. Summit in Atlanta'),

      T('returnEyebrow', 'Return on Connection · Small heading', 'RETURN ON CONNECTION'),
      T('returnHeading', 'Return on Connection · Heading', 'What will your organization'),
      T('returnHeadingAccent', 'Return on Connection · Heading (italic ending)', 'get back?'),
      T('returnLead', 'Return on Connection · Line under the heading', 'Move the slider to plan your cohort. Then talk with us about the program that fits.'),
      T('returnSliderLabel', 'Return on Connection · Slider label', 'PEOPLE YOU’LL SEND'),
      T('returnPeopleLabel', 'Return on Connection · Result label 1', 'people taking part'),
      T('returnIntrosLabel', 'Return on Connection · Result label 2', 'new introductions'),
      T('returnHoursLabel', 'Return on Connection · Result label 3', 'hours of learning'),
      T('returnPendingText', 'Return on Connection · Message shown until the numbers are set', 'Introduction and learning-hour estimates will appear once WOCRA confirms its program data.'),
      T('returnCtaLabel', 'Return on Connection · Button text', 'Start a Conversation'),
      U('returnCtaHref', 'Return on Connection · Button link', '/for-organizations#contact'),

      T('signupHeading', 'Join band · Heading', 'You are'),
      T('signupHeadingAccent', 'Join band · Heading (italic ending)', 'not alone.'),
      T('signupLead', 'Join band · Line under the heading', 'Program dates and founder opportunities, in your inbox.'),
    ],
  },
  {
    id: 'HomePillars',
    displayName: 'Home · Connect / Grow / Inspire',
    kind: 'list',
    fields: [
      T('slug', 'Key (connect, grow or inspire; do not change)', ''),
      T('number', 'Number', ''),
      T('word', 'Big word', ''),
      T('line', 'Line under the word', ''),
      T('item1', 'Bullet 1', ''),
      T('item2', 'Bullet 2', ''),
      T('item3', 'Bullet 3', ''),
      T('ctaLabel', 'Link text', ''),
      U('ctaHref', 'Link address', ''),
      I('image', 'Photo (portrait works best)', ''),
      T('imageAlt', 'Photo description (for screen readers)', ''),
    ],
    items: [
      pillar('connect', '01', 'Connect.', 'Build relationships that expand access and opportunity.', ['We Should Know Each Other — purpose-driven networking', 'Mentorship and peer learning', 'Industry introductions across consumer-facing industries'], 'Find your people', '/community#join', '/assets/images/dinner-gathering.jpg', 'A table of women sharing dinner while one leans in for a group selfie'),
      pillar('grow', '02', 'Grow.', 'Develop the skills, resilience, and readiness to move forward.', ['Executive coaching and one-on-one mentoring', 'Career workshops — virtual sessions and in-person intensives', 'Founder preparation, support, and well-being'], 'Explore programs', '/programs', '/assets/images/grow-leader.jpg', 'A woman in a navy coat seated against an exposed brick wall'),
      pillar('inspire', '03', 'Inspire.', 'Make progress visible and encourage others to act.', ['Member stories and founder spotlights', 'Leadership insights', 'Celebration — at the B.I.G. Summit and beyond'], 'Read the stories', '/impact', '/assets/images/inspire-stage.jpg', 'Two women laughing in conversation on stage at the B.I.G. Summit in New York'),
    ],
  },
  {
    id: 'HomePhotoStrip',
    displayName: 'Home · Scrolling photo strip',
    kind: 'list',
    fields: [
      T('row', 'Row (A = top, B = bottom)', 'A'),
      T('kind', 'Type (photo or word)', 'photo'),
      I('image', 'Photo (photo tiles only)', ''),
      T('label', 'Description for screen readers', ''),
      T('word', 'Word (word tiles only)', ''),
      { key: 'width', label: 'Tile width in pixels (about 230 to 440)', type: 'NUMBER', default: 300 },
      T('focus', 'Which part of the photo to show (e.g. "center 30%", photo tiles only)', 'center'),
      T('background', 'Tile colour (word tiles, e.g. #2F5E6A)', ''),
      T('foreground', 'Word colour (word tiles, e.g. #F6F1EA)', ''),
      U('link', 'Link when clicked (leave empty to use the Instagram link)', ''),
    ],
    items: [
      photo('A', '/assets/images/speakers-atlanta.jpg', 'Speakers at the B.I.G. Summit in Atlanta', 440, 'center 30%'),
      photo('A', '/assets/images/audience-session.jpg', 'Attendees listening to a session', 240, 'center 40%'),
      photo('A', '/assets/images/nrf-leaders.jpg', 'Women leaders at a retail industry conference', 300, 'center 35%'),
      photo('A', '/assets/images/community-evening.jpg', 'Three women at a WOCRA event', 230, 'center 35%'),
      word('B', 'Connect.', 300, '#2F5E6A', '#F6F1EA'),
      photo('B', '/assets/images/waving-trio.jpg', 'Three women waving at the Summit photo backdrop', 380, 'center 30%'),
      word('B', 'Grow.', 260, '#C8A865', '#1C1726'),
      photo('B', '/assets/images/summit-arch-group.jpg', 'Four women at the B.I.G. Summit arch', 320, 'center 30%'),
      word('B', 'Inspire.', 300, '#6E3420', '#F6F1EA'),
      photo('B', '/assets/images/community-red.jpg', 'Two women in red at a WOCRA event', 260, 'center 25%'),
    ],
  },
  {
    id: 'HomeAnnouncements',
    displayName: 'Home · Announcement band',
    kind: 'list',
    fields: [
      T('eyebrow', 'Small heading', ''),
      T('lead', 'Opening words', ''),
      T('emphasis', 'Highlighted words', ''),
      R('body', 'Rest of the sentence', ''),
      T('ctaLabel', 'Button text', ''),
      U('ctaHref', 'Button link', ''),
      T('expiresAt', 'Hide after this date (YYYY-MM-DD, leave empty to always show)', ''),
    ],
    items: [
      {
        eyebrow: 'ANNOUNCING · DECEMBER 2026',
        lead: 'Introducing the',
        emphasis: 'WOCRA Associate Board',
        body: '— a selective leadership and service body for accomplished mid-career professionals. Kickoff planned for February 2027.',
        ctaLabel: 'Express Interest',
        ctaHref: '/associate-board#interest',
        expiresAt: '2027-03-31',
      },
    ],
  },
];
