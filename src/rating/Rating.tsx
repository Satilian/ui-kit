import type { ReactNode } from 'react';
import { RadioGroup, type RadioGroupProps } from '../radio';
export interface RatingProps extends Omit<
  RadioGroupProps,
  'options' | 'value' | 'defaultValue' | 'onValueChange'
> {
  max?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  icon?: ReactNode;
}
export function Rating({
  max = 5,
  value,
  defaultValue,
  onValueChange,
  icon,
  ...props
}: RatingProps) {
  const count = Number.isFinite(max) ? Math.max(1, Math.floor(max)) : 5;
  return (
    <RadioGroup
      orientation="horizontal"
      {...props}
      value={value === undefined ? undefined : String(value)}
      defaultValue={
        defaultValue === undefined ? undefined : String(defaultValue)
      }
      onValueChange={(next) => onValueChange?.(Number(next))}
      options={Array.from({ length: count }, (_, index) => ({
        value: String(index + 1),
        label: (
          <span>
            {icon}
            <span>{index + 1}</span>
          </span>
        ),
      }))}
    />
  );
}
