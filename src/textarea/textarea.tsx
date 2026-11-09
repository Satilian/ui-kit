import { cx } from 'class-variance-authority';
import s from './textarea.module.css';

/** Базовый textarea ui-kit. */
export interface TextareaProps extends React.ComponentProps<'textarea'> {
  autoSize?: boolean;
  minRows?: number;
  maxRows?: number;
}
function Textarea({
  className,
  autoSize = false,
  minRows = 2,
  maxRows,
  style,
  ...props
}: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      data-autosize={autoSize || undefined}
      style={{
        ...(autoSize
          ? {
              minHeight: Math.max(1, minRows) * 1.5 + 'em',
              maxHeight:
                maxRows === undefined
                  ? undefined
                  : Math.max(minRows, maxRows) * 1.5 + 'em',
            }
          : {}),
        ...style,
      }}
      className={cx(s.textarea, className)}
      {...props}
    />
  );
}

export { Textarea };
