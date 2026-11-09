import { cx } from 'class-variance-authority';
import s from './input.module.css';

/** Базовый input ui-kit. */
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cx(s.input, className)}
      {...props}
    />
  );
}

export { Input };
