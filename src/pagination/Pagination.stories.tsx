import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './index';
const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: {
    total: 230,
    showSizeChanger: true,
    defaultValue: 5,
    defaultPageSize: 10,
  },
} satisfies Meta<typeof Pagination>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
