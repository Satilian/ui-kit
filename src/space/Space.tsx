import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type SpaceProps = ComponentProps<'div'>;
export function Space({ className, ...props }: SpaceProps) {
  return <div className={cx(s.root, className)} {...props} />;
}
