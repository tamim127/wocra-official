import type { EventsService } from '@app-types/services';
import { getSummit } from '../cms/summit';

export const localEventsService: EventsService = { getSummit };
