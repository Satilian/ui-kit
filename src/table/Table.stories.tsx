import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Table } from './table';
const meta = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
} satisfies Meta<typeof Table>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (
    <Table
      data={[
        { id: 1, name: 'Apple', count: 3 },
        { id: 2, name: 'Pear', count: 1 },
        { id: 3, name: 'Orange', count: 2 },
      ]}
      rowKey="id"
      columns={[
        { accessorKey: 'name', header: 'Name', enableSorting: true },
        { accessorKey: 'count', header: 'Count', enableSorting: true },
      ]}
      pagination={{ defaultPageSize: 2 }}
      caption="Products"
    />
  ),
};

export const Paging: StoryObj<typeof meta> = {
  render: () => (
    <Table
      data={Array.from({ length: 25 }, (_, index) => ({
        id: index + 1,
        name: 'Row ' + (index + 1),
      }))}
      rowKey="id"
      columns={[
        { accessorKey: 'id', header: 'ID' },
        { accessorKey: 'name', header: 'Name' },
      ]}
      pagination={{
        defaultPageSize: 5,
        showSizeChanger: true,
        pageSizeOptions: [5, 10],
      }}
    />
  ),
};

export const ControlledPaging: StoryObj<typeof meta> = {
  render: function Demo() {
    const [state, setState] = useState({ page: 1, pageSize: 5 });
    const [events, setEvents] = useState<{ page: number; pageSize: number }[]>(
      [],
    );
    return (
      <>
        <Table
          data={Array.from({ length: 25 }, (_, index) => ({
            id: index + 1,
            name: 'Row ' + (index + 1),
          }))}
          rowKey="id"
          columns={[
            { accessorKey: 'id', header: 'ID' },
            { accessorKey: 'name', header: 'Name' },
          ]}
          pagination={{
            page: state.page,
            pageSize: state.pageSize,
            showSizeChanger: true,
            pageSizeOptions: [5, 10],
          }}
          onPaginationChange={(next) => {
            setState(next);
            setEvents((previous) => [...previous, next]);
          }}
        />
        <output>{JSON.stringify(events)}</output>
      </>
    );
  },
};
