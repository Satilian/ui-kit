import type { ComponentProps, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type ListProps = ComponentProps<'ul'>;
export function List({ className, ...props }: ListProps) {
  return <ul {...props} className={cx(s.list, className)} />;
}
export interface ListItemProps extends ComponentProps<'li'> {
  leading?: ReactNode;
  trailing?: ReactNode;
}
export function ListItem({
  leading,
  trailing,
  children,
  className,
  ...props
}: ListItemProps) {
  return (
    <li {...props} className={cx(s.item, className)}>
      {leading && <span>{leading}</span>}
      <div className={s.body}>{children}</div>
      {trailing && <span>{trailing}</span>}
    </li>
  );
}
