import type { Program } from '@app-types/content';
import { ArrowRight } from '@components/ui/Icons';
import styles from './ProgramCard.module.css';

/** Program card (mockup `.pcard`): number, title, summary, CTA label. */
export function ProgramCard({ program, href }: { program: Program; href: string }) {
  return (
    <a className={styles.card} href={href} data-reveal>
      <span className={styles.num}>{program.number}</span>
      <span className={styles.title}>{program.title}</span>
      <span className={styles.body}>{program.summary}</span>
      <span className={`tlink ${styles.cta}`}>
        {program.cta.label} <ArrowRight />
      </span>
    </a>
  );
}
