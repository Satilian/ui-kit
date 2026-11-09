import { useId, useState, type ReactNode } from 'react';
import { Modal, type ModalProps } from '../modal';
import { CloseButton } from '../close-button';
import s from './styles.module.css';
export interface DrawerProps extends Omit<
  ModalProps,
  'open' | 'onClose' | 'position' | 'title'
> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: 'left' | 'right' | 'top' | 'bottom';
  title?: ReactNode;
  closeLabel?: string;
}
export function Drawer({
  open,
  defaultOpen = false,
  onOpenChange,
  placement = 'right',
  title,
  closeLabel = 'Close drawer',
  children,
  ...props
}: DrawerProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const id = useId();
  const active = open ?? internalOpen;
  const close = () => {
    if (open === undefined) setInternalOpen(false);
    onOpenChange?.(false);
  };
  return (
    <Modal
      aria-labelledby={title ? id : undefined}
      {...props}
      open={active}
      onClose={close}
      position={placement}
    >
      <div className={s.header}>
        {title && <h2 id={id}>{title}</h2>}
        <CloseButton aria-label={closeLabel} onClick={close} />
      </div>
      {children}
    </Modal>
  );
}
