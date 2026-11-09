import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type DividerProps = ComponentProps<'hr'>;
export function Divider({ className, ...props }: DividerProps) {
  return <hr className={cx(s.root, className)} {...props} />;
}
