import { createContext } from 'react';
import type { NotificationProps } from '../notification';
export interface ToastOptions extends Omit<
  NotificationProps,
  'open' | 'defaultOpen' | 'onOpenChange' | 'ref'
> {
  id?: string;
  kind?: 'toast' | 'notification';
}
export interface ToastApi {
  notify: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}
export const ToastContext = createContext<ToastApi | null>(null);
