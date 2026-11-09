import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from './index';
const meta = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { label: 'Upload progress', value: 45 },
} satisfies Meta<typeof Progress>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const Indeterminate: StoryObj<typeof meta> = {
  args: { value: undefined },
};
export const Bounds: StoryObj<typeof meta> = {
  render: (args) => (
    <>
      <Progress {...args} value={-10} />
      <Progress {...args} value={150} />
    </>
  ),
};
