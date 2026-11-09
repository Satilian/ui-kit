import type { Meta, StoryObj } from '@storybook/react';
import { Popconfirm } from './Popconfirm';
import { Button } from '../button/Button';
const meta = {
  title: 'Components/Popconfirm',
  component: Popconfirm,
  tags: ['autodocs'],
  args: {
    trigger: <Button>Delete record</Button>,
    title: 'Delete record?',
    description: 'This action requires confirmation.',
  },
} satisfies Meta<typeof Popconfirm>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Failure: StoryObj<typeof meta> = {
  args: {
    onConfirm: async () => {
      throw new Error('Example failure');
    },
  },
};
export const Pending: StoryObj<typeof meta> = {
  args: { onConfirm: () => new Promise((resolve) => setTimeout(resolve, 500)) },
};
