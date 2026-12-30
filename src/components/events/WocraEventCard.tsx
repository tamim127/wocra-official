import { imgAttrs } from '../../wix/media';
import type { EventSummary } from '../../wix/events/types';
import styles from './WocraEvents.module.css';

/** One Wix event as a WOCRA card. Every value shown is a field of EventSummary, as Wix returns it. */
export function WocraEventCard({ event, headingLevel = 'h3' }: { event: EventSummary; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  const ended = event.status === 'ENDED';
  const place = event.locationType === 'ONLINE' ? 'Online' : event.locationName;
  return (
    <a className={styles.card} href={`/events/${encodeURIComponent(event.slug)}`}>
      <div className={`ph ${styles.media}`}>
        {event.imageUrl ? <img {...imgAttrs(event.imageUrl, '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw', 2 / 3)} alt={event.title} /> : <span className={styles.noImage} aria-hidden="true" />}
        {event.soldOut && !ended && <span className={styles.badge}>Sold out</span>}
      </div>
      <div className={styles.body}>
        {event.dateLabel && <p className={styles.date}>{event.dateLabel}</p>}
        <Heading className={styles.title}>{event.title}</Heading>
        {place && <p className={styles.meta}>{place}</p>}
        {event.priceLabel && !ended && <p className={styles.price}>{event.priceLabel}</p>}
      </div>
    </a>
  );
}
