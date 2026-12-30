import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { MediaAsset, Pillar } from '@app-types/content';
import { ArrowBack, ArrowLong } from '@components/ui/Icons';
import { TextLink } from '@components/ui/TextLink';
import styles from './Pillars.module.css';

interface PillarsProps {
  id?: string;
  pillars: Pillar[];
  media: Record<string, MediaAsset>;
  label?: string;
}

/**
 * Connect / Grow / Inspire — tabbed reveal. The whole band changes colour
 * with the active pillar; panels slide and the photo wipes in.
 */
export function Pillars({ id, pillars, media, label = 'Connect, Grow, Inspire' }: PillarsProps) {
  const [active, setActive] = useState(0);
  const uid = useId().replace(/:/g, '');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const count = pillars.length;
  const current = pillars[active];

  if (count === 0) return null;

  const go = (index: number, focus = false) => {
    const next = (index + count) % count;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: count - 1 };
    if (event.key in keys) {
      event.preventDefault();
      go(keys[event.key], true);
    }
  };

  return (
    <section
      id={id}
      className={styles.section}
      style={{ background: current.theme.background, color: current.theme.foreground }}
      aria-label={label}
    >
      <div className={styles.inner}>
        <div role="tablist" aria-label={label} className={styles.tabs}>
          {pillars.map((p, i) => {
            const selected = i === active;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`${uid}-tab-${p.id}`}
                aria-selected={selected}
                aria-controls={`${uid}-panel-${p.id}`}
                tabIndex={selected ? 0 : -1}
                className={styles.tab}
                style={{ opacity: selected ? 1 : 0.55 }}
                onClick={() => go(i)}
                onKeyDown={onTabKey}
              >
                {p.number} — {p.word.replace('.', '')}
                <span className={styles.tabRule} aria-hidden="true" />
                <span
                  className={styles.tabBar}
                  aria-hidden="true"
                  style={{ background: current.theme.accent, transform: selected ? 'scaleX(1)' : 'scaleX(0)' }}
                />
              </button>
            );
          })}
        </div>

        <div className={styles.controls}>
          <span className={styles.count} aria-live="polite">
            0{active + 1} / 0{count}
          </span>
          <button type="button" className={styles.prev} aria-label="Previous pillar" onClick={() => go(active - 1)}>
            <ArrowBack />
          </button>
          <button
            type="button"
            className={styles.next}
            aria-label="Next pillar"
            style={{ background: current.theme.accent, color: current.theme.arrowInk }}
            onClick={() => go(active + 1)}
          >
            <ArrowLong />
          </button>
        </div>

        <div className={styles.stage}>
          {pillars.map((p, i) => {
            const selected = i === active;
            const asset = p.image ?? media[p.imageId];
            return (
              <article
                key={p.id}
                id={`${uid}-panel-${p.id}`}
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${p.id}`}
                aria-hidden={!selected}
                // React 18: `inert` is passed through as a plain attribute ("" = on, omitted = off).
                {...(selected ? {} : ({ inert: "" } as Record<string, string>))}
                className={styles.panel}
                style={{
                  opacity: selected ? 1 : 0,
                  visibility: selected ? 'visible' : 'hidden',
                  transform: selected ? 'none' : i < active ? 'translateX(-120px)' : 'translateX(120px)',
                }}
              >
                <div className={styles.copy}>
                  <p className={styles.number} style={{ color: p.theme.accent }}>
                    {p.number}
                  </p>
                  <h2 className={styles.word}>{p.word}</h2>
                  <p className={styles.line}>{p.line}</p>
                  <ul className={styles.items}>
                    {p.items.map((item, j) => (
                      <li key={item} style={{ borderTopColor: p.theme.rule }}>
                        <span className={styles.itemNum} style={{ color: p.theme.accent }}>
                          0{j + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <TextLink href={p.cta.href} className={styles.cta}>
                    {p.cta.label}
                  </TextLink>
                </div>
                <div className={`ph ${styles.photo}`} style={{ clipPath: selected ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}>
                  {asset && (
                    <img
                      src={asset.src}
                      alt={p.imageAlt}
                      width={asset.width}
                      height={asset.height}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: asset.focalPoint }}
                    />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
