import { useState } from 'react';
import { Button, type ButtonProps } from '../button/Button';
export interface ToggleButtonProps extends Omit<
  ButtonProps,
  'asChild' | 'type' | 'aria-pressed'
> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}
export function ToggleButton({
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  ...props
}: ToggleButtonProps) {
  const [internal, setInternal] = useState(defaultPressed);
  const active = pressed ?? internal;
  return (
    <Button
      variant={active ? 'default' : 'outline'}
      {...props}
      type="button"
      aria-pressed={active}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (pressed === undefined) setInternal(!active);
        onPressedChange?.(!active);
      }}
    />
  );
}
