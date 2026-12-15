import { useSyncExternalStore } from 'react';
import { motionStore } from './motionStore';

/** True when motion is paused (user toggle or reduced-motion preference). SSR-safe. */
export function useMotionPaused(): boolean {
  return useSyncExternalStore(motionStore.subscribe, motionStore.isPaused, () => false);
}

/** True when the OS asks for reduced motion. SSR-safe. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(motionStore.subscribe, motionStore.isReduced, () => false);
}
