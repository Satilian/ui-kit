import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface SpinnerProps extends ComponentProps<'span'> {
  label?: string;
  size?: 'sm' | 'default' | 'lg';
}
export function Spinner({
  label = '\u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430',
  size = 'default',
  className,
  ...props
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      {...props}
      className={cx(s.root, className)}
      data-size={size}
    >
      <span className={s.wheel} aria-hidden="true" />
    </span>
  );
}
