import { fetchEvents } from '../wix/events/events';
import type { EventSummary } from '../wix/events/types';

/** Wix lists events soonest first; a "past" list reads best newest first. */
function ordered(events: EventSummary[], status: 'upcoming' | 'past'): EventSummary[] {
  if (status === 'upcoming') return events;
  return [...events].sort((a, b) => (b.startDateIso || '').localeCompare(a.startDateIso || ''));
}

/**
 * Wix events whose title contains `match` (case-insensitive). Wix events carry no program field,
 * so a program or the Summit finds its events by title. Returns null when the read failed, so a
 * page can tell "none published" from "couldn't load". `limit` is one page of Wix's list (max 100).
 */
export async function eventsByTitle(match: string | RegExp, status: 'upcoming' | 'past', limit = 100): Promise<EventSummary[] | null> {
  try {
    // Past: read one full page (100) so the newest are in it, then order and trim.
    const events = ordered(await fetchEvents({ status, limit: status === 'past' ? 100 : limit }), status);
    const test = typeof match === 'string' ? (title: string) => title.toLowerCase().includes(match.toLowerCase()) : (title: string) => match.test(title);
    return events.filter((e) => test(e.title)).slice(0, limit);
  } catch (e) {
    console.error('[wocra] events read failed:', e instanceof Error ? e.message : e);
    return null;
  }
}

/** Every event of one status (one page, up to `limit`); null when the read failed. */
export async function allEvents(status: 'upcoming' | 'past', limit = 100): Promise<EventSummary[] | null> {
  try {
    return ordered(await fetchEvents({ status, limit: status === 'past' ? 100 : limit }), status).slice(0, limit);
  } catch (e) {
    console.error('[wocra] events read failed:', e instanceof Error ? e.message : e);
    return null;
  }
}

/** The B.I.G. Summit's events: "B.I.G. Summit", "BIG SUMMIT '26", … */
export const SUMMIT_TITLE = /\bB\.?\s?I\.?\s?G\.?\s+SUMMIT\b/i;
