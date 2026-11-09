import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface ProgressProps extends Omit<
  ComponentProps<'progress'>,
  'value' | 'max' | 'children'
> {
  value?: number;
  max?: number;
  label: string;
}
export function Progress({
  value,
  max = 100,
  label,
  className,
  ...props
}: ProgressProps) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const normalized =
    value === undefined || !Number.isFinite(value)
      ? undefined
      : Math.min(limit, Math.max(0, value));
  return (
    <progress
      {...props}
      className={cx(s.root, className)}
      max={limit}
      value={normalized}
      aria-label={label}
    >
      {normalized === undefined
        ? label
        : Math.round((normalized / limit) * 100) + '%'}
    </progress>
  );
}
