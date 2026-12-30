import styles from './PromoBar.module.css';

interface PromoBarProps {
  message: string;
  linkLabel: string;
  href: string;
}

/** Gold transition bar ("Formerly WOC Retail Alliance" period). */
export function PromoBar({ message, linkLabel, href }: PromoBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.inner}>
        <span>{message}</span>
        <span aria-hidden="true">·</span>
        <a href={href} className={styles.link}>
          {linkLabel}
        </a>
      </div>
    </div>
  );
}
