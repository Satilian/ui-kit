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
