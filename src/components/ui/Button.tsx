import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '@utils/result';

export type ButtonVariant = 'gold' | 'line' | 'ink' | 'line-ink';

interface CommonProps {
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean };
type NativeButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

/** Brand button. Renders an <a> when `href` is set, otherwise a <button>. */
export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'gold', size = 'md', className, children } = props;
  const classes = cx('btn', `btn--${variant}`, size === 'sm' && 'btn--sm', className);

  if (props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, external, children: _ch, ...rest } = props as LinkButtonProps;
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a className={classes} {...externalProps} {...rest}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, type = 'button', ...rest } = props as NativeButtonProps;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
