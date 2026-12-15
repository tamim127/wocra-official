import type { FormsService } from '@app-types/services';
import { getFormDefinition } from '@data/forms';
import { validateForm } from '@utils/validation';

/**
 * Wix forms provider — STUB.
 *
 * Form definitions stay in src/data/forms.ts (frontend configuration).
 * After migration, `submit` should send validated values to the matching
 * Wix destination through the migration project's Wix client:
 *
 *   community-signup          → Wix Forms or CRM contact + email subscription
 *   event-updates             → Wix Forms (or Wix Events "notify me")
 *   organization-inquiry      → Wix Forms (owner notification to partnerships lead)
 *   speaking-request          → Wix Forms (owner notification to speaking lead)
 *   founder-interest          → Wix Forms
 *   founders-house-partner    → Wix Forms
 *   associate-board-interest  → Wix Forms (interest, not application)
 *   giving-inquiry            → Wix Forms; online giving via the site's
 *                               existing donation setup, if approved
 *
 * Until then it validates and returns `not_connected` — never `success`.
 * Keep marketing consent (`marketingConsent`) as a separate field.
 */
export const wixFormsService: FormsService = {
  getDefinition(id) {
    return getFormDefinition(id);
  },
  async submit(id, values) {
    const fieldErrors = validateForm(getFormDefinition(id), values);
    if (Object.keys(fieldErrors).length > 0) {
      return { status: 'error', message: 'Please correct the highlighted fields.', fieldErrors };
    }
    return {
      status: 'not_connected',
      message: 'This form isn’t connected to Wix yet, so your details were not sent.',
    };
  },
};
