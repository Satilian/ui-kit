import type { ComponentProps } from 'react';
import { Input } from '../input';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface ColorPickerProps extends Omit<
  ComponentProps<'input'>,
  'type'
> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (color: string) => void;
}
export function ColorPicker({
  onChange,
  onValueChange,
  className,
  ...props
}: ColorPickerProps) {
  return (
    <Input
      {...props}
      type="color"
      className={cx(s.root, className)}
      onChange={(event) => {
        onChange?.(event);
        if (!event.defaultPrevented) onValueChange?.(event.currentTarget.value);
      }}
    />
  );
}
