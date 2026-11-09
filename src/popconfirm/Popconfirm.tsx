import { useId, useState, type ReactElement, type ReactNode } from 'react';
import { Popover } from '../popover';
import { Button } from '../button/Button';
import s from './styles.module.css';
export interface PopconfirmProps {
  trigger: ReactElement;
  title: ReactNode;
  description?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  onError?: (error: unknown) => void;
  confirmText?: string;
  cancelText?: string;
  errorText?: string;
}
export function Popconfirm({
  trigger,
  title,
  description,
  open,
  defaultOpen = false,
  onOpenChange,
  onConfirm,
  onCancel,
  onError,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  errorText = 'Unable to complete action',
}: PopconfirmProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const id = useId();
  const change = (next: boolean) => {
    if (pending && !next) return;
    if (open === undefined) setInternalOpen(next);
    if (next) setError(false);
    onOpenChange?.(next);
  };
  const confirm = async () => {
    if (pending) return;
    setError(false);
    setPending(true);
    try {
      await onConfirm?.();
      if (open === undefined) setInternalOpen(false);
      onOpenChange?.(false);
    } catch (cause) {
      setError(true);
      onError?.(cause);
    } finally {
      setPending(false);
    }
  };
  return (
    <Popover
      trigger={trigger}
      open={open ?? internalOpen}
      onOpenChange={({ open: next }) => change(next)}
      positioning={{ strategy: 'fixed', placement: 'bottom-start' }}
      aria-labelledby={id}
      initialFocus="first"
    >
      <div className={s.root} aria-busy={pending}>
        <h3 id={id}>{title}</h3>
        {description && <p>{description}</p>}
        {error && <p role="alert">{errorText}</p>}
        <div className={s.actions}>
          <Button
            variant="outline"
            disabled={pending}
            onClick={() => {
              onCancel?.();
              change(false);
            }}
          >
            {cancelText}
          </Button>
          <Button
            loading={pending}
            onClick={() => {
              void confirm();
            }}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Popover>
  );
}
