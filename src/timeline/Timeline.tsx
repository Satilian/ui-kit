import type { ComponentProps, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface TimelineItem {
  key: string;
  title: ReactNode;
  children?: ReactNode;
  label?: ReactNode;
  status?: 'default' | 'success' | 'error';
}
export interface TimelineProps extends ComponentProps<'ol'> {
  items: TimelineItem[];
}
export function Timeline({ items, className, ...props }: TimelineProps) {
  return (
    <ol {...props} className={cx(s.root, className)}>
      {items.map((item) => (
        <li key={item.key} className={s.item} data-status={item.status}>
          <div className={s.dot} aria-hidden="true" />
          <div>
            {item.label && <div className={s.label}>{item.label}</div>}
            <div className={s.title}>{item.title}</div>
            {item.children}
          </div>
        </li>
      ))}
    </ol>
  );
}
