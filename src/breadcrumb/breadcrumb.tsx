import React, { cloneElement, isValidElement } from 'react';
import { cx } from 'class-variance-authority';
import { ChevronRight, MoreHorizontal } from 'lucide-react';
import s from './breadcrumb.module.css';

/** Корень breadcrumb. */
function Breadcrumb({ ...props }: React.ComponentProps<'nav'>) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

/** Список элементов. */
function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cx(s.list, className)}
      {...props}
    />
  );
}

/** Элемент списка. */
function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cx(s.item, className)}
      {...props}
    />
  );
}

/** Ссылка, поддерживает asChild. */
function BreadcrumbLink({
  asChild = false,
  className,
  children,
  ...props
}: React.ComponentProps<'a'> & { asChild?: boolean }) {
  const classes = cx(s.link, className);

  const linkProps = {
    'data-slot': 'breadcrumb-link' as const,
    className: classes,
    ...props,
  };

  if (asChild && isValidElement(children)) {
    return cloneElement(
      children as React.ReactElement<{ className?: string }>,
      {
        ...linkProps,
        className: cx(
          (children as React.ReactElement<{ className?: string }>).props
            .className,
          classes,
        ),
      },
    );
  }

  return <a {...linkProps}>{children}</a>;
}

/** Текущая страница (без ссылки). */
function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cx(s.page, className)}
      {...props}
    />
  );
}

/** Разделитель между элементами. */
function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cx(s.separator, className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

/** Многоточие для свёрнутого пути. */
function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cx(s.ellipsis, className)}
      {...props}
    >
      <MoreHorizontal className={s.ellipsisIcon} />
      <span className={s.srOnly}>More</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
