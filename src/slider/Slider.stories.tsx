import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from './index';
const meta = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: { 'aria-label': 'Volume', defaultValue: 40, min: 0, max: 100 },
} satisfies Meta<typeof Slider>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
