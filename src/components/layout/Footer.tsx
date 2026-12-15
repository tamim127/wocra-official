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
}

export function Footer({ columns, logoSrc, donateHref, privacyHref, fullName, formerName, tagline, domainLabel, year }: FooterProps) {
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
            <span className={styles.heading}>SUPPORT THE MISSION</span>
            <p className={styles.supportText}>Your gift creates pathways to career and business growth.</p>
            <Button href={donateHref} variant="gold">
              Donate
            </Button>
          </div>
        </div>

        <div className={styles.brandRow}>
          <img src={logoSrc} alt="" width={200} height={113} className={styles.mark} loading="lazy" />
          <div>
            <p className={styles.wordmark}>WOCRA</p>
            <p className={styles.tag}>
              {fullName} · {tagline}
            </p>
          </div>
        </div>

        <div className={styles.legal}>
          <span>
            © {year} {fullName} · Formerly {formerName} · {domainLabel}
          </span>
          <a href={privacyHref}>Privacy</a>
        </div>
      </div>
    </footer>
  );
}
