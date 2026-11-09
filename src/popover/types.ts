import { ReactElement, ReactNode } from 'react';

/** Placement варианты для позиционирования popover относительно trigger */
export type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

/** Конфигурация позиционирования popover */
export type Positioning = {
  placement?: Placement;
  strategy?: 'absolute' | 'fixed';
  gutter?: number;
  offset?: number | { mainAxis?: number; crossAxis?: number };
  sameWidth?: boolean;
  anchorPoint?: { x: number; y: number };
};

export type PopoverProps = {
  trigger: ReactElement;
  triggerMode?: 'click' | 'contextmenu';
  role?: 'dialog' | 'menu';
  'aria-label'?: string;
  'aria-labelledby'?: string;
  initialFocus?: 'content' | 'first';
  contentClassName?: string;
  triggerClassName?: string;
  positionerClassName?: string;
  tabIndex?: number;
  children: ReactNode;
  portal?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  positioning?: Positioning;
  contentRef?: React.Ref<HTMLDivElement> | undefined;
  onOpenChange?: (details: { open: boolean }) => void;
};
