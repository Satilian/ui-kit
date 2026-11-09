import { Button, type ButtonProps } from '../button/Button';
export type IconButtonProps = Omit<ButtonProps, 'size' | 'asChild'> & {
  'aria-label': string;
};
export function IconButton(props: IconButtonProps) {
  return <Button {...props} size="icon" />;
}
