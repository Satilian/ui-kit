import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './layout.module.css';
export interface LayoutProps extends ComponentProps<'div'> {
  direction?: 'row' | 'column';
}
export function Layout({
  direction = 'column',
  className,
  ...props
}: LayoutProps) {
  return (
    <div
      {...props}
      className={cx(s.layout, className)}
      data-direction={direction}
    />
  );
}
export type LayoutHeaderProps = ComponentProps<'header'>;
export function LayoutHeader({ className, ...props }: LayoutHeaderProps) {
  return <header {...props} className={cx(s.header, className)} />;
}
export type LayoutFooterProps = ComponentProps<'footer'>;
export function LayoutFooter({ className, ...props }: LayoutFooterProps) {
  return <footer {...props} className={cx(s.footer, className)} />;
}
export type LayoutContentProps = ComponentProps<'main'>;
export function LayoutContent({ className, ...props }: LayoutContentProps) {
  return <main {...props} className={cx(s.content, className)} />;
}
export interface LayoutSiderProps extends ComponentProps<'aside'> {
  collapsed?: boolean;
}
export function LayoutSider({
  collapsed = false,
  className,
  ...props
}: LayoutSiderProps) {
  return (
    <aside
      {...props}
      data-collapsed={collapsed || undefined}
      className={cx(s.sider, className)}
    />
  );
}
