import type { ComponentProps } from 'react';
import { Input } from '../input';
export interface InputOtpProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'maxLength' | 'size' | 'pattern'
> {
  length?: number;
  onValueChange?: (value: string) => void;
}
export function InputOtp({
  length = 6,
  onChange,
  onValueChange,
  ...props
}: InputOtpProps) {
  const count = Number.isFinite(length) ? Math.max(1, Math.floor(length)) : 6;
  return (
    <Input
      inputMode="numeric"
      autoComplete="one-time-code"
      {...props}
      type="text"
      pattern={'[0-9]{' + count + '}'}
      onChange={(event) => {
        event.currentTarget.value = event.currentTarget.value
          .replace(/[^0-9]/g, '')
          .slice(0, count);
        onChange?.(event);
        if (!event.defaultPrevented) onValueChange?.(event.currentTarget.value);
      }}
    />
  );
}
