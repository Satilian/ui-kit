import { Nav, type NavProps } from '../nav';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type BottomNavigationProps = Omit<NavProps, 'orientation'>;
export function BottomNavigation({
  className,
  ...props
}: BottomNavigationProps) {
  return (
    <Nav
      aria-label="Bottom navigation"
      {...props}
      className={cx(s.root, className)}
      orientation="horizontal"
    />
  );
}
