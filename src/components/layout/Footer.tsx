import type { NavItem } from '@app-types/content';
import { Button } from '@components/ui/Button';
import styles from './Footer.module.css';

interface FooterProps {
  columns: { heading: string; label: string; items: NavItem[] }[];
  logoSrc: string;
  donateHref: string;
  privacyHref: string;
  fullName: string;
  formerName: string;
  tagline: string;
  domainLabel: string;
  year: number;
  supportHeading?: string;
  supportText?: string;
  donateLabel?: string;
  privacyLabel?: string;
  wordmark?: string;
}

export function Footer({ columns, logoSrc, donateHref, privacyHref, fullName, formerName, tagline, domainLabel, year, supportHeading = 'SUPPORT THE MISSION', supportText = 'Your gift creates pathways to career and business growth.', donateLabel = 'Donate', privacyLabel = 'Privacy', wordmark = 'WOCRA' }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.label} className={styles.col}>
              <span className={styles.heading}>{col.heading}</span>
              {col.items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={styles.link}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {item.label}
                  {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              ))}
            </nav>
          ))}
          <div className={styles.support}>
            <span className={styles.heading}>{supportHeading}</span>
            <p className={styles.supportText}>{supportText}</p>
            <Button href={donateHref} variant="gold">
              {donateLabel}
            </Button>
          </div>
        </div>

        <div className={styles.brandRow}>
          <img src={logoSrc} alt="" width={200} height={113} className={styles.mark} loading="lazy" />
          <div>
            <p className={styles.wordmark}>{wordmark}</p>
            <p className={styles.tag}>
              {fullName} · {tagline}
            </p>
          </div>
        </div>

        <div className={styles.legal}>
          <span>
            © {year} {fullName} · Formerly {formerName} · {domainLabel}
          </span>
          <a href={privacyHref}>{privacyLabel}</a>
        </div>
      </div>
    </footer>
  );
}
