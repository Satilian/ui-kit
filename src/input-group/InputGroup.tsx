import type { ComponentProps, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface InputGroupProps extends Omit<ComponentProps<'div'>, 'prefix'> {
  prefix?: ReactNode;
  suffix?: ReactNode;
}
export function InputGroup({
  prefix,
  suffix,
  children,
  className,
  ...props
}: InputGroupProps) {
  return (
    <div {...props} className={cx(s.root, className)}>
      {prefix && <span>{prefix}</span>}
      {children}
      {suffix && <span>{suffix}</span>}
    </div>
  );
}
