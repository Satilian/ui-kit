import type { ComponentProps } from 'react';
export interface IconProps extends ComponentProps<'svg'> {
  name: string;
  size?: number;
  spriteUrl?: string;
}
export function Icon({ name, size = 16, spriteUrl = '', ...props }: IconProps) {
  return (
    <svg width={size} height={size} aria-hidden="true" {...props}>
      <use href={`${spriteUrl}#icon-${name}`} />
    </svg>
  );
}
