import type { Cta, Program } from '@app-types/content';
import { Button } from '@components/ui/Button';
import { ProgramCard } from '@components/common/ProgramCard';
import { EmptyState } from '@components/common/States';
import styles from './ProgramsGrid.module.css';

interface ProgramsGridProps {
  id?: string;
  heading: string;
  headingAccent: string;
  programs: Program[];
  programHref: (slug: string) => string;
  allCta?: Cta;
}

export function ProgramsGrid({ id, heading, headingAccent, programs, programHref, allCta }: ProgramsGridProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head} data-reveal>
          <h2 className={styles.heading}>
            {heading} <em className={styles.accent}>{headingAccent}</em>
          </h2>
          {allCta && (
            <Button href={allCta.href} variant="line-ink">
              {allCta.label}
            </Button>
          )}
        </div>
        {programs.length === 0 ? (
          <EmptyState title="Programs will be listed here">
            <p>Program details are being confirmed.</p>
          </EmptyState>
        ) : (
          <div className={styles.grid}>
            {programs.map((p) => (
              <ProgramCard key={p.id} program={p} href={programHref(p.slug)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
