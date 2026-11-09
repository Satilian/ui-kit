import type { Meta, StoryObj } from '@storybook/react';
import { Statistic } from './index';
const meta = {
  title: 'Components/Statistic',
  component: Statistic,
  tags: ['autodocs'],
  args: {
    title: 'Revenue',
    value: 12345.67,
    suffix: ' EUR',
    formatOptions: { maximumFractionDigits: 2 },
  },
} satisfies Meta<typeof Statistic>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
