import { ChevronDown, X } from 'lucide-react';
import { Fragment, SyntheticEvent, useEffect, useMemo, useState } from 'react';
import { cx } from 'class-variance-authority';
import { Button } from '../button/Button';
import { Badge } from '../badge/badge';
import { Checkbox } from '../checkbox/checkbox';
import { Popover } from '../popover';
import styles from './tree-select.module.css';
import {
  filterData,
  getDataMap,
  getSelectedFromValues,
  removeSelectedRecursive,
  selectItemRecursive,
} from './util';

export type TreeSelectNode<
  T extends Record<string, unknown> = Record<never, never>,
> = T & {
  id: number;
  parentId?: number;
  label: string;
  value: string;
  disabled?: boolean;
  children?: TreeSelectNode<T>[];
  /** Флаг, указывающий что у элемента есть дочерние элементы (для отображения стрелки) */
  hasChildren?: boolean;
  /** Флаг, указывающий что дочерние элементы уже загружены */
  childrenLoaded?: boolean;
};

export type TreeSelectValueItem = {
  key: number;
  value: string;
  parentId?: number | null;
};

export interface TreeSelectProps {
  /** Древовидная структура данных (синхронный вариант) */
  data?: TreeSelectNode[];
  /** Функция для асинхронной загрузки дочерних элементов (асинхронный вариант) */
  loadChildren?: (parentId?: number) => Promise<TreeSelectNode[]>;
  /** Колбэк для сохранения изменений, получает список выбранных элементов */
  onChange?: (selectedItems: TreeSelectNode[]) => void;
  /** RHF-compatible name */
  name?: string;
  /** RHF-compatible blur handler */
  onBlur?: () => void;
  /** Текст placeholder когда ничего не выбрано */
  placeholder?: string;
  /** Блокировка всего компонента */
  disabled?: boolean;
  /** Отображение ошибки валидации */
  /** Первоначальные выбранные элементы [{ key, value }] */
  value?: TreeSelectValueItem[];
  /** Включить поиск по элементам */
  searchable?: boolean;
  /** Разрешить выбирать несколько элементов */
  multiSelect?: boolean;
  /* Закрывать список после выбора элемента */
  closeOnSelect?: boolean;
}

/**
 * Компонент показывает выпадающий список с древовидной структурой для выбора элементов
 * Поддерживает два режима:
 * - Синхронный: передайте prop `data` с полным деревом
 * - Асинхронный: передайте prop `loadChildren` для динамической загрузки
 */
export const TreeSelect = ({
  data: dataProp,
  loadChildren,
  onChange,
  name,
  onBlur,
  placeholder = 'Выберите элементы',
  disabled = false,
  value,
  searchable = true,
  multiSelect,
  closeOnSelect,
}: TreeSelectProps) => {
  const isAsyncMode = !!loadChildren;
  const [asyncData, setData] = useState<TreeSelectNode[]>([]);
  const data = useMemo(
    () => (isAsyncMode ? asyncData : (dataProp ?? [])),
    [isAsyncMode, asyncData, dataProp],
  );
  const [rootLoaded, setRootLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string>();
  const [query, setQuery] = useState('');
  const filteredData = filterData(data, query);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [uncontrolledSelected, setSelected] = useState<
    Record<string, TreeSelectNode>
  >({});
  const [expanded, setExpanded] = useState<Record<string, TreeSelectNode>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const selected =
    value === undefined
      ? uncontrolledSelected
      : getSelectedFromValues(value, getDataMap(data, new Map()));
  const dataMap = useMemo(() => getDataMap(data, new Map()), [data]);

  // Обработчик изменений выбранных значений
  const handleChange = (nextSelected: Record<string, TreeSelectNode>) => {
    if (value === undefined) setSelected(nextSelected);
    onChange?.(Object.values(nextSelected));
    if (closeOnSelect && !multiSelect) setListIsOpen(false);
  };

  // Выбор элемента
  const selectItem = (item: TreeSelectNode) => (e: SyntheticEvent) => {
    if (item.disabled) return;
    e.stopPropagation();
    if (multiSelect)
      handleChange(selectItemRecursive(item, dataMap, { ...selected }));
    else handleChange({ [item.value]: item });
  };

  // Отмена выбора элемента
  const removeSelected = (item: TreeSelectNode) => (e?: SyntheticEvent) => {
    if (disabled) return;
    if (e) e.stopPropagation();
    if (multiSelect)
      handleChange(removeSelectedRecursive(item, dataMap, { ...selected }));
    else handleChange({});
  };

  // Раскрыть группу (с асинхронной загрузкой детей в async режиме)
  const handleOpen = (item: TreeSelectNode) => async (e: SyntheticEvent) => {
    e.stopPropagation();

    // Если асинхронный режим и дети еще не загружены, загружаем их
    if (
      isAsyncMode &&
      loadChildren &&
      !item.childrenLoaded &&
      (item.hasChildren || item.children === undefined)
    ) {
      setLoading((previous) => ({ ...previous, [item.value]: true }));
      try {
        const children = await loadChildren(item.id);

        // Обновляем data, добавляя загруженных детей
        const updateNodeChildren = (
          nodes: TreeSelectNode[],
        ): TreeSelectNode[] => {
          return nodes.map((node) => {
            if (node.id === item.id) {
              return {
                ...node,
                children,
                childrenLoaded: true,
                hasChildren: children.length > 0,
              };
            }
            if (node.children) {
              return { ...node, children: updateNodeChildren(node.children) };
            }
            return node;
          });
        };

        setData((prevData) => updateNodeChildren(prevData));
      } catch (error) {
        setLoadError(
          error instanceof Error ? error.message : 'Unable to load options',
        );
      } finally {
        setLoading((previous) => ({ ...previous, [item.value]: false }));
      }
    }

    setExpanded({ ...expanded, [item.value]: item });
  };

  // Свернуть группу
  const handleClose = (value: string) => (e: SyntheticEvent) => {
    e.stopPropagation();
    const nextExpanded = { ...expanded };
    delete nextExpanded[value];
    setExpanded(nextExpanded);
  };

  // Поиск по элементам
  const handleSearch = (e: SyntheticEvent<HTMLInputElement>) => {
    const query = e.currentTarget.value;
    setQuery(query);
  };

  // Загрузка данных верхнего уровня при открытии списка (только для async режима)
  useEffect(() => {
    if (!isAsyncMode || !loadChildren || !listIsOpen || rootLoaded) return;
    let active = true;
    const load = async () => {
      try {
        const nodes = await loadChildren();
        if (active) {
          setData(nodes);
          setLoadError(undefined);
        }
      } catch (error) {
        if (active)
          setLoadError(
            error instanceof Error ? error.message : 'Unable to load options',
          );
      } finally {
        if (active) setRootLoaded(true);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [isAsyncMode, loadChildren, listIsOpen, rootLoaded]);

  const isIndeterminate = (item: TreeSelectNode): boolean => {
    if (!item.children?.length) return false;
    const childrenValues = item.children.map((child) => child.value);
    const selectedChildrenCount = childrenValues.filter(
      (val) => selected[val],
    ).length;
    return (
      selectedChildrenCount > 0 && selectedChildrenCount < childrenValues.length
    );
  };

  // Рендер элемента дерева
  const renderItem = (parentIsSelected = false) => {
    const TreeSelectItem = ({ children, ...item }: TreeSelectNode) => {
      const {
        label,
        value,
        disabled: itemDisabled,
        hasChildren: itemHasChildren,
      } = item;
      const isSelected = Boolean(
        selected[item.value] || (multiSelect && parentIsSelected),
      );
      const indeterminate = !isSelected && isIndeterminate(item);
      const isLoading = loading[item.value];
      const showArrow = !!children?.length || itemHasChildren;
      // Disabled элементы с детьми можно раскрывать, но нельзя выбирать
      const canExpand = showArrow && (!itemDisabled || itemHasChildren);

      return (
        <Fragment key={value}>
          <div
            onClick={
              !itemDisabled
                ? isSelected
                  ? removeSelected(item)
                  : selectItem(item)
                : undefined
            }
            className={cx(
              styles.item,
              itemDisabled && !itemHasChildren && styles.disabledItem,
            )}
          >
            <div
              onClick={
                expanded[item.value] ? handleClose(value) : handleOpen(item)
              }
              className={styles.itemArrowBtn}
            >
              {canExpand && (
                <>
                  {isLoading ? (
                    <div className={styles.spinner} />
                  ) : (
                    <ChevronDown
                      color="#3b3b3b"
                      className={cx(
                        styles.listArrow,
                        expanded[item.value] && styles.listArrowOpen,
                      )}
                      size={16}
                    />
                  )}
                </>
              )}
            </div>

            <div className={styles.checkboxBtn}>
              {!itemDisabled && (
                <Checkbox
                  checked={isSelected}
                  indeterminate={indeterminate}
                  readOnly
                  tabIndex={-1}
                />
              )}
            </div>

            <div className={styles.itemLabel} title={label}>
              {label}
            </div>
          </div>

          {!!children?.length && expanded[item.value] && (
            <div className={styles.children}>
              {children.map(renderItem(isSelected))}
            </div>
          )}
        </Fragment>
      );
    };
    return TreeSelectItem;
  };

  const selectedTags = Object.values(selected);

  const trigger = (
    <div
      className={cx(styles.field, disabled && styles.disabled)}
      tabIndex={disabled ? -1 : 0}
      role="button"
      aria-disabled={disabled}
      onKeyDown={(event) => {
        if (
          !disabled &&
          event.target === event.currentTarget &&
          ['Enter', ' '].includes(event.key)
        ) {
          event.preventDefault();
          setListIsOpen((previous) => !previous);
        }
      }}
      onBlur={onBlur}
      data-name={name}
    >
      <div className={styles.tagsList}>
        {selectedTags.length ? (
          selectedTags.map((item) => (
            <Badge
              key={item.value}
              variant="secondary"
              className={cx(
                styles.badge,
                multiSelect ? '' : styles.singleBadge,
              )}
              style={{ cursor: disabled ? 'default' : 'pointer' }}
              title={item.label}
            >
              <span
                className={
                  multiSelect ? styles.badgeLabel : styles.singleBadgeLabel
                }
              >
                {item.label}
              </span>

              {!disabled && (
                <Button
                  aria-label={`Remove ${item.label}`}
                  onClick={removeSelected(item)}
                  size="icon"
                  className={styles.badgeCrossBtn}
                  iconLeft={<X size={16} />}
                  variant="ghost"
                />
              )}
            </Badge>
          ))
        ) : (
          <div className={styles.placeholder}>{placeholder}</div>
        )}
      </div>

      <Button
        size="icon"
        variant="ghost"
        iconLeft={
          <ChevronDown
            className={cx(styles.listArrow, listIsOpen && styles.listArrowOpen)}
            size={16}
          />
        }
        disabled={disabled}
      />
    </div>
  );

  return (
    <Popover
      trigger={trigger}
      open={listIsOpen}
      onOpenChange={({ open }) => !disabled && setListIsOpen(open)}
      positioning={{
        placement: 'bottom-start',
        gutter: 5,
        sameWidth: true,
        strategy: 'fixed',
      }}
      contentClassName={styles.listContainer}
    >
      {searchable && (
        <input
          type="text"
          onChange={handleSearch}
          placeholder="Поиск"
          className={styles.search}
        />
      )}
      <div className={styles.optionsList}>
        {loadError ? (
          <div role="alert">{loadError}</div>
        ) : isAsyncMode && !rootLoaded ? (
          <div className={styles.empty}>Загрузка...</div>
        ) : filteredData.length === 0 ? (
          <div className={styles.empty}>Ничего не найдено</div>
        ) : (
          filteredData.map(renderItem())
        )}
      </div>
    </Popover>
  );
};

export default TreeSelect;
