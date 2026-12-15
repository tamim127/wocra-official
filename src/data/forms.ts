import type { FieldDefinition, FormDefinition, FormId } from '@app-types/forms';

/**
 * Form definitions — one route per purpose, as the brief requires:
 * community signup, event updates, organizational inquiries, speaking,
 * founder interest, Associate Board interest, and giving.
 *
 * Fields are kept to what each team needs to respond (brief: "Capture only
 * necessary information"). When connected to Wix Forms, keep field `name`
 * values aligned with the Wix form field keys (see README).
 */

const name: FieldDefinition = { name: 'fullName', label: 'Full name', type: 'text', required: true, autocomplete: 'name', maxLength: 120 };
const email: FieldDefinition = { name: 'email', label: 'Email address', type: 'email', required: true, autocomplete: 'email', placeholder: 'you@example.com', maxLength: 254 };
const organization: FieldDefinition = { name: 'organization', label: 'Organization', type: 'text', required: true, autocomplete: 'organization', maxLength: 160 };
const message: FieldDefinition = { name: 'message', label: 'How can we help?', type: 'textarea', required: true, maxLength: 2000 };

const definitions: Record<FormId, FormDefinition> = {
  'community-signup': {
    id: 'community-signup',
    kind: 'signup',
    title: 'Join Our Community',
    intro: 'Program dates and founder opportunities, in your inbox.',
    fields: [{ ...email, label: 'Email address' }],
    submitLabel: 'Join Our Community',
    marketingConsentLabel: 'Optional: also send me partner and sponsorship news.',
    successTitle: 'Welcome to WOCRA.',
    successMessage: 'Check your inbox to confirm your subscription.',
  },
  'event-updates': {
    id: 'event-updates',
    kind: 'updates',
    title: 'Get updates',
    intro: 'Be first to know when dates are confirmed and registration opens.',
    fields: [
      { ...name, required: false, label: 'First name', autocomplete: 'given-name' },
      email,
    ],
    submitLabel: 'Get Updates',
    successTitle: 'You’re on the list.',
    successMessage: 'We’ll email you when dates are confirmed and registration opens.',
  },
  'organization-inquiry': {
    id: 'organization-inquiry',
    kind: 'inquiry',
    title: 'Start a conversation',
    intro: 'Tell us about your organization and what you’d like to explore. A member of our team will follow up.',
    fields: [
      name,
      email,
      organization,
      {
        name: 'interest',
        label: 'Area of interest',
        type: 'select',
        required: true,
        options: [
          { value: 'speaking', label: 'Speaking' },
          { value: 'training', label: 'Training' },
          { value: 'mentorship', label: 'Mentorship' },
          { value: 'founder-development', label: 'Founder development' },
          { value: 'sponsorship', label: 'Sponsorship and partnership' },
          { value: 'other', label: 'Something else' },
        ],
      },
      message,
    ],
    submitLabel: 'Start a Conversation',
    successTitle: 'Thank you.',
    successMessage: 'We’ve received your message and will be in touch.',
  },
  'speaking-request': {
    id: 'speaking-request',
    kind: 'inquiry',
    title: 'Request a speaker',
    intro: 'Share your event and audience. We’ll follow up about availability and format.',
    fields: [
      name,
      email,
      organization,
      { name: 'eventDetails', label: 'Event, audience, and timing', type: 'textarea', required: true, maxLength: 2000, helpText: 'Include the event name, audience, and preferred date if known.' },
    ],
    submitLabel: 'Request a Speaker',
    successTitle: 'Thank you.',
    successMessage: 'We’ve received your request and will follow up about availability.',
  },
  'founder-interest': {
    id: 'founder-interest',
    kind: 'interest',
    title: 'Express founder interest',
    intro: 'Tell us about your business. This is an expression of interest, not an application — we’ll share opportunities and next steps as they are confirmed.',
    fields: [
      name,
      email,
      { name: 'business', label: 'Business name', type: 'text', required: true, maxLength: 160 },
      { name: 'website', label: 'Website or social link', type: 'url', required: false, autocomplete: 'url', placeholder: 'https://', maxLength: 300 },
      { name: 'category', label: 'What do you sell?', type: 'text', required: true, maxLength: 200 },
    ],
    submitLabel: 'Express Founder Interest',
    successTitle: 'Thank you for your interest.',
    successMessage: 'We’ll be in touch as founder opportunities are confirmed.',
  },
  'founders-house-partner': {
    id: 'founders-house-partner',
    kind: 'inquiry',
    title: 'Partner with The Founders House',
    intro: 'Curate a month, support a Drop Night, or explore other partnership ideas.',
    fields: [name, email, organization, message],
    submitLabel: 'Start a Conversation',
    successTitle: 'Thank you.',
    successMessage: 'We’ve received your message and will be in touch.',
  },
  'associate-board-interest': {
    id: 'associate-board-interest',
    kind: 'interest',
    title: 'Express interest in the Associate Board',
    intro: 'This is an expression of interest, not an application. Eligibility, commitments, and the selection process will be shared when approved.',
    fields: [
      name,
      email,
      { name: 'currentRole', label: 'Current role and organization', type: 'text', required: true, maxLength: 200 },
      { name: 'linkedin', label: 'LinkedIn profile', type: 'url', required: false, placeholder: 'https://www.linkedin.com/in/…', maxLength: 300 },
    ],
    submitLabel: 'Express Interest',
    successTitle: 'Thank you for your interest.',
    successMessage: 'We’ll share selection details with you once they are approved.',
  },
  'giving-inquiry': {
    id: 'giving-inquiry',
    kind: 'inquiry',
    title: 'Talk with us about giving',
    intro: 'Interested in a gift or sponsorship? Send us a note and we’ll follow up.',
    fields: [name, email, { ...organization, required: false, label: 'Organization (optional)' }, message],
    submitLabel: 'Send',
    successTitle: 'Thank you.',
    successMessage: 'We’ve received your message and will be in touch.',
  },
};

export function getFormDefinition(id: FormId): FormDefinition {
  return definitions[id];
}

export const formIds = Object.keys(definitions) as FormId[];
