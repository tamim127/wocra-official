import type { ImpactStory, StoryStep } from '@app-types/content';
import { TextLink } from '@components/ui/TextLink';
import styles from './StoryDetail.module.css';

/** Label for a step, reflecting whether the outcome is verified. */
export function stepLabel(step: StoryStep, story: ImpactStory): string {
  if (step.key !== 'outcome') return step.label;
  return story.verification === 'verified' ? 'VERIFIED OUTCOME' : 'OUTCOME';
}

export function verificationLabel(story: ImpactStory): string {
  return story.verification === 'verified' ? 'Verified story' : 'Story in verification';
}

interface StoryDetailProps {
  story: ImpactStory;
  headingLevel?: 'h2' | 'h3';
  showCta?: boolean;
}

/**
 * One impact story: starting point → WOCRA connection → opportunity →
 * outcome. Missing facts render as "To be confirmed" — never invented.
 */
export function StoryDetail({ story, headingLevel = 'h3', showCta = true }: StoryDetailProps) {
  const Heading = headingLevel;
  return (
    <article className={styles.article}>
      <div className={styles.summary}>
        <p className={styles.category}>{story.categoryLabel}</p>
        <Heading className={styles.title}>{story.title}</Heading>
        {story.context && <p className={styles.meta}>{story.context}</p>}
        <p className={styles.meta}>
          <span className={story.verification === 'verified' ? styles.badgeVerified : styles.badgePending} aria-hidden="true" />
          {verificationLabel(story)}
        </p>
        {showCta && (
          <TextLink href={story.cta.href} className={styles.cta}>
            {story.cta.label}
          </TextLink>
        )}
      </div>
      <ol className={styles.steps}>
        {story.steps.map((step, i) => (
          <li key={step.key} className={styles.step}>
            <p className={styles.stepNum} aria-hidden="true">
              0{i + 1}
            </p>
            <p className={styles.stepLabel}>{stepLabel(step, story)}</p>
            {step.value ? (
              <p className={styles.stepValue}>{step.value}</p>
            ) : (
              <p className={styles.stepPending}>To be confirmed with permission</p>
            )}
          </li>
        ))}
      </ol>
    </article>
  );
}
