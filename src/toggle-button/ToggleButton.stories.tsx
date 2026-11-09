import type { Meta, StoryObj } from '@storybook/react';
import { ToggleButton } from './index';
const meta = {
  title: 'Components/ToggleButton',
  component: ToggleButton,
  tags: ['autodocs'],
  args: { children: 'Bold', 'aria-label': 'Bold' },
} satisfies Meta<typeof ToggleButton>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
