import { useEffect, type ReactNode } from 'react';
import { useWixForm, FORM_ERROR, otherText, otherValue } from '../../hooks/forms/useWixForm';
import type { FormDto, FormFieldDto } from '../../wix/forms/types';
import { cx } from '@utils/result';
import { Spinner } from './States';
import styles from './FormRenderer.module.css';

interface WixFormProps {
  /** A form built in the Wix dashboard (Forms). Its fields, labels and rules come from Wix. */
  formId: string;
  /** Server-fetched schema, so the first paint already has the fields. */
  initialForm?: FormDto;
  tone?: 'light' | 'dark';
  /** Used when the owner set no submit text in the dashboard. */
  fallbackSubmitText?: string;
  privacyHref?: string;
  className?: string;
}

/**
 * Renders a live Wix form from its schema and submits it through Wix's shipped form store.
 * No field is named in code: the owner can rename, add, reorder or require fields in the
 * dashboard and the page follows. Success shows only after Wix confirms the submission.
 */
export function WixForm({ formId, initialForm, tone = 'light', fallbackSubmitText = 'Send', privacyHref = '/privacy', className }: WixFormProps) {
  const f = useWixForm(formId, { initialForm });
  const outcomeUrl = f.outcome?.url;
  const outcomeNewTab = f.outcome?.newTab;

  // Owner's submit settings: a redirect or a paid form's checkout is followed, not shown.
  useEffect(() => {
    if (!outcomeUrl) return;
    if (outcomeNewTab) window.open(outcomeUrl, '_blank', 'noopener');
    else window.location.assign(outcomeUrl);
  }, [outcomeUrl, outcomeNewTab]);

  const wrap = cx(styles.wrap, styles[tone], className);

  if (f.outcome) {
    const paragraphs = (f.outcome.message ?? '').split('\n').filter((p) => p.trim());
    return (
      <div className={wrap} role="status">
        <p className={styles.successTitle}>Thank you</p>
        {paragraphs.length > 0 ? (
          paragraphs.map((p, i) => (
            <p key={i} className={styles.successBody}>
              {p}
            </p>
          ))
        ) : (
          <p className={styles.successBody}>{f.outcome.url ? 'Taking you to the next step…' : 'Your response was received.'}</p>
        )}
      </div>
    );
  }

  if (!f.form) {
    if (f.errors[FORM_ERROR]) {
      return (
        <div className={wrap}>
          <p className={styles.formError} role="alert">
            {f.errors[FORM_ERROR]}
          </p>
        </div>
      );
    }
    return (
      <div className={wrap} aria-busy="true">
        <Spinner label="Loading form" />
      </div>
    );
  }

  const form = f.form;
  if (f.closed) {
    return (
      <div className={wrap}>
        <p className={styles.successBody}>{form.disabledMessage || 'This form is no longer accepting responses.'}</p>
      </div>
    );
  }

  const step = form.steps[f.step] ?? form.steps[0];
  const last = f.step >= form.steps.length - 1;
  const fields = step ? form.fields.filter((x) => x.stepId === step.id) : form.fields;
  const required = (field: FormFieldDto) => requiredMark(form, field.required);

  return (
    <div className={wrap}>
      <form
        noValidate
        className={styles.form}
        aria-busy={f.loading}
        onSubmit={async (e) => {
          e.preventDefault();
          if (!last) {
            f.next(e);
            return;
          }
          await f.submit(e);
        }}
      >
        {form.steps.length > 1 && step && (
          <p className={styles.requiredNote}>
            Step {f.step + 1} of {form.steps.length}
            {step.name ? ` · ${step.name}` : ''}
          </p>
        )}

        {fields.map((field) => (
          <Field key={field.target} field={field} f={f} requiredMark={required(field)} />
        ))}

        {f.errors[FORM_ERROR] && (
          <p className={styles.formError} role="alert">
            {f.errors[FORM_ERROR]}
          </p>
        )}

        <div className={styles.actions}>
          {f.step > 0 && (
            <button type="button" className={cx('btn', tone === 'dark' ? 'btn--line' : 'btn--line-ink')} onClick={f.previous}>
              {form.previousText || 'Back'}
            </button>
          )}
          <button type="submit" className={cx('btn', tone === 'dark' ? 'btn--gold' : 'btn--ink')} disabled={f.loading}>
            {f.loading && <Spinner decorative />}
            {last ? form.submitText || fallbackSubmitText : form.nextText || 'Continue'}
          </button>
          <p className={styles.privacy}>
            See our <a href={privacyHref}>privacy policy</a>.
          </p>
        </div>
      </form>
    </div>
  );
}

/**
 * Wix names a field it auto-created "form_field" when the owner never labeled it. That is the owner's
 * form, so the real fix is renaming it in the dashboard; until then visitors see a readable label.
 */
function readableLabel(field: FormFieldDto): string {
  if (!/^form_field(_\w+)?$/i.test(field.label.trim())) return field.label;
  return field.control === 'textarea' ? 'Your message' : 'Additional details';
}

function requiredMark(form: FormDto, isRequired: boolean): { before: ReactNode; after: ReactNode } {
  if (!isRequired || form.requiredIndicator === 'NONE') return { before: null, after: null };
  const mark = form.requiredIndicator === 'TEXT' ? ' (required)' : ' *';
  return form.requiredIndicatorBefore ? { before: mark.trim() + ' ', after: null } : { before: null, after: mark };
}

type Form = ReturnType<typeof useWixForm>;

function Field({ field, f, requiredMark: mark }: { field: FormFieldDto; f: Form; requiredMark: { before: ReactNode; after: ReactNode } }) {
  const id = `wf-${field.target}`;
  const error = f.errors[field.target];
  const errId = `err-${field.target}`;
  const label = (
    <>
      {mark.before}
      {readableLabel(field)}
      {mark.after}
    </>
  );
  const labelClass = field.showLabel ? styles.label : 'sr-only';
  const help = field.description ? <p className={styles.help}>{field.description}</p> : null;
  const errorLine = (
    <p id={errId} className={styles.error} aria-live="polite">
      {error ?? ''}
    </p>
  );
  const inputClass = cx(styles.input, error && styles.inputError);
  const value = f.values[field.target];
  const set = (next: unknown) => f.setValues((v) => ({ ...v, [field.target]: next as never }));

  switch (field.control) {
    case 'text':
    case 'email':
    case 'url':
    case 'phone':
    case 'password': {
      const type = field.control === 'phone' ? 'tel' : field.control === 'text' ? 'text' : field.control;
      return (
        <div className={styles.field}>
          <label htmlFor={id} className={labelClass}>
            {label}
          </label>
          <input
            id={id}
            type={type}
            className={inputClass}
            placeholder={field.placeholder || (field.control === 'phone' ? field.phoneCountry : undefined)}
            readOnly={field.readOnly}
            disabled={field.readOnly}
            maxLength={field.validation.maxLength}
            {...f.bind(field.target)}
          />
          {help}
          {errorLine}
        </div>
      );
    }
    case 'textarea':
      return (
        <div className={styles.field}>
          <label htmlFor={id} className={labelClass}>
            {label}
          </label>
          <textarea id={id} rows={5} className={inputClass} placeholder={field.placeholder} readOnly={field.readOnly} maxLength={field.validation.maxLength} {...f.bind(field.target)} />
          {help}
          {errorLine}
        </div>
      );
    case 'number':
    case 'rating':
      return (
        <div className={styles.field}>
          <label htmlFor={id} className={labelClass}>
            {label}
          </label>
          <input
            id={id}
            type="number"
            className={inputClass}
            min={field.control === 'rating' ? 1 : field.validation.minimum}
            max={field.control === 'rating' ? 5 : field.validation.maximum}
            step={field.validation.multipleOf}
            placeholder={field.placeholder}
            {...f.bind(field.target)}
          />
          {help}
          {errorLine}
        </div>
      );
    case 'date':
    case 'time':
    case 'datetime':
      return (
        <div className={styles.field}>
          <label htmlFor={id} className={labelClass}>
            {label}
          </label>
          <input
            id={id}
            type={field.control === 'datetime' ? 'datetime-local' : field.control}
            className={inputClass}
            min={field.validation.minDate}
            max={field.validation.maxDate}
            {...f.bind(field.target)}
          />
          {help}
          {errorLine}
        </div>
      );
    case 'select':
      return (
        <div className={styles.field}>
          <label htmlFor={id} className={labelClass}>
            {label}
          </label>
          <select id={id} className={inputClass} {...f.bind(field.target)}>
            <option value="">{field.placeholder || 'Choose one'}</option>
            {field.choices.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          {help}
          {errorLine}
        </div>
      );
    case 'radio': {
      const other = field.otherOption ? otherText(field, value) : null;
      return (
        <fieldset className={styles.field} aria-describedby={errId}>
          <legend className={labelClass}>{label}</legend>
          {field.choices.map((c) => (
            <label key={c.value} className={styles.checkbox}>
              <input type="radio" name={field.target} value={c.value} checked={value === c.value} onChange={() => set(c.value)} onBlur={() => f.validate(field.target)} />
              <span>{c.label}</span>
            </label>
          ))}
          {field.otherOption && (
            <label className={styles.checkbox}>
              <input type="radio" name={field.target} checked={other !== null} onChange={() => set(otherValue(field, ''))} />
              <span>{field.otherOption.label}</span>
              {other !== null && (
                <input
                  className={inputClass}
                  aria-label={field.otherOption.label}
                  placeholder={field.otherOption.placeholder}
                  value={other}
                  onChange={(e) => set(otherValue(field, e.target.value))}
                />
              )}
            </label>
          )}
          {help}
          {errorLine}
        </fieldset>
      );
    }
    case 'checkbox':
      return (
        <div className={styles.field}>
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              name={field.target}
              checked={value === true}
              onChange={(e) => set(e.target.checked)}
              onBlur={() => f.validate(field.target)}
              aria-describedby={errId}
              aria-invalid={error ? true : undefined}
            />
            <span>{label}</span>
          </label>
          {help}
          {errorLine}
        </div>
      );
    case 'checkboxGroup':
    case 'tags': {
      const list = Array.isArray(value) ? (value as string[]) : [];
      const otherEntry = field.otherOption ? list.find((v) => otherText(field, v) !== null) : undefined;
      const toggle = (v: string, on: boolean) => set(on ? [...list, v] : list.filter((x) => x !== v));
      return (
        <fieldset className={styles.field} aria-describedby={errId}>
          <legend className={labelClass}>{label}</legend>
          {field.choices.map((c) => (
            <label key={c.value} className={styles.checkbox}>
              <input type="checkbox" name={field.target} checked={list.includes(c.value)} onChange={(e) => toggle(c.value, e.target.checked)} onBlur={() => f.validate(field.target)} />
              {c.imageUrl && <img src={c.imageUrl} alt="" width={48} height={48} />}
              <span>{c.label}</span>
            </label>
          ))}
          {field.otherOption && (
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={otherEntry !== undefined}
                onChange={(e) => set(e.target.checked ? [...list, otherValue(field, '')] : list.filter((x) => x !== otherEntry))}
              />
              <span>{field.otherOption.label}</span>
              {otherEntry !== undefined && (
                <input
                  className={inputClass}
                  aria-label={field.otherOption.label}
                  placeholder={field.otherOption.placeholder}
                  value={otherText(field, otherEntry) ?? ''}
                  onChange={(e) => set(list.map((x) => (x === otherEntry ? otherValue(field, e.target.value) : x)))}
                />
              )}
            </label>
          )}
          {help}
          {errorLine}
        </fieldset>
      );
    }
    case 'address': {
      const addr = value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, string>) : {};
      return (
        <fieldset className={styles.field}>
          <legend className={labelClass}>{label}</legend>
          {field.addressParts.map((part) => {
            const key = `${field.target}/${part.sub}`;
            const partId = `wf-${field.target}-${part.sub}`;
            const partErr = f.errors[key];
            const setPart = (v: string) => set({ ...addr, [part.sub]: v });
            return (
              <div key={part.sub} className={styles.field}>
                <label htmlFor={partId} className={styles.label}>
                  {part.label}
                  {part.required && form_requiredSuffix}
                </label>
                {part.choices ? (
                  <select id={partId} className={cx(styles.input, partErr && styles.inputError)} value={addr[part.sub] ?? ''} onChange={(e) => setPart(e.target.value)} onBlur={() => f.validate(key)} aria-describedby={`err-${key}`}>
                    <option value="">Choose one</option>
                    {part.choices.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input id={partId} className={cx(styles.input, partErr && styles.inputError)} value={addr[part.sub] ?? ''} onChange={(e) => setPart(e.target.value)} onBlur={() => f.validate(key)} aria-describedby={`err-${key}`} />
                )}
                <p id={`err-${key}`} className={styles.error}>
                  {partErr ?? ''}
                </p>
              </div>
            );
          })}
          {help}
          {errorLine}
        </fieldset>
      );
    }
    case 'file':
    case 'signature':
      return (
        <div className={styles.field}>
          <label htmlFor={id} className={labelClass}>
            {label}
          </label>
          <input
            id={id}
            type="file"
            name={field.target}
            accept={field.validation.accept}
            multiple={(field.validation.fileLimit ?? 1) > 1}
            onChange={(e) => set(e.target.files ? [...e.target.files] : [])}
            aria-describedby={errId}
          />
          {help}
          {errorLine}
        </div>
      );
    default:
      // payment / appointment / unknown: a plain page can't take these correctly.
      return (
        <div className={styles.field}>
          <p className={styles.label}>{label}</p>
          <p className={styles.help}>This part of the form is completed on the Wix-hosted form, not here.</p>
        </div>
      );
  }
}

const form_requiredSuffix = ' *';
