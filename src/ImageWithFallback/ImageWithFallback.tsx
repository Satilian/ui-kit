import React, { useState } from 'react';
import { cx } from 'class-variance-authority';
import s from './ImageWithFallback.module.css';

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Rya2Utd2lkdGg9IjMuNyI+PHJlY3QgeD0iMTYiIHk9IjE2IiB3aWR0aD0iNTYiIGhlaWdodD0iNTYiIHJ4PSI2Ii8+PHBhdGggZD0ibTE2IDU4IDE2LTE4IDMyIDMyIi8+PGNpcmNsZSBjeD0iNTMiIGN5PSIzNSIgcj0iNyIvPjwvc3ZnPgoK';

export interface ImageWithFallbackProps extends React.ComponentProps<'img'> {
  src: string;
}

/** Картинка с фолбэком при ошибке загрузки. */
export function ImageWithFallback({
  src,
  alt,
  className,
  style,
  onError,
  ...props
}: ImageWithFallbackProps) {
  const [failedSource, setFailedSource] = useState<string>();
  return (
    <img
      {...props}
      src={failedSource === src ? ERROR_IMG_SRC : src}
      alt={alt}
      className={cx(failedSource === src && s.fallbackWrapper, className)}
      style={style}
      onError={(event) => {
        setFailedSource(src);
        onError?.(event);
      }}
    />
  );
}
