import type { Cta, MediaAsset, SummitInfo } from '@app-types/content';
import { Button } from '@components/ui/Button';
import { Eyebrow } from '@components/ui/Eyebrow';
import { formatDateRange } from '@utils/dates';
import styles from './SummitFeature.module.css';

interface SummitFeatureProps {
  summit: SummitInfo;
  background: MediaAsset | null;
  notifyCta: Cta;
  recapCta: Cta;
  updatesCta: Cta;
  titleLine1?: string;
  titleLine2?: string;
  datesFallback?: string;
  stripText?: string;
  /** Heading level — h2 on the homepage, h1 when used as a page hero. */
  as?: 'h1' | 'h2';
}

/** B.I.G. Summit feature band. Dates show only once confirmed. */
export function SummitFeature({ summit, background, notifyCta, recapCta, updatesCta, titleLine1 = 'B.I.G.', titleLine2 = 'Summit', datesFallback = 'Dates to come.', stripText = 'Be first to know when registration opens', as: Heading = 'h2' }: SummitFeatureProps) {
  const edition = summit.nextEdition;
  const placeYear = [edition.city, edition.year].filter(Boolean).join(' · ');
  const dates = formatDateRange(edition.startsAt, edition.endsAt, '');

  return (
    <section className={styles.section}>
      {background && (
        <div className={`ph ${styles.bg}`} aria-hidden="true">
          <img src={background.src} alt="" width={background.width} height={background.height} loading="lazy" decoding="async" style={{ objectPosition: background.focalPoint }} />
        </div>
      )}
      <div className={styles.inner}>
        <Eyebrow color="var(--c-gold-light)" ruleColor="var(--c-gold)">
          {summit.eyebrow}
        </Eyebrow>
        <Heading className={styles.title}>
          {titleLine1}
          <br />
          <span className={styles.titleAccent}>{titleLine2}</span>
        </Heading>
        <div className={styles.row}>
          <div>
            <p className={styles.place}>{placeYear}</p>
            <p className={styles.summary}>
              {summit.formatSummary} {dates ? dates : datesFallback}
            </p>
          </div>
          <div className={styles.ctas}>
            <Button href={notifyCta.href} variant="gold">
              {notifyCta.label}
            </Button>
            <Button href={recapCta.href} variant="line">
              {recapCta.label}
            </Button>
          </div>
        </div>
      </div>
      <div className={styles.strip}>
        <div className={styles.stripInner}>
          <span>{stripText}</span>
          <a href={updatesCta.href}>{updatesCta.label} →</a>
        </div>
      </div>
    </section>
  );
}
