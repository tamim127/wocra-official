import { useEvents } from '../../hooks/events/useEvents';
import type { EventSummary } from '../../wix/events/types';
import { EmptyState } from '@components/common/States';
import { WocraEventCard } from './WocraEventCard';
import styles from './WocraEvents.module.css';

interface Props {
  initialEvents?: EventSummary[];
  initialTotal?: number;
  status?: 'upcoming' | 'past';
  emptyTitle?: string;
  emptyBody?: string;
  emptyActionHref?: string;
  emptyActionLabel?: string;
}

/** The /events listing island: live Wix events, category filter, load more. */
export default function WocraEventsIndex({ emptyTitle, emptyBody, emptyActionHref, emptyActionLabel, status = 'upcoming', ...initial }: Props) {
  const { events, categories, activeCategoryId, setActiveCategoryId, hasMore, loadingMore, loadMore, error } = useEvents({ ...initial, status });

  return (
    <div>
      {/* Pills only when there is something to filter (or a filter to clear). */}
      {categories.length > 1 && (activeCategoryId !== null || (events !== null && events.length > 0)) && (
        <div className={styles.pills} role="group" aria-label="Filter events">
          <button type="button" className={styles.pill} aria-pressed={activeCategoryId === null} onClick={() => setActiveCategoryId(null)}>
            All
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" className={styles.pill} aria-pressed={activeCategoryId === c.id} onClick={() => setActiveCategoryId(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {events === null ? (
        <ul className={styles.grid} aria-busy="true" aria-label="Loading events">
          {[0, 1, 2].map((i) => (
            <li key={i} className={styles.skeleton} />
          ))}
        </ul>
      ) : events.length === 0 ? (
        !error && (
          <EmptyState
            title={emptyTitle ?? 'No upcoming events are published right now'}
            actionHref={emptyActionHref}
            actionLabel={emptyActionLabel}
          >
            {emptyBody ?? 'New dates are added here as soon as they are confirmed.'}
          </EmptyState>
        )
      ) : (
        <ul className={styles.grid}>
          {events.map((e) => (
            <li key={e.id}>
              <WocraEventCard event={e} />
            </li>
          ))}
        </ul>
      )}

      {hasMore && (
        <div className={styles.more}>
          <button type="button" className="btn btn--line-ink" disabled={loadingMore} onClick={loadMore}>
            {loadingMore ? 'Loading…' : 'Load more events'}
          </button>
        </div>
      )}
    </div>
  );
}
