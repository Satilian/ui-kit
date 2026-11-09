import { Fragment, useState, type ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface PaginationProps extends Omit<
  ComponentProps<'nav'>,
  'onChange' | 'defaultValue'
> {
  total: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (page: number) => void;
  pageSize?: number;
  defaultPageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];
  showSizeChanger?: boolean;
  disabled?: boolean;
  previousLabel?: string;
  nextLabel?: string;
  pageLabel?: (page: number) => string;
  sizeLabel?: string;
}
function positive(value: number, fallback: number): number {
  return Number.isFinite(value) ? Math.max(1, Math.floor(value)) : fallback;
}
function pages(total: number, current: number): number[] {
  const result = [1];
  for (
    let page = Math.max(2, current - 2);
    page <= Math.min(total - 1, current + 2);
    page++
  )
    result.push(page);
  if (total > 1) result.push(total);
  return result;
}
export function Pagination({
  total,
  value,
  defaultValue = 1,
  onValueChange,
  pageSize,
  defaultPageSize = 10,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
  showSizeChanger = false,
  disabled = false,
  previousLabel = 'Prev',
  nextLabel = 'Next',
  pageLabel = (page) => 'Page ' + page,
  sizeLabel = 'Rows',
  className,
  ...props
}: PaginationProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [internalSize, setInternalSize] = useState(defaultPageSize);
  const size = positive(pageSize ?? internalSize, 10);
  const count = Math.max(
    1,
    Math.ceil((Number.isFinite(total) ? Math.max(0, total) : 0) / size),
  );
  const current = Math.min(count, positive(value ?? internal, 1));
  const change = (next: number) => {
    const page = Math.min(count, positive(next, 1));
    if (value === undefined) setInternal(page);
    onValueChange?.(page);
  };
  const options = Array.from(
    new Set([
      size,
      ...pageSizeOptions
        .filter((option) => Number.isFinite(option) && option > 0)
        .map(Math.floor),
    ]),
  ).sort((a, b) => a - b);
  const visible = pages(count, current);
  return (
    <nav aria-label="Pagination" {...props} className={cx(s.root, className)}>
      {showSizeChanger && (
        <label className={s.size}>
          <span>{sizeLabel}</span>
          <select
            aria-label={sizeLabel}
            disabled={disabled}
            value={size}
            onChange={(event) => {
              const next = Number(event.currentTarget.value);
              if (pageSize === undefined) setInternalSize(next);
              if (value === undefined) setInternal(1);
              onPageSizeChange?.(next);
              onValueChange?.(1);
            }}
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      )}
      <button
        type="button"
        className={s.button}
        disabled={disabled || current <= 1}
        onClick={() => change(current - 1)}
      >
        {previousLabel}
      </button>
      {visible.map((page, index) => (
        <Fragment key={page}>
          {index > 0 && page - visible[index - 1] > 1 && (
            <span aria-hidden="true" className={s.gap}>
              ...
            </span>
          )}
          <button
            type="button"
            className={s.button}
            aria-label={pageLabel(page)}
            aria-current={page === current ? 'page' : undefined}
            disabled={disabled}
            onClick={() => change(page)}
          >
            {page}
          </button>
        </Fragment>
      ))}
      <button
        type="button"
        className={s.button}
        disabled={disabled || current >= count}
        onClick={() => change(current + 1)}
      >
        {nextLabel}
      </button>
    </nav>
  );
}
