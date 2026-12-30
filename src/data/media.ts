import type { MediaAsset } from '@app-types/content';

/**
 * Media library: WOCRA's own event photography (supplied by the client, Dec 2026).
 * Originals are kept untouched in `source-photos/`; the web copies live in
 * `public/assets/images`. In Wix these become Media Manager assets.
 *
 * `permission` stays `pending` until WOCRA records consent for each photo
 * (brief: "real, permissioned community photography"). `notes` flags photos
 * where third-party sponsor marks are visible.
 */
const photo = (a: Omit<MediaAsset, 'src' | 'permission'> & { permission?: MediaAsset['permission'] }): MediaAsset => ({
  src: `/assets/images/${a.id}.jpg`,
  permission: 'pending',
  ...a,
});

const list: MediaAsset[] = [
  // Hero W facets: pre-cropped to the facet proportions (source-photos/photo-6, 18, 22, 7).
  photo({ id: 'hero-left-a', alt: 'A smiling guest leaning in to chat with another attendee at a WOCRA event', width: 720, height: 960, focalPoint: 'center' }),
  photo({ id: 'hero-left-b', alt: 'Two women smiling together at a WOCRA event, one in a bright red outfit and hat', width: 800, height: 911, focalPoint: 'center top' }),
  photo({ id: 'hero-mid-a', alt: 'Three friends smiling in a sunny selfie', width: 780, height: 820, focalPoint: 'center' }),
  photo({
    id: 'hero-mid-b',
    alt: 'Four women posing in front of the B.I.G. Summit WOCRA arch and balloon garland',
    width: 780,
    height: 940,
    focalPoint: 'center top',
  }),

  // Pillars.
  photo({ id: 'dinner-gathering', alt: 'A table of women sharing dinner while one leans in for a group selfie', width: 1200, height: 1500, focalPoint: 'center 45%' }),
  photo({ id: 'grow-leader', alt: 'A woman in a navy coat seated against an exposed brick wall', width: 1000, height: 1333, focalPoint: 'center 25%', notes: 'Cropped from a video still that carried burned-in captions.' }),
  photo({ id: 'inspire-stage', alt: 'Two women laughing in conversation on stage at the B.I.G. Summit in New York', width: 1100, height: 1467, focalPoint: 'center 55%', notes: 'Slide behind the stage lists third-party sponsor logos.' }),

  // Summit, founders and organizations sections.
  photo({ id: 'summit-session', alt: 'A panel conversation on stage at the B.I.G. Summit in front of a full audience', width: 1500, height: 2000, focalPoint: 'center 22%' }),
  photo({
    id: 'founders-marketplace',
    alt: 'Two women smiling together at a Founders Marketplace table at the B.I.G. Summit',
    width: 932,
    height: 1656,
    focalPoint: 'center 30%',
    notes: 'Used as the Founder Spotlight image. Confirm the subjects and that the spotlighted founder is pictured before publishing.',
  }),
  photo({ id: 'summit-atlanta-group', alt: 'Four women smiling together in front of the B.I.G. Summit Atlanta backdrop', width: 1200, height: 1600, focalPoint: 'center 30%', notes: 'Sponsor backdrop shows third-party logos. Confirm partner-mark approval.' }),

  // Community strip and page heroes.
  photo({ id: 'connect-trio', alt: 'Three friends smiling in a sunny selfie', width: 1100, height: 1950, focalPoint: 'center 25%' }),
  photo({ id: 'speakers-atlanta', alt: 'Four women, including speakers, at the B.I.G. Summit in Atlanta', width: 1200, height: 1600, focalPoint: 'center 30%', notes: 'Sponsor backdrop shows third-party logos. Confirm partner-mark approval.' }),
  photo({ id: 'audience-session', alt: 'Attendees listening to a session at a WOCRA event', width: 720, height: 1280, focalPoint: 'center 40%', notes: 'Lower resolution source (720 px wide). Fine for small tiles.' }),
  photo({ id: 'nrf-leaders', alt: 'Women leaders smiling together at a retail industry conference', width: 1100, height: 1952, focalPoint: 'center 35%', notes: 'Photo cuts off people at the edges; use cropped.' }),
  photo({ id: 'community-evening', alt: 'Three women smiling together at a WOCRA event', width: 1200, height: 1600, focalPoint: 'center 35%' }),
  photo({ id: 'waving-trio', alt: 'Three women laughing and waving in front of the B.I.G. Summit photo backdrop', width: 1100, height: 1467, focalPoint: 'center 30%', notes: 'Sponsor backdrop shows third-party logos. Confirm partner-mark approval.' }),
  photo({ id: 'summit-arch-group', alt: 'Four women posing in front of the B.I.G. Summit WOCRA arch and balloon garland', width: 1100, height: 1467, focalPoint: 'center 30%' }),
  photo({ id: 'community-red', alt: 'Two women smiling together at a WOCRA event, one in a bright red outfit and hat', width: 1000, height: 1776, focalPoint: 'center 25%' }),

  {
    id: 'founders-house-concept',
    src: '/assets/images/founders-house-concept.jpg',
    alt: 'Illustrated concept of The Founders House by WOCRA storefront, with a Featured Founder window and Drop Night signage',
    width: 1600,
    height: 900,
    focalPoint: 'center',
    permission: 'confirmed',
    notes: 'Concept illustration only, not a final architectural or site plan (brief).',
  },
];

export const media: Record<string, MediaAsset> = Object.fromEntries(list.map((m) => [m.id, m]));
