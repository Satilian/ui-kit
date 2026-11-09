import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Toast } from './Toast';
import { ToastContext, type ToastOptions } from './context';
import { Notification } from '../notification';
import { Portal } from '../portal/portal';
import s from './toast.module.css';
export interface ToastProviderProps {
  children: ReactNode;
  maxVisible?: number;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  label?: string;
}
export function ToastProvider({
  children,
  maxVisible = 5,
  position = 'top-right',
  label = 'Notifications',
}: ToastProviderProps) {
  const [items, setItems] = useState<(ToastOptions & { id: string })[]>([]);
  const prefix = useId();
  const next = useRef(0);
  const notify = useCallback(
    (options: ToastOptions) => {
      const id = options.id ?? prefix + '-' + next.current++;
      setItems((previous) =>
        previous.some((item) => item.id === id)
          ? previous.map((item) => (item.id === id ? { ...options, id } : item))
          : [...previous, { ...options, id }],
      );
      return id;
    },
    [prefix],
  );
  const dismiss = useCallback(
    (id: string) =>
      setItems((previous) => previous.filter((item) => item.id !== id)),
    [],
  );
  const clear = useCallback(() => setItems([]), []);
  const api = useMemo(
    () => ({ notify, dismiss, clear }),
    [notify, dismiss, clear],
  );
  const limit = Number.isFinite(maxVisible)
    ? Math.max(1, Math.floor(maxVisible))
    : 5;
  return (
    <ToastContext.Provider value={api}>
      {children}
      <Portal>
        <ol aria-label={label} className={s.viewport} data-position={position}>
          {items.slice(0, limit).map(({ id, kind, ...item }) => (
            <li key={id}>
              {kind === 'notification' ? (
                <Notification
                  {...item}
                  open
                  onOpenChange={(active) => {
                    if (!active) dismiss(id);
                  }}
                />
              ) : (
                <Toast
                  {...item}
                  open
                  onOpenChange={(active) => {
                    if (!active) dismiss(id);
                  }}
                />
              )}
            </li>
          ))}
        </ol>
      </Portal>
    </ToastContext.Provider>
  );
}
