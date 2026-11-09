import {
  cloneElement,
  useId,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export type FormProps = ComponentProps<'form'>;
export function Form({ className, ...props }: FormProps) {
  return <form {...props} className={cx(s.form, className)} />;
}
type ControlProps = {
  id?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false';
  required?: boolean;
};
export interface FormGroupProps extends Omit<
  ComponentProps<'div'>,
  'children'
> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  children: ReactElement<ControlProps>;
}
export function FormGroup({
  label,
  hint,
  error,
  required,
  children,
  className,
  ...props
}: FormGroupProps) {
  const generated = useId();
  const id = children.props.id ?? generated;
  const messageId = generated + '-message';
  const message = error ?? hint;
  const describedBy =
    [children.props['aria-describedby'], message ? messageId : undefined]
      .filter(Boolean)
      .join(' ') || undefined;
  return (
    <div {...props} className={cx(s.group, className)}>
      {label && (
        <label htmlFor={id}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      {cloneElement(children, {
        id,
        required: required ?? children.props.required,
        'aria-invalid': error ? true : children.props['aria-invalid'],
        'aria-describedby': describedBy,
      })}
      {message && (
        <div
          id={messageId}
          className={s.message}
          data-error={Boolean(error) || undefined}
        >
          {message}
        </div>
      )}
    </div>
  );
}
