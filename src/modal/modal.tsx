import { cx } from 'class-variance-authority';
import { useEffect, useRef, type ComponentProps } from 'react';
import { useLockBodyScroll } from '../hooks';
import { Portal } from '../portal/portal';
import { modalClasses, type ModalVariantProps } from './modal.variants';

export type ModalProps = Omit<ComponentProps<'div'>, 'onClose'> &
  ModalVariantProps & {
    open: boolean;
    onClose?: () => void;
    classWrapper?: string;
    classBackdrop?: string;
    classPositioner?: string;
    closeOnInteractOutside?: boolean;
    portal?: boolean;
  };

export function Modal({
  open,
  onClose,
  position,
  density,
  size,
  children,
  classWrapper,
  classBackdrop,
  classPositioner,
  className,
  closeOnInteractOutside = true,
  portal = true,
  ref,
  ...props
}: ModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const classes = modalClasses({ position, density, size });
  useLockBodyScroll(open);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const timer = window.setTimeout(() => contentRef.current?.focus(), 0);
    return () => {
      window.clearTimeout(timer);
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus();
    };
  }, [open]);
  if (!open) return null;
  const content = (
    <>
      <div
        className={cx(classes.backdrop, classBackdrop)}
        aria-hidden="true"
        onClick={() => closeOnInteractOutside && onClose?.()}
      />
      <div
        className={cx(classes.root, classPositioner)}
        onClick={(event) => {
          if (event.target === event.currentTarget && closeOnInteractOutside)
            onClose?.();
        }}
      >
        <div
          {...props}
          ref={(element) => {
            contentRef.current = element;
            if (typeof ref === 'function') return ref(element);
            if (ref) ref.current = element;
          }}
          className={cx(classes.wrapper, classWrapper, className)}
          data-state="open"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          onKeyDown={(event) => {
            props.onKeyDown?.(event);
            if (event.defaultPrevented) return;
            if (event.key === 'Escape') {
              event.stopPropagation();
              onClose?.();
            }
            if (event.key !== 'Tab') return;
            const elements = Array.from(
              event.currentTarget.querySelectorAll<HTMLElement>(
                'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
              ),
            ).filter((element) => element.getClientRects().length > 0);
            const first = elements[0];
            const last = elements.at(-1);
            if (!first) {
              event.preventDefault();
              event.currentTarget.focus();
            } else if (
              event.shiftKey &&
              (document.activeElement === first ||
                document.activeElement === event.currentTarget)
            ) {
              event.preventDefault();
              last?.focus();
            } else if (
              !event.shiftKey &&
              (document.activeElement === last ||
                document.activeElement === event.currentTarget)
            ) {
              event.preventDefault();
              first.focus();
            }
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
  return portal ? <Portal>{content}</Portal> : content;
}
