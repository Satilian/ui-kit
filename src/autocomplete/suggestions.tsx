import type { ReactNode, Ref } from 'react';
import { cx } from 'class-variance-authority';
import s from './suggestions.module.css';
export interface SuggestionOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface SuggestionListProps {
  id: string;
  options: SuggestionOption[];
  activeIndex: number;
  selected?: string[];
  multiple?: boolean;
  loading?: boolean;
  error?: ReactNode;
  emptyText: string;
  loadingText: string;
  style?: React.CSSProperties;
  ref?: Ref<HTMLDivElement>;
  onActive: (value: string) => void;
  onChoose: (option: SuggestionOption) => void;
}
export function SuggestionList({
  id,
  options,
  activeIndex,
  selected = [],
  multiple = false,
  loading = false,
  error,
  emptyText,
  loadingText,
  style,
  ref,
  onActive,
  onChoose,
}: SuggestionListProps) {
  return (
    <div ref={ref} className={s.root} style={style}>
      <ul
        id={id}
        role="listbox"
        aria-label="Suggestions"
        aria-multiselectable={multiple || undefined}
        aria-busy={loading}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={id + '-option-' + index}
            role="option"
            aria-selected={selected.includes(option.value)}
            aria-disabled={option.disabled || undefined}
            className={cx(s.option, index === activeIndex && s.active)}
            onPointerDown={(event) => event.preventDefault()}
            onPointerMove={() => {
              if (!option.disabled) onActive(option.value);
            }}
            onClick={() => {
              if (!option.disabled) onChoose(option);
            }}
          >
            {option.label}
          </li>
        ))}
      </ul>
      {loading ? (
        <div role="status" className={s.message}>
          {loadingText}
        </div>
      ) : error ? (
        <div role="alert" className={s.message}>
          {error}
        </div>
      ) : options.length === 0 ? (
        <div className={s.message}>{emptyText}</div>
      ) : null}
    </div>
  );
}
