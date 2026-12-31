import type { EventsService } from '@app-types/services';
import { events, summit } from '@data/programs';

const isPast = (startsAt: string | null, now: Date) => startsAt !== null && new Date(startsAt) < now;

export const localEventsService: EventsService = {
  async getSummit() {
    return structuredClone(summit);
  },
  async getUpcomingEvents(now = new Date()) {
    return structuredClone(
      events
        .filter((e) => e.status !== 'past' && !isPast(e.startsAt, now))
        .sort((a, b) => (a.startsAt ?? '9999').localeCompare(b.startsAt ?? '9999')),
    );
  },
  async getPastEvents(now = new Date()) {
    return structuredClone(
      events
        .filter((e) => e.status === 'past' || isPast(e.startsAt, now))
        .sort((a, b) => (b.startsAt ?? '').localeCompare(a.startsAt ?? '')),
    );
  },
};
