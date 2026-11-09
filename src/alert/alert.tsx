import { cva, type VariantProps } from 'class-variance-authority';
import s from './alert.module.css';

const alertVariants = cva(s.alert, {
  variants: {
    variant: {
      info: '',
      success: '',
      error: '',
      warning: '',
    },
  },
  defaultVariants: {
    variant: 'info',
  },
});

export type AlertVariant = VariantProps<typeof alertVariants>['variant'];

export interface AlertProps extends React.ComponentProps<'div'> {
  variant?: AlertVariant;
}

function Alert({ className, variant = 'info', ...props }: AlertProps) {
  return (
    <div
      className={alertVariants({ variant, className })}
      data-variant={variant}
      role="status"
      {...props}
    />
  );
}

export { Alert };
