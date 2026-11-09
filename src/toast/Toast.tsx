import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { cx } from 'class-variance-authority';
import { CloseButton } from '../close-button';
import s from './toast.module.css';
export interface ToastProps extends Omit<ComponentProps<'div'>, 'title'> {
  title?: ReactNode;
  icon?: ReactNode;
  description?: ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'error';
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  duration?: number;
  closeLabel?: string;
}
export function Toast({
  title,
  icon,
  description,
  variant = 'info',
  open,
  defaultOpen = true,
  onOpenChange,
  duration = 5000,
  closeLabel = 'Close notification',
  children,
  className,
  onPointerEnter,
  onPointerLeave,
  onFocusCapture,
  onBlurCapture,
  ...props
}: ToastProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = open ?? internal;
  const remaining = useRef(duration);
  const notify = useRef(onOpenChange);
  useEffect(() => {
    notify.current = onOpenChange;
  }, [onOpenChange]);
  const close = () => {
    if (open === undefined) setInternal(false);
    onOpenChange?.(false);
  };
  useEffect(() => {
    remaining.current = duration;
  }, [duration, active]);
  useEffect(() => {
    if (
      !active ||
      hovered ||
      focused ||
      !Number.isFinite(duration) ||
      duration <= 0
    )
      return;
    const started = performance.now();
    const timer = setTimeout(
      () => {
        if (open === undefined) setInternal(false);
        notify.current?.(false);
      },
      Math.max(0, remaining.current),
    );
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(
        0,
        remaining.current - (performance.now() - started),
      );
    };
  }, [active, duration, hovered, focused, open]);
  if (!active) return null;
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      aria-atomic="true"
      {...props}
      className={cx(s.root, className)}
      data-variant={variant}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        setHovered(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        setHovered(false);
      }}
      onFocusCapture={(event) => {
        onFocusCapture?.(event);
        setFocused(true);
      }}
      onBlurCapture={(event) => {
        onBlurCapture?.(event);
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      <div className={s.body}>
        {title && <div className={s.title}>{title}</div>}
        {description && <div>{description}</div>}
        {children}
      </div>
      <CloseButton aria-label={closeLabel} onClick={close} />
    </div>
  );
}
