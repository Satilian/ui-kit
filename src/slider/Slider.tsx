import type { ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface SliderProps extends Omit<ComponentProps<'input'>, 'type'> {
  onValueChange?: (value: number) => void;
}
export function Slider({
  className,
  onChange,
  onValueChange,
  ...props
}: SliderProps) {
  return (
    <input
      {...props}
      type="range"
      className={cx(s.root, className)}
      onChange={(event) => {
        onChange?.(event);
        if (!event.defaultPrevented)
          onValueChange?.(event.currentTarget.valueAsNumber);
      }}
    />
  );
}
