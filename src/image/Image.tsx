import { Maximize2 } from 'lucide-react';
import { useState, type ComponentProps } from 'react';
import { cx } from 'class-variance-authority';
import { ImageWithFallback } from '../ImageWithFallback';
import { Modal } from '../modal';
import { CloseButton } from '../close-button';
import s from './image.module.css';
export interface ImageProps extends Omit<ComponentProps<'img'>, 'src' | 'alt'> {
  src: string;
  alt: string;
  preview?: boolean;
  previewSrc?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  previewLabel?: string;
  closeLabel?: string;
}
export function Image({
  src,
  alt,
  preview = true,
  previewSrc,
  open,
  defaultOpen = false,
  onOpenChange,
  previewLabel = 'Open image',
  closeLabel = 'Close image',
  className,
  ...props
}: ImageProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const changeOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };
  return (
    <>
      <span className={s.root}>
        <ImageWithFallback
          {...props}
          src={src}
          alt={alt}
          className={cx(s.image, className)}
        />
        {preview && (
          <button
            type="button"
            className={s.trigger}
            aria-label={previewLabel}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            onClick={() => changeOpen(true)}
          >
            <Maximize2 aria-hidden="true" size={16} />
          </button>
        )}
      </span>
      {preview && (
        <Modal
          open={isOpen}
          onClose={() => changeOpen(false)}
          aria-label={alt || previewLabel}
          size="xl"
        >
          <div className={s.toolbar}>
            <CloseButton
              aria-label={closeLabel}
              onClick={() => changeOpen(false)}
            />
          </div>
          <ImageWithFallback
            src={previewSrc ?? src}
            alt={alt}
            className={s.preview}
          />
        </Modal>
      )}
    </>
  );
}
