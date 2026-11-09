import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './index';
const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: { label: 'Loading records' },
} satisfies Meta<typeof Spinner>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const Sizes: StoryObj<typeof meta> = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Spinner {...args} size="sm" />
      <Spinner {...args} />
      <Spinner {...args} size="lg" />
    </div>
  ),
};
