// @ts-check
/**
 * Redirect inventory (brief: "Protect continuity"). Plain JS so astro.config.mjs can import it;
 * Astro applies every entry as a 301.
 *
 * The legacy paths come from the current site's own sitemap (www.wocretailalliance.org
 * /pages-sitemap.xml and /event-pages-sitemap.xml, read 2026-12-15). Old Wix blog posts lived
 * at /post/<slug>. `verified: false` until each one is clicked through on the preview.
 * Not redirected (no clear destination; decide with WOCRA): /members, /branding, /items,
 * /blank-5, /blank-6, /blank-7.
 *
 * @typedef {{ from: string, to: string, verified: boolean, note?: string }} RedirectEntry
 * @type {RedirectEntry[]}
 */
export const redirects = [
  { from: '/insights', to: '/blog', verified: false, note: 'Insights is the Wix Blog' },
  { from: '/membership', to: '/plans', verified: false },
  { from: '/upcoming-events', to: '/events', verified: false },
  { from: '/event-list', to: '/events', verified: false },
  { from: '/event-details/[slug]', to: '/events/[slug]', verified: false, note: 'Wix Events kept the same event slugs' },
  { from: '/post/[slug]', to: '/blog/[slug]', verified: false, note: 'Wix Blog kept the same post slugs' },
  { from: '/ourmovement', to: '/about', verified: false },
  { from: '/ourteam', to: '/about', verified: false },
  { from: '/getinvolved', to: '/community', verified: false },
  { from: '/getinvolved-form', to: '/community', verified: false },
  { from: '/contact', to: '/for-organizations', verified: false },
  { from: '/summit-sponsorship-opportunities', to: '/for-organizations', verified: false },
  { from: '/programs-wocra-lives', to: '/programs/wocra-live', verified: false },
  { from: '/programs-wocraweshouldknoweachother', to: '/programs/we-should-know-each-other', verified: false },
  { from: '/programs-executivecoaching', to: '/programs/coaching-mentoring', verified: false },
  { from: '/programs-executivecoaching-1', to: '/programs/coaching-mentoring', verified: false },
  { from: '/programs-mentoring', to: '/programs/coaching-mentoring', verified: false },
  { from: '/programs-peercircles', to: '/programs/coaching-mentoring', verified: false },
  { from: '/programs-masterclass', to: '/programs', verified: false },
  { from: '/programs-workshops', to: '/programs', verified: false },
  { from: '/programs-pathways', to: '/programs', verified: false },
  { from: '/book-online', to: '/programs', verified: false, note: 'Bookings holds only a sample service' },
  { from: '/big-summit-old', to: '/big-summit', verified: false },
  { from: '/big-summit-old-2026', to: '/big-summit', verified: false },
  { from: '/big-summit-2025', to: '/big-summit', verified: false },
  { from: '/vipdetails', to: '/big-summit', verified: false },
  { from: '/big-rsvp-multiple-tickets', to: '/big-summit', verified: false },
  { from: '/bigdirectory', to: '/big-summit', verified: false },
  { from: '/donation-thank-you-page', to: '/donate', verified: false },
  { from: '/thankyou', to: '/', verified: false },
];

/** The `redirects` object Astro's config takes (301 each). */
export const astroRedirects = Object.fromEntries(redirects.map((r) => [r.from, { status: 301, destination: r.to }]));
