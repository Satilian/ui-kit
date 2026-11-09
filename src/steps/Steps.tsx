import { useState, type ComponentProps, type ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface StepsItem {
  key: string;
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  status?: 'wait' | 'process' | 'finish' | 'error';
}
export interface StepsProps extends Omit<
  ComponentProps<'nav'>,
  'defaultValue' | 'onChange'
> {
  items: StepsItem[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  orientation?: 'horizontal' | 'vertical';
}
export function Steps({
  items,
  value,
  defaultValue = 0,
  onValueChange,
  orientation = 'horizontal',
  className,
  ...props
}: StepsProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = Math.max(
    0,
    Math.min(items.length - 1, Math.floor(value ?? internal)),
  );
  return (
    <nav
      aria-label="Steps"
      {...props}
      className={cx(s.root, className)}
      data-orientation={orientation}
    >
      <ol>
        {items.map((item, index) => (
          <li
            key={item.key}
            aria-current={index === current ? 'step' : undefined}
            data-status={
              item.status ??
              (index < current
                ? 'finish'
                : index === current
                  ? 'process'
                  : 'wait')
            }
          >
            <span className={s.indicator} aria-hidden="true">
              {item.icon ?? index + 1}
            </span>
            <div>
              {onValueChange ? (
                <button
                  type="button"
                  disabled={item.disabled}
                  onClick={() => {
                    if (value === undefined) setInternal(index);
                    onValueChange(index);
                  }}
                >
                  {item.title}
                </button>
              ) : (
                <span>{item.title}</span>
              )}
              {item.description && <p>{item.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
}
