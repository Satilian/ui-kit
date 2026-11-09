import type { Meta, StoryObj } from '@storybook/react';
import { Mentions } from './Mentions';
const meta = {
  title: 'Components/Mentions',
  component: Mentions,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Message',
    defaultValue: 'Hello ',
    options: [
      { value: 'alice', label: 'Alice' },
      { value: 'bob', label: 'Bob' },
      { value: 'blocked', label: 'Blocked', disabled: true },
    ],
  },
} satisfies Meta<typeof Mentions>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Middle: StoryObj<typeof meta> = {
  args: { defaultValue: 'Hello @al and the rest' },
};
export const Disabled: StoryObj<typeof meta> = { args: { disabled: true } };
