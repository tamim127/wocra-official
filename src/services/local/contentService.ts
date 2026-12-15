import type { ContentService } from '@app-types/services';
import { media } from '@data/media';
import { mosaicRowA, mosaicRowB, pillars } from '@data/pillars';
import { programs } from '@data/programs';
import { impactStories } from '@data/stories';
import { founderSpotlights, foundersHouse } from '@data/founders';
import { orgPaths, returnModel } from '@data/organizations';
import { announcements, insights, people } from '@data/announcements';

/**
 * Local reference provider. Returns copies so callers can't mutate the
 * shared reference data. For frontend development only.
 */
const clone = <T>(value: T): T => structuredClone(value);

export const localContentService: ContentService = {
  async getMedia(id) {
    return media[id] ? clone(media[id]) : null;
  },
  async getMediaLibrary() {
    return clone(media);
  },
  async getPillars() {
    return clone(pillars);
  },
  async getMosaicTiles() {
    return { rowA: clone(mosaicRowA), rowB: clone(mosaicRowB) };
  },
  async getPrograms() {
    return clone(programs);
  },
  async getProgramBySlug(slug) {
    const program = programs.find((p) => p.slug === slug);
    return program ? clone(program) : null;
  },
  async getImpactStories() {
    return clone(impactStories);
  },
  async getImpactStoryBySlug(slug) {
    const story = impactStories.find((s) => s.slug === slug);
    return story ? clone(story) : null;
  },
  async getFounderSpotlights() {
    return clone(founderSpotlights);
  },
  async getFoundersHouse() {
    return clone(foundersHouse);
  },
  async getOrgPaths() {
    return clone(orgPaths);
  },
  async getReturnModel() {
    return clone(returnModel);
  },
  async getActiveAnnouncements(now = new Date()) {
    return clone(announcements.filter((a) => !a.expiresAt || new Date(a.expiresAt) > now));
  },
  async getInsights() {
    return clone([...insights].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)));
  },
  async getInsightBySlug(slug) {
    const article = insights.find((a) => a.slug === slug);
    return article ? clone(article) : null;
  },
  async getPeople(group) {
    return clone(people.filter((p) => p.group === group));
  },
};
