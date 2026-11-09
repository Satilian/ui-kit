import type { Meta, StoryObj } from '@storybook/react';
import { Timeline } from './index';
const meta = {
  title: 'Components/Timeline',
  component: Timeline,
  tags: ['autodocs'],
  args: {
    items: [
      {
        key: 'created',
        title: 'Created',
        label: 'Step 1',
        status: 'success',
        children: 'Request received',
      },
      { key: 'pending', title: 'Processing', label: 'Step 2' },
    ],
  },
} satisfies Meta<typeof Timeline>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
