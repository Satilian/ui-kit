import React, { useMemo, ReactNode } from 'react';
import { cva, cx } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';
import s from './menu.module.css';

// CVA for menu items
const menuItemVariants = cva(s.menuItem, {
  variants: {
    level: {
      1: '',
      2: s.submenuItem,
    },
  },
  defaultVariants: {
    level: 1,
  },
});

const menuContentVariants = cva('', {
  variants: {
    type: {
      content: s.menuContent,
      trigger: s.submenuTrigger,
    },
    selected: {
      true: s.selected,
    },
  },
  defaultVariants: {
    type: 'content',
    selected: false,
  },
});

const chevronVariants = cva(s.chevron, {
  variants: {
    open: {
      true: s.open,
    },
  },
  defaultVariants: {
    open: false,
  },
});

const submenuVariants = cva(s.submenu, {
  variants: {
    open: {
      true: s.open,
    },
  },
  defaultVariants: {
    open: false,
  },
});

export interface MenuItem {
  key: string;
  icon?: ReactNode;
  label: ReactNode;
  children?: MenuItem[];
}

export interface MenuProps {
  items: MenuItem[];
  openKeys?: string[];
  onOpenChange?: (openKeys: string[]) => void;
  selectedKeys?: string[];
  onSelect?: (key: string) => void;
  theme?: 'dark' | 'light';
  className?: string;
}

const getLevelKeys = (items: MenuItem[]): Record<string, number> => {
  const key: Record<string, number> = {};
  const func = (items: MenuItem[], level = 1) => {
    items.forEach((item) => {
      if (item.key) {
        key[item.key] = level;
      }
      if (item.children) {
        func(item.children, level + 1);
      }
    });
  };
  func(items);
  return key;
};

interface MenuItemProps {
  item: MenuItem;
  level: number;
  openKeys: string[];
  selectedKeys: string[];
  onOpenChange: (openKeys: string[]) => void;
  onSelect: (key: string) => void;
  levelKeys: Record<string, number>;
  stateOpenKeys: string[];
  setStateOpenKeys: (keys: string[]) => void;
}

const MenuItemComponent = ({
  item,
  level,
  openKeys,
  selectedKeys,
  onOpenChange,
  onSelect,
  levelKeys,
  stateOpenKeys,
  setStateOpenKeys,
}: MenuItemProps) => {
  const isOpen = openKeys.includes(item.key);
  const isSelected = selectedKeys.includes(item.key);
  const hasChildren = item.children && item.children.length > 0;

  const handleItemClick = () => {
    if (hasChildren) {
      handleToggleSubmenu();
    } else {
      onSelect(item.key);
    }
  };

  const handleToggleSubmenu = () => {
    const currentOpenKey = item.key;
    let newOpenKeys: string[];

    if (isOpen) {
      newOpenKeys = openKeys.filter((key) => key !== currentOpenKey);
    } else {
      const repeatIndex = openKeys.findIndex(
        (key) =>
          levelKeys[key] === levelKeys[currentOpenKey] &&
          key !== currentOpenKey,
      );
      if (repeatIndex !== -1) {
        newOpenKeys = openKeys
          .filter((_, index) => index !== repeatIndex)
          .concat([currentOpenKey])
          .filter((key) => levelKeys[key] <= levelKeys[currentOpenKey]);
      } else {
        newOpenKeys = openKeys
          .concat([currentOpenKey])
          .filter((key) => levelKeys[key] <= levelKeys[currentOpenKey]);
      }
    }

    setStateOpenKeys(newOpenKeys);
    onOpenChange(newOpenKeys);
  };

  const contentClasses = menuContentVariants({
    type: hasChildren ? 'trigger' : 'content',
    selected: isSelected,
  });

  return (
    <li
      key={item.key}
      className={menuItemVariants({ level: (level > 1 ? 2 : 1) as 1 | 2 })}
      role="menuitem"
    >
      <button
        type="button"
        className={contentClasses}
        onClick={handleItemClick}
        style={{
          paddingLeft: level > 1 ? `${48 + (level - 2) * 24}px` : undefined,
        }}
      >
        {item.icon && <span className={s.icon}>{item.icon}</span>}
        <span className={s.label}>{item.label}</span>
        {hasChildren && (
          <ChevronDown
            className={chevronVariants({ open: isOpen })}
            size={16}
          />
        )}
      </button>

      {hasChildren && (
        <ul className={submenuVariants({ open: isOpen })}>
          {item.children!.map((child) => (
            <MenuItemComponent
              key={child.key}
              item={child}
              level={level + 1}
              openKeys={openKeys}
              selectedKeys={selectedKeys}
              onOpenChange={onOpenChange}
              onSelect={onSelect}
              levelKeys={levelKeys}
              stateOpenKeys={stateOpenKeys}
              setStateOpenKeys={setStateOpenKeys}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export const Menu = ({
  items,
  openKeys,
  onOpenChange = () => {},
  selectedKeys = [],
  onSelect = () => {},
  theme = 'dark',
  className,
}: MenuProps) => {
  const levelKeys = useMemo(() => getLevelKeys(items), [items]);
  const [stateOpenKeys, setStateOpenKeys] = React.useState<string[]>([]);

  return (
    <ul
      className={cx(s.menu, theme === 'dark' && 'theme-dark', className)}
      role="menu"
    >
      {items.map((item) => (
        <MenuItemComponent
          key={item.key}
          item={item}
          level={1}
          openKeys={openKeys ?? stateOpenKeys}
          selectedKeys={selectedKeys}
          onOpenChange={onOpenChange}
          onSelect={onSelect}
          levelKeys={levelKeys}
          stateOpenKeys={stateOpenKeys}
          setStateOpenKeys={setStateOpenKeys}
        />
      ))}
    </ul>
  );
};
