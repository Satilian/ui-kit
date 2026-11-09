import { useState, type ComponentProps } from 'react';
import { Input } from '../input';
import { InputGroup } from '../input-group';
import { Button } from '../button/Button';
export type PasswordInputProps = Omit<ComponentProps<'input'>, 'type'>;
export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <InputGroup
      suffix={
        <Button
          disabled={props.disabled}
          variant="ghost"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setVisible(!visible)}
        >
          {visible ? 'Hide' : 'Show'}
        </Button>
      }
    >
      <Input
        autoComplete="current-password"
        {...props}
        type={visible ? 'text' : 'password'}
      />
    </InputGroup>
  );
}
