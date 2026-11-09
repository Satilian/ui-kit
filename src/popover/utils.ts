import { Placement } from './types';

const parsePlacement = (p: Placement) => {
  const parts = p.split('-') as string[];
  return {
    base: parts[0] as 'top' | 'bottom' | 'left' | 'right',
    align: (parts[1] || 'center') as 'start' | 'end' | 'center',
  };
};
const buildPlacement = (base: string, align: string): Placement =>
  align === 'center' ? (base as Placement) : (`${base}-${align}` as Placement);
const flipBase = (base: string) =>
  base === 'top'
    ? 'bottom'
    : base === 'bottom'
      ? 'top'
      : base === 'left'
        ? 'right'
        : 'left';
const toggleAlign = (a: string) =>
  a === 'start' ? 'end' : a === 'end' ? 'start' : 'center';

export const computePosition = (
  triggerRect: DOMRect,
  contentRect: DOMRect,
  placement: Placement,
  gutter: number,
  offset: { mainAxis: number; crossAxis: number },
  strategy: 'absolute' | 'fixed',
): { top: number; left: number } => {
  const scrollX = strategy === 'fixed' ? 0 : window.scrollX;
  const scrollY = strategy === 'fixed' ? 0 : window.scrollY;
  const t = triggerRect;
  const c = contentRect;
  const mainOffset = offset.mainAxis + gutter;
  const crossOffset = offset.crossAxis;

  const computeFor = (pl: Placement) => {
    let top: number;
    let left: number;
    switch (pl) {
      case 'top':
        top = t.top + scrollY - c.height - mainOffset;
        left = t.left + scrollX + (t.width - c.width) / 2 + crossOffset;
        break;
      case 'top-start':
        top = t.top + scrollY - c.height - mainOffset;
        left = t.left + scrollX + crossOffset;
        break;
      case 'top-end':
        top = t.top + scrollY - c.height - mainOffset;
        left = t.left + scrollX + t.width - c.width + crossOffset;
        break;
      case 'bottom':
        top = t.top + scrollY + t.height + mainOffset;
        left = t.left + scrollX + (t.width - c.width) / 2 + crossOffset;
        break;
      case 'bottom-start':
        top = t.top + scrollY + t.height + mainOffset;
        left = t.left + scrollX + crossOffset;
        break;
      case 'bottom-end':
        top = t.top + scrollY + t.height + mainOffset;
        left = t.left + scrollX + t.width - c.width + crossOffset;
        break;
      case 'left':
        top = t.top + scrollY + (t.height - c.height) / 2 + crossOffset;
        left = t.left + scrollX - c.width - mainOffset;
        break;
      case 'left-start':
        top = t.top + scrollY + crossOffset;
        left = t.left + scrollX - c.width - mainOffset;
        break;
      case 'left-end':
        top = t.top + scrollY + t.height - c.height + crossOffset;
        left = t.left + scrollX - c.width - mainOffset;
        break;
      case 'right':
        top = t.top + scrollY + (t.height - c.height) / 2 + crossOffset;
        left = t.left + scrollX + t.width + mainOffset;
        break;
      case 'right-start':
        top = t.top + scrollY + crossOffset;
        left = t.left + scrollX + t.width + mainOffset;
        break;
      case 'right-end':
        top = t.top + scrollY + t.height - c.height + crossOffset;
        left = t.left + scrollX + t.width + mainOffset;
        break;
      default:
        top = t.top + scrollY + t.height + mainOffset;
        left = t.left + scrollX + crossOffset;
    }
    return { top, left };
  };

  const viewportW = window.innerWidth;
  const viewportH = window.innerHeight;
  const { base, align } = parsePlacement(placement);

  // Start with requested placement
  let currentPlacement = placement;
  let pos = computeFor(currentPlacement);

  const isOverflowMain = (plBase: string, p: { top: number; left: number }) => {
    if (plBase === 'top' || plBase === 'bottom') {
      return p.top < scrollY || p.top + c.height > scrollY + viewportH;
    }
    return p.left < scrollX || p.left + c.width > scrollX + viewportW;
  };
  const isOverflowCross = (
    plBase: string,
    p: { top: number; left: number },
  ) => {
    if (plBase === 'top' || plBase === 'bottom') {
      return p.left < scrollX || p.left + c.width > scrollX + viewportW;
    }
    return p.top < scrollY || p.top + c.height > scrollY + viewportH;
  };

  // 1) Try toggling alignment (start <-> end) to fix cross-axis overflow
  if (isOverflowCross(base, pos) && align !== 'center') {
    const alt = buildPlacement(base, toggleAlign(align));
    const altPos = computeFor(alt);
    if (!isOverflowCross(base, altPos)) {
      currentPlacement = alt;
      pos = altPos;
    }
  }

  // 2) If still overflow on main axis, flip base and recompute (keep alignment)
  if (isOverflowMain(parsePlacement(currentPlacement).base, pos)) {
    const flippedBase = flipBase(parsePlacement(currentPlacement).base);
    const flippedPlacement = buildPlacement(
      flippedBase,
      parsePlacement(currentPlacement).align,
    );
    const flippedPos = computeFor(flippedPlacement);

    // accept flipped if it reduces main-axis overflow (or at least doesn't increase)
    if (!isOverflowMain(flippedBase, flippedPos)) {
      pos = flippedPos;
    }
  }

  // 3) Final clamp into viewport (handles very large content)
  const minLeft = scrollX;
  const maxLeft = scrollX + viewportW - c.width;
  const minTop = scrollY;
  const maxTop = scrollY + viewportH - c.height;

  if (maxLeft < minLeft) {
    pos.left = minLeft;
  } else {
    pos.left = Math.min(Math.max(pos.left, minLeft), maxLeft);
  }

  if (maxTop < minTop) {
    pos.top = minTop;
  } else {
    pos.top = Math.min(Math.max(pos.top, minTop), maxTop);
  }

  return pos;
};

type RefType = React.Ref<HTMLElement> | undefined;
export const mergeRefs =
  (...refs: RefType[]) =>
  (element: HTMLElement | null) => {
    const cleanups = refs.map((ref) => {
      if (typeof ref === 'function') return ref(element);
      if (ref) ref.current = element;
    });
    return () =>
      refs.forEach((ref, index) => {
        const cleanup = cleanups[index];
        if (typeof cleanup === 'function') cleanup();
        else if (typeof ref === 'function') ref(null);
        else if (ref) ref.current = null;
      });
  };
