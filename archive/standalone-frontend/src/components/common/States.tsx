import type { ReactNode } from 'react';
import { cx } from '@utils/result';
import styles from './States.module.css';

type Tone = 'light' | 'dark';

interface StateProps {
  title: string;
  children?: ReactNode;
  /** React content only. From .astro files use actionHref + actionLabel instead. */
  action?: ReactNode;
  actionHref?: string;
  actionLabel?: string;
  tone?: Tone;
  className?: string;
}

/** Shown when a list or collection has no published items yet. */
export function EmptyState({ title, children, action, actionHref, actionLabel, tone = 'light', className }: StateProps) {
  const resolvedAction = action ?? (actionHref && actionLabel ? <a className={tone === 'dark' ? 'btn btn--gold btn--sm' : 'btn btn--ink btn--sm'} href={actionHref}>{actionLabel}</a> : null);
  return (
    <div className={cx(styles.box, styles[tone], className)}>
      <p className={styles.kicker}>Coming soon</p>
      <h3 className={styles.title}>{title}</h3>
      {children && <div className={styles.body}>{children}</div>}
      {resolvedAction && <div className={styles.action}>{resolvedAction}</div>}
    </div>
  );
}

/** Shown when a data source fails to load. */
export function ErrorState({ title = 'This section couldn’t load', children, action, tone = 'light', className }: Partial<StateProps>) {
  return (
    <div className={cx(styles.box, styles.error, styles[tone], className)} role="alert">
      <p className={styles.kicker}>Something went wrong</p>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.body}>{children ?? <p>Please refresh the page or try again later.</p>}</div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}

/** Inline notice for unconfirmed facts, pending permissions, or interest-only routes. */
export function StatusNotice({ children, tone = 'light', className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <p className={cx(styles.notice, styles[tone], className)}>
      <span className={styles.dot} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/** Small spinner for loading states. */
export function Spinner({ label = 'Loading', decorative = false }: { label?: string; decorative?: boolean }) {
  // Decorative when the surrounding control already announces the state (e.g. "Sending…").
  if (decorative) return <span className={styles.spinner} aria-hidden="true" />;
  return (
    <span className={styles.spinner} role="status">
      <span className="sr-only">{label}</span>
    </span>
  );
}
