import { cx } from 'class-variance-authority';
import { Box, type BoxProps } from './box';
import s from './box.module.css';

type GridColumns = 1 | 2 | 3 | 4 | 6 | 12;
type GridGap = 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32;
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

export type GridProps = Omit<BoxProps<'div'>, 'as'> & {
  columns?: GridColumns;
  gap?: GridGap;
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
  ...props
}: GridProps) {
  return (
    <Box
      as="div"
      className={cx(
        s.grid,
        columns && columnsClass[columns],
        gap !== undefined && gapClass[gap],
        align && alignClass[align],
        justifyItems && justifyItemsClass[justifyItems],
        autoFlow && flowClass[autoFlow],
        className,
      )}
      {...props}
    />
  );
}

Grid.displayName = 'Grid';
