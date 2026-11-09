import type { Meta, StoryObj } from '@storybook/react';
import { Result } from './index';
const meta = {
  title: 'Components/Result',
  component: Result,
  tags: ['autodocs'],
  args: {
    title: 'Saved',
    description: 'Your changes have been saved',
    status: 'success',
    icon: '\u2713',
    children: <a href="#home">Return home</a>,
  },
} satisfies Meta<typeof Result>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
