import React, { cloneElement, isValidElement } from 'react';
import type { ButtonHTMLAttributes, JSX } from 'react';
import { cva, cx, type VariantProps } from 'class-variance-authority';
import s from './button.module.css';
import { Icon } from '../icon/icon';

const buttonVariants = cva(s.button, {
  variants: {
    variant: {
      default: s.default,
      destructive: s.destructive,
      outline: s.outline,
      secondary: s.secondary,
      ghost: s.ghost,
      link: s.link,
    },
    size: {
      xs: s.sizeXs,
      sm: s.sizeSm,
      default: s.sizeDefault,
      lg: s.sizeLg,
      icon: s.sizeIcon,
    },
    loading: {
      true: s.loading,
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
    loading: false,
  },
});

export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
export type ButtonSize = VariantProps<typeof buttonVariants>['size'];

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: React.Ref<HTMLButtonElement>;
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  iconLeft?: JSX.Element | string;
  loading?: boolean;
}

/** Единая кнопка ui-kit: варианты, размеры, asChild, icon, loading. Без сторонних библиотек. */
export function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  iconLeft,
  loading = false,
  type = 'button',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const classes = buttonVariants({ variant, size, loading, className });

  const slotProps = {
    className: classes,
    type: type as 'button' | 'submit' | 'reset',
    disabled: isDisabled,
    'data-slot': 'button' as const,
    ...props,
  };

  if (asChild && isValidElement(children)) {
    return cloneElement(
      children as React.ReactElement<{ className?: string }>,
      {
        ...slotProps,
        className: cx(
          (children as React.ReactElement<{ className?: string }>).props
            .className,
          classes,
        ),
      },
    );
  }

  return (
    <button {...slotProps} aria-busy={loading}>
      {typeof iconLeft === 'string' ? (
        <Icon data-slot="icon" name={iconLeft} size={16} />
      ) : (
        iconLeft
      )}

      {children}
    </button>
  );
}
