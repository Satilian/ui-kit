import type { Meta, StoryObj } from '@storybook/react';
import { FloatButton } from './index';
const meta = {
  title: 'Components/FloatButton',
  component: FloatButton,
  tags: ['autodocs'],
  args: { 'aria-label': 'Create item', children: '+' },
} satisfies Meta<typeof FloatButton>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
