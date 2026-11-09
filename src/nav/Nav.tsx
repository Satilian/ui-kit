import { useState, type ComponentProps, type ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface NavItem {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
  href?: string;
  disabled?: boolean;
}
export interface NavProps extends Omit<
  ComponentProps<'nav'>,
  'defaultValue' | 'onChange'
> {
  items: NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
}
export function Nav({
  items,
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  className,
  ...props
}: NavProps) {
  const [internal, setInternal] = useState(defaultValue);
  const selected = value ?? internal;
  const select = (item: NavItem) => {
    if (value === undefined) setInternal(item.key);
    onValueChange?.(item.key);
  };
  return (
    <nav
      aria-label="Navigation"
      {...props}
      className={cx(s.root, className)}
      data-orientation={orientation}
    >
      <ul>
        {items.map((item) => (
          <li key={item.key}>
            {item.href !== undefined ? (
              <a
                href={item.disabled ? undefined : item.href}
                aria-disabled={item.disabled || undefined}
                tabIndex={item.disabled ? -1 : undefined}
                aria-current={selected === item.key ? 'page' : undefined}
                onClick={(event) => {
                  if (item.disabled) event.preventDefault();
                  else select(item);
                }}
              >
                {item.icon && <span aria-hidden="true">{item.icon}</span>}
                {item.label}
              </a>
            ) : (
              <button
                type="button"
                disabled={item.disabled}
                aria-current={selected === item.key ? 'page' : undefined}
                onClick={() => select(item)}
              >
                {item.icon && <span aria-hidden="true">{item.icon}</span>}
                {item.label}
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
