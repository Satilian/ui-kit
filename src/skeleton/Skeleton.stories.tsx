import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './index';
const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: { style: { width: 240 } },
} satisfies Meta<typeof Skeleton>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const Variants: StoryObj<typeof meta> = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, width: 240 }}>
      <Skeleton variant="circular" />
      <Skeleton />
      <Skeleton variant="rectangular" />
    </div>
  ),
};
