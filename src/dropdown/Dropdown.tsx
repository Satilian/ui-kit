import { ChevronRight } from 'lucide-react';
import {
  useEffect,
  useRef,
  useId,
  useState,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Popover, type Placement } from '../popover';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface DropdownItem {
  key: string;
  label: ReactNode;
  disabled?: boolean;
  children?: DropdownItem[];
  onSelect?: () => void;
}
export interface DropdownProps {
  trigger: ReactElement;
  items: DropdownItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect?: (key: string) => void;
  triggerMode?: 'click' | 'contextmenu';
  placement?: Placement;
  label?: string;
  className?: string;
}
interface MenuProps {
  items: DropdownItem[];
  onSelect: (item: DropdownItem) => void;
  nested?: boolean;
  labelledBy?: string;
  onReturn?: () => void;
  onClose: () => void;
}
function DropdownMenu({
  items,
  onSelect,
  nested = false,
  labelledBy,
  onReturn,
  onClose,
}: MenuProps) {
  const [expanded, setExpanded] = useState<string>();
  const id = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!nested) return;
    const update = () => {
      const menu = menuRef.current;
      const parent = menu?.parentElement;
      if (!menu || !parent) return;
      const rect = parent.getBoundingClientRect();
      const width = menu.offsetWidth;
      const rtl = getComputedStyle(menu).direction === 'rtl';
      const normalSpace = rtl ? rect.left : window.innerWidth - rect.right;
      const oppositeSpace = rtl ? window.innerWidth - rect.right : rect.left;
      const flip = normalSpace < width && oppositeSpace > normalSpace;
      const left = rtl !== flip ? rect.left - width : rect.right;
      menu.style.left =
        Math.max(8, Math.min(left, window.innerWidth - width - 8)) + 'px';
      menu.style.top =
        Math.max(
          8,
          Math.min(rect.top, window.innerHeight - menu.offsetHeight - 8),
        ) + 'px';
    };
    update();
    window.addEventListener('resize', update);
    document.addEventListener('scroll', update, true);
    const observer = new ResizeObserver(update);
    if (menuRef.current) observer.observe(menuRef.current);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      document.removeEventListener('scroll', update, true);
    };
  }, [nested]);
  const focusChild = (button: HTMLButtonElement) =>
    requestAnimationFrame(() =>
      button.nextElementSibling
        ?.querySelector<HTMLButtonElement>(
          'button[role="menuitem"]:not(:disabled)',
        )
        ?.focus(),
    );
  const keyboard: ComponentProps<'div'>['onKeyDown'] = (event) => {
    if (event.defaultPrevented) return;
    if (event.key === 'ArrowLeft' && nested) {
      event.preventDefault();
      event.stopPropagation();
      onReturn?.();
      return;
    }
    if (event.key === 'Tab') {
      event.stopPropagation();
      onClose();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const buttons = Array.from(event.currentTarget.children).flatMap(
      (child) => {
        const button = child.querySelector<HTMLButtonElement>(
          'button[role="menuitem"]',
        );
        return button && !button.disabled ? [button] : [];
      },
    );
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? buttons.length - 1
          : (index + (event.key === 'ArrowUp' ? -1 : 1) + buttons.length) %
            buttons.length;
    event.preventDefault();
    event.stopPropagation();
    buttons[next]?.focus();
  };
  return (
    <div
      ref={menuRef}
      role={nested ? 'menu' : 'group'}
      aria-labelledby={labelledBy}
      className={s.menu}
      onKeyDown={keyboard}
    >
      {items.map((item, index) => {
        const hasChildren = Boolean(item.children?.length);
        const active = expanded === item.key;
        const triggerId = id + '-' + index;
        return (
          <div key={item.key} role="none" className={s.item}>
            <button
              id={triggerId}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              className={s.button}
              aria-haspopup={hasChildren ? 'menu' : undefined}
              aria-expanded={hasChildren ? active : undefined}
              onClick={(event) => {
                if (hasChildren) {
                  setExpanded(active ? undefined : item.key);
                  if (!active) focusChild(event.currentTarget);
                } else onSelect(item);
              }}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight' && hasChildren) {
                  event.preventDefault();
                  event.stopPropagation();
                  setExpanded(item.key);
                  focusChild(event.currentTarget);
                }
              }}
            >
              {item.label}
              {hasChildren && <ChevronRight aria-hidden="true" size={14} />}
            </button>
            {hasChildren && active && (
              <DropdownMenu
                items={item.children ?? []}
                onSelect={onSelect}
                nested
                labelledBy={triggerId}
                onClose={onClose}
                onReturn={() => {
                  setExpanded(undefined);
                  document.getElementById(triggerId)?.focus();
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
export function Dropdown({
  trigger,
  items,
  open,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  triggerMode = 'click',
  placement = 'bottom-start',
  label = 'Actions',
  className,
}: DropdownProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const change = (next: boolean) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  return (
    <Popover
      trigger={trigger}
      open={open ?? internal}
      onOpenChange={({ open: next }) => change(next)}
      triggerMode={triggerMode}
      role="menu"
      aria-label={label}
      initialFocus="first"
      positioning={{ strategy: 'fixed', placement }}
      contentClassName={cx(s.root, className)}
    >
      <DropdownMenu
        items={items}
        onClose={() => change(false)}
        onSelect={(item) => {
          item.onSelect?.();
          onSelect?.(item.key);
          change(false);
        }}
      />
    </Popover>
  );
}
