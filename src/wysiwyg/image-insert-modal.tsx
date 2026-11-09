import { Modal } from '../modal/modal';
import { Button } from '../button/Button';
import { Input } from '../input';
import { ImageWithFallback } from '../ImageWithFallback';
import { useId, useState } from 'react';
import styles from './image-insert-modal.module.css';

type Props = {
  open: boolean;
  onClose: () => void;
  onInsert: (url: string, width?: string) => void;
  initialUrl?: string;
};

export const ImageInsertModal = ({
  open,
  onClose,
  onInsert,
  initialUrl,
}: Props) => {
  const [url, setUrl] = useState(initialUrl || '');
  const [width, setWidth] = useState<string>('100%');

  const urlId = useId();

  const handleInsert = () => {
    if (!url) return;
    onInsert(url, width);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="m"
      position="center"
      classWrapper={styles.modalWrapper}
    >
      <h3 className={styles.header}>Вставить изображение</h3>

      <div className={styles.form}>
        <label htmlFor={urlId} className={styles.label}>
          URL
        </label>
        <Input
          id={urlId}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://... | /images/..."
        />

        <label className={styles.label}>Ширина</label>
        <div className={styles.presets} role="list">
          {['25%', '50%', '75%', '100%'].map((p) => {
            const active = width === p;
            const cls = `${styles.presetButton}${active ? ' ' + styles.presetActive : ''}`;
            return (
              <Button
                key={p}
                size="sm"
                variant={active ? 'default' : 'ghost'}
                onClick={() => setWidth(p)}
                className={cls}
                aria-pressed={active}
              >
                {p}
              </Button>
            );
          })}
        </div>

        <div className={styles.actions}>
          <Button variant="outline" onClick={onClose} size="sm">
            Отмена
          </Button>
          <Button onClick={handleInsert} size="sm">
            Вставить
          </Button>
        </div>
      </div>

      {url ? (
        <div className={styles.previewRoot}>
          <div className={styles.previewLabel}>Предпросмотр</div>
          <div className={styles.previewBox}>
            {(() => {
              const previewStyle = {
                ['--preview-width' as unknown as string]: width,
              } as React.CSSProperties & Record<string, string>;
              return (
                <div style={previewStyle}>
                  <ImageWithFallback
                    className={styles.previewImg}
                    src={url}
                    alt="preview"
                  />
                </div>
              );
            })()}
          </div>
        </div>
      ) : null}
    </Modal>
  );
};

export default ImageInsertModal;
