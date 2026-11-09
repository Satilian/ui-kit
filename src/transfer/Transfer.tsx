import { useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Checkbox } from '../checkbox/checkbox';
import { Input } from '../input';
import { Button } from '../button/Button';
import { useFormReset } from '../hooks/use-form-reset';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface TransferItem {
  key: string;
  label: string;
  disabled?: boolean;
}
export interface TransferProps extends Omit<
  ComponentProps<'div'>,
  'value' | 'defaultValue' | 'onChange'
> {
  items: TransferItem[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (keys: string[]) => void;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  onSelectedKeysChange?: (keys: string[]) => void;
  sourceTitle?: string;
  targetTitle?: string;
  searchable?: boolean;
  disabled?: boolean;
  loading?: boolean;
  error?: ReactNode;
  emptyText?: string;
  name?: string;
  form?: string;
}
export function Transfer({
  items,
  value,
  defaultValue = [],
  onValueChange,
  selectedKeys,
  defaultSelectedKeys = [],
  onSelectedKeysChange,
  sourceTitle = 'Available',
  targetTitle = 'Selected',
  searchable = true,
  disabled = false,
  loading = false,
  error,
  emptyText = 'No items',
  name,
  form,
  className,
  ...props
}: TransferProps) {
  const [internal, setInternal] = useState(defaultValue);
  const target = value ?? internal;
  const [internalSelected, setInternalSelected] = useState(defaultSelectedKeys);
  const selected = selectedKeys ?? internalSelected;
  const [sourceQuery, setSourceQuery] = useState('');
  const [targetQuery, setTargetQuery] = useState('');
  const resetRef = useRef<HTMLInputElement>(null);
  const changeSelected = (keys: string[]) => {
    if (selectedKeys === undefined) setInternalSelected(keys);
    onSelectedKeysChange?.(keys);
  };
  const toggle = (key: string) =>
    changeSelected(
      selected.includes(key)
        ? selected.filter((item) => item !== key)
        : [...selected, key],
    );
  const movable = (toTarget: boolean) =>
    items
      .filter(
        (item) =>
          !item.disabled &&
          selected.includes(item.key) &&
          target.includes(item.key) !== toTarget,
      )
      .map((item) => item.key);
  const move = (toTarget: boolean) => {
    const keys = movable(toTarget);
    if (disabled || !keys.length) return;
    const next = toTarget
      ? Array.from(new Set([...target, ...keys]))
      : target.filter((key) => !keys.includes(key));
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    changeSelected(selected.filter((key) => !keys.includes(key)));
  };
  useFormReset(
    resetRef,
    () => {
      if (value === undefined) setInternal(defaultValue);
      if (selectedKeys === undefined) setInternalSelected(defaultSelectedKeys);
      setSourceQuery('');
      setTargetQuery('');
    },
    form,
  );
  const sourceItems = items.filter((item) => !target.includes(item.key));
  const targetItems = target.flatMap((key) => {
    const item = items.find((item) => item.key === key);
    return item ? [item] : [];
  });
  const pane = (
    title: string,
    entries: TransferItem[],
    query: string,
    onQuery: (value: string) => void,
  ) => {
    const filtered = entries.filter((item) =>
      item.label.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
    );
    const enabled = filtered.filter((item) => !item.disabled);
    const checked = enabled.filter((item) =>
      selected.includes(item.key),
    ).length;
    return (
      <fieldset className={s.pane} disabled={disabled}>
        <legend>{title}</legend>
        {searchable && (
          <Input
            type="search"
            aria-label={title + ' search'}
            value={query}
            onChange={(event) => onQuery(event.currentTarget.value)}
          />
        )}
        <Checkbox
          label={'Select all ' + title}
          checked={enabled.length > 0 && checked === enabled.length}
          indeterminate={checked > 0 && checked < enabled.length}
          disabled={!enabled.length}
          onChange={(event) =>
            changeSelected(
              event.currentTarget.checked
                ? Array.from(
                    new Set([...selected, ...enabled.map((item) => item.key)]),
                  )
                : selected.filter(
                    (key) => !enabled.some((item) => item.key === key),
                  ),
            )
          }
        />
        <ul>
          {filtered.map((item) => (
            <li key={item.key}>
              <Checkbox
                label={item.label}
                disabled={item.disabled}
                checked={selected.includes(item.key)}
                onChange={() => toggle(item.key)}
              />
            </li>
          ))}
          {!filtered.length && <li className={s.empty}>{emptyText}</li>}
        </ul>
      </fieldset>
    );
  };
  return (
    <div
      role="group"
      aria-label="Transfer"
      {...props}
      className={cx(s.root, className)}
      aria-busy={loading}
    >
      <input type="hidden" ref={resetRef} form={form} />
      {pane(sourceTitle, sourceItems, sourceQuery, setSourceQuery)}
      <div className={s.actions}>
        <Button
          disabled={disabled || !movable(true).length}
          aria-label="Move selected to target"
          onClick={() => move(true)}
        >
          Move right
        </Button>
        <Button
          disabled={disabled || !movable(false).length}
          aria-label="Move selected to source"
          onClick={() => move(false)}
        >
          Move left
        </Button>
      </div>
      {pane(targetTitle, targetItems, targetQuery, setTargetQuery)}
      {loading && <div role="status">Loading</div>}
      {error && <div role="alert">{error}</div>}
      {name &&
        target.map((key) => (
          <input
            type="hidden"
            name={name}
            form={form}
            value={key}
            key={key}
            disabled={disabled}
          />
        ))}
    </div>
  );
}
