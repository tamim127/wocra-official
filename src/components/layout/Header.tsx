import { useEffect, useRef, useState } from 'react';
import type { NavItem } from '@app-types/content';
import { Button } from '@components/ui/Button';
import { LinkedInIcon, MenuIcon } from '@components/ui/Icons';
import { cx } from '@utils/result';
import MemberMenu from '@components/members/MemberMenu';
import styles from './Header.module.css';

interface HeaderProps {
  nav: NavItem[];
  secondary: NavItem[];
  currentPath: string;
  logoSrc: string;
  menuImage: { src: string; width: number; height: number } | null;
  linkedinUrl: string;
  joinHref: string;
  donateHref: string;
  joinLabel?: string;
  linkedinLabel?: string;
  donateLabel?: string;
}

function isActive(href: string, currentPath: string) {
  if (href === '/') return currentPath === '/';
  return currentPath === href || currentPath.startsWith(`${href}/`);
}

/**
 * Sticky site header with primary nav, LinkedIn + Join actions, and a
 * full-screen menu (dialog) for small screens.
 */
export function Header({ nav, secondary, currentPath, logoSrc, menuImage, linkedinUrl, joinHref, donateHref, joinLabel = 'Join Our Community', linkedinLabel = 'Follow on LinkedIn', donateLabel = 'Donate' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // The member control reads browser session state, so it appears after the first client render
  // (no server markup to mismatch).
  const [memberReady, setMemberReady] = useState(false);
  useEffect(() => setMemberReady(true), []);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dialog behaviour: scroll lock, Escape to close, focus trap, focus restore.
  useEffect(() => {
    if (!open) return undefined;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusables = () =>
      Array.from(dialog?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      openerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className={cx(styles.header, scrolled && styles.scrolled)}>
        <div className={styles.inner}>
          <a href="/" aria-label="WOCRA home" className={styles.brand}>
            <img src={logoSrc} alt="" width={53} height={30} className={styles.logo} />
            <span className={styles.wordmark}>
              <span className={styles.name}>WOCRA</span>
              <span className={styles.fullName}>WOC Rise &amp; Advance</span>
            </span>
          </a>

          <nav className={styles.nav} aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cx(styles.navLink, isActive(item.href, currentPath) && styles.active)}
                aria-current={isActive(item.href, currentPath) ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            {memberReady && <MemberMenu accountHref="/account" />}
            <Button href={linkedinUrl} external variant="line" size="sm" aria-label="Follow WOCRA on LinkedIn" className={styles.linkedin}>
              <LinkedInIcon />
              <span className={styles.linkedinText}>{linkedinLabel}</span>
            </Button>
            <Button href={joinHref} variant="gold" size="sm" className={styles.join}>
              <span className={styles.joinLong}>{joinLabel}</span>
              <span className={styles.joinShort} aria-hidden="true">
                Join
              </span>
              <span className={`sr-only ${styles.joinShortSr}`}>{joinLabel}</span>
            </Button>
            <button
              ref={openerRef}
              type="button"
              className={cx('btn', 'btn--line', 'btn--sm', styles.burger)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="site-menu" ref={dialogRef} role="dialog" aria-modal="true" aria-label="Menu" className={styles.menu}>
          <div className={styles.menuMain}>
            <div className={styles.menuTop}>
              <img src={logoSrc} alt="WOCRA" width={53} height={30} className={styles.logo} />
              <button type="button" className="btn btn--line btn--sm" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <nav aria-label="Menu" className={styles.menuNav}>
              {nav.map((item) => (
                <a key={item.href} href={item.href} className={styles.menuLink} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              ))}
            </nav>
            <nav aria-label="More" className={styles.menuSecondary}>
              {secondary.map((item) => (
                <a key={item.href} href={item.href} className="tlink" onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className={styles.menuFoot}>
              <a className="tlink" href={joinHref} onClick={() => setOpen(false)}>
                {joinLabel}
              </a>
              <a className="tlink" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                {linkedinLabel}
              </a>
              <a className="tlink" href={donateHref}>
                {donateLabel}
              </a>
            </div>
          </div>
          {menuImage && (
            <div className={styles.menuImage} aria-hidden="true">
              <img src={menuImage.src} alt="" width={menuImage.width} height={menuImage.height} />
            </div>
          )}
        </div>
      )}
    </>
  );
}
