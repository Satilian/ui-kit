import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';
import { Portal } from '../portal/portal';
import { usePositioning } from '../popover/use-positioning';
import { mergeRefs } from '../popover/utils';
import type { Placement } from '../popover';
import { useOverlayLayer } from '../hooks/use-overlay-layer';
import s from './styles.module.css';
type TriggerProps = HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> };
export interface TooltipProps {
  children: ReactElement;
  content: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: Placement;
  delay?: number;
  disabled?: boolean;
}
export function Tooltip({
  children,
  content,
  open,
  defaultOpen = false,
  onOpenChange,
  placement = 'top',
  delay = 300,
  disabled = false,
}: TooltipProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const active = !disabled && (open ?? internal);
  const id = useId();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { triggerRef, positionerRef, setPositionerRef, updatePosition } =
    usePositioning({ placement, strategy: 'fixed' });
  const change = (next: boolean) => {
    clearTimeout(timer.current);
    if (disabled && next) return;
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  const layer = useOverlayLayer({
    open: active,
    refs: [triggerRef, positionerRef],
    onDismiss: () => change(false),
  });
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!active) return;
    window.addEventListener('resize', updatePosition);
    document.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      document.removeEventListener('scroll', updatePosition, true);
    };
  }, [active, updatePosition]);
  useEffect(() => {
    if (disabled) clearTimeout(timer.current);
  }, [disabled]);
  const child = children as ReactElement<TriggerProps>;
  // cloneElement forwards the callback without reading ref.current.
  // eslint-disable-next-line react-hooks/refs
  const trigger = cloneElement(child, {
    ref: (element) => mergeRefs(child.props.ref, triggerRef)(element),
    'aria-describedby':
      [child.props['aria-describedby'], active ? id : undefined]
        .filter(Boolean)
        .join(' ') || undefined,
    onPointerEnter: (event) => {
      child.props.onPointerEnter?.(event);
      if (!event.defaultPrevented) {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => change(true), delay);
      }
    },
    onPointerLeave: (event) => {
      child.props.onPointerLeave?.(event);
      if (!event.defaultPrevented) {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => change(false), 100);
      }
    },
    onFocus: (event) => {
      child.props.onFocus?.(event);
      if (!event.defaultPrevented) change(true);
    },
    onBlur: (event) => {
      child.props.onBlur?.(event);
      if (!event.defaultPrevented) change(false);
    },
  });
  return (
    <>
      {trigger}
      {active && (
        <Portal>
          <div
            id={id}
            role="tooltip"
            ref={setPositionerRef}
            className={s.root}
            style={{ zIndex: layer.zIndex }}
            onPointerEnter={() => clearTimeout(timer.current)}
            onPointerLeave={() => change(false)}
          >
            {content}
          </div>
        </Portal>
      )}
    </>
  );
}
