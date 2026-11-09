import { useId, type ComponentProps, type ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface RadioProps extends Omit<ComponentProps<'input'>, 'type'> {
  label?: ReactNode;
}
export function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label className={cx(s.radio, className)}>
      <input {...props} type="radio" />
      {label && <span>{label}</span>}
    </label>
  );
}
export interface RadioOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}
export interface RadioGroupProps extends Omit<
  ComponentProps<'fieldset'>,
  'onChange' | 'defaultValue'
> {
  options: RadioOption[];
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: ReactNode;
  required?: boolean;
  orientation?: 'horizontal' | 'vertical';
}
export function RadioGroup({
  options,
  name,
  value,
  defaultValue,
  onValueChange,
  label,
  required,
  orientation = 'vertical',
  className,
  ...props
}: RadioGroupProps) {
  const id = useId();
  return (
    <fieldset
      {...props}
      className={cx(s.group, className)}
      data-orientation={orientation}
    >
      {label && <legend>{label}</legend>}
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name ?? id}
          value={option.value}
          label={option.label}
          disabled={option.disabled}
          required={required}
          checked={value === undefined ? undefined : value === option.value}
          defaultChecked={
            value === undefined ? defaultValue === option.value : undefined
          }
          onChange={(event) => {
            if (event.target.checked) onValueChange?.(option.value);
          }}
        />
      ))}
    </fieldset>
  );
}
