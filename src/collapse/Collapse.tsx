import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface CollapseProps extends ComponentProps<'div'> {
  open: boolean;
}
export function Collapse({ open, className, ...props }: CollapseProps) {
  return (
    <div
      {...props}
      hidden={!open}
      inert={!open}
      data-state={open ? 'open' : 'closed'}
      className={cx(s.root, className)}
    />
  );
}
