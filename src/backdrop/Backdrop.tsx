import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface BackdropProps extends ComponentProps<'div'> {
  open?: boolean;
}
export function Backdrop({ open = true, className, ...props }: BackdropProps) {
  return open ? (
    <div {...props} aria-hidden="true" className={cx(s.root, className)} />
  ) : null;
}
