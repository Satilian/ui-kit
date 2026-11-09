'use client';

import * as React from 'react';
import { cx } from 'class-variance-authority';
import s from './tabs.module.css';

interface TabsContextValue {
  value: string;
  onValueChange?: (value: string) => void;
  orientation: 'horizontal' | 'vertical';
  disabled: boolean;
  id: string;
}

const TabsContext = React.createContext<TabsContextValue | undefined>(
  undefined,
);

function useTabsContext() {
  const context = React.useContext(TabsContext);

  if (!context) {
    throw new Error('Tabs components must be used within <Tabs>');
  }

  return context;
}

interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  disabled?: boolean;
}

// Табы как контролируемый компонент.
function Tabs({
  value,
  onValueChange,
  orientation = 'horizontal',
  disabled = false,
  className,
  children,
  ...props
}: TabsProps) {
  const id = React.useId();
  const contextValue = React.useMemo(
    () => ({
      value,
      onValueChange,
      orientation,
      disabled,
      id,
    }),
    [value, onValueChange, orientation, disabled, id],
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div
        data-slot="tabs"
        data-orientation={orientation}
        aria-disabled={disabled || undefined}
        className={cx(s.tabs, className)}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

type TabsListProps = React.ComponentProps<'div'>;

function TabsList({ className, ...props }: TabsListProps) {
  const { orientation } = useTabsContext();

  return (
    <div
      data-slot="tabs-list"
      role="tablist"
      aria-orientation={orientation}
      className={cx(s.list, className)}
      {...props}
    />
  );
}

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

function TabsTrigger({
  value,
  className,
  disabled,
  onClick,
  onKeyDown,
  ...props
}: TabsTriggerProps) {
  const {
    value: currentValue,
    onValueChange,
    disabled: tabsDisabled,
    id,
    orientation,
  } = useTabsContext();
  const isDisabled = Boolean(disabled || tabsDisabled);
  const isActive = currentValue === value;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      return;
    }

    onClick?.(event);

    if (!event.defaultPrevented) {
      onValueChange?.(value);
    }
  };

  return (
    <button
      type="button"
      role="tab"
      id={id + '-tab-' + value}
      aria-controls={id + '-panel-' + value}
      tabIndex={isActive ? 0 : -1}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        const keys =
          orientation === 'horizontal'
            ? ['ArrowLeft', 'ArrowRight']
            : ['ArrowUp', 'ArrowDown'];
        if (![...keys, 'Home', 'End'].includes(event.key)) return;
        const tabs = Array.from(
          event.currentTarget
            .closest('[role="tablist"]')
            ?.querySelectorAll<HTMLButtonElement>(
              '[role="tab"]:not(:disabled)',
            ) ?? [],
        );
        const index = tabs.indexOf(event.currentTarget);
        const next =
          event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? tabs.length - 1
              : (index + (event.key === keys[0] ? -1 : 1) + tabs.length) %
                tabs.length;
        event.preventDefault();
        tabs[next]?.focus();
        tabs[next]?.click();
      }}
      data-slot="tabs-trigger"
      data-state={isActive ? 'active' : 'inactive'}
      aria-selected={isActive}
      aria-disabled={isDisabled || undefined}
      className={cx(s.trigger, className)}
      disabled={isDisabled}
      onClick={handleClick}
      {...props}
    />
  );
}

interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

function TabsContent({
  value,
  className,
  children,
  ...props
}: TabsContentProps) {
  const { value: currentValue, id } = useTabsContext();
  const isActive = currentValue === value;

  if (!isActive) {
    return null;
  }

  return (
    <div
      id={id + '-panel-' + value}
      aria-labelledby={id + '-tab-' + value}
      tabIndex={0}
      data-slot="tabs-content"
      data-state="active"
      role="tabpanel"
      className={cx(s.content, className)}
      {...props}
    >
      {children}
    </div>
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
