import type { ComponentProps, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface FigureProps extends ComponentProps<'figure'> {
  caption?: ReactNode;
}
export function Figure({
  caption,
  children,
  className,
  ...props
}: FigureProps) {
  return (
    <figure {...props} className={cx(s.root, className)}>
      {children}
      {caption !== undefined && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
