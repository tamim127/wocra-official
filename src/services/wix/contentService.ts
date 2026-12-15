import type { ContentService } from '@app-types/services';
import { NotConnectedError } from '../errors';

/**
 * Wix content provider — STUB.
 *
 * Not connected on purpose: this project must not call live Wix APIs
 * before the official Headless migration. After migration, implement each
 * method with the Wix client that the migration project provides, reading
 * from the site's existing CMS collections, then map each item to the types
 * in src/types/content.ts (keep mapping in this folder, not in components).
 *
 * Suggested collection mapping (confirm against the migrated site):
 *   getPillars             → static config or a "Pillars" collection
 *   getPrograms            → "Programs" collection
 *   getImpactStories       → "Impact Stories" collection (brief: "working Wix story CMS")
 *   getFounderSpotlights   → "Founder Profiles" collection
 *   getFoundersHouse       → single-item "Founders House" collection
 *   getOrgPaths            → "Organization Services" collection
 *   getReturnModel         → single-item settings collection
 *   getActiveAnnouncements → "Announcements" collection
 *   getInsights            → Wix Blog or an "Insights" collection
 *   getPeople              → "People" collection (leadership, boards)
 *   getMedia*              → Wix Media Manager URLs on the items above
 *
 * See README.md → "Wix Headless integration".
 */
const notConnected = (feature: string) => () => Promise.reject(new NotConnectedError(feature));

export const wixContentService: ContentService = {
  getMedia: notConnected('Wix media'),
  getMediaLibrary: notConnected('Wix media'),
  getPillars: notConnected('Wix CMS: pillars'),
  getMosaicTiles: notConnected('Wix CMS: community mosaic'),
  getPrograms: notConnected('Wix CMS: programs'),
  getProgramBySlug: notConnected('Wix CMS: programs'),
  getImpactStories: notConnected('Wix CMS: impact stories'),
  getImpactStoryBySlug: notConnected('Wix CMS: impact stories'),
  getFounderSpotlights: notConnected('Wix CMS: founder profiles'),
  getFoundersHouse: notConnected('Wix CMS: Founders House'),
  getOrgPaths: notConnected('Wix CMS: organization services'),
  getReturnModel: notConnected('Wix CMS: return model'),
  getActiveAnnouncements: notConnected('Wix CMS: announcements'),
  getInsights: notConnected('Wix Blog / CMS: insights'),
  getInsightBySlug: notConnected('Wix Blog / CMS: insights'),
  getPeople: notConnected('Wix CMS: people'),
};
