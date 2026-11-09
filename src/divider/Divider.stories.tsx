import type { Meta, StoryObj } from '@storybook/react';
import { Divider } from './Divider';
const meta = {
  title: 'Components/Divider',
  component: Divider,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof Divider>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
