import type { Meta, StoryObj } from '@storybook/react';
import { Nav } from './index';
const meta = {
  title: 'Components/Nav',
  component: Nav,
  tags: ['autodocs'],
  args: {
    defaultValue: 'home',
    items: [
      { key: 'home', label: 'Home', href: '#home' },
      { key: 'settings', label: 'Settings', href: '#settings' },
      { key: 'disabled', label: 'Disabled', href: '#disabled', disabled: true },
    ],
  },
} satisfies Meta<typeof Nav>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
