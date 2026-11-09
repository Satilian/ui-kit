import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type ContainerProps = ComponentProps<'div'>;
export function Container({ className, ...props }: ContainerProps) {
  return <div className={cx(s.root, className)} {...props} />;
}
