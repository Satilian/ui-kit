import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type StackProps = ComponentProps<'div'>;
export function Stack({ className, ...props }: StackProps) {
  return <div className={cx(s.root, className)} {...props} />;
}
