import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface AppBarProps extends ComponentProps<'header'> {
  position?: 'static' | 'sticky' | 'fixed';
}
export function AppBar({
  position = 'static',
  className,
  ...props
}: AppBarProps) {
  return (
    <header
      {...props}
      className={cx(s.root, className)}
      data-position={position}
    />
  );
}
