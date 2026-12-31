import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { Cta, ImpactStory } from '@app-types/content';
import { Button } from '@components/ui/Button';
import { Eyebrow } from '@components/ui/Eyebrow';
import { StoryDetail } from '@components/common/StoryDetail';
import { EmptyState } from '@components/common/States';
import styles from './ImpactStories.module.css';

interface ImpactStoriesProps {
  id?: string;
  eyebrow: string;
  heading: string;
  lead: string;
  stories: ImpactStory[];
  /** Index of the story shown first (mockup opens on the Founder story). */
  initialIndex?: number;
  allStoriesCta: Cta;
}

/** "Connections That Create Opportunity" — tabbed impact stories. */
export function ImpactStories({ id, eyebrow, heading, lead, stories, initialIndex = 0, allStoriesCta }: ImpactStoriesProps) {
  const [active, setActive] = useState(Math.min(initialIndex, Math.max(stories.length - 1, 0)));
  const uid = useId().replace(/:/g, '');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (index: number, focus = false) => {
    const next = (index + stories.length) % stories.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: stories.length - 1 };
    if (event.key in map) {
      event.preventDefault();
      select(map[event.key], true);
    }
  };

  const story = stories[active];

  return (
    <section id={id} className={styles.section} aria-labelledby={`${uid}-heading`}>
      <div className={styles.inner}>
        <div className={styles.head} data-reveal>
          <div>
            <Eyebrow color="var(--c-copper)">{eyebrow}</Eyebrow>
            <h2 id={`${uid}-heading`} className={styles.heading}>
              {heading}
            </h2>
          </div>
          <p className={styles.lead}>{lead}</p>
        </div>

        {stories.length === 0 ? (
          <EmptyState title="Stories are being verified">
            <p>Each story is published once WOCRA confirms the facts and the participant’s permission.</p>
          </EmptyState>
        ) : (
          <>
            <div role="tablist" aria-label="Choose a story" className={styles.tabs}>
              {stories.map((s, i) => {
                const selected = i === active;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`${uid}-tab-${s.id}`}
                    aria-selected={selected}
                    aria-controls={`${uid}-panel`}
                    tabIndex={selected ? 0 : -1}
                    className={`btn ${styles.tab} ${selected ? styles.tabActive : ''}`}
                    onClick={() => select(i)}
                    onKeyDown={onKey}
                  >
                    {s.audienceLabel}
                  </button>
                );
              })}
            </div>

            <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={story ? `${uid}-tab-${story.id}` : undefined} className={styles.panel} aria-live="polite">
              {story && <StoryDetail key={story.id} story={story} />}
            </div>
          </>
        )}

        <div className={styles.more}>
          <Button href={allStoriesCta.href} variant="ink">
            {allStoriesCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
