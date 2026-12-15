import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@utils/result';
import { ArrowRight } from './Icons';

interface TextLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  arrow?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Underlined uppercase link with a sliding arrow (mockup `.tlink`). */
export function TextLink({ href, children, external, arrow = true, className, style }: TextLinkProps) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} className={cx('tlink', className)} style={style} {...externalProps}>
      {children}
      {arrow && <ArrowRight />}
    </a>
  );
}
