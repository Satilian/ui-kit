import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { Input } from '../input';
import { Tag } from '../tag';
import { Button } from '../button/Button';
import { Portal } from '../portal/portal';
import { usePositioning } from '../popover/use-positioning';
import { useOverlayLayer } from '../hooks/use-overlay-layer';
import { useFormReset } from '../hooks/use-form-reset';
import { SuggestionList, type SuggestionOption } from './suggestions';
import { nextOption } from './suggestion-utils';
import s from './styles.module.css';
export type AutocompleteOption = SuggestionOption;
type Selection =
  | {
      multiple?: false;
      value?: string | null;
      defaultValue?: string | null;
      onValueChange?: (value: string | null) => void;
    }
  | {
      multiple: true;
      value?: string[];
      defaultValue?: string[];
      onValueChange?: (value: string[]) => void;
    };
export type AutocompleteProps = Omit<
  ComponentProps<'input'>,
  'value' | 'defaultValue' | 'onChange' | 'multiple' | 'size'
> &
  Selection & {
    options: AutocompleteOption[];
    inputValue?: string;
    defaultInputValue?: string;
    onInputValueChange?: (value: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    loading?: boolean;
    error?: ReactNode;
    filterOption?:
      false | ((option: AutocompleteOption, query: string) => boolean);
    emptyText?: string;
    loadingText?: string;
    clearable?: boolean;
  };
export function Autocomplete(props: AutocompleteProps) {
  const {
    options,
    multiple,
    value,
    defaultValue,
    onValueChange,
    inputValue,
    defaultInputValue,
    onInputValueChange,
    open,
    defaultOpen = false,
    onOpenChange,
    loading = false,
    error,
    filterOption,
    emptyText = 'No options',
    loadingText = 'Loading',
    clearable = true,
    disabled,
    readOnly,
    name,
    form,
    ref,
    onFocus,
    onBlur,
    onKeyDown,
    className,
    ...inputProps
  } = props;
  const [internal, setInternal] = useState<string | string[] | null>(
    defaultValue ?? (multiple ? [] : null),
  );
  const selection = value === undefined ? internal : value;
  const selected = Array.isArray(selection)
    ? selection
    : selection === null
      ? []
      : [selection];
  const label =
    options.find((option) => option.value === selection)?.label ??
    (typeof selection === 'string' ? selection : '');
  const [query, setQuery] = useState<string | null>(defaultInputValue ?? null);
  const text = inputValue ?? query ?? (multiple ? '' : label);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const active = !disabled && !readOnly && (open ?? internalOpen);
  const [activeValue, setActiveValue] = useState<string>();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const { triggerRef, positionerRef, setPositionerRef, updatePosition } =
    usePositioning({
      placement: 'bottom-start',
      strategy: 'fixed',
      sameWidth: true,
    });
  const changeOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };
  const changeQuery = (next: string | null, reported = next ?? '') => {
    if (inputValue === undefined) setQuery(next);
    onInputValueChange?.(reported);
  };
  const changeSelection = (next: string[]) => {
    if (multiple) {
      if (value === undefined) setInternal(next);
      onValueChange?.(next);
    } else {
      const item = next[0] ?? null;
      if (value === undefined) setInternal(item);
      onValueChange?.(item);
    }
  };
  const choose = (option: AutocompleteOption) => {
    if (option.disabled) return;
    if (multiple) {
      changeSelection(
        selected.includes(option.value)
          ? selected.filter((item) => item !== option.value)
          : [...selected, option.value],
      );
      changeQuery('');
    } else {
      changeSelection([option.value]);
      changeQuery(null, option.label);
      changeOpen(false);
    }
    setActiveValue(undefined);
    inputRef.current?.focus();
  };
  const filtered = options.filter((option) =>
    filterOption === false
      ? true
      : filterOption
        ? filterOption(option, text)
        : option.label.toLocaleLowerCase().includes(text.toLocaleLowerCase()),
  );
  const activeIndex = filtered.findIndex(
    (option) => option.value === activeValue && !option.disabled,
  );
  const layer = useOverlayLayer({
    open: active,
    refs: [triggerRef, positionerRef],
    onDismiss: () => changeOpen(false),
  });
  useEffect(() => {
    if (!active) return;
    window.addEventListener('resize', updatePosition);
    document.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      document.removeEventListener('scroll', updatePosition, true);
    };
  }, [active, updatePosition]);
  useEffect(() => {
    if (activeIndex >= 0 && active)
      document
        .getElementById(id + '-option-' + activeIndex)
        ?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, active, id]);
  const required = inputProps.required;
  const selectedCount = selected.length;
  useEffect(() => {
    inputRef.current?.setCustomValidity(
      required && selectedCount === 0 ? 'Please select an option' : '',
    );
  }, [required, selectedCount]);
  useFormReset(
    inputRef,
    () => {
      if (value === undefined)
        setInternal(defaultValue ?? (multiple ? [] : null));
      if (inputValue === undefined) setQuery(defaultInputValue ?? null);
      if (open === undefined) setInternalOpen(false);
      setActiveValue(undefined);
    },
    form,
  );
  return (
    <div className={s.root}>
      {multiple &&
        selected.map((item) => (
          <Tag
            key={item}
            disabled={disabled || readOnly}
            closeLabel={
              'Remove ' +
              (options.find((option) => option.value === item)?.label ?? item)
            }
            onClose={() => {
              changeSelection(selected.filter((key) => key !== item));
              inputRef.current?.focus();
            }}
          >
            {options.find((option) => option.value === item)?.label ?? item}
          </Tag>
        ))}
      <Input
        {...inputProps}
        ref={(element) => {
          inputRef.current = element;
          triggerRef.current = element;
          if (typeof ref === 'function') return ref(element);
          if (ref) ref.current = element;
        }}
        form={form}
        className={className}
        disabled={disabled}
        readOnly={readOnly}
        value={text}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={active}
        aria-controls={active ? id : undefined}
        aria-activedescendant={
          active && activeIndex >= 0 ? id + '-option-' + activeIndex : undefined
        }
        aria-busy={loading}
        required={required && selected.length === 0}
        aria-required={required || undefined}
        onFocus={(event) => {
          onFocus?.(event);
          if (!event.defaultPrevented && !disabled && !readOnly)
            changeOpen(true);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          if (
            !event.defaultPrevented &&
            !positionerRef.current?.contains(event.relatedTarget)
          ) {
            changeOpen(false);
            if (!multiple) changeQuery(null, label);
          }
        }}
        onChange={(event) => {
          changeQuery(event.currentTarget.value);
          setActiveValue(undefined);
          changeOpen(true);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            event.defaultPrevented ||
            event.nativeEvent.isComposing ||
            disabled ||
            readOnly
          )
            return;
          if (
            ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) &&
            (active || event.key.startsWith('Arrow'))
          ) {
            event.preventDefault();
            changeOpen(true);
            const index = nextOption(filtered, activeIndex, event.key);
            setActiveValue(filtered[index]?.value);
          } else if (event.key === 'Enter' && active && activeIndex >= 0) {
            event.preventDefault();
            choose(filtered[activeIndex]);
          } else if (event.key === 'Escape' && active) {
            event.preventDefault();
            changeOpen(false);
          } else if (event.key === 'Tab') {
            changeOpen(false);
          }
        }}
      />
      {clearable && selected.length > 0 && (
        <Button
          variant="ghost"
          disabled={disabled || readOnly}
          aria-label="Clear selection"
          onClick={() => {
            changeSelection([]);
            changeQuery(null);
            inputRef.current?.focus();
          }}
        >
          Clear
        </Button>
      )}
      {name &&
        selected.map((item) => (
          <input
            key={item}
            type="hidden"
            name={name}
            form={form}
            value={item}
            disabled={disabled}
          />
        ))}
      {active && (
        <Portal>
          <SuggestionList
            id={id}
            options={filtered}
            activeIndex={activeIndex}
            selected={selected}
            multiple={multiple}
            loading={loading}
            error={error}
            emptyText={emptyText}
            loadingText={loadingText}
            ref={setPositionerRef}
            style={{ zIndex: layer.zIndex }}
            onActive={setActiveValue}
            onChoose={choose}
          />
        </Portal>
      )}
    </div>
  );
}
