import type { Meta, StoryObj } from '@storybook/react';
import { InputNumber } from './index';
const meta = {
  title: 'Components/InputNumber',
  component: InputNumber,
  tags: ['autodocs'],
  args: { 'aria-label': 'Quantity', defaultValue: 2, min: 0, max: 10, step: 1 },
} satisfies Meta<typeof InputNumber>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
