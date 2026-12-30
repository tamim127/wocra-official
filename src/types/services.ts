import type {
  Announcement,
  FoundersHouse,
  FounderSpotlight,
  ImpactStory,
  MediaAsset,
  MosaicTile,
  OrgPath,
  PersonProfile,
  Pillar,
  Program,
  ReturnModel,
  SummitInfo,
} from './content';

/**
 * Contracts for WOCRA's editorial content: the copy no Wix app owns (pillars, program
 * descriptions, impact stories, founder features, organization paths, page text). It lives in
 * src/data and is read through these interfaces, so it can move to a Wix CMS collection later
 * without touching pages.
 *
 * Live business data does NOT go through here: events, forms, blog posts, membership plans and
 * donations are read straight from Wix through the shipped data layer in src/wix/.
 */

export interface ContentService {
  getMedia(id: string): Promise<MediaAsset | null>;
  getMediaLibrary(): Promise<Record<string, MediaAsset>>;
  getPillars(): Promise<Pillar[]>;
  getMosaicTiles(): Promise<{ rowA: MosaicTile[]; rowB: MosaicTile[] }>;
  getPrograms(): Promise<Program[]>;
  getProgramBySlug(slug: string): Promise<Program | null>;
  getImpactStories(): Promise<ImpactStory[]>;
  getImpactStoryBySlug(slug: string): Promise<ImpactStory | null>;
  getFounderSpotlights(): Promise<FounderSpotlight[]>;
  getFoundersHouse(): Promise<FoundersHouse>;
  getOrgPaths(): Promise<OrgPath[]>;
  getReturnModel(): Promise<ReturnModel>;
  getActiveAnnouncements(now?: Date): Promise<Announcement[]>;
  getPeople(group: PersonProfile['group']): Promise<PersonProfile[]>;
}

/** The B.I.G. Summit's editorial copy. Its dated events come from Wix Events (src/wix/events). */
export interface EventsService {
  getSummit(): Promise<SummitInfo>;
}


export interface Services {
  content: ContentService;
  events: EventsService;
}

