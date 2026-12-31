import { useEffect, useId, useRef, useState } from 'react';
import type { Cta, MediaAsset } from '@app-types/content';
import { Button } from '@components/ui/Button';
import { useInterval } from '@hooks/useInterval';
import { useMotionPaused } from '@hooks/useMotion';
import styles from './Hero.module.css';

export interface HeroProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subline: string;
  tagline: [string, string, string];
  lead: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  caption: string;
  /** Two pairs of photos that cross-fade inside the W's left and middle facets. */
  facets: { left: [MediaAsset, MediaAsset]; middle: [MediaAsset, MediaAsset] };
}

const CROSSFADE_MS = 4800;

/**
 * Hero: mission statement, tagline, and the WOCRA "W" with photographs
 * clipped into its facets. Motion: line drawing, facet entrance, gentle
 * float, photo cross-fade, and GSAP scroll parallax — all paused by the
 * motion toggle or reduced-motion preference.
 */
export function Hero(props: HeroProps) {
  const { eyebrow, titleLine1, titleLine2, subline, tagline, lead, primaryCta, secondaryCta, caption, facets } = props;
  const paused = useMotionPaused();
  const [photo, setPhoto] = useState(0);
  const uid = useId().replace(/:/g, '');
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useInterval(() => setPhoto((p) => 1 - p), paused ? null : CROSSFADE_MS);

  // Scroll parallax (mockup: W moves at 0.16× scroll, text at -0.05×).
  useEffect(() => {
    if (paused) return undefined;
    let cleanup = () => {};
    let cancelled = false;
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const trigger = { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true };
        const height = sectionRef.current?.offsetHeight ?? 900;
        if (markRef.current) gsap.to(markRef.current, { y: Math.round(height * 0.16), ease: 'none', scrollTrigger: trigger });
        if (textRef.current) gsap.to(textRef.current, { y: Math.round(height * -0.05), ease: 'none', scrollTrigger: { ...trigger } });
      }, sectionRef);
      cleanup = () => ctx.revert();
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [paused]);

  const a = photo === 0 ? 1 : 0;
  const b = photo === 1 ? 1 : 0;
  const clipL = `fL-${uid}`;
  const clipM = `fM-${uid}`;
  const gradR = `gR-${uid}`;
  const gradB = `gB-${uid}`;

  return (
    <section ref={sectionRef} className={styles.hero} aria-labelledby={`${uid}-title`}>
      <svg className={styles.lines} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path className={styles.lineA} d="M-40 120 L340 820 L560 420 L780 820 L1160 120" />
        <path className={styles.lineB} d="M60 60 L420 760 L600 430 L800 760 L1280 60" />
      </svg>

      <div className={styles.inner}>
        <div ref={textRef} className={styles.text}>
          <p className={`${styles.eyebrow} up`}>
            <span className={styles.rule} aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 id={`${uid}-title`} className={`${styles.title} up`} style={{ animationDelay: '.12s' }}>
            {titleLine1}
            <br />
            <span className={styles.titleStrong}>{titleLine2}</span>
          </h1>
          <p className={`${styles.subline} up`} style={{ animationDelay: '.2s' }}>
            {subline}
          </p>
          <p className={styles.tagline} aria-label={tagline.join(' ')}>
            <span className="up" style={{ animationDelay: '.9s' }} aria-hidden="true">
              {tagline[0]}
            </span>
            <span className="up" style={{ animationDelay: '1.4s' }} aria-hidden="true">
              {tagline[1]}
            </span>
            <span className={`${styles.taglineAccent} up`} style={{ animationDelay: '1.9s' }} aria-hidden="true">
              {tagline[2]}
              <svg className={styles.swash} viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 16 C 40 6, 90 4, 120 10 S 180 20, 196 8" />
              </svg>
            </span>
          </p>
          <p className={`${styles.lead} up`} style={{ animationDelay: '.4s' }}>
            {lead}
          </p>
          <div className={`${styles.ctas} up`} style={{ animationDelay: '.5s' }}>
            <Button href={primaryCta.href} variant="gold">
              {primaryCta.label}
            </Button>
            <Button href={secondaryCta.href} variant="line">
              {secondaryCta.label}
            </Button>
          </div>
        </div>

        <div ref={markRef} className={styles.markWrap}>
          <svg
            className={styles.mark}
            viewBox="-10 -10 740 428"
            role="img"
            aria-label="The WOCRA W, its facets filled with photographs of the WOCRA community"
          >
            <defs>
              <clipPath id={clipL}>
                <path d="M18 0 H210 Q222 0 228 10 L346 214 Q350 222 346 230 L246 398 Q232 420 218 398 L6 30 Q-6 0 18 0Z" />
              </clipPath>
              <clipPath id={clipM}>
                <path d="M258 0 H476 Q488 0 494 10 L604 202 Q608 212 604 222 L504 398 Q490 420 476 398 L246 30 Q232 0 258 0Z" />
              </clipPath>
              <linearGradient id={gradR} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#E6C7AF" />
                <stop offset="1" stopColor="#7C3A1A" />
              </linearGradient>
              <linearGradient id={gradB} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7C3A20" />
                <stop offset="1" stopColor="#3E1E1E" />
              </linearGradient>
            </defs>

            <g className={styles.facet} style={{ animationDelay: '.2s' }}>
              <g className={styles.breathe}>
                <g clipPath={`url(#${clipL})`}>
                  <rect x="0" y="0" width="360" height="410" fill={`url(#${gradR})`} />
                  <image href={facets.left[0].src} x="0" y="-40" width="360" height="480" preserveAspectRatio="xMidYMid slice" className={styles.photo} style={{ opacity: a }} />
                  <image href={facets.left[1].src} x="0" y="0" width="360" height="410" preserveAspectRatio="xMidYMin slice" className={styles.photo} style={{ opacity: b }} />
                  <rect x="0" y="0" width="360" height="410" fill={`url(#${gradR})`} className={styles.tintR} />
                </g>
              </g>
            </g>

            <g className={styles.facet} style={{ animationDelay: '.45s' }}>
              <g className={styles.breathe2}>
                <g clipPath={`url(#${clipM})`}>
                  <rect x="230" y="0" width="390" height="410" fill={`url(#${gradB})`} />
                  <image href={facets.middle[0].src} x="230" y="0" width="390" height="410" preserveAspectRatio="xMidYMid slice" className={styles.photo} style={{ opacity: b }} />
                  <image href={facets.middle[1].src} x="230" y="-30" width="390" height="470" preserveAspectRatio="xMidYMin slice" className={styles.photo} style={{ opacity: a }} />
                  <rect x="230" y="0" width="390" height="410" fill={`url(#${gradB})`} className={styles.tintB} />
                </g>
              </g>
            </g>

            <g className={styles.facet} style={{ animationDelay: '.7s' }}>
              <path className={styles.goldFacet} d="M520 0 H706 Q726 0 716 18 L630 182 Q620 200 610 182 L510 18 Q500 0 520 0Z" fill="#C8A865" />
            </g>
          </svg>
          <p className={styles.caption}>{caption}</p>
        </div>
      </div>
    </section>
  );
}
