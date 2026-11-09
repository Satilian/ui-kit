import { createContext, useCallback, useContext, useId, useState } from 'react';
import { cx } from 'class-variance-authority';
import { ChevronDownIcon } from 'lucide-react';
import s from './accordion.module.css';

type AccordionType = 'single' | 'multiple';

type AccordionContextValue = {
  type: AccordionType;
  value: string | string[];
  onChange: (value: string | string[]) => void;
} | null;

const AccordionContext = createContext<AccordionContextValue>(null);

/** Проверяет, открыт ли элемент по value в контексте. */
function isItemOpen(value: string, contextValue: string | string[]): boolean {
  return Array.isArray(contextValue)
    ? contextValue.includes(value)
    : contextValue === value;
}

/** Корень аккордеона, предоставляет контекст (type, value, onChange). */
function Accordion({
  type = 'single',
  value: controlledValue,
  defaultValue,
  onValueChange,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  type?: AccordionType;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}) {
  const [internalValue, setInternalValue] = useState<string | string[]>(
    defaultValue ?? (type === 'single' ? '' : []),
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const onChange = useCallback(
    (newValue: string | string[]) => {
      if (!isControlled) setInternalValue(newValue);
      onValueChange?.(newValue);
    },
    [isControlled, onValueChange],
  );

  return (
    <AccordionContext.Provider value={{ type, value, onChange }}>
      <div data-slot="accordion" className={cx(className)} {...props} />
    </AccordionContext.Provider>
  );
}

/** Элемент аккордеона, хранит open из контекста или локально. */
function AccordionItem({
  value: itemValue,
  className,
  ...props
}: React.ComponentProps<'div'> & { value?: string }) {
  const context = useContext(AccordionContext);
  const id = useId();

  const [localOpen, setLocalOpen] = useState(false);
  const isControlled = context !== null && itemValue !== undefined;
  const open = isControlled ? isItemOpen(itemValue!, context.value) : localOpen;

  const toggle = useCallback(() => {
    if (isControlled && context) {
      const { type, value, onChange } = context;
      if (type === 'single') {
        const next = value === itemValue ? '' : (itemValue ?? '');
        onChange(next);
      } else {
        const arr = Array.isArray(value) ? value : value ? [value] : [];
        const next = arr.includes(itemValue!)
          ? arr.filter((v) => v !== itemValue)
          : [...arr, itemValue!];
        onChange(next);
      }
    } else {
      setLocalOpen((prev) => !prev);
    }
  }, [isControlled, context, itemValue]);

  return (
    <AccordionItemContext.Provider value={{ open, toggle, id }}>
      <div
        data-slot="accordion-item"
        className={cx(s.item, className)}
        {...props}
      />
    </AccordionItemContext.Provider>
  );
}

const AccordionItemContext = createContext<{
  open: boolean;
  toggle: () => void;
  id: string;
} | null>(null);

/** Кнопка переключения, проставляет data-state="open"/"closed". */
function AccordionTrigger({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<'button'>) {
  const ctx = useContext(AccordionItemContext);
  if (!ctx)
    throw new Error('AccordionTrigger must be used within AccordionItem');
  const { open, toggle } = ctx;

  return (
    <div className={s.header}>
      <button
        type="button"
        data-slot="accordion-trigger"
        data-state={open ? 'open' : 'closed'}
        id={ctx.id + '-trigger'}
        aria-expanded={open}
        aria-controls={ctx.id + '-content'}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) toggle();
        }}
        className={cx(s.trigger, className)}
        {...props}
      >
        {children}
        <ChevronDownIcon className={s.triggerIcon} />
      </button>
    </div>
  );
}

/** Контент с условным data-state для анимаций. */
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const ctx = useContext(AccordionItemContext);
  if (!ctx)
    throw new Error('AccordionContent must be used within AccordionItem');
  const { open } = ctx;

  return (
    <div
      id={ctx.id + '-content'}
      role="region"
      aria-labelledby={ctx.id + '-trigger'}
      hidden={!open}
      inert={!open}
      data-slot="accordion-content"
      data-state={open ? 'open' : 'closed'}
      className={s.content}
      {...props}
    >
      <div className={cx(s.contentInner, className)}>{children}</div>
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
