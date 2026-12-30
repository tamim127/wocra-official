import type { EventsService } from '@app-types/services';
import { summit } from '@data/programs';

export const localEventsService: EventsService = {
  async getSummit() {
    return structuredClone(summit);
  },
};
