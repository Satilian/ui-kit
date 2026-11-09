import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type PaperProps = ComponentProps<'div'>;
export function Paper({ className, ...props }: PaperProps) {
  return <div className={cx(s.root, className)} {...props} />;
}
