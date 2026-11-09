import { cx } from 'class-variance-authority';
import { Box, type BoxProps } from './box';
import s from './box.module.css';

type DivDisplay = 'block' | 'inline' | 'inlineBlock';
type DivOverflow = 'visible' | 'hidden' | 'auto';

const displayClass: Record<DivDisplay, string> = {
  block: s.divBlock,
  inline: s.divInline,
  inlineBlock: s.divInlineBlock,
};

const overflowClass: Record<DivOverflow, string> = {
  visible: s.overflowVisible,
  hidden: s.overflowHidden,
  auto: s.overflowAuto,
};

export type DivProps = Omit<BoxProps<'div'>, 'as'> & {
  display?: DivDisplay;
  overflow?: DivOverflow;
  fullWidth?: boolean;
  truncate?: boolean;
};

/**
 * Базовый block-контейнер на основе Box.
 */
export function Div({
  className,
  display = 'block',
  overflow,
  fullWidth = false,
  truncate = false,
  ...props
}: DivProps) {
  return (
    <Box
      as="div"
      className={cx(
        s.div,
        displayClass[display],
        overflow && overflowClass[overflow],
        fullWidth && s.fullWidth,
        truncate && s.truncate,
        className,
      )}
      {...props}
    />
  );
}

Div.displayName = 'Div';
