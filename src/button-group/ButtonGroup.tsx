import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type ButtonGroupProps = ComponentProps<'div'>;
export function ButtonGroup({ className, ...props }: ButtonGroupProps) {
  return <div role="group" className={cx(s.root, className)} {...props} />;
}
