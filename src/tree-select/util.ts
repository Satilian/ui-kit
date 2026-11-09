import { TreeSelectNode, TreeSelectValueItem } from './tree-select';

/**
 * Создает карту данных для быстрого доступа к элементам по id
 */
export const getDataMap = (
  items: TreeSelectNode[],
  map: Map<number, TreeSelectNode>,
): Map<number, TreeSelectNode> => {
  items.forEach((item) => {
    map.set(item.id, item);
    if (item.children) {
      getDataMap(item.children, map);
    }
  });
  return map;
};

/**
 * Рекурсивно фильтрует данные без мутации оригинального массива
 */
export const filterData = (
  data: TreeSelectNode[],
  text: string,
): TreeSelectNode[] => {
  if (!text) return data;

  const lowered = text.toLowerCase();

  const filtered: TreeSelectNode[] = [];

  for (const item of data) {
    const matches = item.label.toLowerCase().includes(lowered);
    const filteredChildren = item.children
      ? filterData(item.children, text)
      : undefined;

    if (matches || (filteredChildren && filteredChildren.length > 0)) {
      filtered.push({
        ...item,
        children:
          filteredChildren && filteredChildren.length > 0
            ? filteredChildren
            : item.children,
      });
    }
  }

  return filtered;
};

/**
 * Рекурсивно удаляет элемент из выбранных значений
 * При удалении родителя добавляет его детей (если были не выбраны)
 * Учитывает динамическую загрузку детей
 */
export const removeSelectedRecursive = (
  item: TreeSelectNode,
  dataMap: Map<number, TreeSelectNode>,
  nextSelected: Record<string, TreeSelectNode>,
): Record<string, TreeSelectNode> => {
  const parent = item.parentId ? dataMap.get(item.parentId) : undefined;

  // Если родитель был выбран, добавляем всех его детей кроме текущего
  // Но только если дети уже загружены
  if (
    parent &&
    !nextSelected[item.value] &&
    parent.children &&
    parent.childrenLoaded
  ) {
    parent.children?.forEach((child: TreeSelectNode) => {
      nextSelected[child.value] = child;
    });
  }

  // Удаляем текущий элемент
  delete nextSelected[item.value];

  // Рекурсивно обрабатываем родителя
  if (parent) {
    return removeSelectedRecursive(parent, dataMap, nextSelected);
  }

  return nextSelected;
};

/**
 * Рекурсивно удаляет вложенные элементы из выбранных при выборе родителя
 */
const unsetSelection = (
  items: TreeSelectNode[],
  nextSelected: Record<string, TreeSelectNode>,
): void => {
  items.forEach((child) => {
    delete nextSelected[child.value];
    if (child.children) {
      unsetSelection(child.children, nextSelected);
    }
  });
};

/**
 * Рекурсивно выбирает элемент
 * Если выбраны все дети родителя, заменяет их на родителя (компрессия)
 * Учитывает динамическую загрузку детей - компрессия работает только если все дети загружены
 */
export const selectItemRecursive = (
  item: TreeSelectNode,
  dataMap: Map<number, TreeSelectNode>,
  nextSelected: Record<string, TreeSelectNode>,
): Record<string, TreeSelectNode> => {
  nextSelected[item.value] = item;

  const parent = item.parentId ? dataMap.get(item.parentId) : undefined;

  // Проверка, что все дети родителя выбраны
  // Важно: компрессия работает только если дети загружены (childrenLoaded === true)
  const allChildrenSelected =
    parent?.children?.length &&
    parent.childrenLoaded &&
    parent.children.every((child: TreeSelectNode) => nextSelected[child.value]);

  if (parent && allChildrenSelected) {
    // Все дети выбраны - заменяем их на родителя
    parent.children?.forEach((child: TreeSelectNode) => {
      delete nextSelected[child.value];
    });
    return selectItemRecursive(parent, dataMap, nextSelected);
  } else {
    // Удаляем детей из выбранных, если они были загружены
    if (item.children?.length) {
      unsetSelection(item.children, nextSelected);
    }
  }

  return nextSelected;
};

/**
 * Создает список выбранных элементов из массива [{ key, value }]
 * Если элемент еще не загружен в dataMap, создается временный узел для отображения тега.
 */
export const getSelectedFromValues = (
  values: TreeSelectValueItem[],
  dataMap: Map<number, TreeSelectNode>,
): Record<string, TreeSelectNode> => {
  const selected: Record<string, TreeSelectNode> = {};

  values.forEach((valueItem) => {
    const keyAsString = String(valueItem.key);
    const maybeNumericId = Number(valueItem.key);
    const byValue = Array.from(dataMap.values()).find(
      (node) => node.value === keyAsString,
    );
    const item =
      byValue ||
      (Number.isNaN(maybeNumericId) ? undefined : dataMap.get(maybeNumericId));

    if (item) {
      selectItemRecursive(item, dataMap, selected);
      return;
    }

    selected[keyAsString] = {
      id: Number.isNaN(maybeNumericId) ? -1 : maybeNumericId,
      value: keyAsString,
      label: valueItem.value,
      disabled: false,
      hasChildren: false,
      childrenLoaded: true,
    };
  });

  return selected;
};
