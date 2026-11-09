import { useState, type ComponentProps, type ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './avatar.module.css';
export interface AvatarProps extends ComponentProps<'span'> {
  src?: string;
  alt: string;
  fallback?: ReactNode;
  size?: 'sm' | 'default' | 'lg';
  shape?: 'circle' | 'square';
  imageProps?: Omit<ComponentProps<'img'>, 'src' | 'alt'>;
}
export function Avatar({
  src,
  alt,
  fallback,
  size = 'default',
  shape = 'circle',
  imageProps,
  className,
  children,
  ...props
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = Boolean(src && src !== failedSrc);
  return (
    <span
      {...props}
      role="img"
      aria-label={alt}
      className={cx(s.avatar, className)}
      data-size={size}
      data-shape={shape}
    >
      {showImage ? (
        <img
          {...imageProps}
          src={src}
          alt=""
          onError={(event) => {
            setFailedSrc(src);
            imageProps?.onError?.(event);
          }}
        />
      ) : (
        <span aria-hidden="true">
          {fallback ??
            children ??
            alt
              .trim()
              .split(/\s+/)
              .slice(0, 2)
              .map((word) => word[0])
              .join('')
              .toLocaleUpperCase()}
        </span>
      )}
    </span>
  );
}
