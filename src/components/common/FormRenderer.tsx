import { useId, useRef, type SubmitEvent } from 'react';
import type { FieldDefinition, FormId } from '@app-types/forms';
import { formsService } from '@services/forms';
import { useFormSubmission } from '@hooks/useFormSubmission';
import { cx } from '@utils/result';
import { Button } from '@components/ui/Button';
import { Spinner } from './States';
import styles from './FormRenderer.module.css';

interface FormRendererProps {
  formId: FormId;
  tone?: 'light' | 'dark';
  /** Hide the built-in title/intro when the page already shows them. */
  showHeader?: boolean;
  privacyHref?: string;
  className?: string;
}

/**
 * Renders any form defined in src/data/forms.ts and submits it through
 * the active FormsService. States: idle, validation errors, submitting,
 * success, not connected (local/stub providers), and error.
 */
export function FormRenderer({ formId, tone = 'light', showHeader = true, privacyHref = '/privacy', className }: FormRendererProps) {
  const definition = formsService.getDefinition(formId);
  const { values, errors, state, setValue, submit, reset } = useFormSubmission(definition, formsService);
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const submitting = state.phase === 'submitting';
  const result = state.phase === 'done' ? state.result : null;

  const fieldId = (name: string) => `${uid}-${name}`;

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fieldErrors = await submit();
    const first = Object.keys(fieldErrors)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(first))}`)?.focus();
    }
  }

  if (result?.status === 'success') {
    return (
      <div className={cx(styles.wrap, styles[tone], className)} role="status">
        <p className={styles.successTitle}>{result.title}</p>
        <p className={styles.successBody}>{result.message}</p>
      </div>
    );
  }

  return (
    <div className={cx(styles.wrap, styles[tone], className)}>
      {showHeader && (
        <div className={styles.header}>
          <h3 className={styles.title}>{definition.title}</h3>
          <p className={styles.intro}>{definition.intro}</p>
        </div>
      )}

      <form ref={formRef} onSubmit={onSubmit} noValidate className={styles.form} aria-busy={submitting}>
        <p className={styles.requiredNote}>Fields marked * are required.</p>
        {definition.fields.map((field) => (
          <Field
            key={field.name}
            field={field}
            id={fieldId(field.name)}
            value={values[field.name]}
            error={errors[field.name]}
            disabled={submitting}
            onChange={(v) => setValue(field.name, v)}
          />
        ))}

        {definition.marketingConsentLabel && (
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={values.marketingConsent === true}
              disabled={submitting}
              onChange={(e) => setValue('marketingConsent', e.target.checked)}
            />
            <span>{definition.marketingConsentLabel}</span>
          </label>
        )}

        <div className={styles.actions}>
          <Button type="submit" variant={tone === 'dark' ? 'gold' : 'ink'} disabled={submitting}>
            {submitting && <Spinner decorative />}
            {submitting ? 'Sending…' : definition.submitLabel}
          </Button>
          <p className={styles.privacy}>
            See our <a href={privacyHref}>privacy policy</a>.
          </p>
        </div>

        <div aria-live="polite" className={styles.live}>
          {result?.status === 'not_connected' && (
            <div className={styles.notConnected} role="status">
              <p>{result.message}</p>
              <button type="button" className={styles.linkButton} onClick={reset}>
                Clear form
              </button>
            </div>
          )}
          {result?.status === 'error' && (
            <p className={styles.formError} role="alert">
              {result.message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

interface FieldProps {
  field: FieldDefinition;
  id: string;
  value: string | boolean | undefined;
  error?: string;
  disabled: boolean;
  onChange: (value: string | boolean) => void;
}

function Field({ field, id, value, error, disabled, onChange }: FieldProps) {
  const helpId = field.helpText ? `${id}-help` : undefined;
  const errorId = `${id}-error`;
  const describedBy = [helpId, error ? errorId : undefined].filter(Boolean).join(' ') || undefined;
  const common = {
    id,
    name: field.name,
    disabled,
    required: field.required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: cx(styles.input, error && styles.inputError),
  };

  if (field.type === 'checkbox') {
    return (
      <div className={styles.field}>
        <label className={styles.checkbox}>
          <input {...common} className={undefined} type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
          <span>
            {field.label}
            {field.required && ' *'}
          </span>
        </label>
        {error && <p id={errorId} className={styles.error}>{error}</p>}
      </div>
    );
  }

  const stringValue = typeof value === 'string' ? value : '';

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {field.label}
        {field.required ? ' *' : ' (optional)'}
      </label>
      {field.type === 'textarea' ? (
        <textarea {...common} rows={5} maxLength={field.maxLength} value={stringValue} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === 'select' ? (
        <select {...common} value={stringValue} onChange={(e) => onChange(e.target.value)}>
          <option value="">Choose one</option>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={field.type}
          value={stringValue}
          maxLength={field.maxLength}
          autoComplete={field.autocomplete}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {field.helpText && <p id={helpId} className={styles.help}>{field.helpText}</p>}
      {error && <p id={errorId} className={styles.error}>{error}</p>}
    </div>
  );
}
