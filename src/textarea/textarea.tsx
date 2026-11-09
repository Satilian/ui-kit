import { cx } from 'class-variance-authority';
import s from './textarea.module.css';

/** Базовый textarea ui-kit. */
function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cx(s.textarea, className)}
      {...props}
    />
  );
}

export { Textarea };
