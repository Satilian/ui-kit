import { cx } from 'class-variance-authority';
import { Trash2 } from 'lucide-react';
import { forwardRef, useEffect, useId, useState } from 'react';
import { ImageWithFallback } from '../ImageWithFallback';
import { Button } from '../button/Button';
import s from './image-upload.module.css';

export type ImageUploadValue = Array<File | string>;

export interface ImageUploadProps extends Omit<
  React.ComponentProps<'input'>,
  'type' | 'value' | 'accept' | 'multiple' | 'onChange'
> {
  value?: ImageUploadValue;
  onValueChange?: (value: ImageUploadValue) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  emptyText?: string;
  chooseText?: string;
}

/**
 * Компонент загрузки изображений с превью.
 * Подходит для react-hook-form через Controller: value + onValueChange.
 */
export const ImageUpload = forwardRef<HTMLInputElement, ImageUploadProps>(
  function ImageUpload(
    {
      className,
      value = [],
      onValueChange,
      accept = 'image/*',
      multiple = true,
      maxFiles,
      disabled,
      emptyText = 'Перетащите изображения сюда или выберите файлы',
      chooseText = 'Выбрать изображения',
      id,
      name,
      onBlur,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const previews = value.map((item, index) => ({
      key:
        typeof item === 'string'
          ? item + index
          : item.name + item.lastModified + index,
      item,
      name:
        typeof item === 'string'
          ? (item.split('/').pop() ?? 'image')
          : item.name,
    }));

    const normalizeNextValue = (selected: File[]) => {
      const base = multiple ? value : [];
      let next = [...base, ...selected] as ImageUploadValue;

      if (!multiple && next.length > 1) {
        next = [next[next.length - 1]];
      }

      if (typeof maxFiles === 'number' && maxFiles > 0) {
        next = next.slice(0, maxFiles);
      }

      return next;
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files ?? []);

      if (files.length === 0) {
        return;
      }

      onValueChange?.(normalizeNextValue(files));

      // Нужен сброс, чтобы можно было выбрать тот же файл повторно.
      event.target.value = '';
    };

    const handleRemove = (index: number) => {
      onValueChange?.(value.filter((_, itemIndex) => itemIndex !== index));
    };

    return (
      <div className={cx(s.root, className)} data-slot="image-upload">
        {(!maxFiles || previews.length < maxFiles) && (
          <>
            <label
              className={cx(s.dropzone, disabled && s.disabled)}
              htmlFor={inputId}
            >
              <span className={s.emptyText}>{emptyText}</span>
              <span className={s.chooseButton}>{chooseText}</span>
            </label>

            <input
              {...props}
              ref={ref}
              id={inputId}
              name={name}
              type="file"
              className={s.input}
              accept={accept}
              multiple={multiple}
              disabled={disabled}
              onBlur={onBlur}
              onChange={handleChange}
            />
          </>
        )}

        {previews.length > 0 && (
          <div className={s.grid}>
            {previews.map((preview, index) => (
              <div className={s.item} key={preview.key}>
                <ImagePreview item={preview.item} name={preview.name} />
                <Button
                  variant="outline"
                  onClick={() => handleRemove(index)}
                  disabled={disabled}
                  aria-label={`Удалить ${preview.name}`}
                  iconLeft={<Trash2 />}
                >
                  Удалить
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  },
);

function ImagePreview({ item, name }: { item: File | string; name: string }) {
  const [objectUrl, setObjectUrl] = useState<string>();
  useEffect(() => {
    if (typeof item === 'string') return;
    const url = URL.createObjectURL(item);
    // The preview URL is an external resource owned by this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [item]);
  const src = typeof item === 'string' ? item : objectUrl;
  return src ? (
    <ImageWithFallback className={s.image} src={src} alt={name} />
  ) : null;
}
