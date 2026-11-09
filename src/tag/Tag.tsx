import type { ComponentProps, MouseEventHandler, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import { CloseButton } from '../close-button';
import s from './tag.module.css';
export interface TagProps extends Omit<ComponentProps<'span'>, 'onChange'> {
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  disabled?: boolean;
  onClose?: MouseEventHandler<HTMLButtonElement>;
  closeLabel?: string;
  children?: ReactNode;
}
export function Tag({
  selected = false,
  onSelectedChange,
  disabled = false,
  onClose,
  closeLabel = 'Remove',
  children,
  className,
  ...props
}: TagProps) {
  return (
    <span
      {...props}
      className={cx(s.root, className)}
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
    >
      {onSelectedChange ? (
        <button
          type="button"
          className={s.toggle}
          disabled={disabled}
          aria-pressed={selected}
          onClick={() => onSelectedChange(!selected)}
        >
          {children}
        </button>
      ) : (
        <span>{children}</span>
      )}
      {onClose && (
        <CloseButton
          className={s.close}
          disabled={disabled}
          aria-label={closeLabel}
          onClick={onClose}
        />
      )}
    </span>
  );
}
