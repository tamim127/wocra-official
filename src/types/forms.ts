/**
 * Form model. Each FormId is a separate route required by the brief
 * ("Forms and content management"). At integration time each maps to a
 * Wix Form (or CRM/Events action) — see src/services/wix/formsService.ts.
 */

export type FormId =
  | 'community-signup'
  | 'event-updates'
  | 'organization-inquiry'
  | 'speaking-request'
  | 'founder-interest'
  | 'founders-house-partner'
  | 'associate-board-interest'
  | 'giving-inquiry';

/**
 * What the submission means. The brief forbids presenting an interest form
 * as an open application, so the kind drives the wording shown to visitors.
 */
export type FormKind = 'signup' | 'interest' | 'inquiry' | 'updates';

export type FieldType = 'text' | 'email' | 'tel' | 'url' | 'textarea' | 'select' | 'checkbox';

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldDefinition {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  autocomplete?: string;
  placeholder?: string;
  helpText?: string;
  maxLength?: number;
  options?: FieldOption[];
}

export interface FormDefinition {
  id: FormId;
  kind: FormKind;
  title: string;
  intro: string;
  fields: FieldDefinition[];
  submitLabel: string;
  /** Optional, separate marketing consent (brief: "separate optional marketing consent"). */
  marketingConsentLabel?: string;
  /** Shown after a confirmed submission. */
  successTitle: string;
  successMessage: string;
}

export type FormValues = Record<string, string | boolean>;

export type FieldErrors = Record<string, string>;

export type SubmissionResult =
  | { status: 'success'; title: string; message: string }
  /** The provider is not connected yet. Never shown as a success. */
  | { status: 'not_connected'; message: string }
  | { status: 'error'; message: string; fieldErrors?: FieldErrors };
