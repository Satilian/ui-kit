import type { Meta, StoryObj } from '@storybook/react';
import { BottomNavigation } from './index';
const meta = {
  title: 'Components/BottomNavigation',
  component: BottomNavigation,
  tags: ['autodocs'],
  args: {
    defaultValue: 'home',
    items: [
      { key: 'home', label: 'Home', href: '#home', icon: <span>H</span> },
      { key: 'search', label: 'Search', href: '#search', icon: <span>S</span> },
    ],
  },
} satisfies Meta<typeof BottomNavigation>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
