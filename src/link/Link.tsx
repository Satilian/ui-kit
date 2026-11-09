import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type LinkProps = ComponentProps<'a'>;
export function Link({ className, ...props }: LinkProps) {
  return <a className={cx(s.root, className)} {...props} />;
}
