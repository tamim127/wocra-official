/**
 * Site-wide motion preference shared by all React islands on a page.
 *
 * Islands are separate React roots, but they share this ES module, so one
 * store drives the "Pause motion" button, CSS animations (via the
 * `motion-paused` class on <html>), timers, and GSAP effects.
 */
type Listener = () => void;

const STORAGE_KEY = 'wocra:motion-paused';
const listeners = new Set<Listener>();
let paused = false;
let reduced = false;
let initialised = false;

function apply() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('motion-paused', paused);
  root.classList.toggle('motion-reduced', reduced);
}

function init() {
  if (initialised || typeof window === 'undefined') return;
  initialised = true;
  const query = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  reduced = Boolean(query?.matches);
  let stored: string | null = null;
  try {
    stored = window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
  paused = stored === null ? reduced : stored === '1';
  apply();
  query?.addEventListener?.('change', (event) => {
    reduced = event.matches;
    if (reduced) paused = true;
    apply();
    listeners.forEach((l) => l());
  });
}

export const motionStore = {
  subscribe(listener: Listener) {
    init();
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  isPaused() {
    init();
    return paused;
  },
  isReduced() {
    init();
    return reduced;
  },
  setPaused(next: boolean) {
    init();
    paused = next;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, next ? '1' : '0');
    } catch {
      /* storage unavailable */
    }
    apply();
    listeners.forEach((l) => l());
  },
};
