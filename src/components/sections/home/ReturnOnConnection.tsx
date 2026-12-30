import { useId, useState } from 'react';
import type { Cta, ReturnModel } from '@app-types/content';
import { Button } from '@components/ui/Button';
import styles from './ReturnOnConnection.module.css';

interface ReturnOnConnectionProps {
  id?: string;
  eyebrow: string;
  heading: string;
  headingAccent: string;
  lead: string;
  model: ReturnModel;
  cta: Cta;
  min?: number;
  max?: number;
  initial?: number;
  sliderLabel?: string;
  peopleLabel?: string;
  introsLabel?: string;
  hoursLabel?: string;
  pendingText?: string;
}

/**
 * "Return on Connection" planning module (mockup gold band).
 *
 * Estimates use ratios from `model.ratios`, which must come from WOCRA's
 * documented programme data. While ratios are null the outputs show a
 * pending state, so no impact figures are invented.
 */
export function ReturnOnConnection({ id, eyebrow, heading, headingAccent, lead, model, cta, min = 1, max = 50, initial = 10, sliderLabel = 'PEOPLE YOU’LL SEND', peopleLabel = 'people taking part', introsLabel = 'new introductions', hoursLabel = 'hours of learning', pendingText = 'Introduction and learning-hour estimates will appear once WOCRA confirms its program data.' }: ReturnOnConnectionProps) {
  const [people, setPeople] = useState(initial);
  const inputId = useId();
  const ratios = model.ratios;

  const outputs = [
    { label: peopleLabel, value: String(people) },
    { label: introsLabel, value: ratios ? String(Math.round(people * ratios.introductionsPerPerson)) : null },
    { label: hoursLabel, value: ratios ? String(Math.round(people * ratios.learningHoursPerPerson)) : null },
  ];

  return (
    <section id={id} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copy} data-reveal>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 className={styles.heading}>
            {heading} <em>{headingAccent}</em>
          </h2>
          <p className={styles.lead}>{lead}</p>
        </div>

        <div className={styles.card}>
          <label htmlFor={inputId} className={styles.label}>
            {sliderLabel}
            <span className={styles.labelValue} aria-hidden="true">
              {people}
            </span>
          </label>
          <input
            id={inputId}
            type="range"
            min={min}
            max={max}
            step={1}
            value={people}
            onChange={(e) => setPeople(Math.min(max, Math.max(min, parseInt(e.target.value, 10) || min)))}
            aria-valuetext={`${people} people`}
            className={styles.range}
          />
          <div className={styles.outputs} aria-live="polite">
            {outputs.map((o) => (
              <div key={o.label}>
                <p className={o.value ? styles.value : styles.valuePending}>{o.value ?? '—'}</p>
                <p className={styles.outputLabel}>{o.label}</p>
              </div>
            ))}
          </div>
          {!ratios && (
            <p className={styles.pending}>
              {pendingText}
            </p>
          )}
          {ratios && model.sourceNote && <p className={styles.pending}>{model.sourceNote}</p>}
          <div className={styles.footer}>
            <Button href={cta.href} variant="gold">
              {cta.label}
            </Button>
            <span className={styles.disclaimer}>{model.disclaimer}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
