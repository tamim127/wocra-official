/**
 * Content model for the WOCRA site.
 *
 * Every shape here is a candidate Wix CMS collection (or a Wix Events /
 * Forms object). Keep fields serialisable (strings, numbers, booleans,
 * arrays, plain objects) so the same types work for local reference data
 * and for data mapped from Wix responses.
 */

/** Whether WOCRA has confirmed permission to publish an asset or quote. */
export type PermissionStatus = 'confirmed' | 'pending';

/** Whether a claim or outcome has been independently verified by WOCRA. */
export type VerificationStatus = 'verified' | 'in_verification';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position used when the image is cropped. */
  focalPoint?: string;
  permission: PermissionStatus;
  /** Notes for content editors: subjects, partner marks visible, etc. */
  notes?: string;
}

export interface Cta {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  /** Short description used in the full-screen menu and footer. */
  description?: string;
}

/* ─────────────── Connect / Grow / Inspire ─────────────── */

export interface PillarTheme {
  background: string;
  foreground: string;
  accent: string;
  rule: string;
  /** Ink colour for the accent "next" button. */
  arrowInk: string;
}

export interface Pillar {
  id: 'connect' | 'grow' | 'inspire';
  number: string;
  word: string;
  line: string;
  items: string[];
  cta: Cta;
  imageId: string;
  imageAlt: string;
  /** Photo resolved from the CMS (preferred over looking up imageId). */
  image?: MediaAsset;
  theme: PillarTheme;
}

/* ─────────────── Community mosaic ─────────────── */

export type MosaicTile =
  | {
      id: string;
      kind: 'photo';
      imageId: string;
      /** Accessible label for the link (the image itself is decorative). */
      label: string;
      width: number;
      focalPoint?: string;
      /** Photo resolved from the CMS (preferred over looking up imageId). */
      image?: MediaAsset;
      /** Where the tile links; the Instagram feed when omitted. */
      href?: string;
    }
  | {
      id: string;
      kind: 'word';
      word: string;
      label: string;
      width: number;
      background: string;
      foreground: string;
    };

/* ─────────────── Programs & events ─────────────── */

export type ProgramStatus = 'active' | 'interest_only' | 'coming_soon';

export interface Program {
  id: string;
  slug: string;
  number: string;
  title: string;
  summary: string;
  /** Longer description for the program detail page. */
  description: string[];
  highlights: string[];
  status: ProgramStatus;
  cta: Cta;
  /**
   * Matches this program's events in Wix Events by title (case-insensitive), e.g. "WOCRA Live".
   * Wix events carry no program field, so the title is the link. Omit → no dates section.
   */
  eventTitleMatch?: string;
}

export type EventStatus = 'scheduled' | 'dates_to_be_confirmed' | 'past';

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  programId?: string;
  status: EventStatus;
  /** ISO 8601 — null until WOCRA confirms the date. */
  startsAt: string | null;
  endsAt: string | null;
  /** Shown as-is; null until confirmed. */
  location: string | null;
  summary: string;
  registrationUrl?: string;
}

export interface SummitEdition {
  name: string;
  year: number;
  /** City as shown in the approved mockup. Requires WOCRA confirmation. */
  city: string | null;
  locationConfirmed: boolean;
  startsAt: string | null;
  endsAt: string | null;
  summary: string;
}

export interface SummitRecap {
  year: number;
  title: string;
  summary: string;
  highlights: string[];
}

export interface SummitInfo {
  eyebrow: string;
  formatSummary: string;
  nextEdition: SummitEdition;
  recaps: SummitRecap[];
  experience: { title: string; body: string }[];
}

/* ─────────────── Impact & stories ─────────────── */

export type StoryCategory = 'career_advancement' | 'founder_business_growth' | 'organizational_collaboration';

export interface StoryStep {
  key: 'starting_point' | 'connection' | 'contribution' | 'opportunity' | 'outcome';
  label: string;
  /** null when the fact has not been supplied or approved yet. */
  value: string | null;
}

export interface ImpactStory {
  id: string;
  slug: string;
  /** Short tab label: Professional, Founder, Organization. */
  audienceLabel: string;
  category: StoryCategory;
  categoryLabel: string;
  title: string;
  /** Context line under the title (event, programme). */
  context: string | null;
  verification: VerificationStatus;
  steps: StoryStep[];
  cta: Cta;
  quote?: Quote;
  imageId?: string;
}

export interface Quote {
  text: string;
  attribution: string;
  role?: string;
  permission: PermissionStatus;
}

/* ─────────────── Founders ─────────────── */

export interface FounderSpotlight {
  id: string;
  name: string;
  business: string;
  quote: string;
  context: string;
  imageId: string;
  imageAlt: string;
  /** The photo resolved from the CMS (Wix image or bundled fallback). Prefer this over `imageId`. */
  image?: MediaAsset;
  permission: PermissionStatus;
}

export interface FoundersHousePath {
  id: string;
  label: string;
  actionLabel: string;
  href: string;
}

export interface FoundersHouse {
  name: string;
  byline: string;
  eyebrow: string;
  /** Sub-brand line from the mockup. See README "Open content decisions". */
  tagline: string | null;
  summary: string;
  description: string[];
  experience: { title: string; body: string }[];
  paths: FoundersHousePath[];
  imageId: string;
  imageAlt: string;
  /** The photo resolved from the CMS (Wix image or bundled fallback). Prefer this over `imageId`. */
  image?: MediaAsset;
  badges: { window: string; ring: string };
}

/* ─────────────── Organizations ─────────────── */

export interface OrgPath {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

/**
 * Planning model for the "Return on Connection" module.
 * Ratios must come from WOCRA's documented programme data. Until they do,
 * `ratios` stays null and the UI shows a pending state instead of numbers.
 */
export interface ReturnModel {
  ratios: {
    introductionsPerPerson: number;
    learningHoursPerPerson: number;
  } | null;
  sourceNote: string | null;
  disclaimer: string;
}

/* ─────────────── Announcements, insights, people ─────────────── */

export interface Announcement {
  id: string;
  eyebrow: string;
  lead: string;
  emphasis: string;
  body: string;
  cta: Cta;
  /** ISO date after which the banner should stop showing. */
  expiresAt: string | null;
}

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: 'career' | 'leadership' | 'founders' | 'industry';
  publishedAt: string;
  author: string | null;
  imageId?: string;
  body: string[];
}

export interface PersonProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageId?: string;
  group: 'leadership' | 'board_of_directors' | 'associate_board';
}

export interface PageIntro {
  eyebrow: string;
  title: string;
  /** Word(s) at the end of the title rendered in italic accent. */
  titleAccent?: string;
  lead: string;
}
