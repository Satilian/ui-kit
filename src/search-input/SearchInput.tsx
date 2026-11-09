import type { ComponentProps } from 'react';
import { Input } from '../input';
import { InputGroup } from '../input-group';
import { Button } from '../button/Button';
export interface SearchInputProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'onSearch'
> {
  onSearch?: (value: string) => void;
  searchLabel?: string;
}
export function SearchInput({
  onSearch,
  searchLabel = 'Search',
  onKeyDown,
  ...props
}: SearchInputProps) {
  return (
    <InputGroup
      suffix={
        <Button
          disabled={props.disabled}
          aria-label={searchLabel}
          onClick={(event) => {
            const input = event.currentTarget
              .closest('div')
              ?.querySelector('input');
            if (input) onSearch?.(input.value);
          }}
        >
          {searchLabel}
        </Button>
      }
    >
      <Input
        {...props}
        type="search"
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            !event.defaultPrevented &&
            event.key === 'Enter' &&
            !event.nativeEvent.isComposing
          )
            onSearch?.(event.currentTarget.value);
        }}
      />
    </InputGroup>
  );
}
