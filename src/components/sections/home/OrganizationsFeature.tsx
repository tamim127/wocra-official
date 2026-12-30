import type { Cta, MediaAsset, OrgPath } from '@app-types/content';
import { Button } from '@components/ui/Button';
import { Eyebrow } from '@components/ui/Eyebrow';
import styles from './OrganizationsFeature.module.css';

interface OrganizationsFeatureProps {
  id?: string;
  eyebrow: string;
  heading: string;
  paths: OrgPath[];
  image: MediaAsset | null;
  imageAlt: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}

/** Teal "For Organizations" band: photo + service paths + CTAs. */
export function OrganizationsFeature({ id, eyebrow, heading, paths, image, imageAlt, primaryCta, secondaryCta }: OrganizationsFeatureProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.inner}>
        <div className={`ph ${styles.photo}`}>
          {image && (
            <img src={image.src} alt={imageAlt} width={image.width} height={image.height} loading="lazy" decoding="async" style={{ objectPosition: image.focalPoint }} />
          )}
        </div>
        <div className={styles.copy} data-reveal>
          <Eyebrow color="var(--c-gold-light)" ruleColor="var(--c-gold)">
            {eyebrow}
          </Eyebrow>
          <h2 className={styles.heading}>{heading}</h2>
          <ul className={styles.list}>
            {paths.map((p) => (
              <li key={p.id}>
                <span className={styles.pathTitle}>{p.title}</span>
                <span className={styles.pathBody}>{p.summary}</span>
              </li>
            ))}
          </ul>
          <div className={styles.ctas}>
            <Button href={primaryCta.href} variant="gold">
              {primaryCta.label}
            </Button>
            <Button href={secondaryCta.href} variant="line">
              {secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
