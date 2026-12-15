import type { FormsService } from '@app-types/services';
import { getDataSource } from '@config/env';
import { localFormsService } from './local/formsService';
import { wixFormsService } from './wix/formsService';

/**
 * Forms-only entry point for client-side islands. Importing this instead
 * of `@services/index` keeps content reference data out of browser bundles.
 */
export const formsService: FormsService = getDataSource() === 'wix' ? wixFormsService : localFormsService;
