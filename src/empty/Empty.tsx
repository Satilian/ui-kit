import type { ComponentProps, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface EmptyProps extends Omit<ComponentProps<'div'>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}
export function Empty({
  title = '\u041d\u0435\u0442 \u0434\u0430\u043d\u043d\u044b\u0445',
  description,
  icon,
  children,
  className,
  ...props
}: EmptyProps) {
  return (
    <div {...props} className={cx(s.root, className)}>
      {icon && <div aria-hidden="true">{icon}</div>}
      <div className={s.title}>{title}</div>
      {description && <p className={s.description}>{description}</p>}
      {children && <div>{children}</div>}
    </div>
  );
}
