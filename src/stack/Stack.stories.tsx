import type { Meta, StoryObj } from '@storybook/react';
import { Stack } from './Stack';
const meta = {
  title: 'Components/Stack',
  component: Stack,
  tags: ['autodocs'],
  args: { children: 'Stack' },
} satisfies Meta<typeof Stack>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
