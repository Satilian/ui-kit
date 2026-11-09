import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cx } from 'class-variance-authority';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import s from './select.module.css';

type SelectValueType = string;

type SelectContextValue = {
  value: SelectValueType | undefined;
  onChange: (value: SelectValueType) => void;
  isOpen: boolean;
  toggleOpen: () => void;
  close: () => void;
  registerItem: (value: SelectValueType, label: string) => void;
  getItemLabel: (value: SelectValueType) => string | undefined;
};

const SelectContext = createContext<SelectContextValue | null>(null);

// Хук контекста селекта.
function useSelectContext() {
  const context = useContext(SelectContext);

  if (!context) {
    throw new Error('Select components must be used within <Select>');
  }

  return context;
}

type SelectProps = {
  value?: SelectValueType;
  defaultValue?: SelectValueType;
  onValueChange?: (value: SelectValueType) => void;
  children: React.ReactNode;
};

// Корневой компонент селекта.
function Select({
  value: valueProp,
  defaultValue,
  onValueChange,
  children,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState<
    SelectValueType | undefined
  >(defaultValue);
  const [items, setItems] = useState<Record<string, string>>({});
  const rootRef = useRef<HTMLDivElement | null>(null);

  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : uncontrolledValue;

  const handleChange = useCallback(
    (nextValue: SelectValueType) => {
      if (!isControlled) {
        setUncontrolledValue(nextValue);
      }
      onValueChange?.(nextValue);
    },
    [isControlled, onValueChange],
  );

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const registerItem = useCallback(
    (itemValue: SelectValueType, label: string) => {
      setItems((prev) => {
        if (prev[itemValue] === label) {
          return prev;
        }

        return { ...prev, [itemValue]: label };
      });
    },
    [],
  );

  const getItemLabel = useCallback(
    (itemValue: SelectValueType) => {
      return items[itemValue];
    },
    [items],
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const contextValue = useMemo<SelectContextValue>(
    () => ({
      value,
      onChange: handleChange,
      isOpen,
      toggleOpen,
      close,
      registerItem,
      getItemLabel,
    }),
    [
      value,
      handleChange,
      isOpen,
      toggleOpen,
      close,
      registerItem,
      getItemLabel,
    ],
  );

  return (
    <SelectContext.Provider value={contextValue}>
      <div ref={rootRef} data-slot="select" className={s.root}>
        {children}
      </div>
    </SelectContext.Provider>
  );
}

type SelectTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: 'sm' | 'default';
};

// Кнопка открытия/закрытия селекта.
function SelectTrigger({
  className,
  size = 'default',
  children,
  onClick,
  onKeyDown,
  ...props
}: SelectTriggerProps) {
  const { isOpen, toggleOpen } = useSelectContext();

  return (
    <button
      type="button"
      data-slot="select-trigger"
      data-size={size}
      data-state={isOpen ? 'open' : 'closed'}
      className={cx(s.trigger, className)}
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) toggleOpen();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          !event.defaultPrevented &&
          ['ArrowDown', 'ArrowUp'].includes(event.key)
        ) {
          event.preventDefault();
          if (!isOpen) toggleOpen();
          const root = event.currentTarget.closest('[data-slot="select"]');
          const key = event.key;
          requestAnimationFrame(() => {
            const options = root?.querySelectorAll<HTMLButtonElement>(
              '[role="option"]:not(:disabled)',
            );
            (key === 'ArrowUp'
              ? options?.[options.length - 1]
              : options?.[0]
            )?.focus();
          });
        }
      }}
      {...props}
    >
      {children}
      <ChevronDownIcon className={s.triggerIcon} />
    </button>
  );
}

type SelectContentProps = React.HTMLAttributes<HTMLDivElement>;

// Контейнер со списком опций.
function SelectContent({ className, children, ...props }: SelectContentProps) {
  const { isOpen, close } = useSelectContext();

  return (
    <div
      hidden={!isOpen}
      style={!isOpen ? { display: 'none' } : undefined}
      data-slot="select-content"
      className={cx(s.content, className)}
      role="listbox"
      {...props}
      onKeyDown={(event) => {
        props.onKeyDown?.(event);
        if (event.defaultPrevented) return;
        const root = event.currentTarget.closest('[data-slot="select"]');
        if (event.key === 'Escape') {
          event.preventDefault();
          close();
          root
            ?.querySelector<HTMLButtonElement>('[data-slot="select-trigger"]')
            ?.focus();
        }
        const options = Array.from(
          event.currentTarget.querySelectorAll<HTMLButtonElement>(
            '[role="option"]:not(:disabled)',
          ),
        );
        if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
          event.preventDefault();
          const index = options.indexOf(
            document.activeElement as HTMLButtonElement,
          );
          const next =
            event.key === 'Home'
              ? 0
              : event.key === 'End'
                ? options.length - 1
                : (index +
                    (event.key === 'ArrowUp' ? -1 : 1) +
                    options.length) %
                  options.length;
          options[next]?.focus();
        }
      }}
    >
      {children}
    </div>
  );
}

type SelectLabelProps = React.HTMLAttributes<HTMLDivElement>;

// Заголовок группы опций.
function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <div
      data-slot="select-label"
      className={cx(s.label, className)}
      {...props}
    />
  );
}

type SelectItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  value: SelectValueType;
};

// Элемент списка опций.
function SelectItem({
  className,
  children,
  value,
  disabled,
  ...props
}: SelectItemProps) {
  const {
    value: selectedValue,
    onChange,
    close,
    registerItem,
  } = useSelectContext();

  useEffect(() => {
    const label = typeof children === 'string' ? children : '';

    if (label) {
      registerItem(value, label);
    }
  }, [children, registerItem, value]);

  const isSelected = selectedValue === value;

  const handleClick = () => {
    if (disabled) return;
    onChange(value);
    close();
  };

  return (
    <button
      type="button"
      data-slot="select-item"
      data-state={isSelected ? 'checked' : 'unchecked'}
      disabled={disabled}
      className={cx(s.item, className)}
      role="option"
      aria-selected={isSelected}
      onClick={handleClick}
      {...props}
    >
      <span className={s.itemIndicator}>
        {isSelected && <CheckIcon className={s.itemIndicatorIcon} />}
      </span>
      <span>{children}</span>
    </button>
  );
}

type SelectSeparatorProps = React.HTMLAttributes<HTMLDivElement>;

// Визуальный разделитель опций.
function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <div
      data-slot="select-separator"
      className={cx(s.separator, className)}
      {...props}
    />
  );
}

type SelectValueProps = {
  placeholder?: string;
};

// Отображение выбранного значения или плейсхолдера.
function SelectValue({ placeholder }: SelectValueProps) {
  const { value, getItemLabel } = useSelectContext();

  const label = value ? (getItemLabel(value) ?? value) : undefined;
  const isPlaceholder = !label && !!placeholder;

  return (
    <span
      data-slot="select-value"
      data-placeholder={isPlaceholder ? 'true' : undefined}
      className={cx(s.value, isPlaceholder && s.valuePlaceholder)}
    >
      {label ?? placeholder}
    </span>
  );
}

type SelectGroupProps = React.HTMLAttributes<HTMLDivElement>;

// Группа опций.
function SelectGroup({ className, ...props }: SelectGroupProps) {
  return (
    <div
      data-slot="select-group"
      className={cx(s.group, className)}
      {...props}
    />
  );
}

// Заглушки для совместимости API (не используются в headless-реализации)
function SelectScrollUpButton() {
  return null;
}

function SelectScrollDownButton() {
  return null;
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
