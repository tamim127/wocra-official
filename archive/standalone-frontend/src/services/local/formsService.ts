import type { FormsService } from '@app-types/services';
import { getFormDefinition } from '@data/forms';
import { validateForm } from '@utils/validation';

/** Short delay so loading states are visible and testable during development. */
const LOCAL_LATENCY_MS = 650;

/**
 * Local forms provider.
 *
 * Validates input exactly as the live provider will, then reports
 * `not_connected`. It never reports success: nothing is stored or sent
 * anywhere, and the brief forbids implying a submission went through.
 */
export const localFormsService: FormsService = {
  getDefinition(id) {
    return getFormDefinition(id);
  },
  async submit(id, values) {
    const definition = getFormDefinition(id);
    const fieldErrors = validateForm(definition, values);
    await new Promise((resolve) => setTimeout(resolve, LOCAL_LATENCY_MS));
    if (Object.keys(fieldErrors).length > 0) {
      return { status: 'error', message: 'Please correct the highlighted fields.', fieldErrors };
    }
    return {
      status: 'not_connected',
      message:
        'This form isn’t connected yet, so your details were not sent. It will go live when the site is connected to WOCRA’s Wix forms.',
    };
  },
};
