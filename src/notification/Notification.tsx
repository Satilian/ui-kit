import { Toast, type ToastProps } from '../toast/Toast';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type NotificationProps = ToastProps;
export function Notification({
  duration = 0,
  className,
  ...props
}: NotificationProps) {
  return (
    <Toast {...props} duration={duration} className={cx(s.root, className)} />
  );
}
