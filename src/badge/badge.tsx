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

export type BadgeProps = React.ComponentProps<'span'> & {
  variant?: BadgeVariant;
  asChild?: boolean;
  count?: number;
  dot?: boolean;
  overflowCount?: number;
  showZero?: boolean;
};

/** Badge с вариантами: default, secondary, destructive, outline. Поддерживает asChild. */
export function Badge({
  className,
  variant = 'default',
  asChild = false,
  children,
  count,
  dot = false,
  overflowCount = 99,
  showZero = false,
  ...props
}: BadgeProps) {
  const classes = badgeVariants({ variant, className });

  const badgeProps = {
    'data-slot': 'badge' as const,
    className: classes,
    ...props,
  };

  if (!dot && count === undefined && asChild && isValidElement(children)) {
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

  if (dot || count !== undefined) {
    const visible = dot || (count !== undefined && (count !== 0 || showZero));
    const content =
      count !== undefined && count > overflowCount
        ? overflowCount + '+'
        : count;
    return (
      <span {...props} className={cx(s.wrapper, className)}>
        {children}
        {visible && (
          <span
            className={badgeVariants({ variant })}
            data-dot={dot || undefined}
            aria-label={dot ? 'New notification' : String(count)}
          >
            {dot ? null : content}
          </span>
        )}
      </span>
    );
  }
  return <span {...badgeProps}>{children}</span>;
}
