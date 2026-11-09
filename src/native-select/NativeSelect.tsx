import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type NativeSelectProps = ComponentProps<'select'>;
export function NativeSelect({ className, ...props }: NativeSelectProps) {
  return <select {...props} className={cx(s.root, className)} />;
}
