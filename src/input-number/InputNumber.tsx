import type { ComponentProps } from 'react';
import { Input } from '../input';
export interface InputNumberProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'defaultValue'
> {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
}
export function InputNumber({
  value,
  defaultValue,
  onChange,
  onValueChange,
  ...props
}: InputNumberProps) {
  return (
    <Input
      {...props}
      type="number"
      value={value === undefined ? undefined : (value ?? '')}
      defaultValue={defaultValue ?? undefined}
      onChange={(event) => {
        onChange?.(event);
        if (!event.defaultPrevented)
          onValueChange?.(
            Number.isNaN(event.currentTarget.valueAsNumber)
              ? null
              : event.currentTarget.valueAsNumber,
          );
      }}
    />
  );
}
