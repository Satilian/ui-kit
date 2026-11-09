import type { ComponentProps, ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface StatisticProps extends Omit<
  ComponentProps<'div'>,
  'prefix' | 'title'
> {
  title?: ReactNode;
  value: number | string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  locale?: string;
  formatOptions?: Intl.NumberFormatOptions;
}
export function Statistic({
  title,
  value,
  prefix,
  suffix,
  locale = 'ru-RU',
  formatOptions,
  className,
  ...props
}: StatisticProps) {
  const formatted =
    typeof value === 'number'
      ? new Intl.NumberFormat(locale, formatOptions).format(value)
      : value;
  return (
    <div {...props} className={cx(s.root, className)}>
      {title && <div className={s.title}>{title}</div>}
      <div className={s.value}>
        {prefix}
        {formatted}
        {suffix}
      </div>
    </div>
  );
}
