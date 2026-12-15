import type { FieldDefinition, FieldErrors, FormDefinition, FormValues } from '@app-types/forms';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/** Validates one field and returns an error message, or null. */
export function validateField(field: FieldDefinition, raw: string | boolean | undefined): string | null {
  if (field.type === 'checkbox') {
    if (field.required && raw !== true) return `Please confirm: ${field.label}.`;
    return null;
  }
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (!value) {
    if (!field.required) return null;
    // Question-style labels ("How can we help?") read badly as "… is required."
    return field.label.trim().endsWith('?') ? 'Please answer this question.' : `${field.label} is required.`;
  }
  if (field.maxLength && value.length > field.maxLength) {
    return `${field.label} must be ${field.maxLength} characters or fewer.`;
  }
  if (field.type === 'email' && !isValidEmail(value)) {
    return 'Please enter a valid email address, like name@example.com.';
  }
  if (field.type === 'url' && !isValidUrl(value)) {
    return 'Please enter a full web address starting with https://';
  }
  if (field.type === 'select' && field.options && !field.options.some((o) => o.value === value)) {
    return `Please choose an option for ${field.label.toLowerCase()}.`;
  }
  return null;
}

export function validateForm(definition: FormDefinition, values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of definition.fields) {
    const message = validateField(field, values[field.name]);
    if (message) errors[field.name] = message;
  }
  return errors;
}
