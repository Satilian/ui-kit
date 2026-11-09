import type { ComponentProps, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface DescriptionItem {
  key: string;
  label: ReactNode;
  children: ReactNode;
}
export interface DescriptionsProps extends ComponentProps<'dl'> {
  items: DescriptionItem[];
}
export function Descriptions({
  items,
  className,
  ...props
}: DescriptionsProps) {
  return (
    <dl {...props} className={cx(s.root, className)}>
      {items.map((item) => (
        <div key={item.key} className={s.item}>
          <dt>{item.label}</dt>
          <dd>{item.children}</dd>
        </div>
      ))}
    </dl>
  );
}
