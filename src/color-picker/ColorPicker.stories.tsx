import type { Meta, StoryObj } from '@storybook/react';
import { ColorPicker } from './ColorPicker';
const meta = {
  title: 'Components/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  args: { 'aria-label': 'Color', defaultValue: '#ea580c' },
} satisfies Meta<typeof ColorPicker>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Disabled: StoryObj<typeof meta> = { args: { disabled: true } };
