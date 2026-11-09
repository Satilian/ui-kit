import { forwardRef } from 'react';
import { cx } from 'class-variance-authority';
import s from './switch.module.css';

type SwitchProps = Omit<React.ComponentProps<'input'>, 'type'>;

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, ...props }, ref) => {
    return (
      <label className={cx(s.root, className)}>
        <input ref={ref} type="checkbox" className={s.input} {...props} />
        <span className={s.track}>
          <span className={s.thumb} />
        </span>
      </label>
    );
  },
);

Switch.displayName = 'Switch';

export { Switch };
