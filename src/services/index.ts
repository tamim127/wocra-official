import type { Services } from '@app-types/services';
import { localContentService } from './local/contentService';
import { localEventsService } from './local/eventsService';

/**
 * WOCRA's editorial content (src/data). Pages read it through here, never from src/data
 * directly. Live Wix data (events, forms, blog, plans, donations) is read through src/wix/.
 */
export function getServices(): Services {
  return { content: localContentService, events: localEventsService };
}

export const services = getServices();
