import React, { cloneElement, isValidElement } from 'react';
import { cva, cx, type VariantProps } from 'class-variance-authority';
import s from './badge.module.css';

const badgeVariants = cva(s.badge, {
  variants: {
    variant: {
      default: s.default,
      secondary: s.secondary,
      destructive: s.destructive,
      outline: s.outline,
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];

/** Badge с вариантами: default, secondary, destructive, outline. Поддерживает asChild. */
export function Badge({
  className,
  variant = 'default',
  asChild = false,
  children,
  ...props
}: React.ComponentProps<'span'> & {
  variant?: BadgeVariant;
  asChild?: boolean;
}) {
  const classes = badgeVariants({ variant, className });

  const badgeProps = {
    'data-slot': 'badge' as const,
    className: classes,
    ...props,
  };

  if (asChild && isValidElement(children)) {
    return cloneElement(
      children as React.ReactElement<{ className?: string }>,
      {
        ...badgeProps,
        className: cx(
          (children as React.ReactElement<{ className?: string }>).props
            .className,
          classes,
        ),
      },
    );
  }

  return <span {...badgeProps}>{children}</span>;
}
