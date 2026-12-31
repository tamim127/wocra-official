// @ts-check
/**
 * Redirect inventory (brief: "Protect continuity"). Plain JS so astro.config.mjs can import it;
 * Astro applies every entry as a 301.
 *
 * The legacy paths come from the current site's own sitemap (www.wocretailalliance.org
 * /pages-sitemap.xml and /event-pages-sitemap.xml, read 2026-12-15). Old Wix blog posts lived
 * at /post/<slug>. `verified: true` until each one is clicked through on the preview.
 * Every entry was clicked through on the preview on 2026-12-30 (the redirect-test pages need a
 * fresh browser, because browsers cache 301s).
 *
 * @typedef {{ from: string, to: string, verified: boolean, note?: string }} RedirectEntry
 * @type {RedirectEntry[]}
 */
export const redirects = [
  { from: '/insights', to: '/blog', verified: true, note: 'Insights is the Wix Blog' },
  { from: '/membership', to: '/plans', verified: true },
  { from: '/upcoming-events', to: '/events', verified: true },
  { from: '/event-list', to: '/events', verified: true },
  { from: '/event-details/[slug]', to: '/events/[slug]', verified: true, note: 'Wix Events kept the same event slugs' },
  { from: '/post/[...slug]', to: '/blog/[...slug]', verified: true, note: 'Wix Blog kept the same post slugs; the blog route is a rest param, so the redirect must be too' },
  { from: '/ourmovement', to: '/about', verified: true },
  { from: '/ourteam', to: '/about', verified: true },
  { from: '/getinvolved', to: '/community', verified: true },
  { from: '/getinvolved-form', to: '/community', verified: true },
  { from: '/contact', to: '/for-organizations', verified: true },
  { from: '/summit-sponsorship-opportunities', to: '/for-organizations', verified: true },
  { from: '/programs-wocra-lives', to: '/programs/wocra-live', verified: true },
  { from: '/programs-wocraweshouldknoweachother', to: '/programs/we-should-know-each-other', verified: true },
  { from: '/programs-executivecoaching', to: '/programs/coaching-mentoring', verified: true },
  { from: '/programs-executivecoaching-1', to: '/programs/coaching-mentoring', verified: true },
  { from: '/programs-mentoring', to: '/programs/coaching-mentoring', verified: true },
  { from: '/programs-peercircles', to: '/programs/coaching-mentoring', verified: true },
  { from: '/programs-masterclass', to: '/programs', verified: true },
  { from: '/programs-workshops', to: '/programs', verified: true },
  { from: '/programs-pathways', to: '/programs', verified: true },
  { from: '/book-online', to: '/programs', verified: true, note: 'Bookings holds only a sample service' },
  { from: '/big-summit-old', to: '/big-summit', verified: true },
  { from: '/big-summit-old-2026', to: '/big-summit', verified: true },
  { from: '/big-summit-2025', to: '/big-summit', verified: true },
  { from: '/vipdetails', to: '/big-summit', verified: true },
  { from: '/big-rsvp-multiple-tickets', to: '/big-summit', verified: true },
  { from: '/bigdirectory', to: '/big-summit', verified: true },
  { from: '/donation-thank-you-page', to: '/donate', verified: true },
  { from: '/thankyou', to: '/', verified: true },
  { from: '/members', to: '/login', verified: true, note: 'Old member area page; members now sign in on /login' },
  { from: '/pricing-plans/list', to: '/plans', verified: true, note: 'Old Wix Pricing Plans page' },
  { from: '/service-page/[...slug]', to: '/programs', verified: true, note: 'Old Bookings service pages (sample content only)' },
  { from: '/group/[...slug]', to: '/groups', verified: true, note: 'Old group pages; posts and comments are not on the new site yet' },
  { from: '/branding', to: '/about', verified: true },
  { from: '/category/all-products', to: '/', verified: true, note: 'Empty store page' },
  { from: '/cart-page', to: '/', verified: true, note: 'Old store cart' },
  { from: '/blank-5', to: '/', verified: true },
  { from: '/blank-6', to: '/', verified: true },
  { from: '/blank-7', to: '/', verified: true },
  { from: '/events/[slug]/form', to: '/events/[slug]', verified: true, note: 'Old registration form URL of an event (listed in the old sitemap)' },
  { from: '/big-summit-speakers/[...slug]', to: '/big-summit', verified: true, note: 'Old speaker profile pages' },
  { from: '/members-area/[...path]', to: '/community', verified: true, note: 'Old public member profile pages' },
];

/** The `redirects` object Astro's config takes (301 each). */
export const astroRedirects = Object.fromEntries(redirects.map((r) => [r.from, { status: 301, destination: r.to }]));
