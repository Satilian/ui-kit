import type { ComponentProps, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface ResultProps extends Omit<ComponentProps<'section'>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  status?: 'success' | 'error' | 'warning' | 'info';
}
export function Result({
  title,
  description,
  icon,
  status = 'info',
  children,
  className,
  ...props
}: ResultProps) {
  return (
    <section {...props} className={cx(s.root, className)} data-status={status}>
      {icon && (
        <div className={s.icon} aria-hidden="true">
          {icon}
        </div>
      )}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {children && <div>{children}</div>}
    </section>
  );
}
