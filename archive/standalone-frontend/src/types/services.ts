import type {
  Announcement,
  EventItem,
  FoundersHouse,
  FounderSpotlight,
  ImpactStory,
  InsightArticle,
  MediaAsset,
  MosaicTile,
  OrgPath,
  PersonProfile,
  Pillar,
  Program,
  ReturnModel,
  SummitInfo,
} from './content';
import type { FormDefinition, FormId, FormValues, SubmissionResult } from './forms';

/**
 * Service contracts. UI code depends only on these interfaces.
 *
 * Providers:
 *   - src/services/local  → reference data for local development (implemented)
 *   - src/services/wix    → Wix Headless providers (stubs until migration)
 *
 * All methods are async so a local provider and a network provider are
 * interchangeable without touching components or pages.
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
  getInsights(): Promise<InsightArticle[]>;
  getInsightBySlug(slug: string): Promise<InsightArticle | null>;
  getPeople(group: PersonProfile['group']): Promise<PersonProfile[]>;
}

export interface EventsService {
  getSummit(): Promise<SummitInfo>;
  getUpcomingEvents(now?: Date): Promise<EventItem[]>;
  getPastEvents(now?: Date): Promise<EventItem[]>;
}

export interface FormsService {
  getDefinition(id: FormId): FormDefinition;
  submit(id: FormId, values: FormValues): Promise<SubmissionResult>;
}

export interface Services {
  content: ContentService;
  events: EventsService;
  forms: FormsService;
}

export type DataSource = 'local' | 'wix';
