/**
 * Scroll reveal for elements marked `data-reveal` (GSAP + ScrollTrigger).
 *
 * Only elements that start below the fold are hidden, so nothing visible
 * on load ever flickers, and everything stays visible if this script
 * fails to load. Respects reduced motion and the Pause motion toggle.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motionStore } from '../hooks/motionStore';

gsap.registerPlugin(ScrollTrigger);

function initReveal() {
  if (motionStore.isReduced() || motionStore.isPaused()) return;

  const viewportBottom = window.innerHeight;
  const targets = gsap.utils
    .toArray<HTMLElement>('[data-reveal]')
    .filter((el) => el.getBoundingClientRect().top > viewportBottom * 0.92);

  if (targets.length === 0) return;

  gsap.set(targets, { autoAlpha: 0, y: 36 });

  ScrollTrigger.batch(targets, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.08,
        overwrite: true,
      }),
  });

  // If motion is paused mid-session, show everything immediately.
  motionStore.subscribe(() => {
    if (motionStore.isPaused()) {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.set(targets, { autoAlpha: 1, y: 0, clearProps: 'transform' });
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initReveal, { once: true });
} else {
  initReveal();
}
