import { cx } from 'class-variance-authority';
import s from './form-field.module.css';

export interface FormFieldProps extends React.ComponentProps<'div'> {
  label?: string;
  labelFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

function FormField({
  className,
  label,
  labelFor,
  hint,
  error,
  required,
  children,
  ...props
}: FormFieldProps) {
  return (
    <div className={cx(s.field, className)} {...props}>
      {label && (
        <label className={s.label} htmlFor={labelFor}>
          {label}
          {required && <span className={s.required}>*</span>}
        </label>
      )}
      <div className={s.control}>{children}</div>
      {error ? (
        <div className={cx(s.message, s.error)}>{error}</div>
      ) : hint ? (
        <div className={s.message}>{hint}</div>
      ) : null}
    </div>
  );
}

export { FormField };
