import { forwardRef, useCallback, useEffect, useRef } from 'react';
import { cx } from 'class-variance-authority';
import s from './checkbox.module.css';

export interface CheckboxProps extends Omit<
  React.ComponentProps<'input'>,
  'type'
> {
  indeterminate?: boolean;
  label?: string | null;
  labelPosition?: 'left' | 'right';
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    { className, indeterminate, label, labelPosition = 'right', ...props },
    ref,
  ) => {
    const internalRef = useRef<HTMLInputElement | null>(null);

    const setRefs = useCallback(
      (node: HTMLInputElement | null) => {
        internalRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = Boolean(indeterminate);
      }
    }, [indeterminate]);

    return (
      <label className={cx(s.root, className)}>
        {labelPosition === 'left' && label && (
          <span className={s.label}>{label}</span>
        )}
        <input ref={setRefs} type="checkbox" className={s.input} {...props} />
        {labelPosition === 'right' && label && (
          <span className={s.label}>{label}</span>
        )}
      </label>
    );
  },
);

Checkbox.displayName = 'Checkbox';

export { Checkbox };
