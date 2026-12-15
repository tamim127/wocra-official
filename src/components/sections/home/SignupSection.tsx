import { useId, useRef, type SubmitEvent } from 'react';
import { formsService } from '@services/forms';
import { useFormSubmission } from '@hooks/useFormSubmission';
import { Spinner } from '@components/common/States';
import styles from './SignupSection.module.css';

interface SignupSectionProps {
  id?: string;
  heading: string;
  headingAccent: string;
  lead: string;
  logoSrc: string;
  privacyHref: string;
}

/**
 * "You are not alone." community signup (mockup layout: underlined email
 * field with inline gold button). Uses the `community-signup` form route.
 */
export function SignupSection({ id, heading, headingAccent, lead, logoSrc, privacyHref }: SignupSectionProps) {
  const definition = formsService.getDefinition('community-signup');
  const { values, errors, state, setValue, submit, reset } = useFormSubmission(definition, formsService);
  const uid = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const emailField = definition.fields[0];
  const submitting = state.phase === 'submitting';
  const result = state.phase === 'done' ? state.result : null;
  const emailError = errors[emailField.name];

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fieldErrors = await submit();
    if (Object.keys(fieldErrors).length > 0) inputRef.current?.focus();
  }

  return (
    <section id={id} className={styles.section}>
      <img src={logoSrc} alt="" width={640} height={363} className={styles.watermark} loading="lazy" aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 className={styles.heading}>
            {heading} <em>{headingAccent}</em>
          </h2>
          <p className={styles.lead}>{lead}</p>
        </div>

        <div className={styles.formCol}>
          {result?.status === 'success' ? (
            <div role="status" className={styles.success}>
              <p className={styles.successTitle}>{result.title}</p>
              <p className={styles.successBody}>{result.message}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className={styles.form} aria-busy={submitting}>
              <label htmlFor={`${uid}-email`} className={styles.label}>
                EMAIL ADDRESS (REQUIRED)
              </label>
              <div className={styles.row}>
                <input
                  ref={inputRef}
                  id={`${uid}-email`}
                  name={emailField.name}
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={emailField.placeholder}
                  value={typeof values[emailField.name] === 'string' ? (values[emailField.name] as string) : ''}
                  onChange={(e) => setValue(emailField.name, e.target.value)}
                  aria-invalid={emailError ? true : undefined}
                  aria-describedby={`${uid}-email-err`}
                  disabled={submitting}
                  className={styles.input}
                />
                <button type="submit" className="btn btn--gold" disabled={submitting}>
                  {submitting && <Spinner decorative />}
                  {submitting ? 'Sending…' : definition.submitLabel}
                </button>
              </div>
              <p id={`${uid}-email-err`} role="alert" className={styles.error}>
                {emailError ?? ''}
              </p>
              {definition.marketingConsentLabel && (
                <label className={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={values.marketingConsent === true}
                    disabled={submitting}
                    onChange={(e) => setValue('marketingConsent', e.target.checked)}
                  />
                  {definition.marketingConsentLabel}
                </label>
              )}
              <p className={styles.privacy}>
                See our <a href={privacyHref}>privacy policy</a>.
              </p>
              <div aria-live="polite">
                {result?.status === 'not_connected' && (
                  <div role="status" className={styles.notice}>
                    <p>{result.message}</p>
                    <button type="button" onClick={reset} className={styles.reset}>
                      Clear
                    </button>
                  </div>
                )}
                {result?.status === 'error' && !emailError && (
                  <p role="alert" className={styles.error}>
                    {result.message}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
