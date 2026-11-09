import { useId, type ComponentProps, type ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import s from './styles.module.css';
export interface ToggleOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}
type Selection =
  | {
      multiple?: false;
      value?: string;
      defaultValue?: string;
      onValueChange?: (value: string) => void;
    }
  | {
      multiple: true;
      value?: string[];
      defaultValue?: string[];
      onValueChange?: (value: string[]) => void;
    };
export type ToggleButtonGroupProps = Omit<
  ComponentProps<'fieldset'>,
  'onChange' | 'defaultValue'
> &
  Selection & {
    options: ToggleOption[];
    name?: string;
    label?: ReactNode;
    required?: boolean;
  };
export function ToggleButtonGroup(props: ToggleButtonGroupProps) {
  const {
    options,
    name,
    label,
    multiple,
    value,
    defaultValue,
    onValueChange,
    required,
    className,
    ...rest
  } = props;
  const id = useId();
  return (
    <fieldset {...rest} className={cx(s.root, className)}>
      {label && <legend>{label}</legend>}
      {options.map((option) => {
        const isSelected = (selection: string | string[] | undefined) =>
          Array.isArray(selection)
            ? selection.includes(option.value)
            : selection === option.value;
        return (
          <label key={option.value} className={s.option}>
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name ?? id}
              value={option.value}
              disabled={option.disabled}
              required={!multiple && required}
              checked={value === undefined ? undefined : isSelected(value)}
              defaultChecked={
                value === undefined ? isSelected(defaultValue) : undefined
              }
              onChange={(event) => {
                if (!onValueChange) return;
                if (props.multiple) {
                  const values = Array.from(
                    event.currentTarget
                      .closest('fieldset')
                      ?.querySelectorAll<HTMLInputElement>('input:checked') ??
                      [],
                  ).map((input) => input.value);
                  props.onValueChange?.(values);
                } else if (event.currentTarget.checked)
                  props.onValueChange?.(option.value);
              }}
            />
            <span>{option.label}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
