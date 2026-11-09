import {
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { ChevronRight, Check } from 'lucide-react';
import { cx } from 'class-variance-authority';
import { useFormReset } from '../hooks/use-form-reset';
import { visibleTree, type TreeNode } from './tree-data';
import s from './styles.module.css';
export interface TreeProps extends Omit<
  ComponentProps<'ul'>,
  'defaultValue' | 'onChange'
> {
  nodes: TreeNode[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (keys: string[]) => void;
  multiple?: boolean;
  selectable?: boolean;
  expandedKeys?: string[];
  defaultExpandedKeys?: string[];
  onExpandedKeysChange?: (keys: string[]) => void;
  checkable?: boolean;
  checkedKeys?: string[];
  defaultCheckedKeys?: string[];
  onCheckedKeysChange?: (keys: string[]) => void;
  disabled?: boolean;
  loading?: boolean;
  error?: ReactNode;
  emptyText?: string;
  name?: string;
  form?: string;
}
export function Tree({
  nodes,
  value,
  defaultValue = [],
  onValueChange,
  multiple = false,
  selectable = true,
  expandedKeys,
  defaultExpandedKeys = [],
  onExpandedKeysChange,
  checkable = false,
  checkedKeys,
  defaultCheckedKeys = [],
  onCheckedKeysChange,
  disabled = false,
  loading = false,
  error,
  emptyText = 'No nodes',
  name,
  form,
  className,
  onKeyDown,
  onClick,
  onDoubleClick,
  ...props
}: TreeProps) {
  const [selected, setSelected] = useState(defaultValue);
  const [expanded, setExpanded] = useState(defaultExpandedKeys);
  const [checked, setChecked] = useState(defaultCheckedKeys);
  const selection = value ?? selected;
  const expansion = expandedKeys ?? expanded;
  const checks = checkedKeys ?? checked;
  const entries = visibleTree(nodes, new Set(expansion));
  const enabled = entries.filter((entry) => !entry.disabled && !disabled);
  const [focused, setFocused] = useState<string>();
  const focusKey = enabled.some((entry) => entry.node.key === focused)
    ? focused
    : enabled[0]?.node.key;
  const id = useId();
  const resetRef = useRef<HTMLInputElement>(null);
  const search = useRef({ text: '', time: 0 });
  const rowId = (key: string) => id + '-' + encodeURIComponent(key);
  const focus = (key: string | undefined) => {
    if (key === undefined) return;
    setFocused(key);
    requestAnimationFrame(() => document.getElementById(rowId(key))?.focus());
  };
  const toggleExpanded = (key: string, force?: boolean) => {
    const next =
      (force ?? !expansion.includes(key))
        ? Array.from(new Set([...expansion, key]))
        : expansion.filter((item) => item !== key);
    if (expandedKeys === undefined) setExpanded(next);
    onExpandedKeysChange?.(next);
  };
  const select = (key: string) => {
    if (!selectable) return;
    const next = multiple
      ? selection.includes(key)
        ? selection.filter((item) => item !== key)
        : [...selection, key]
      : [key];
    if (value === undefined) setSelected(next);
    onValueChange?.(next);
  };
  const check = (key: string) => {
    const next = checks.includes(key)
      ? checks.filter((item) => item !== key)
      : [...checks, key];
    if (checkedKeys === undefined) setChecked(next);
    onCheckedKeysChange?.(next);
  };
  useFormReset(
    resetRef,
    () => {
      if (value === undefined) setSelected(defaultValue);
      if (expandedKeys === undefined) setExpanded(defaultExpandedKeys);
      if (checkedKeys === undefined) setChecked(defaultCheckedKeys);
      setFocused(undefined);
    },
    form,
  );
  return (
    <div>
      <input ref={resetRef} type="hidden" form={form} />
      <ul
        aria-label="Tree"
        {...props}
        role="tree"
        aria-multiselectable={multiple || undefined}
        aria-disabled={disabled || undefined}
        aria-busy={loading}
        tabIndex={enabled.length ? undefined : 0}
        className={cx(s.root, className)}
        onClick={(event) => {
          onClick?.(event);
          if (
            event.defaultPrevented ||
            disabled ||
            !(
              event.target instanceof HTMLElement ||
              event.target instanceof SVGElement
            )
          )
            return;
          const row = event.target.closest<HTMLElement>('[data-tree-key]');
          const entry = entries.find(
            (item) => item.node.key === row?.dataset.treeKey,
          );
          if (!entry || entry.disabled) return;
          row?.focus();
          setFocused(entry.node.key);
          if (event.target.closest('[data-tree-expand]')) {
            if (entry.node.children?.length || entry.node.hasChildren)
              toggleExpanded(entry.node.key);
          } else if (checkable && event.target.closest('[data-tree-check]'))
            check(entry.node.key);
          else select(entry.node.key);
        }}
        onDoubleClick={(event) => {
          onDoubleClick?.(event);
          if (
            event.defaultPrevented ||
            disabled ||
            !(event.target instanceof HTMLElement)
          )
            return;
          const key =
            event.target.closest<HTMLElement>('[data-tree-key]')?.dataset
              .treeKey;
          const entry = entries.find((item) => item.node.key === key);
          if (
            entry &&
            !entry.disabled &&
            (entry.node.children?.length || entry.node.hasChildren)
          )
            toggleExpanded(entry.node.key);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            event.defaultPrevented ||
            disabled ||
            event.nativeEvent.isComposing
          )
            return;
          const entry = entries.find((item) => item.node.key === focusKey);
          if (!entry) return;
          const key = entry.node.key;
          const index = enabled.findIndex((item) => item.node.key === key);
          const expandable = Boolean(
            entry.node.children?.length || entry.node.hasChildren,
          );
          if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
            event.preventDefault();
            const next =
              event.key === 'Home'
                ? 0
                : event.key === 'End'
                  ? enabled.length - 1
                  : Math.max(
                      0,
                      Math.min(
                        enabled.length - 1,
                        index + (event.key === 'ArrowDown' ? 1 : -1),
                      ),
                    );
            focus(enabled[next]?.node.key);
          } else if (event.key === 'ArrowRight' && expandable) {
            event.preventDefault();
            if (!expansion.includes(key)) toggleExpanded(key, true);
            else
              focus(
                entries.find((item) => item.parentKey === key && !item.disabled)
                  ?.node.key,
              );
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            if (expansion.includes(key)) toggleExpanded(key, false);
            else focus(entry.parentKey);
          } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (event.key === ' ' && checkable) check(key);
            else select(key);
          } else if (
            event.key.length === 1 &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey
          ) {
            search.current = {
              text:
                event.timeStamp - search.current.time < 700
                  ? search.current.text + event.key
                  : event.key,
              time: event.timeStamp,
            };
            const ordered = [
              ...enabled.slice(index + 1),
              ...enabled.slice(0, index + 1),
            ];
            const next = ordered.find((item) =>
              item.node.label
                .toLocaleLowerCase()
                .startsWith(search.current.text.toLocaleLowerCase()),
            );
            if (next) {
              event.preventDefault();
              focus(next.node.key);
            }
          }
        }}
      >
        {entries.map((entry) => {
          const key = entry.node.key;
          const expandable = Boolean(
            entry.node.children?.length || entry.node.hasChildren,
          );
          return (
            <li
              key={key}
              id={rowId(key)}
              data-tree-key={key}
              role="treeitem"
              aria-label={entry.node.label}
              aria-level={entry.level}
              aria-posinset={entry.position}
              aria-setsize={entry.setSize}
              aria-expanded={expandable ? expansion.includes(key) : undefined}
              aria-selected={selectable ? selection.includes(key) : undefined}
              aria-checked={checkable ? checks.includes(key) : undefined}
              aria-disabled={disabled || entry.disabled || undefined}
              tabIndex={key === focusKey ? 0 : -1}
              className={s.item}
              style={{ paddingInlineStart: (entry.level - 1) * 20 + 4 }}
              onFocus={() => setFocused(key)}
            >
              <span aria-hidden="true" data-tree-expand className={s.expand}>
                {expandable && (
                  <ChevronRight
                    size={16}
                    style={{
                      transform: expansion.includes(key)
                        ? 'rotate(90deg)'
                        : undefined,
                    }}
                  />
                )}
              </span>
              {checkable && (
                <span aria-hidden="true" data-tree-check className={s.check}>
                  {checks.includes(key) && <Check size={14} />}
                </span>
              )}
              <span>{entry.node.label}</span>
            </li>
          );
        })}
        {entries.length === 0 && (
          <li role="none" className={s.empty}>
            {emptyText}
          </li>
        )}
      </ul>
      {loading && <div role="status">Loading</div>}
      {error && <div role="alert">{error}</div>}
      {name &&
        (checkable ? checks : selection).map((key) => (
          <input
            key={key}
            type="hidden"
            name={name}
            form={form}
            value={key}
            disabled={disabled}
          />
        ))}
    </div>
  );
}
