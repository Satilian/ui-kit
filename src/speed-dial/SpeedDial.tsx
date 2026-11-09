import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { Plus } from 'lucide-react';
import { cx } from 'class-variance-authority';
import { Button } from '../button/Button';
import { FloatButton } from '../float-button';
import { OverlayScope, useOverlayLayer } from '../hooks/use-overlay-layer';
import s from './styles.module.css';
export interface SpeedDialAction {
  key: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  onSelect?: () => void;
}
export interface SpeedDialProps extends ComponentProps<'div'> {
  actions: SpeedDialAction[];
  label?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onAction?: (key: string) => void;
  placement?: 'bottom-left' | 'bottom-right';
  disabled?: boolean;
}
export function SpeedDial({
  actions,
  label = 'Actions',
  open,
  defaultOpen = false,
  onOpenChange,
  onAction,
  placement = 'bottom-right',
  disabled = false,
  className,
  style,
  ref,
  onKeyDown,
  onBlur,
  ...props
}: SpeedDialProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const restore = useRef(true);
  const active = !disabled && (open ?? internal);
  const change = (next: boolean, restoreFocus = true) => {
    if (!next) restore.current = restoreFocus;
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  const layer = useOverlayLayer({
    open: active,
    refs: [rootRef],
    onDismiss: (reason) => change(false, reason === 'escape'),
  });
  useEffect(() => {
    if (!active) return;
    restore.current = true;
    const trigger = triggerRef.current;
    return () => {
      if (restore.current && trigger?.isConnected) trigger.focus();
    };
  }, [active]);
  const focusActions = (key: string) => {
    const buttons = Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>(
        '[data-speed-action]:not(:disabled)',
      ) ?? [],
    );
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      key === 'Home'
        ? 0
        : key === 'End'
          ? buttons.length - 1
          : index < 0
            ? key === 'ArrowUp'
              ? buttons.length - 1
              : 0
            : (index + (key === 'ArrowUp' ? -1 : 1) + buttons.length) %
              buttons.length;
    buttons[next]?.focus();
  };
  return (
    <div
      {...props}
      ref={(element) => {
        rootRef.current = element;
        if (typeof ref === 'function') return ref(element);
        if (ref) ref.current = element;
      }}
      className={cx(s.root, className)}
      data-placement={placement}
      style={{ zIndex: active ? layer.zIndex : 1000, ...style }}
      onBlur={(event) => {
        onBlur?.(event);
        if (active && !event.currentTarget.contains(event.relatedTarget))
          change(false, false);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          event.defaultPrevented ||
          disabled ||
          !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)
        )
          return;
        event.preventDefault();
        if (!active) {
          change(true);
          requestAnimationFrame(() => focusActions(event.key));
        } else focusActions(event.key);
      }}
    >
      <FloatButton
        ref={triggerRef}
        aria-label={label}
        aria-expanded={active}
        aria-controls={id}
        disabled={disabled}
        className={s.trigger}
        onClick={() => change(!active)}
      >
        <Plus aria-hidden="true" size={20} />
      </FloatButton>
      <OverlayScope.Provider value={layer}>
        <ul id={id} hidden={!active} className={s.actions}>
          {actions.map((action) => (
            <li key={action.key}>
              <Button
                data-speed-action
                disabled={action.disabled}
                iconLeft={
                  action.icon === undefined ? undefined : (
                    <span aria-hidden="true">{action.icon}</span>
                  )
                }
                onClick={() => {
                  action.onSelect?.();
                  onAction?.(action.key);
                  change(false);
                }}
              >
                {action.label}
              </Button>
            </li>
          ))}
        </ul>
      </OverlayScope.Provider>
    </div>
  );
}
