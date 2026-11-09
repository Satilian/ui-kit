# Table (ui-kit)

Кастомный generic-компонент таблицы без зависимостей от `antd`, `react-table` и `@tanstack/react-table`.

## Возможности

- Типизированные колонки (`TableColumnDef<TData>`)
- `accessorKey` и `accessorFn`
- Кастомный рендер ячейки (`cell`) и футера (`footer`)
- Клиентская сортировка
- Server-side сортировка (`manualSorting`)
- Клиентская пагинация
- Server-side пагинация (`manualPagination`)
- Sticky header (`stickyHeader`)
- Sticky колонки (`sticky: 'left' | 'right'`)

## Базовое использование

```tsx
import { Table, type TableColumnDef } from '@/ui-kit';

type User = {
  id: number;
  name: string;
  email: string;
  createdAt: string;
};

const columns: Array<TableColumnDef<User>> = [
  {
    id: 'id',
    header: 'ID',
    accessorKey: 'id',
    enableSorting: true,
    width: 80,
  },
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    enableSorting: true,
  },
  {
    id: 'email',
    header: 'Email',
    accessorKey: 'email',
  },
  {
    id: 'createdAt',
    header: 'Created',
    accessorKey: 'createdAt',
    enableSorting: true,
    cell: ({ value }) => new Date(String(value)).toLocaleDateString(),
    width: 140,
  },
];

export function UsersTable({ data }: { data: User[] }) {
  return (
    <Table<User>
      data={data}
      columns={columns}
      rowKey="id"
      striped
      pagination={{
        defaultPageSize: 20,
        showSizeChanger: true,
        pageSizeOptions: [10, 20, 50],
      }}
    />
  );
}
```

## Server-side сортировка и пагинация

```tsx
import { useMemo, useState } from 'react';
import { Table, type TableColumnDef, type TableSortingState } from '@/ui-kit';

type ApiRow = {
  id: number;
  title: string;
  status: 'draft' | 'published';
};

type Props = {
  rows: ApiRow[]; // только текущая страница
  totalRows: number; // total count с API
  loading: boolean;
  onQueryChange: (params: {
    page: number;
    pageSize: number;
    sorting: TableSortingState | null;
  }) => void;
};

export function ApiTable({ rows, totalRows, onQueryChange }: Props) {
  const [sorting, setSorting] = useState<TableSortingState | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const columns: Array<TableColumnDef<ApiRow>> = useMemo(
    () => [
      {
        id: 'id',
        header: 'ID',
        accessorKey: 'id',
        enableSorting: true,
        width: 80,
      },
      {
        id: 'title',
        header: 'Title',
        accessorKey: 'title',
        enableSorting: true,
      },
      {
        id: 'status',
        header: 'Status',
        accessorKey: 'status',
        enableSorting: true,
        width: 140,
      },
    ],
    [],
  );

  return (
    <Table<ApiRow>
      data={rows}
      columns={columns}
      rowKey="id"
      sorting={sorting}
      manualSorting
      onSortingChange={(next) => {
        setSorting(next);
        onQueryChange({ page: 1, pageSize, sorting: next });
        setPage(1);
      }}
      pagination={{
        page,
        pageSize,
        totalRows,
        showSizeChanger: true,
        pageSizeOptions: [20, 50, 100],
        onPageChange: (nextPage) => {
          setPage(nextPage);
          onQueryChange({ page: nextPage, pageSize, sorting });
        },
        onPageSizeChange: (nextPageSize) => {
          setPageSize(nextPageSize);
          setPage(1);
          onQueryChange({ page: 1, pageSize: nextPageSize, sorting });
        },
      }}
      manualPagination
    />
  );
}
```

## Sticky header и sticky колонки

Важно: для sticky-колонок желательно задавать фиксированную `width` (число или `px`).

```tsx
import { Table, type TableColumnDef } from '@/ui-kit';

type Product = {
  sku: string;
  name: string;
  price: number;
  stock: number;
};

const columns: Array<TableColumnDef<Product>> = [
  {
    id: 'sku',
    header: 'SKU',
    accessorKey: 'sku',
    width: 120,
    sticky: 'left',
  },
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    width: 280,
    sticky: 'left',
  },
  {
    id: 'price',
    header: 'Price',
    accessorKey: 'price',
    align: 'right',
    enableSorting: true,
    width: 140,
  },
  {
    id: 'stock',
    header: 'Stock',
    accessorKey: 'stock',
    align: 'right',
    width: 120,
    sticky: 'right',
  },
];

export function ProductTable({ data }: { data: Product[] }) {
  return (
    <Table<Product> data={data} columns={columns} rowKey="sku" stickyHeader />
  );
}
```

## Советы

- Для server-side режима передавайте в `data` только текущую страницу.
- Для server-side пагинации обязательно передавайте `pagination.totalRows`.
- Если нужна внешняя синхронизация состояния, используйте controlled режимы: `sorting`, `pagination.page`, `pagination.pageSize`.
- Если таблица используется в scroll-контейнере, убедитесь что у контейнера задана высота и `overflow`.
