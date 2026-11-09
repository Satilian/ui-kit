import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface SkeletonProps extends ComponentProps<'span'> {
  variant?: 'text' | 'rectangular' | 'circular';
  animated?: boolean;
}
export function Skeleton({
  variant = 'text',
  animated = true,
  className,
  ...props
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      className={cx(s.root, className)}
      data-variant={variant}
      data-animated={animated || undefined}
    />
  );
}
