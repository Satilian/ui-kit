import type { Meta, StoryObj } from '@storybook/react';
import { Transfer } from './Transfer';
const meta = {
  title: 'Components/Transfer',
  component: Transfer,
  tags: ['autodocs'],
  args: {
    items: [
      { key: 'alpha', label: 'Alpha' },
      { key: 'beta', label: 'Beta' },
      { key: 'gamma', label: 'Gamma' },
      { key: 'blocked', label: 'Blocked', disabled: true },
    ],
    defaultValue: ['beta'],
  },
} satisfies Meta<typeof Transfer>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Disabled: StoryObj<typeof meta> = { args: { disabled: true } };
export const Empty: StoryObj<typeof meta> = {
  args: { items: [], defaultValue: [] },
};
