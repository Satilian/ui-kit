import { Children, type ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './avatar.module.css';
export interface AvatarGroupProps extends ComponentProps<'div'> {
  max?: number;
}
export function AvatarGroup({
  max,
  children,
  className,
  ...props
}: AvatarGroupProps) {
  const items = Children.toArray(children);
  const count = max === undefined ? items.length : Math.max(0, Math.floor(max));
  const hidden = Math.max(0, items.length - count);
  return (
    <div role="group" {...props} className={cx(s.group, className)}>
      {items.slice(0, count)}
      {hidden > 0 && (
        <span className={s.overflow} aria-label={hidden + ' more'}>
          +{hidden}
        </span>
      )}
    </div>
  );
}
