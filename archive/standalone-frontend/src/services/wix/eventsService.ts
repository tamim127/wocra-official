import type { EventsService } from '@app-types/services';
import { NotConnectedError } from '../errors';

/**
 * Wix events provider — STUB.
 *
 * After migration, back these with Wix Events (event list, dates,
 * registration links) through the migration project's Wix client, and map
 * results to EventItem / SummitInfo in src/types/content.ts.
 *
 * Rules from the brief to keep when implementing:
 *   - Publish confirmed details only; unconfirmed dates stay null.
 *   - Label past events as recaps.
 *   - Countdown timers need an approved start timestamp.
 */
export const wixEventsService: EventsService = {
  getSummit: () => Promise.reject(new NotConnectedError('Wix Events: B.I.G. Summit')),
  getUpcomingEvents: () => Promise.reject(new NotConnectedError('Wix Events: upcoming events')),
  getPastEvents: () => Promise.reject(new NotConnectedError('Wix Events: past events')),
};
