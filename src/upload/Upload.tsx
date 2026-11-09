import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { cx } from 'class-variance-authority';
import { Button } from '../button/Button';
import { Progress } from '../progress';
import { useFormReset } from '../hooks/use-form-reset';
import { acceptsFile, sameFile } from './file-utils';
import s from './styles.module.css';
export interface UploadItem {
  id: string;
  name: string;
  file?: File;
  status?: 'ready' | 'uploading' | 'done' | 'error';
  progress?: number;
  error?: string;
}
export interface UploadRejection {
  file: File;
  reason: 'type' | 'size' | 'count' | 'duplicate';
}
type ActionKind = 'upload' | 'cancel' | 'retry';
type UploadAction = (item: UploadItem) => void | Promise<void>;
export interface UploadProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'multiple'
> {
  value?: UploadItem[];
  defaultValue?: UploadItem[];
  onValueChange?: (items: UploadItem[]) => void;
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number;
  onReject?: (rejections: UploadRejection[]) => void;
  onUpload?: UploadAction;
  onCancelUpload?: UploadAction;
  onRetry?: UploadAction;
  onRemove?: (item: UploadItem) => boolean | void;
  label?: string;
  dropText?: string;
  error?: ReactNode;
}
export function Upload({
  value,
  defaultValue = [],
  onValueChange,
  multiple = true,
  maxFiles,
  maxSize,
  onReject,
  onUpload,
  onCancelUpload,
  onRetry,
  onRemove,
  label = 'Choose files',
  dropText = 'Drop files here',
  error,
  accept,
  disabled,
  id: providedId,
  ref,
  className,
  ...props
}: UploadProps) {
  const [internal, setInternal] = useState(defaultValue);
  const items = value ?? internal;
  const [rejections, setRejections] = useState<UploadRejection[]>([]);
  const [dragging, setDragging] = useState(false);
  const [actionErrors, setActionErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState<Record<string, ActionKind[]>>({});
  const inputRef = useRef<HTMLInputElement>(null);
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const sequence = useRef(0);
  const syncFiles = (next: UploadItem[]) => {
    const input = inputRef.current;
    if (!input) return;
    const transfer = new DataTransfer();
    next.forEach((item) => {
      if (item.file) transfer.items.add(item.file);
    });
    input.files = transfer.files;
  };
  useEffect(() => {
    syncFiles(items);
  }, [items]);
  const change = (next: UploadItem[]) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    syncFiles(value === undefined ? next : items);
  };
  const addFiles = (files: File[]) => {
    if (disabled) return;
    const base = multiple ? items : [];
    const added: UploadItem[] = [];
    const rejected: UploadRejection[] = [];
    const countLimit =
      maxFiles === undefined || !Number.isFinite(maxFiles)
        ? Infinity
        : Math.max(0, Math.floor(maxFiles));
    const sizeLimit =
      maxSize === undefined || !Number.isFinite(maxSize)
        ? Infinity
        : Math.max(0, maxSize);
    for (const file of files) {
      let reason: UploadRejection['reason'] | undefined;
      if (!acceptsFile(file, accept)) reason = 'type';
      else if (file.size > sizeLimit) reason = 'size';
      else if (
        [...base, ...added].some(
          (item) => item.file && sameFile(item.file, file),
        )
      )
        reason = 'duplicate';
      else if (
        base.length + added.length >= countLimit ||
        (!multiple && added.length >= 1)
      )
        reason = 'count';
      if (reason) rejected.push({ file, reason });
      else
        added.push({
          id: generatedId + '-' + sequence.current++,
          name: file.name,
          file,
          status: 'ready',
        });
    }
    setRejections(rejected);
    if (rejected.length) onReject?.(rejected);
    if (added.length) change([...base, ...added]);
    else syncFiles(items);
  };
  const remove = (item: UploadItem) => {
    if (
      disabled ||
      (pending[item.id]?.length ?? 0) > 0 ||
      item.status === 'uploading' ||
      onRemove?.(item) === false
    )
      return;
    setActionErrors((previous) =>
      Object.fromEntries(
        Object.entries(previous).filter(([key]) => key !== item.id),
      ),
    );
    change(items.filter((entry) => entry.id !== item.id));
  };
  const invoke = async (
    callback: UploadAction,
    item: UploadItem,
    kind: ActionKind,
  ) => {
    if (disabled || pending[item.id]?.includes(kind)) return;
    setPending((previous) => ({
      ...previous,
      [item.id]: [...(previous[item.id] ?? []), kind],
    }));
    setActionErrors((previous) => ({ ...previous, [item.id]: '' }));
    try {
      await callback(item);
    } catch (cause) {
      setActionErrors((previous) => ({
        ...previous,
        [item.id]:
          cause instanceof Error
            ? cause.message
            : 'Unable to complete file action',
      }));
    } finally {
      setPending((previous) => {
        const next = { ...previous };
        const remaining = (next[item.id] ?? []).filter(
          (action) => action !== kind,
        );
        if (remaining.length) next[item.id] = remaining;
        else delete next[item.id];
        return next;
      });
    }
  };
  useFormReset(
    inputRef,
    () => {
      if (value === undefined) setInternal(defaultValue);
      setRejections([]);
      setActionErrors({});
      syncFiles(value === undefined ? defaultValue : items);
    },
    props.form,
  );
  return (
    <div className={s.root}>
      <div
        className={cx(s.dropzone, dragging && s.dragging)}
        aria-disabled={disabled || undefined}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={(event) => {
          if (
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget)
          )
            setDragging(false);
        }}
        onDrop={(event) => {
          const cancelled = event.defaultPrevented;
          event.preventDefault();
          setDragging(false);
          if (!cancelled && !disabled)
            addFiles(Array.from(event.dataTransfer.files));
        }}
      >
        <label htmlFor={id}>{label}</label>
        <span>{dropText}</span>
        <input
          {...props}
          ref={(element) => {
            inputRef.current = element;
            if (typeof ref === 'function') return ref(element);
            if (ref) ref.current = element;
          }}
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className={cx(s.input, className)}
          onChange={(event) =>
            addFiles(Array.from(event.currentTarget.files ?? []))
          }
        />
      </div>
      {error && <div role="alert">{error}</div>}
      {rejections.length > 0 && (
        <ul role="alert" className={s.errors}>
          {rejections.map((rejection, index) => (
            <li key={index}>
              {rejection.file.name}: {rejection.reason}
            </li>
          ))}
        </ul>
      )}
      <ul className={s.files}>
        {items.map((item) => (
          <li key={item.id} className={s.item}>
            <div className={s.info}>
              <span>{item.name}</span>
              <span className={s.status}>{item.status ?? 'ready'}</span>
              {item.status === 'uploading' && (
                <Progress label={'Upload ' + item.name} value={item.progress} />
              )}
              <span
                role={item.error || actionErrors[item.id] ? 'alert' : undefined}
              >
                {item.error || actionErrors[item.id]}
              </span>
            </div>
            <div className={s.actions}>
              {(!item.status || item.status === 'ready') && onUpload && (
                <Button
                  loading={pending[item.id]?.includes('upload')}
                  disabled={disabled}
                  onClick={() => {
                    void invoke(onUpload, item, 'upload');
                  }}
                >
                  Upload {item.name}
                </Button>
              )}
              {item.status === 'uploading' && onCancelUpload && (
                <Button
                  disabled={disabled || pending[item.id]?.includes('cancel')}
                  onClick={() => {
                    void invoke(onCancelUpload, item, 'cancel');
                  }}
                >
                  Cancel {item.name}
                </Button>
              )}
              {item.status === 'error' && (onRetry || onUpload) && (
                <Button
                  loading={(pending[item.id]?.length ?? 0) > 0}
                  disabled={disabled}
                  onClick={() => {
                    const retry = onRetry ?? onUpload;
                    if (retry) void invoke(retry, item, 'retry');
                  }}
                >
                  Retry {item.name}
                </Button>
              )}
              <Button
                variant="ghost"
                disabled={
                  disabled ||
                  (pending[item.id]?.length ?? 0) > 0 ||
                  item.status === 'uploading'
                }
                aria-label={'Remove ' + item.name}
                onClick={() => remove(item)}
              >
                Remove
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
