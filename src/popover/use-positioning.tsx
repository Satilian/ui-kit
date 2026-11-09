import { useCallback, useRef } from 'react';
import { Positioning } from './types';
import { computePosition } from './utils';

export const usePositioning = (positioning: Positioning) => {
  const triggerRef = useRef<HTMLElement>(null);
  const positionerRef = useRef<HTMLDivElement>(null);

  const placement = positioning.placement ?? 'bottom';
  const strategy = positioning.strategy ?? 'absolute';
  const gutter = positioning.gutter ?? 8;
  const offset = positioning.offset ?? 0;
  const offsetMain =
    typeof offset === 'number' ? offset : (offset.mainAxis ?? 0);
  const offsetCross = typeof offset === 'number' ? 0 : (offset.crossAxis ?? 0);
  const sameWidth = positioning.sameWidth ?? false;

  // useCallback для пересчёта позиции поповера относительно триггера
  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    const positionerEl = positionerRef.current;

    if (!triggerEl || !positionerEl) return;

    const triggerRect = triggerEl.getBoundingClientRect();
    const positionerRect = positionerEl.getBoundingClientRect();
    const { top, left } = computePosition(
      triggerRect,
      positionerRect,
      placement,
      gutter,
      { mainAxis: offsetMain, crossAxis: offsetCross },
      strategy,
    );

    positionerEl.style.position = strategy;
    positionerEl.style.top = `${top}px`;
    positionerEl.style.left = `${left}px`;
    if (sameWidth) positionerEl.style.width = `${triggerRect.width}px`;
  }, [placement, gutter, offsetMain, offsetCross, strategy, sameWidth]);

  // useCallback для первичного позиционирования при открытии и изменении содержимого
  const setPositionerRef = useCallback(
    (el: HTMLDivElement | null) => {
      positionerRef.current = el;
      updatePosition();
    },
    [updatePosition],
  );

  return { updatePosition, setPositionerRef, triggerRef, positionerRef };
};
