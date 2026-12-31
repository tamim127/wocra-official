import type { Announcement } from '@app-types/content';
import { Button } from '@components/ui/Button';
import styles from './AnnouncementBanner.module.css';

/** Copper announcement band (e.g. Associate Board, December 2026). */
export function AnnouncementBanner({ announcement }: { announcement: Announcement }) {
  return (
    <section className={styles.band} aria-label="Announcement">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={styles.badge}>{announcement.eyebrow}</span>
          <p className={styles.text}>
            {announcement.lead} <strong>{announcement.emphasis}</strong> {announcement.body}
          </p>
        </div>
        <Button href={announcement.cta.href} variant="gold">
          {announcement.cta.label}
        </Button>
      </div>
    </section>
  );
}
