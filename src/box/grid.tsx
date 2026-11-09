import type { CSSProperties } from 'react';
import { cx } from 'class-variance-authority';
import { Box, type BoxProps } from './box';
import s from './box.module.css';

export type GridColumns = 1 | 2 | 3 | 4 | 6 | 12;
export type GridGap = 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32;
type GridAlign = 'start' | 'center' | 'end' | 'stretch';
type GridJustifyItems = 'start' | 'center' | 'end' | 'stretch';
type GridFlow = 'row' | 'column' | 'rowDense' | 'columnDense';

const columnsClass: Record<GridColumns, string> = {
  1: s.cols1,
  2: s.cols2,
  3: s.cols3,
  4: s.cols4,
  6: s.cols6,
  12: s.cols12,
};

const gapClass: Record<GridGap, string> = {
  0: s.gap0,
  4: s.gap4,
  8: s.gap8,
  12: s.gap12,
  16: s.gap16,
  20: s.gap20,
  24: s.gap24,
  32: s.gap32,
};

const alignClass: Record<GridAlign, string> = {
  start: s.gridItemsStart,
  center: s.gridItemsCenter,
  end: s.gridItemsEnd,
  stretch: s.gridItemsStretch,
};

const justifyItemsClass: Record<GridJustifyItems, string> = {
  start: s.gridJustifyItemsStart,
  center: s.gridJustifyItemsCenter,
  end: s.gridJustifyItemsEnd,
  stretch: s.gridJustifyItemsStretch,
};

const flowClass: Record<GridFlow, string> = {
  row: s.gridFlowRow,
  column: s.gridFlowColumn,
  rowDense: s.gridFlowRowDense,
  columnDense: s.gridFlowColumnDense,
};

export type GridBreakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl';
export type GridResponsive<T> = Partial<Record<GridBreakpoint, T>>;
type GridStyle = CSSProperties &
  Partial<Record<`--grid-${string}`, string | number>>;
function responsiveStyle<T extends number>(
  value: T | GridResponsive<T> | undefined,
  name: string,
  unit: string,
): GridStyle {
  if (value === undefined) return {};
  const values = typeof value === 'number' ? { base: value } : value;
  return Object.fromEntries(
    Object.entries(values).map(([key, amount]) => [
      `--grid-${name}-${key}`,
      String(amount) + unit,
    ]),
  );
}
export type GridProps = Omit<BoxProps<'div'>, 'as'> & {
  columns?: GridColumns | GridResponsive<GridColumns>;
  gap?: GridGap | GridResponsive<GridGap>;
  align?: GridAlign;
  justifyItems?: GridJustifyItems;
  autoFlow?: GridFlow;
};

/**
 * Grid-контейнер на основе Box.
 */
export function Grid({
  className,
  columns,
  gap,
  align,
  justifyItems,
  autoFlow,
  style,
  ...props
}: GridProps) {
  return (
    <Box
      as="div"
      className={cx(
        s.grid,
        typeof columns === 'number' && columnsClass[columns],
        typeof gap === 'number' && gapClass[gap],
        align && alignClass[align],
        justifyItems && justifyItemsClass[justifyItems],
        autoFlow && flowClass[autoFlow],
        className,
      )}
      style={{
        ...responsiveStyle(columns, 'columns', ''),
        ...responsiveStyle(gap, 'gap', 'px'),
        ...style,
      }}
      {...props}
    />
  );
}

Grid.displayName = 'Grid';
