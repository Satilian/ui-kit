import { compareAsc } from 'date-fns';
import { cx } from 'class-variance-authority';
import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import type { ReactNode } from 'react';
import s from './table.module.css';

type RowKey = string | number;

export type TableSortDirection = 'asc' | 'desc';

export type TableSortingState = {
  id: string;
  direction: TableSortDirection;
};

type TableAlign = 'left' | 'center' | 'right';
type TableSticky = 'left' | 'right';

export type TableHeaderContext<TData> = {
  column: TableColumnDef<TData>;
  sortDirection: TableSortDirection | null;
  isSorted: boolean;
};

export type TableCellContext<TData> = {
  row: TData;
  rowIndex: number;
  column: TableColumnDef<TData>;
  value: unknown;
};

type TableFooterContext<TData> = {
  column: TableColumnDef<TData>;
};

export type TableColumnDef<TData> = {
  id?: string;
  header: ReactNode | ((context: TableHeaderContext<TData>) => ReactNode);
  accessorKey?: Extract<keyof TData, string>;
  accessorFn?: (row: TData) => unknown;
  cell?: (context: TableCellContext<TData>) => ReactNode;
  footer?: ReactNode | ((context: TableFooterContext<TData>) => ReactNode);
  enableSorting?: boolean;
  sortFn?: (a: unknown, b: unknown, rowA: TData, rowB: TData) => number;
  width?: number | string;
  minWidth?: number | string;
  maxWidth?: number | string;
  align?: TableAlign;
  sticky?: TableSticky;
  stickyOffset?: number;
  className?: string;
  headClassName?: string;
  cellClassName?: string;
};

export type TablePaginationState = {
  page: number;
  pageSize: number;
};

type TablePaginationConfig = {
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  pageSize?: number;
  defaultPageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];
  showSizeChanger?: boolean;
  totalLabel?: (total: number, start: number, end: number) => ReactNode;
  totalRows?: number;
};

export type TableProps<TData> = {
  data: TData[];
  columns: Array<TableColumnDef<TData>>;
  rowKey?:
    Extract<keyof TData, string> | ((row: TData, index: number) => RowKey);
  className?: string;
  tableClassName?: string;
  striped?: boolean;
  hoverable?: boolean;
  caption?: ReactNode;
  emptyState?: ReactNode;
  sorting?: TableSortingState | null;
  defaultSorting?: TableSortingState | null;
  onSortingChange?: (state: TableSortingState | null) => void;
  manualSorting?: boolean;
  pagination?: boolean | TablePaginationConfig;
  manualPagination?: boolean;
  onPaginationChange?: (state: TablePaginationState) => void;
  stickyHeader?: boolean;
  onRowClick?: (row: TData, rowIndex: number) => void;
  getRowClassName?: (row: TData, rowIndex: number) => string | undefined;
};

function getDefaultCompare(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;

  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }

  if (a instanceof Date && b instanceof Date) {
    return compareAsc(a, b);
  }

  if (typeof a === 'boolean' && typeof b === 'boolean') {
    return Number(a) - Number(b);
  }

  return String(a).localeCompare(String(b), 'ru', {
    numeric: true,
    sensitivity: 'base',
  });
}

function getColumnId<TData>(
  column: TableColumnDef<TData>,
  index: number,
): string {
  if (column.id) return column.id;
  if (column.accessorKey) return column.accessorKey;
  return `col_${index}`;
}

function getColumnValue<TData>(
  row: TData,
  column: TableColumnDef<TData>,
): unknown {
  if (column.accessorFn) return column.accessorFn(row);
  if (column.accessorKey) return row[column.accessorKey];
  return undefined;
}

function getVisiblePages(totalPages: number, currentPage: number): number[] {
  const spread = 2;
  const start = Math.max(1, currentPage - spread);
  const end = Math.min(totalPages, currentPage + spread);

  const pages: number[] = [];
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  if (!pages.includes(1)) pages.unshift(1);
  if (!pages.includes(totalPages)) pages.push(totalPages);

  return Array.from(new Set(pages));
}

function widthToNumber(width?: number | string): number | null {
  if (typeof width === 'number' && Number.isFinite(width)) return width;
  if (typeof width !== 'string') return null;

  const match = width.trim().match(/^([0-9]+(?:\.[0-9]+)?)px$/i);
  if (!match) return null;

  const parsed = Number(match[1]);
  return Number.isFinite(parsed) ? parsed : null;
}

export function Table<TData>({
  data,
  columns,
  rowKey,
  className,
  tableClassName,
  striped = false,
  hoverable = true,
  caption,
  emptyState = 'No data',
  sorting,
  defaultSorting = null,
  onSortingChange,
  manualSorting = false,
  pagination = false,
  manualPagination = false,
  onPaginationChange,
  stickyHeader = false,
  onRowClick,
  getRowClassName,
}: TableProps<TData>) {
  const defaultPage =
    typeof pagination === 'object' && pagination.defaultPage !== undefined
      ? Math.max(1, pagination.defaultPage)
      : 1;
  const defaultPageSize =
    typeof pagination === 'object' && pagination.defaultPageSize !== undefined
      ? Math.max(1, pagination.defaultPageSize)
      : 10;

  const [localSorting, setLocalSorting] = useState<TableSortingState | null>(
    defaultSorting,
  );
  const [localPage, setLocalPage] = useState(defaultPage);
  const [localPageSize, setLocalPageSize] = useState(defaultPageSize);

  const resolvedColumns = useMemo(
    () =>
      columns.map((column, index) => ({
        ...column,
        id: getColumnId(column, index),
      })),
    [columns],
  );

  const sortingState = sorting === undefined ? localSorting : sorting;

  const setSortingState = (next: TableSortingState | null) => {
    if (sorting === undefined) {
      setLocalSorting(next);
    }
    onSortingChange?.(next);
  };

  const sortedData = useMemo(() => {
    if (manualSorting) return data;
    if (!sortingState) return data;

    const sortedColumn = resolvedColumns.find(
      (column) => column.id === sortingState.id,
    );
    if (!sortedColumn || sortedColumn.enableSorting === false) {
      return data;
    }

    const sorted = [...data].sort((rowA, rowB) => {
      const valueA = getColumnValue(rowA, sortedColumn);
      const valueB = getColumnValue(rowB, sortedColumn);
      const compare = sortedColumn.sortFn
        ? sortedColumn.sortFn(valueA, valueB, rowA, rowB)
        : getDefaultCompare(valueA, valueB);

      return sortingState.direction === 'asc' ? compare : compare * -1;
    });

    return sorted;
  }, [data, manualSorting, resolvedColumns, sortingState]);

  const paginationConfig = pagination === true ? {} : pagination || null;
  const pagingEnabled = Boolean(paginationConfig);

  const isControlledPage = paginationConfig?.page !== undefined;
  const isControlledPageSize = paginationConfig?.pageSize !== undefined;

  const pageSize = paginationConfig
    ? isControlledPageSize
      ? Math.max(1, paginationConfig.pageSize as number)
      : Math.max(1, localPageSize)
    : (manualSorting ? data.length : sortedData.length) || 1;

  const totalRows = manualPagination
    ? Math.max(
        0,
        paginationConfig?.totalRows ??
          (manualSorting ? data.length : sortedData.length),
      )
    : manualSorting
      ? data.length
      : sortedData.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  const currentPage = paginationConfig
    ? Math.min(
        totalPages,
        Math.max(
          1,
          isControlledPage ? (paginationConfig.page as number) : localPage,
        ),
      )
    : 1;

  const setPage = (nextPage: number) => {
    if (!paginationConfig) return;

    const page = Math.min(totalPages, Math.max(1, nextPage));
    if (!isControlledPage) {
      setLocalPage(page);
    }
    paginationConfig.onPageChange?.(page);
    onPaginationChange?.({ page, pageSize });
  };

  const setPageSize = (nextPageSize: number) => {
    if (!paginationConfig) return;

    const normalized = Math.max(1, nextPageSize);
    if (!isControlledPageSize) {
      setLocalPageSize(normalized);
    }
    if (!isControlledPage) {
      setLocalPage(1);
    }
    paginationConfig.onPageSizeChange?.(normalized);
    paginationConfig.onPageChange?.(1);
    onPaginationChange?.({ page: 1, pageSize: normalized });
  };

  const pageStart = pagingEnabled ? (currentPage - 1) * pageSize : 0;
  const pageEnd = pagingEnabled
    ? pageStart + pageSize
    : manualSorting
      ? data.length
      : sortedData.length;
  const rows = manualSorting ? data : sortedData;
  const pagedRows = pagingEnabled
    ? manualPagination
      ? rows
      : rows.slice(pageStart, pageEnd)
    : rows;

  const visiblePages = useMemo(
    () => getVisiblePages(totalPages, currentPage),
    [currentPage, totalPages],
  );
  const pageSizeOptions = paginationConfig?.pageSizeOptions?.length
    ? paginationConfig.pageSizeOptions
    : [10, 20, 50, 100];

  const renderSortIcon = (direction: TableSortDirection | null) => {
    if (!direction) return <span className={s.sortIcon}>+-</span>;
    if (direction === 'asc') return <span className={s.sortIcon}>^</span>;
    return <span className={s.sortIcon}>v</span>;
  };

  const hasFooter = resolvedColumns.some(
    (column) => column.footer !== undefined,
  );

  const stickyMeta = useMemo(() => {
    let leftOffset = 0;
    const leftMap = new Map<string, number>();

    for (const column of resolvedColumns) {
      if (column.sticky !== 'left') continue;

      const offset = column.stickyOffset ?? leftOffset;
      leftMap.set(column.id, offset);
      leftOffset += widthToNumber(column.width) ?? 0;
    }

    let rightOffset = 0;
    const rightMap = new Map<string, number>();

    for (let i = resolvedColumns.length - 1; i >= 0; i -= 1) {
      const column = resolvedColumns[i];
      if (column.sticky !== 'right') continue;

      const offset = column.stickyOffset ?? rightOffset;
      rightMap.set(column.id, offset);
      rightOffset += widthToNumber(column.width) ?? 0;
    }

    return { leftMap, rightMap };
  }, [resolvedColumns]);

  const getCellStyle = (
    column: (typeof resolvedColumns)[number],
  ): CSSProperties => {
    const style: CSSProperties = {
      width: column.width,
      minWidth: column.minWidth,
      maxWidth: column.maxWidth,
    };

    if (column.sticky === 'left') {
      style.position = 'sticky';
      style.left =
        stickyMeta.leftMap.get(column.id) ?? column.stickyOffset ?? 0;
      style.zIndex = 2;
    }

    if (column.sticky === 'right') {
      style.position = 'sticky';
      style.right =
        stickyMeta.rightMap.get(column.id) ?? column.stickyOffset ?? 0;
      style.zIndex = 2;
    }

    return style;
  };

  return (
    <div className={cx(s.wrapper, className)}>
      <table className={cx(s.table, tableClassName)}>
        {caption ? <caption className={s.caption}>{caption}</caption> : null}

        <thead className={s.header}>
          <tr className={s.row}>
            {resolvedColumns.map((column) => {
              const isSorted = sortingState?.id === column.id;
              const sortDirection = isSorted ? sortingState.direction : null;
              const isSortable =
                column.enableSorting !== false &&
                Boolean(column.accessorKey || column.accessorFn);

              const content =
                typeof column.header === 'function'
                  ? column.header({ column, sortDirection, isSorted })
                  : column.header;

              return (
                <th
                  key={column.id}
                  scope="col"
                  className={cx(
                    s.head,
                    stickyHeader && s.stickyHeader,
                    column.sticky && s.stickyCell,
                    column.sticky === 'left' && s.stickyLeft,
                    column.sticky === 'right' && s.stickyRight,
                    column.className,
                    column.headClassName,
                    column.align && s[`align-${column.align}`],
                  )}
                  style={{
                    ...getCellStyle(column),
                    ...(stickyHeader ? { top: 0, zIndex: 4 } : null),
                  }}
                  aria-sort={
                    sortingState?.id === column.id
                      ? sortingState.direction === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  {isSortable ? (
                    <button
                      type="button"
                      className={s.sortButton}
                      onClick={() => {
                        if (!isSorted) {
                          setSortingState({ id: column.id, direction: 'asc' });
                          return;
                        }

                        if (sortingState?.direction === 'asc') {
                          setSortingState({ id: column.id, direction: 'desc' });
                          return;
                        }

                        setSortingState(null);
                      }}
                      aria-label={`Sort by ${column.id}`}
                    >
                      <span>{content}</span>
                      {renderSortIcon(sortDirection)}
                    </button>
                  ) : (
                    <span>{content}</span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody className={s.body}>
          {pagedRows.length === 0 ? (
            <tr className={s.row}>
              <td
                className={cx(s.cell, s.empty)}
                colSpan={resolvedColumns.length}
              >
                {emptyState}
              </td>
            </tr>
          ) : (
            pagedRows.map((row, rowIndex) => {
              const originalIndex = pageStart + rowIndex;
              const key =
                typeof rowKey === 'function'
                  ? rowKey(row, originalIndex)
                  : rowKey
                    ? ((row[rowKey] as RowKey | undefined) ?? originalIndex)
                    : originalIndex;

              return (
                <tr
                  key={key}
                  className={cx(
                    s.row,
                    striped && rowIndex % 2 === 1 && s.striped,
                    hoverable && s.hoverable,
                    onRowClick && s.clickable,
                    getRowClassName?.(row, originalIndex),
                  )}
                  onClick={
                    onRowClick
                      ? () => onRowClick(row, originalIndex)
                      : undefined
                  }
                >
                  {resolvedColumns.map((column) => {
                    const value = getColumnValue(row, column);
                    const content = column.cell
                      ? column.cell({
                          row,
                          rowIndex: originalIndex,
                          column,
                          value,
                        })
                      : value == null
                        ? null
                        : String(value);

                    return (
                      <td
                        key={column.id}
                        className={cx(
                          s.cell,
                          column.sticky && s.stickyCell,
                          column.sticky === 'left' && s.stickyLeft,
                          column.sticky === 'right' && s.stickyRight,
                          column.className,
                          column.cellClassName,
                          column.align && s[`align-${column.align}`],
                        )}
                        style={getCellStyle(column)}
                      >
                        {content}
                      </td>
                    );
                  })}
                </tr>
              );
            })
          )}
        </tbody>

        {hasFooter ? (
          <tfoot className={s.footer}>
            <tr className={s.row}>
              {resolvedColumns.map((column) => {
                const content =
                  typeof column.footer === 'function'
                    ? column.footer({ column })
                    : (column.footer ?? null);

                return (
                  <td
                    key={column.id}
                    className={cx(
                      s.cell,
                      s.footerCell,
                      column.sticky && s.stickyCell,
                      column.sticky === 'left' && s.stickyLeft,
                      column.sticky === 'right' && s.stickyRight,
                      column.className,
                      column.align && s[`align-${column.align}`],
                    )}
                    style={getCellStyle(column)}
                  >
                    {content}
                  </td>
                );
              })}
            </tr>
          </tfoot>
        ) : null}
      </table>

      {pagingEnabled ? (
        <div className={s.pagination}>
          <div className={s.paginationInfo}>
            {paginationConfig?.totalLabel
              ? paginationConfig.totalLabel(
                  totalRows,
                  totalRows === 0 ? 0 : Math.min(totalRows, pageStart + 1),
                  totalRows === 0
                    ? 0
                    : Math.min(
                        totalRows,
                        manualPagination
                          ? pageStart + pagedRows.length
                          : pageEnd,
                      ),
                )
              : `${totalRows === 0 ? 0 : Math.min(totalRows, pageStart + 1)}-${totalRows === 0 ? 0 : Math.min(totalRows, manualPagination ? pageStart + pagedRows.length : pageEnd)} of ${totalRows}`}
          </div>

          <div className={s.paginationControls}>
            {paginationConfig?.showSizeChanger ? (
              <label className={s.pageSizeLabel}>
                <span>Rows:</span>
                <select
                  value={pageSize}
                  onChange={(event) => setPageSize(Number(event.target.value))}
                  className={s.pageSizeSelect}
                >
                  {pageSizeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}

            <button
              type="button"
              className={s.pageButton}
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              Prev
            </button>

            {visiblePages.map((page, index) => {
              const previous = visiblePages[index - 1];
              const showGap = previous && page - previous > 1;

              return (
                <span key={page} className={s.pageItem}>
                  {showGap ? <span className={s.pageGap}>...</span> : null}
                  <button
                    type="button"
                    className={cx(
                      s.pageButton,
                      page === currentPage && s.pageButtonActive,
                    )}
                    onClick={() => setPage(page)}
                  >
                    {page}
                  </button>
                </span>
              );
            })}

            <button
              type="button"
              className={s.pageButton}
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
