import type { Services } from '@app-types/services';
import { getDataSource } from '@config/env';
import { localContentService } from './local/contentService';
import { localEventsService } from './local/eventsService';
import { localFormsService } from './local/formsService';
import { wixContentService } from './wix/contentService';
import { wixEventsService } from './wix/eventsService';
import { wixFormsService } from './wix/formsService';

const providers: Record<ReturnType<typeof getDataSource>, Services> = {
  local: { content: localContentService, events: localEventsService, forms: localFormsService },
  wix: { content: wixContentService, events: wixEventsService, forms: wixFormsService },
};

/**
 * Returns the active service set (PUBLIC_DATA_SOURCE). Pages and
 * components must get data through here — never import src/data directly.
 */
export function getServices(): Services {
  return providers[getDataSource()];
}

export const services = getServices();
