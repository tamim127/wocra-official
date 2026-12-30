import type { FoundersHouse, FounderSpotlight, MediaAsset } from '@app-types/content';
import { Eyebrow } from '@components/ui/Eyebrow';
import styles from './FoundersFeature.module.css';

interface FoundersFeatureProps {
  spotlight: FounderSpotlight | null;
  spotlightImage: MediaAsset | null;
  house: FoundersHouse;
  houseImage: MediaAsset | null;
  logoSrc: string;
  kicker?: string;
  /** Hide the curved top divider (used when the section starts a page). */
  divider?: boolean;
}

/** Founder spotlight + The Founders House teaser (sand band with arch photo). */
export function FoundersFeature({ spotlight, spotlightImage, house, houseImage, logoSrc, kicker = 'FOUNDER SPOTLIGHT', divider = true }: FoundersFeatureProps) {
  return (
    <section className={styles.section}>
      {divider && (
        <svg className={styles.divider} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 80 C 360 0, 1080 0, 1440 80 Z" fill="#EFE4D6" />
        </svg>
      )}
      <div className={styles.inner}>
        {spotlight && (
          <div className={styles.spotlight} data-reveal>
            <div className={`ph ${styles.arch}`}>
              {spotlightImage && (
                <img
                  src={spotlightImage.src}
                  alt={spotlight.imageAlt}
                  width={spotlightImage.width}
                  height={spotlightImage.height}
                  style={{ objectPosition: spotlightImage.focalPoint }}
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>
            <div className={styles.spotCopy}>
              <p className={styles.kicker}>
                <span aria-hidden="true">{kicker.split("").map((ch) => (ch === " " ? "\u00a0" : ch)).join(" ")}</span>
                <span className="sr-only">{kicker.charAt(0) + kicker.slice(1).toLowerCase()}</span>
              </p>
              <h2 className={styles.name}>{spotlight.name}</h2>
              <p className={styles.business}>{spotlight.business}</p>
              <blockquote className={styles.quote}>“{spotlight.quote}”</blockquote>
              <p className={styles.context}>{spotlight.context}</p>
            </div>
          </div>
        )}

        <div className={styles.house} data-reveal>
          <div className={styles.houseCopy}>
            <Eyebrow color="var(--c-copper)">{house.eyebrow}</Eyebrow>
            <h2 className={styles.houseTitle}>
              {house.name}
              <span className={styles.byline}>{house.byline}</span>
            </h2>
            {house.tagline && <p className={styles.tagline}>{house.tagline}</p>}
            <p className={styles.summary}>{house.summary}</p>
            <div className={styles.paths}>
              {house.paths.map((path) => (
                <a key={path.id} href={path.href} className={styles.path}>
                  {path.label}
                  <span className={styles.pathAction}>{path.actionLabel}</span>
                </a>
              ))}
            </div>
          </div>
          <div className={styles.visual}>
            <div className="ph">
              {houseImage && (
                <img
                  src={houseImage.src}
                  alt={house.imageAlt}
                  width={houseImage.width}
                  height={houseImage.height}
                  loading="lazy"
                  decoding="async"
                  className={styles.houseImg}
                />
              )}
            </div>
            <div className={styles.windowBadge} aria-hidden="true">
              {house.badges.window}
            </div>
            <div className={styles.ring} aria-hidden="true">
              <svg width="136" height="136" viewBox="0 0 136 136" className={styles.ringText}>
                <defs>
                  <path id="drop-night-ring" d="M68,68 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
                </defs>
                <text fontFamily="Montserrat, sans-serif" fontSize="11" fontWeight="500" letterSpacing="3.2" fill="#E8C77E">
                  <textPath href="#drop-night-ring">{house.badges.ring}</textPath>
                </text>
              </svg>
              <img src={logoSrc} alt="" width={52} height={29} className={styles.ringLogo} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
