import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface AffixProps extends ComponentProps<'div'> {
  placement?: 'top' | 'bottom';
  offset?: number;
}
export function Affix({
  placement = 'top',
  offset = 0,
  className,
  style,
  ...props
}: AffixProps) {
  return (
    <div
      {...props}
      className={cx(s.root, className)}
      style={{ [placement]: offset, ...style }}
    />
  );
}
