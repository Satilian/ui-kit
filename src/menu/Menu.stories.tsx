import type { Meta, StoryObj } from '@storybook/react';
import { Menu } from '../index';
const meta = {
  title: 'Components/Menu',
  component: Menu,
  tags: ['autodocs'],
} satisfies Meta<typeof Menu>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: function Demo() {
    return (
      <Menu
        theme="light"
        items={[
          { key: 'home', label: 'Home' },
          {
            key: 'settings',
            label: 'Settings',
            children: [{ key: 'profile', label: 'Profile' }],
          },
        ]}
      />
    );
  },
};
