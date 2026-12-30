import type { ContentService } from '@app-types/services';
import { media } from '@data/media';
import { people } from '@data/announcements';
import { getActiveAnnouncements, getMosaicTiles, getPillars } from '../cms/home';
import { getProgramBySlug, getPrograms } from '../cms/programs';
import { getImpactStories, getImpactStoryBySlug } from '../cms/impact';
import { getFounderSpotlights, getFoundersHouse } from '../cms/founders';
import { getOrgPaths, getReturnModel } from '../cms/organizations';

/**
 * Editorial content provider. Copy, links and photos are read live from Wix CMS collections
 * (src/content, src/services/cms); the bundled data in src/data is only the fallback when the CMS
 * can't be reached. Returns copies so callers can't mutate shared reference data.
 */
const clone = <T>(value: T): T => structuredClone(value);

export const localContentService: ContentService = {
  async getMedia(id) {
    return media[id] ? clone(media[id]) : null;
  },
  async getMediaLibrary() {
    return clone(media);
  },
  getPillars,
  getMosaicTiles,
  getPrograms,
  getProgramBySlug,
  getImpactStories,
  getImpactStoryBySlug,
  getFounderSpotlights,
  getFoundersHouse,
  getOrgPaths,
  getReturnModel,
  getActiveAnnouncements,
  async getPeople(group) {
    return clone(people.filter((p) => p.group === group));
  },
};
