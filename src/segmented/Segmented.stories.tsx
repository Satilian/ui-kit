import type { Meta, StoryObj } from '@storybook/react';
import { Segmented } from './index';
const meta = {
  title: 'Components/Segmented',
  component: Segmented,
  tags: ['autodocs'],
  args: {
    label: 'View',
    name: 'view',
    defaultValue: 'list',
    options: [
      { value: 'list', label: 'List' },
      { value: 'grid', label: 'Grid' },
    ],
  },
} satisfies Meta<typeof Segmented>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
