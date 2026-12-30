import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@utils/result';

interface EyebrowProps {
  children: ReactNode;
  /** Text colour; the rule uses `ruleColor` or inherits. */
  color?: string;
  ruleColor?: string;
  rule?: boolean;
  as?: 'p' | 'span' | 'div';
  className?: string;
  style?: CSSProperties;
}

/** Small spaced-caps label with a leading rule (mockup section eyebrows). */
export function Eyebrow({ children, color, ruleColor, rule = true, as: Tag = 'p', className, style }: EyebrowProps) {
  return (
    <Tag className={cx('eyebrow', className)} style={{ color, ...style }}>
      {rule && <span className="eyebrow__rule" style={{ background: ruleColor ?? 'currentColor' }} aria-hidden="true" />}
      {children}
    </Tag>
  );
}
