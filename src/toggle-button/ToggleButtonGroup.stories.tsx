import type { Meta, StoryObj } from '@storybook/react';
import { ToggleButtonGroup } from './index';
const meta = {
  title: 'Components/ToggleButtonGroup',
  component: ToggleButtonGroup,
  tags: ['autodocs'],
  args: {
    label: 'Formatting',
    name: 'format',
    multiple: true,
    defaultValue: ['bold'],
    options: [
      { value: 'bold', label: 'Bold' },
      { value: 'italic', label: 'Italic' },
      { value: 'disabled', label: 'Disabled', disabled: true },
    ],
  },
} satisfies Meta<typeof ToggleButtonGroup>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
