import type { Meta, StoryObj } from '@storybook/react';
import { Empty } from './index';
const meta = {
  title: 'Components/Empty',
  component: Empty,
  tags: ['autodocs'],
  args: {
    description: 'No records match your filters',
    children: <button>Clear filters</button>,
  },
} satisfies Meta<typeof Empty>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
