import type { Meta, StoryObj } from '@storybook/react';
import { Cascader } from './Cascader';
const meta = {
  title: 'Components/Cascader',
  component: Cascader,
  tags: ['autodocs'],
  args: {
    options: [
      {
        value: 'eu',
        label: 'Europe',
        children: [
          {
            value: 'de',
            label: 'Germany',
            children: [{ value: 'berlin', label: 'Berlin' }],
          },
          {
            value: 'fr',
            label: 'France',
            children: [{ value: 'paris', label: 'Paris' }],
          },
        ],
      },
      { value: 'blocked', label: 'Blocked', disabled: true },
    ],
  },
} satisfies Meta<typeof Cascader>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Disabled: StoryObj<typeof meta> = { args: { disabled: true } };
export const Loading: StoryObj<typeof meta> = {
  args: { defaultOpen: true, loading: true, options: [] },
};
export const Failure: StoryObj<typeof meta> = {
  args: { defaultOpen: true, error: 'Unable to load paths', options: [] },
};
