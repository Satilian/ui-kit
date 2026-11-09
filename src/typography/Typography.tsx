import s from './styles.module.css';
import type { ComponentProps } from 'react';
export type TypographyProps = ComponentProps<'p'> & {
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  muted?: boolean;
};
export function Typography({
  as: Tag = 'p',
  muted = false,
  className,
  ...props
}: TypographyProps) {
  return (
    <Tag
      className={[s.root, className].filter(Boolean).join(' ')}
      data-muted={muted || undefined}
      {...props}
    />
  );
}
