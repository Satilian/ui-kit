import { OverlayScope, useOverlayLayer } from '../hooks/use-overlay-layer';
import React, {
  cloneElement,
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Portal } from '../portal/portal';
import { PopoverProps } from './types';
import { usePositioning } from './use-positioning';
import { mergeRefs } from './utils';

export const Popover = (props: PopoverProps) => {
  const {
    trigger,
    triggerMode = 'click',
    role = 'dialog',
    initialFocus = 'content',
    tabIndex,
    portal = true,
    children,
    triggerClassName,
    positionerClassName,
    contentClassName,
    defaultOpen = false,
    positioning = {},
    open: controlledOpen,
    onOpenChange,
  } = props;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
  const [contextPoint, setContextPoint] = useState<{ x: number; y: number }>();
  const contentRef = useRef<HTMLDivElement>(null);
  const { updatePosition, setPositionerRef, triggerRef, positionerRef } =
    usePositioning({
      ...positioning,
      anchorPoint:
        triggerMode === 'contextmenu' ? contextPoint : positioning.anchorPoint,
    });

  // useCallback для управления состоянием открытия поповера (контролируемый и неконтролируемый режимы)
  const handleOpen = useCallback(
    (open: boolean) => {
      if (!isControlled) setUncontrolledOpen(open);
      onOpenChange?.({ open });
    },
    [isControlled, onOpenChange],
  );

  const handleClose = useCallback(() => {
    if (isOpen) handleOpen(false);
  }, [handleOpen, isOpen]);

  const toggelOpen = useCallback(
    () => handleOpen(!isOpen),
    [handleOpen, isOpen],
  );

  const layer = useOverlayLayer({
    open: isOpen,
    refs: [triggerRef, positionerRef],
    onDismiss: handleClose,
  });

  // useEffect для обновления позиции при изменении размера окна
  useEffect(() => {
    if (!isOpen) return;
    const handleResize = () => updatePosition();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen, updatePosition]);

  // useEffect для обновления позиции при скролле страницы или контейнера
  useEffect(() => {
    if (!isOpen) return;

    const handleScroll = (e: Event) => {
      if (
        e.target instanceof HTMLElement &&
        positionerRef.current?.contains(e.target)
      )
        return;
      updatePosition();
    };

    const target = positioning.strategy === 'fixed' ? window : document;
    target.addEventListener('scroll', handleScroll, true);

    return () => target.removeEventListener('scroll', handleScroll, true);
  }, [isOpen, updatePosition, positioning.strategy, positionerRef]);

  // useEffect для управления фокусом
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      const content = contentRef.current;
      const first =
        initialFocus === 'first'
          ? content?.querySelector<HTMLElement>(
              '[role="menuitem"]:not(:disabled),button:not(:disabled),a[href],input:not(:disabled)',
            )
          : null;
      (first ?? content)?.focus();
    }, 0); // Фокусируемся на поповере при открытии
    const trigger = triggerRef.current;

    return () => {
      clearTimeout(timer);
      trigger?.focus(); // Возвращаем фокус на триггер при закрытии
    };
  }, [isOpen, triggerRef, initialFocus]);

  const renderedTrigger = (() => {
    if (React.isValidElement(trigger)) {
      const child = trigger as React.ReactElement<Record<string, unknown>>;
      const childRef = child.props?.ref as React.Ref<HTMLElement> | undefined;

      // cloneElement forwards the callback; it does not read ref.current.
      // eslint-disable-next-line react-hooks/refs
      return cloneElement(child, {
        ref: (element: HTMLElement | null) =>
          mergeRefs(childRef, triggerRef)(element),
        onClick: (event: React.MouseEvent<HTMLElement>) => {
          const handler = child.props.onClick as
            React.MouseEventHandler<HTMLElement> | undefined;
          handler?.(event);
          if (!event.defaultPrevented && triggerMode === 'click') toggelOpen();
        },
        onContextMenu: (event: React.MouseEvent<HTMLElement>) => {
          const handler = child.props.onContextMenu as
            React.MouseEventHandler<HTMLElement> | undefined;
          handler?.(event);
          if (event.defaultPrevented || triggerMode !== 'contextmenu') return;
          event.preventDefault();
          setContextPoint({ x: event.clientX, y: event.clientY });
          handleOpen(true);
        },
        onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
          const handler = child.props.onKeyDown as
            React.KeyboardEventHandler<HTMLElement> | undefined;
          handler?.(event);
          if (
            event.defaultPrevented ||
            triggerMode !== 'contextmenu' ||
            !(
              event.key === 'ContextMenu' ||
              (event.shiftKey && event.key === 'F10')
            )
          )
            return;
          event.preventDefault();
          const rect = event.currentTarget.getBoundingClientRect();
          setContextPoint({ x: rect.left, y: rect.bottom });
          handleOpen(true);
        },
        'aria-haspopup': role,
        'aria-expanded': isOpen,
      });
    }

    return (
      <button
        ref={triggerRef as React.Ref<HTMLButtonElement>}
        type="button"
        tabIndex={tabIndex}
        className={triggerClassName}
        onClick={toggelOpen}
        aria-haspopup={role}
        aria-expanded={isOpen}
      >
        {trigger}
      </button>
    );
  })();

  const Wrapper = portal ? Portal : Fragment;

  return (
    <>
      {renderedTrigger}

      {isOpen && (
        <Wrapper>
          <div
            ref={setPositionerRef}
            className={positionerClassName}
            data-scope="popover"
            data-part="positioner"
            role={role}
            aria-label={props['aria-label']}
            aria-labelledby={props['aria-labelledby']}
            aria-modal={role === 'dialog' ? false : undefined}
            style={{ width: 'max-content', zIndex: layer.zIndex }}
          >
            <div
              data-scope="popover"
              data-part="content"
              className={contentClassName}
              tabIndex={-1}
              ref={mergeRefs(props.contentRef, contentRef)}
            >
              <OverlayScope.Provider value={layer}>
                {children}
              </OverlayScope.Provider>
            </div>
          </div>
        </Wrapper>
      )}
    </>
  );
};
