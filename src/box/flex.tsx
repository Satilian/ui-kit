import { cx } from 'class-variance-authority';
import { Box, type BoxProps } from './box';
import s from './box.module.css';

type FlexDirection = 'row' | 'column';
type FlexAlign = 'start' | 'center' | 'end' | 'stretch';
type FlexJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
type FlexGap = 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32;

const directionClass: Record<FlexDirection, string> = {
  row: s.flexRow,
  column: s.flexColumn,
};

const alignClass: Record<FlexAlign, string> = {
  start: s.itemsStart,
  center: s.itemsCenter,
  end: s.itemsEnd,
  stretch: s.itemsStretch,
};

const justifyClass: Record<FlexJustify, string> = {
  start: s.justifyStart,
  center: s.justifyCenter,
  end: s.justifyEnd,
  between: s.justifyBetween,
  around: s.justifyAround,
  evenly: s.justifyEvenly,
};

const gapClass: Record<FlexGap, string> = {
  0: s.gap0,
  4: s.gap4,
  8: s.gap8,
  12: s.gap12,
  16: s.gap16,
  20: s.gap20,
  24: s.gap24,
  32: s.gap32,
};

export type FlexProps = Omit<BoxProps<'div'>, 'as'> & {
  direction?: FlexDirection;
  align?: FlexAlign;
  justify?: FlexJustify;
  gap?: FlexGap;
  wrap?: boolean;
  inline?: boolean;
};

/**
 * Flex-контейнер на основе Box.
 */
export function Flex({
  className,
  direction = 'row',
  align,
  justify,
  gap,
  wrap = false,
  inline = false,
  ...props
}: FlexProps) {
  return (
    <Box
      as="div"
      className={cx(
        s.flex,
        directionClass[direction],
        align && alignClass[align],
        justify && justifyClass[justify],
        gap !== undefined && gapClass[gap],
        wrap && s.flexWrap,
        inline && s.inlineFlex,
        className,
      )}
      {...props}
    />
  );
}

Flex.displayName = 'Flex';
