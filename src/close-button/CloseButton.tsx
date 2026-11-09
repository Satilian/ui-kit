import { X } from 'lucide-react';
import { IconButton, type IconButtonProps } from '../icon-button';
export type CloseButtonProps = Omit<
  IconButtonProps,
  'children' | 'aria-label'
> & { 'aria-label'?: string };
export function CloseButton({
  'aria-label': label = '\u0417\u0430\u043a\u0440\u044b\u0442\u044c',
  ...props
}: CloseButtonProps) {
  return (
    <IconButton variant="ghost" {...props} aria-label={label}>
      <X aria-hidden="true" size={16} />
    </IconButton>
  );
}
