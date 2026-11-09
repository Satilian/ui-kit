import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface ImageListProps extends ComponentProps<'ul'> {
  columns?: number;
  gap?: number;
}
export function ImageList({
  columns = 3,
  gap = 8,
  className,
  style,
  ...props
}: ImageListProps) {
  const count = Number.isFinite(columns) ? Math.max(1, Math.floor(columns)) : 3;
  return (
    <ul
      {...props}
      className={cx(s.root, className)}
      style={{
        gridTemplateColumns: 'repeat(' + count + ', minmax(0, 1fr))',
        gap: Math.max(0, gap),
        ...style,
      }}
    />
  );
}
export type ImageListItemProps = ComponentProps<'li'>;
export function ImageListItem({ className, ...props }: ImageListItemProps) {
  return <li {...props} className={cx(s.item, className)} />;
}
