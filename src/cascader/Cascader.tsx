import { useId, useRef, useState, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button, type ButtonProps } from '../button/Button';
import { Popover } from '../popover';
import { useFormReset } from '../hooks/use-form-reset';
import s from './styles.module.css';
export interface CascaderOption {
  value: string;
  label: string;
  disabled?: boolean;
  hasChildren?: boolean;
  children?: CascaderOption[];
}
export interface CascaderProps extends Omit<
  ButtonProps,
  'children' | 'value' | 'defaultValue' | 'onChange' | 'type' | 'loading'
> {
  options: CascaderOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (path: string[]) => void;
  onPathChange?: (path: string[]) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  changeOnSelect?: boolean;
  loading?: boolean;
  error?: ReactNode;
  placeholder?: string;
  emptyText?: string;
}
export function Cascader({
  options,
  value,
  defaultValue = [],
  onValueChange,
  onPathChange,
  open,
  defaultOpen = false,
  onOpenChange,
  changeOnSelect = false,
  loading = false,
  error,
  placeholder = 'Choose path',
  emptyText = 'No options',
  name,
  form,
  disabled,
  ...props
}: CascaderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const selection = value ?? internal;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [browse, setBrowse] = useState<string[] | null>(null);
  const path = browse ?? selection;
  const active = !disabled && (open ?? internalOpen);
  const id = useId();
  const resetRef = useRef<HTMLInputElement>(null);
  const columns = [options];
  let list = options;
  for (const key of path) {
    const option = list.find((item) => item.value === key);
    if (!option || !(option.children?.length || option.hasChildren)) break;
    list = option.children ?? [];
    columns.push(list);
  }
  let labelsOptions = options;
  const labels: string[] = [];
  for (const key of selection) {
    const option = labelsOptions.find((item) => item.value === key);
    labelsOptions = option?.children ?? [];
    labels.push(option?.label ?? key);
  }
  const changeOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    if (next) setBrowse(null);
    onOpenChange?.(next);
  };
  const choose = (option: CascaderOption, level: number) => {
    if (option.disabled) return;
    const next = [...path.slice(0, level), option.value];
    setBrowse(next);
    onPathChange?.(next);
    const parent = Boolean(option.children?.length || option.hasChildren);
    if (changeOnSelect || !parent) {
      if (value === undefined) setInternal(next);
      onValueChange?.(next);
    }
    if (!parent) changeOpen(false);
    else
      requestAnimationFrame(() =>
        document
          .getElementById(id + '-column-' + (level + 1))
          ?.querySelector<HTMLButtonElement>('button:not(:disabled)')
          ?.focus(),
      );
  };
  useFormReset(
    resetRef,
    () => {
      if (value === undefined) setInternal(defaultValue);
      if (open === undefined) setInternalOpen(false);
      setBrowse(null);
    },
    form,
  );
  return (
    <>
      <input type="hidden" ref={resetRef} form={form} />
      <Popover
        trigger={
          <Button
            variant="outline"
            {...props}
            type="button"
            disabled={disabled}
            form={form}
          >
            {labels.length ? labels.join(' / ') : placeholder}
          </Button>
        }
        open={active}
        onOpenChange={({ open: next }) => changeOpen(next)}
        aria-label={placeholder}
        positioning={{ strategy: 'fixed', placement: 'bottom-start' }}
        initialFocus="first"
      >
        <div className={s.root} aria-busy={loading}>
          <div className={s.columns}>
            {columns.map((column, level) => (
              <ul
                key={level}
                id={id + '-column-' + level}
                role="listbox"
                aria-label={'Level ' + (level + 1)}
                onKeyDown={(event) => {
                  if (event.defaultPrevented) return;
                  if (event.key === 'ArrowLeft' && level > 0) {
                    event.preventDefault();
                    document
                      .getElementById(id + '-column-' + (level - 1))
                      ?.querySelector<HTMLButtonElement>(
                        '[aria-selected="true"]',
                      )
                      ?.focus();
                    return;
                  }
                  if (
                    !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)
                  )
                    return;
                  event.preventDefault();
                  const buttons = Array.from(
                    event.currentTarget.querySelectorAll<HTMLButtonElement>(
                      'button:not(:disabled)',
                    ),
                  );
                  const index = buttons.indexOf(
                    document.activeElement as HTMLButtonElement,
                  );
                  const next =
                    event.key === 'Home'
                      ? 0
                      : event.key === 'End'
                        ? buttons.length - 1
                        : (index +
                            (event.key === 'ArrowUp' ? -1 : 1) +
                            buttons.length) %
                          buttons.length;
                  buttons[next]?.focus();
                }}
              >
                {column.map((option) => (
                  <li key={option.value} role="none">
                    <button
                      type="button"
                      role="option"
                      aria-selected={path[level] === option.value}
                      disabled={option.disabled}
                      className={s.option}
                      onClick={() => choose(option, level)}
                      onKeyDown={(event) => {
                        if (
                          event.key === 'ArrowRight' &&
                          (option.children?.length || option.hasChildren)
                        ) {
                          event.preventDefault();
                          choose(option, level);
                        }
                      }}
                    >
                      {option.label}
                      {(option.children?.length || option.hasChildren) && (
                        <ChevronRight size={14} aria-hidden="true" />
                      )}
                    </button>
                  </li>
                ))}
                {!column.length && (
                  <li role="none" className={s.empty}>
                    {loading ? 'Loading' : emptyText}
                  </li>
                )}
              </ul>
            ))}
          </div>
          {error && (
            <div role="alert" className={s.empty}>
              {error}
            </div>
          )}
        </div>
      </Popover>
      {name &&
        selection.map((key, index) => (
          <input
            type="hidden"
            name={name}
            form={form}
            value={key}
            key={index}
            disabled={disabled}
          />
        ))}
    </>
  );
}
