import type { Meta, StoryObj } from '@storybook/react';
import { Space } from './Space';
const meta = {
  title: 'Components/Space',
  component: Space,
  tags: ['autodocs'],
  args: { children: 'Space' },
} satisfies Meta<typeof Space>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
