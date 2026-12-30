import { motionStore } from '@hooks/motionStore';
import { useMotionPaused } from '@hooks/useMotion';
import { PauseIcon, PlayIcon } from '@components/ui/Icons';
import styles from './MotionToggle.module.css';

/** Fixed "Pause motion / Play motion" control (WCAG 2.2.2 Pause, Stop, Hide). */
export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-pressed={paused}
      onClick={() => motionStore.setPaused(!paused)}
    >
      {paused ? <PlayIcon /> : <PauseIcon />}
      {paused ? 'Play motion' : 'Pause motion'}
    </button>
  );
}
