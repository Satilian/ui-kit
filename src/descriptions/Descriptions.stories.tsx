import type { Meta, StoryObj } from '@storybook/react';
import { Descriptions } from './index';
const meta = {
  title: 'Components/Descriptions',
  component: Descriptions,
  tags: ['autodocs'],
  args: {
    items: [
      { key: 'name', label: 'Name', children: 'Ada Lovelace' },
      { key: 'role', label: 'Role', children: 'Engineer' },
    ],
  },
} satisfies Meta<typeof Descriptions>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
