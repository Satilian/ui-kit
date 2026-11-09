import { Button, type ButtonProps } from '../button/Button';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface FloatButtonProps extends Omit<
  ButtonProps,
  'asChild' | 'size'
> {
  'aria-label': string;
  placement?: 'bottom-left' | 'bottom-right';
}
export function FloatButton({
  placement = 'bottom-right',
  className,
  ...props
}: FloatButtonProps) {
  return (
    <Button
      {...props}
      size="icon"
      className={cx(s.root, className)}
      data-placement={placement}
    />
  );
}
