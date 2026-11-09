import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { Textarea } from '../textarea';
import { Portal } from '../portal/portal';
import { usePositioning } from '../popover/use-positioning';
import { useOverlayLayer } from '../hooks/use-overlay-layer';
import { useFormReset } from '../hooks/use-form-reset';
import {
  SuggestionList,
  type SuggestionOption,
} from '../autocomplete/suggestions';
import { nextOption } from '../autocomplete/suggestion-utils';
export type MentionsOption = SuggestionOption;
export interface MentionsProps extends Omit<
  ComponentProps<'textarea'>,
  'value' | 'defaultValue' | 'onChange'
> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: MentionsOption[];
  trigger?: string;
  onSearch?: (query: string | null) => void;
  onMentionSelect?: (option: MentionsOption) => void;
  loading?: boolean;
  error?: ReactNode;
  filterOption?: false | ((option: MentionsOption, query: string) => boolean);
  emptyText?: string;
  loadingText?: string;
}
type Token = { start: number; end: number; query: string };
export function Mentions({
  value,
  defaultValue = '',
  onValueChange,
  options,
  trigger = '@',
  onSearch,
  onMentionSelect,
  loading = false,
  error,
  filterOption,
  emptyText = 'No options',
  loadingText = 'Loading',
  disabled,
  readOnly,
  ref,
  onSelect,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: MentionsProps) {
  const [internal, setInternal] = useState(defaultValue);
  const text = value ?? internal;
  const [token, setToken] = useState<Token | null>(null);
  const [activeValue, setActiveValue] = useState<string>();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const lastSearch = useRef<string | null>(null);
  const id = useId();
  const prefix = trigger.length === 1 ? trigger : '@';
  const { triggerRef, positionerRef, setPositionerRef, updatePosition } =
    usePositioning({
      placement: 'bottom-start',
      strategy: 'fixed',
      sameWidth: true,
    });
  const active = Boolean(token) && !disabled && !readOnly;
  const clear = () => {
    setToken(null);
    setActiveValue(undefined);
    if (lastSearch.current !== null) {
      lastSearch.current = null;
      onSearch?.(null);
    }
  };
  const updateToken = (element: HTMLTextAreaElement) => {
    if (disabled || readOnly) {
      clear();
      return;
    }
    const cursor = element.selectionStart;
    const start = element.value.slice(0, cursor).lastIndexOf(prefix);
    const query = element.value.slice(start + 1, cursor);
    if (
      element.selectionStart !== element.selectionEnd ||
      start < 0 ||
      (start > 0 && !/\s/.test(element.value[start - 1])) ||
      /\s/.test(query)
    ) {
      clear();
      return;
    }
    const boundary = element.value.slice(cursor).search(/\s/);
    setToken({
      start,
      end: boundary < 0 ? element.value.length : cursor + boundary,
      query,
    });
    if (lastSearch.current !== query) {
      setActiveValue(undefined);
      lastSearch.current = query;
      onSearch?.(query);
    }
  };
  const choose = (option: MentionsOption) => {
    if (!token || option.disabled) return;
    const separator = text[token.end] && /\s/.test(text[token.end]) ? '' : ' ';
    const insertion = prefix + option.value + separator;
    const next = text.slice(0, token.start) + insertion + text.slice(token.end);
    const caret =
      token.start + insertion.length + (text[token.end] === ' ' ? 1 : 0);
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    onMentionSelect?.(option);
    clear();
    requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(caret, caret);
    });
  };
  const filtered = options.filter((option) =>
    filterOption === false
      ? true
      : filterOption
        ? filterOption(option, token?.query ?? '')
        : option.label
            .toLocaleLowerCase()
            .includes((token?.query ?? '').toLocaleLowerCase()),
  );
  const activeIndex = filtered.findIndex(
    (option) => option.value === activeValue && !option.disabled,
  );
  const layer = useOverlayLayer({
    open: active,
    refs: [triggerRef, positionerRef],
    onDismiss: clear,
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
    if (active && activeIndex >= 0)
      document
        .getElementById(id + '-option-' + activeIndex)
        ?.scrollIntoView({ block: 'nearest' });
  }, [active, activeIndex, id]);
  useFormReset(
    inputRef,
    () => {
      if (value === undefined) setInternal(defaultValue);
      clear();
    },
    props.form,
  );
  return (
    <>
      <Textarea
        {...props}
        ref={(element) => {
          inputRef.current = element;
          triggerRef.current = element;
          if (typeof ref === 'function') return ref(element);
          if (ref) ref.current = element;
        }}
        value={text}
        disabled={disabled}
        readOnly={readOnly}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={active}
        aria-controls={active ? id : undefined}
        aria-activedescendant={
          active && activeIndex >= 0 ? id + '-option-' + activeIndex : undefined
        }
        aria-busy={loading}
        onChange={(event) => {
          const next = event.currentTarget.value;
          if (value === undefined) setInternal(next);
          onValueChange?.(next);
          updateToken(event.currentTarget);
        }}
        onSelect={(event) => {
          onSelect?.(event);
          if (!event.defaultPrevented) updateToken(event.currentTarget);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          if (!event.defaultPrevented) updateToken(event.currentTarget);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          if (!event.defaultPrevented) clear();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            event.defaultPrevented ||
            event.nativeEvent.isComposing ||
            !active
          )
            return;
          if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
            event.preventDefault();
            setActiveValue(
              filtered[nextOption(filtered, activeIndex, event.key)]?.value,
            );
          } else if (event.key === 'Enter' && activeIndex >= 0) {
            event.preventDefault();
            choose(filtered[activeIndex]);
          } else if (event.key === 'Escape') {
            event.preventDefault();
            clear();
          } else if (event.key === 'Tab') clear();
        }}
      />
      {active && (
        <Portal>
          <SuggestionList
            id={id}
            options={filtered}
            activeIndex={activeIndex}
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
    </>
  );
}
