import { useCallback, useState } from 'react';
import type { FieldErrors, FormDefinition, FormValues, SubmissionResult } from '@app-types/forms';
import type { FormsService } from '@app-types/services';
import { validateField, validateForm } from '@utils/validation';

export type SubmissionState =
  | { phase: 'idle' }
  | { phase: 'submitting' }
  | { phase: 'done'; result: SubmissionResult };

function initialValues(definition: FormDefinition): FormValues {
  const values: FormValues = {};
  for (const field of definition.fields) {
    values[field.name] = field.type === 'checkbox' ? false : '';
  }
  if (definition.marketingConsentLabel) values.marketingConsent = false;
  return values;
}

/**
 * Form state machine: idle → submitting → done(success | not_connected | error).
 * Validates on submit and re-validates a field once it has an error.
 */
export function useFormSubmission(definition: FormDefinition, service: FormsService) {
  const [values, setValues] = useState<FormValues>(() => initialValues(definition));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<SubmissionState>({ phase: 'idle' });

  const setValue = useCallback(
    (name: string, value: string | boolean) => {
      setValues((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => {
        if (!prev[name]) return prev;
        const field = definition.fields.find((f) => f.name === name);
        const message = field ? validateField(field, value) : null;
        const next = { ...prev };
        if (message) next[name] = message;
        else delete next[name];
        return next;
      });
    },
    [definition],
  );

  const submit = useCallback(async (): Promise<FieldErrors> => {
    const clientErrors = validateForm(definition, values);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setState({ phase: 'idle' });
      return clientErrors;
    }
    setState({ phase: 'submitting' });
    try {
      const result = await service.submit(definition.id, values);
      if (result.status === 'error' && result.fieldErrors) setErrors(result.fieldErrors);
      setState({ phase: 'done', result });
      return result.status === 'error' ? result.fieldErrors ?? {} : {};
    } catch {
      setState({
        phase: 'done',
        result: { status: 'error', message: 'Something went wrong and your details were not sent. Please try again.' },
      });
      return {};
    }
  }, [definition, service, values]);

  const reset = useCallback(() => {
    setValues(initialValues(definition));
    setErrors({});
    setState({ phase: 'idle' });
  }, [definition]);

  return { values, errors, state, setValue, submit, reset };
}
