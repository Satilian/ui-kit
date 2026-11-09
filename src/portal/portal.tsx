import type { PropsWithChildren } from 'react';
import { createPortal } from 'react-dom';
import { useIsClient } from '../hooks';
export function Portal({ children }: PropsWithChildren) {
  const isClient = useIsClient();
  return isClient ? createPortal(children, document.body) : null;
}
